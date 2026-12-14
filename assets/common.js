/* 総合展2027 GitHub の画面の共通の処理 */
(function () {
  var LANG_KEY = 'sogoten2027_lang';
  var SID_KEY = 'sogoten2027_sid';
  var cfg = window.APP_CONFIG || {};

  function params() { return new URLSearchParams(location.search); }
  function hashParams() { return new URLSearchParams(location.hash.replace(/^#/, '')); }

  function getLang() {
    var p = params().get('lang') || hashParams().get('lang');
    if (p && I18N.codes.indexOf(p) >= 0) { try { localStorage.setItem(LANG_KEY, p); } catch (e) {} return p; }
    var s = null;
    try { s = localStorage.getItem(LANG_KEY); } catch (e) {}
    return s && I18N.codes.indexOf(s) >= 0 ? s : I18N.guess();
  }

  /** セッションID：アプリがはじめて開いたときに作ってその端末に残す番号（仕様書 4-1） */
  function getSid() {
    var s = null;
    try { s = localStorage.getItem(SID_KEY); } catch (e) {}
    if (!s) {
      var a = new Uint8Array(12);
      (window.crypto || window.msCrypto).getRandomValues(a);
      s = 'S-' + Array.prototype.map.call(a, function (b) { return ('0' + b.toString(16)).slice(-2); }).join('');
      try { localStorage.setItem(SID_KEY, s); } catch (e) {}
    }
    return s;
  }

  function configured() { return /^https:\/\/script\.google\.com\//.test(cfg.publicExec || '') && /^https:\/\/script\.google\.com\//.test(cfg.staffExec || ''); }

  /** GAS の受け口に送る（text/plain で送り、余計な確かめの通信を起こさない） */
  function post(body) {
    return fetch(cfg.publicExec, { method: 'POST', body: JSON.stringify(body), redirect: 'follow' })
      .then(function (r) { if (!r.ok) throw new Error('http ' + r.status); return r.json(); });
  }

  /** 言葉の切り替え（C5）。選ぶと A23 で覚えておく（入場証の番号がない人は端末だけ） */
  function setupLangSelect(sel, lang, onChange, id) {
    I18N.fillSelect(sel, lang);
    sel.addEventListener('change', function () {
      var v = sel.value;
      try { localStorage.setItem(LANG_KEY, v); } catch (e) {}
      if (configured()) post({ action: 'lang', id: id || '', lang: v }).catch(function () {});
      onChange(v);
    });
  }

  function homeUrl(lang, who) {
    var q = 'page=home&lang=' + encodeURIComponent(lang);
    if (who.id) q += '&id=' + encodeURIComponent(who.id);
    if (who.sid) q += '&ses=' + encodeURIComponent(who.sid); // GAS は sid という名前を受け付けないため ses にする
    if (who.pass) q += '&pass=' + encodeURIComponent(who.pass);
    return cfg.publicExec + '?' + q;
  }

  /** 試験のときだけ使えるリセット（要件 Z-9） */
  function maybeReset() {
    if (cfg.testMode && params().get('reset') === '1') {
      try { localStorage.clear(); sessionStorage.clear(); } catch (e) {}
      return true;
    }
    return false;
  }

  window.App = { cfg: cfg, params: params, hashParams: hashParams, getLang: getLang, getSid: getSid, configured: configured, post: post, setupLangSelect: setupLangSelect, homeUrl: homeUrl, maybeReset: maybeReset };
})();
