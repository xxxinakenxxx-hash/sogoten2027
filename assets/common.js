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
    if (who.consented) q += '&c=1'; // 入口の画面で同意した（GAS のはじめの画面が、同意を A02 で書く）
    if (who.from) q += '&from=' + encodeURIComponent(who.from); // qr：入場証を読んだ直後（業態の確認を出す）
    if (who.usage) q += '&usage=' + encodeURIComponent(who.usage); // QRが読めない人が選んだ利用区分
    return cfg.publicExec + '?' + q;
  }

  /* お客様の入口（2026年と同じ流れ）。同意はこの端末に、入場証の番号か選んだ利用区分はこのタブに残す（2026年と同じ残し方） */
  var CONSENT_KEY = 'sogoten2027_consent';
  var ENTRY_KEY = 'sogoten2027_entry';
  function hasConsent() { try { return localStorage.getItem(CONSENT_KEY) === '1'; } catch (e) { return false; } }
  function setConsent() { try { localStorage.setItem(CONSENT_KEY, '1'); } catch (e) {} }
  function getEntry() { try { var v = JSON.parse(sessionStorage.getItem(ENTRY_KEY) || 'null'); return v && (v.id || v.usage) ? v : null; } catch (e) { return null; } }
  function setEntry(v) { try { sessionStorage.setItem(ENTRY_KEY, JSON.stringify(v)); } catch (e) {} }
  function entryWho(v) { return { id: v.id || '', usage: v.usage || '', sid: getSid(), consented: true }; }

  /** 試験のときだけ使えるリセット（要件 Z-9） */
  function maybeReset() {
    if (cfg.testMode && params().get('reset') === '1') {
      try { localStorage.clear(); sessionStorage.clear(); } catch (e) {}
      return true;
    }
    return false;
  }

  window.App = { cfg: cfg, params: params, hashParams: hashParams, getLang: getLang, getSid: getSid, configured: configured, post: post, setupLangSelect: setupLangSelect, homeUrl: homeUrl, maybeReset: maybeReset,
    hasConsent: hasConsent, setConsent: setConsent, getEntry: getEntry, setEntry: setEntry, entryWho: entryWho };
})();
