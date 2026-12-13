/**
 * STUDY ROOM device sync backend.
 * Deploy as a web app: Execute as "Me", access "Anyone".
 * The 10-character sync code is the shared secret.
 */
function doGet(e) {
  var p = (e && e.parameter) || {};
  var callback = String(p.callback || '');
  if (!/^[A-Za-z_$][0-9A-Za-z_$]{0,79}$/.test(callback)) {
    return ContentService.createTextOutput('Invalid callback').setMimeType(ContentService.MimeType.TEXT);
  }
  var code = String(p.code || '').toUpperCase();
  if (!/^[A-HJ-NP-Z2-9]{10}$/.test(code)) {
    return respond(callback, { ok: false, error: '同期コードが正しくありません。' });
  }

  var props = PropertiesService.getScriptProperties();
  var key = 'studyroom_' + code;
  var action = String(p.action || '');
  var result;

  if (action === 'save') {
    var incoming = Math.max(0, Math.floor(Number(p.totalSeconds) || 0));
    var lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      var current = Math.max(0, Math.floor(Number(props.getProperty(key)) || 0));
      var merged = Math.max(current, incoming);
      props.setProperty(key, String(merged));
      result = { ok: true, totalSeconds: merged };
    } finally {
      lock.releaseLock();
    }
  } else if (action === 'load') {
    var stored = props.getProperty(key);
    result = stored === null
      ? { ok: false, error: 'この同期コードはまだ発行されていません。' }
      : { ok: true, totalSeconds: Math.max(0, Number(stored) || 0) };
  } else {
    result = { ok: false, error: '不明な操作です。' };
  }
  return respond(callback, result);
}

function respond(callback, value) {
  return ContentService
    .createTextOutput(callback + '(' + JSON.stringify(value) + ');')
    .setMimeType(ContentService.MimeType.JAVASCRIPT);
}
