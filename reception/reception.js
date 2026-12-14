/* 受付の通行証の置き場所。タブを閉じると消える置き場（sessionStorage）に入れる。 */
(function () {
  var KEY = 'sogoten2027_reception_pass';
  function expiry(pass) {
    try {
      var body = pass.split('.')[0].replace(/-/g, '+').replace(/_/g, '/');
      while (body.length % 4) body += '=';
      return JSON.parse(atob(body)).e || 0;
    } catch (e) { return 0; }
  }
  window.Reception = {
    save: function (p) { try { sessionStorage.setItem(KEY, p); } catch (e) {} },
    clear: function () { try { sessionStorage.removeItem(KEY); } catch (e) {} },
    /** 期限の切れていない通行証だけを返す（判子の確かめは GAS が行う） */
    load: function () {
      var p = null;
      try { p = sessionStorage.getItem(KEY); } catch (e) {}
      if (!p) return '';
      if (expiry(p) < Date.now()) { this.clear(); return ''; }
      return p;
    }
  };
})();
