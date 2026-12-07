/**
 * AIX Workshop — Backend lưu vào Google Sheet + Google Drive
 * Dán toàn bộ file này vào: Google Sheet → Tiện ích mở rộng → Apps Script → Code.gs
 * Rồi Triển khai → Tùy chọn triển khai mới → Ứng dụng web
 *   - Thực thi với tư cách: Tôi
 *   - Người có quyền truy cập: Bất kỳ ai
 */

const CONFIG = {
  SHEET_ID: '1Y-4N13sUMu30FHsmcZIMUjWbiIrcCi7WJV08JsrR_O0',
  SHEET_NAME: 'DangKy',
  PROOF_FOLDER_ID: '1UnNMWG0g6IXXCYEWaXEPc0Pz88Z4yOPJ', // Drive: AIX Workshop 13-12-2026 / Ảnh minh chứng
  GITHUB_OWNER: 'Tranvanthuan1805',
  CAPACITY: 100, // Google Meet miễn phí tối đa 100 người. Đặt 0 = không giới hạn
  DEADLINE: new Date('2026-12-12T20:00:00+07:00'), // đóng form lúc gửi link
  MAX_IMAGE_BYTES: 5 * 1024 * 1024,
  WORKSHOP_TIME: '20:00 – 22:00 Chủ nhật 13/12/2026',
};

// Cột trong sheet DangKy (1-based)
const COL = {
  TIME: 1, NAME: 2, EMAIL: 3, PHONE: 4, OCCUPATION: 5, ORG: 6, LEVEL: 7,
  YOUTUBE: 8, GITHUB: 9, GH_FOLLOW: 10, YT_IMG: 11, GH_IMG: 12,
  EXPECT: 13, STATUS: 14, LINK_SENT: 15, NOTE: 16,
};

const OCCUPATIONS = { student: 'Sinh viên', worker: 'Đã đi làm', other: 'Khác' };
const LEVELS = { beginner: 'Chưa biết code', basic: 'Biết code cơ bản', developer: 'Đang làm dev' };

/* ============================== API ============================== */

function doGet(e) {
  const action = (e && e.parameter && e.parameter.action) || 'stats';
  if (action === 'stats') {
    const count = countActive_();
    return json_({
      count: count,
      capacity: CONFIG.CAPACITY || null,
      closed: isClosed_(),
    });
  }
  return json_({ error: 'Unknown action' });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000); // tránh 2 người ghi cùng lúc
    const body = JSON.parse(e.postData.contents || '{}');

    if (body.website) return json_({ ok: true }); // bot điền ô ẩn

    const d = validate_(body);
    if (d.error) return json_({ error: d.error });

    if (isClosed_()) return json_({ error: 'Đã hết hạn đăng ký workshop.' });
    if (CONFIG.CAPACITY && countActive_() >= CONFIG.CAPACITY) {
      return json_({ error: 'Workshop đã đủ chỗ. Hẹn bạn buổi sau nhé!' });
    }
    if (emailExists_(d.email)) {
      return json_({ error: 'Email này đã đăng ký rồi. Link tham gia sẽ được gửi về email đó.' });
    }

    const folder = DriveApp.getFolderById(CONFIG.PROOF_FOLDER_ID);
    const stamp = Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'yyyyMMdd-HHmmss');
    const base = stamp + '_' + slug_(d.fullName);
    const ytFile = saveImage_(folder, body.youtubeImage, base + '_youtube.jpg');
    const ghFile = saveImage_(folder, body.githubImage, base + '_github.jpg');
    if (!ytFile || !ghFile) return json_({ error: 'Ảnh minh chứng không hợp lệ, thử chọn lại ảnh.' });

    const follow = checkGithubFollow_(d.github);

    sheet_().appendRow([
      new Date(),
      d.fullName,
      d.email,
      "'" + d.phone, // giữ số 0 đầu
      OCCUPATIONS[d.occupation],
      d.organization,
      LEVELS[d.level],
      d.youtube,
      d.github,
      follow,
      ytFile.getUrl(),
      ghFile.getUrl(),
      d.expectation,
      'Chờ duyệt',
      false,
      '',
    ]);

    return json_({ ok: true });
  } catch (err) {
    console.error(err);
    return json_({ error: 'Máy chủ đang bận, thử lại sau ít phút.' });
  } finally {
    lock.releaseLock();
  }
}

/* ============================ Helpers ============================ */

function validate_(b) {
  const s = (v, max) => String(v == null ? '' : v).trim().slice(0, max);
  const d = {
    fullName: s(b.fullName, 100),
    email: s(b.email, 200).toLowerCase(),
    phone: s(b.phone, 20),
    occupation: s(b.occupation, 20),
    organization: s(b.organization, 150),
    level: s(b.level, 20),
    youtube: s(b.youtubeName, 100),
    github: s(b.githubUsername, 100)
      .replace(/^https?:\/\/(www\.)?github\.com\//i, '').replace(/^@/, '').replace(/\/.*$/, ''),
    expectation: s(b.expectation, 1000),
  };
  if (d.fullName.length < 2) return { error: 'Vui lòng nhập họ tên.' };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email)) return { error: 'Email chưa đúng định dạng.' };
  if (!/^[0-9+\s.\-]{8,20}$/.test(d.phone)) return { error: 'Số điện thoại/Zalo chưa đúng.' };
  if (!OCCUPATIONS[d.occupation]) return { error: 'Chọn bạn đang là sinh viên hay đã đi làm.' };
  if (!LEVELS[d.level]) return { error: 'Chọn trình độ lập trình hiện tại.' };
  if (!d.youtube) return { error: 'Nhập tên tài khoản YouTube bạn dùng để đăng ký kênh.' };
  if (!/^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,38})$/.test(d.github)) return { error: 'GitHub username chưa đúng.' };
  // Chống chèn công thức vào Google Sheet
  Object.keys(d).forEach((k) => { if (/^[=+\-@]/.test(d[k]) && k !== 'phone') d[k] = "'" + d[k]; });
  return d;
}

function saveImage_(folder, dataUrl, name) {
  const m = /^data:image\/(jpeg|png|webp);base64,(.+)$/.exec(String(dataUrl || ''));
  if (!m) return null;
  const bytes = Utilities.base64Decode(m[2]);
  if (bytes.length > CONFIG.MAX_IMAGE_BYTES) return null;
  const blob = Utilities.newBlob(bytes, 'image/' + m[1], name);
  return folder.createFile(blob); // file riêng tư, chỉ chủ Drive xem được
}

/** GitHub trả 204 nếu đã follow, 404 nếu chưa. */
function checkGithubFollow_(username) {
  try {
    const headers = { 'User-Agent': 'aix-workshop', Accept: 'application/vnd.github+json' };
    const token = PropertiesService.getScriptProperties().getProperty('GITHUB_TOKEN');
    if (token) headers.Authorization = 'Bearer ' + token;
    const res = UrlFetchApp.fetch(
      'https://api.github.com/users/' + encodeURIComponent(username) + '/following/' + CONFIG.GITHUB_OWNER,
      { headers: headers, muteHttpExceptions: true },
    );
    const code = res.getResponseCode();
    if (code === 204) return 'Có';
    if (code === 404) return 'Không';
    return 'Chưa kiểm tra';
  } catch (e) {
    return 'Chưa kiểm tra';
  }
}

function sheet_() {
  return SpreadsheetApp.openById(CONFIG.SHEET_ID).getSheetByName(CONFIG.SHEET_NAME);
}

function rows_() {
  const sh = sheet_();
  const last = sh.getLastRow();
  if (last < 2) return [];
  return sh.getRange(2, 1, last - 1, COL.NOTE).getValues();
}

function countActive_() {
  return rows_().filter((r) => r[COL.EMAIL - 1] && r[COL.STATUS - 1] !== 'Từ chối').length;
}

function emailExists_(email) {
  return rows_().some((r) => String(r[COL.EMAIL - 1]).toLowerCase() === email);
}

function isClosed_() {
  return new Date() > CONFIG.DEADLINE;
}

function slug_(s) {
  return s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/gi, 'd')
    .replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40);
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

/* ======================= Menu trong Google Sheet ======================= */

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('AIX Workshop')
    .addItem('Duyệt tất cả người đã follow GitHub', 'approveFollowers')
    .addItem('Kiểm tra lại follow GitHub', 'recheckFollowers')
    .addSeparator()
    .addItem('Gửi link Google Meet cho người đã duyệt', 'sendMeetLinks')
    .addToUi();
}

function approveFollowers() {
  const sh = sheet_();
  const data = rows_();
  let n = 0;
  data.forEach((r, i) => {
    if (r[COL.STATUS - 1] === 'Chờ duyệt' && r[COL.GH_FOLLOW - 1] === 'Có') {
      sh.getRange(i + 2, COL.STATUS).setValue('Đã duyệt');
      n++;
    }
  });
  SpreadsheetApp.getUi().alert('Đã duyệt ' + n + ' người đã follow GitHub.');
}

function recheckFollowers() {
  const sh = sheet_();
  let n = 0;
  rows_().forEach((r, i) => {
    if (r[COL.GITHUB - 1] && r[COL.GH_FOLLOW - 1] !== 'Có') {
      sh.getRange(i + 2, COL.GH_FOLLOW).setValue(checkGithubFollow_(String(r[COL.GITHUB - 1])));
      n++;
    }
  });
  SpreadsheetApp.getUi().alert('Đã kiểm tra lại ' + n + ' người.');
}

/**
 * Gửi email chứa link Meet cho người "Đã duyệt" mà chưa tick "Đã gửi link".
 * Gmail cá nhân giới hạn ~100 email/ngày qua Apps Script.
 */
function sendMeetLinks() {
  const ui = SpreadsheetApp.getUi();
  const res = ui.prompt('Gửi link workshop', 'Dán link Google Meet:', ui.ButtonSet.OK_CANCEL);
  if (res.getSelectedButton() !== ui.Button.OK) return;
  const link = res.getResponseText().trim();
  if (!/^https:\/\/meet\.google\.com\//.test(link)) return ui.alert('Link phải bắt đầu bằng https://meet.google.com/');

  const quota = MailApp.getRemainingDailyQuota();
  const sh = sheet_();
  let sent = 0;
  rows_().forEach((r, i) => {
    if (sent >= quota) return;
    if (r[COL.STATUS - 1] !== 'Đã duyệt' || r[COL.LINK_SENT - 1] === true) return;
    const name = String(r[COL.NAME - 1]).replace(/^'/, '');
    MailApp.sendEmail({
      to: String(r[COL.EMAIL - 1]),
      subject: '[AIX] Link tham gia workshop ' + CONFIG.WORKSHOP_TIME,
      name: 'AIX — AI × Coding × Tech',
      htmlBody:
        '<p>Chào ' + escapeHtml_(name) + ',</p>' +
        '<p>Cảm ơn bạn đã đăng ký workshop <b>Dùng Claude dựng giao diện, web, app và tự động hoá công việc với AI</b>.</p>' +
        '<p><b>Thời gian:</b> ' + CONFIG.WORKSHOP_TIME + '<br><b>Link tham gia:</b> <a href="' + link + '">' + link + '</a></p>' +
        '<p>Bạn nhớ vào sớm 5 phút, chuẩn bị sẵn tài khoản Claude (bản miễn phí là đủ).</p>' +
        '<p>Hẹn gặp bạn!<br>Trần Văn Thuần — AIX</p>',
    });
    sh.getRange(i + 2, COL.LINK_SENT).setValue(true);
    sent++;
  });
  ui.alert('Đã gửi ' + sent + ' email. Quota còn lại hôm nay: ' + MailApp.getRemainingDailyQuota());
}

function escapeHtml_(s) {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
}
