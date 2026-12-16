/* 総合展2027 工程6の画面の共通の部品。GitHub の画面と、GAS の中のメモの一覧（G5-2）の両方が読む。 */
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var lang = 'ja';
  function t(k) { return I18N.t(lang, k); }
  function esc(s) { return String(s === undefined || s === null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  var FACE = '<svg class="av" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="32" fill="#ffe9d6"/><circle cx="32" cy="38" r="20" fill="#ffd9b8"/><path d="M14 30c0-10 8-16 18-16s18 6 18 16c-6 2-30 2-36 0z" fill="#fff"/><circle cx="22" cy="18" r="6" fill="#fff"/><circle cx="32" cy="14" r="7" fill="#fff"/><circle cx="42" cy="18" r="6" fill="#fff"/><circle cx="25" cy="39" r="2.6" fill="#3a2a22"/><circle cx="39" cy="39" r="2.6" fill="#3a2a22"/><circle cx="21" cy="45" r="3.4" fill="#ff9fae" opacity=".7"/><circle cx="43" cy="45" r="3.4" fill="#ff9fae" opacity=".7"/><path d="M28 46c2.5 2.5 5.5 2.5 8 0" stroke="#3a2a22" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>';

  /* ---------- だれが見ているか・行き先 ---------- */
  var who = null;
  function readWho() {
    var p = App.params(), h = App.hashParams();
    who = { id: h.get('id') || '', sid: h.get('ses') || '', pass: h.get('pass') || '', mode: p.get('mode') === 'reception' ? 'reception' : '', desk: p.get('from') === 'desk' };
    if (who.mode && !who.pass && window.Reception) who.pass = Reception.load();
    if (who.desk) who.id = who.sid = who.pass = who.mode = '';
    else if (!who.pass && !who.sid) who.sid = App.getSid();
    who.kind = who.desk ? 'desk' : who.mode ? 'reception' : who.pass ? 'staff' : 'guest';
    return who;
  }
  function whoHash() {
    if (who.desk) return '';
    if (who.pass) return '#pass=' + encodeURIComponent(who.pass);
    return '#' + (who.id ? 'id=' + encodeURIComponent(who.id) + '&' : '') + 'ses=' + encodeURIComponent(who.sid);
  }
  /** 工程6の画面・セミナーの一覧への行き先 */
  function url(page, q) {
    var s = '../' + page + '/?lang=' + lang + (who.desk ? '&from=desk' : who.mode ? '&mode=reception' : '');
    Object.keys(q || {}).forEach(function (k) { s += '&' + k + '=' + encodeURIComponent(q[k]); });
    return s + whoHash();
  }
  function memosUrl() { return App.homeUrl(lang, who).replace('page=home', 'page=memos'); }
  function home() { return who.desk ? '../desk/?lang=' + lang : who.mode ? '../reception/home.html?lang=' + lang : App.homeUrl(lang, who); }
  function post(body) {
    body.id = who.id; body.ses = who.sid; body.pass = who.pass; body.mode = who.mode; body.screen = who.desk ? 'desk' : ''; body.lang = lang;
    return App.post(body);
  }
  function rid() { var a = new Uint8Array(16); crypto.getRandomValues(a); return 'r-' + Array.prototype.map.call(a, function (b) { return ('0' + b.toString(16)).slice(-2); }).join(''); }

  /* ---------- 画面のはじまり（GitHub の画面だけ） ---------- */
  /** o: { title: 言葉の表の名前, draw: 描く, lang: 言葉を変えたとき, back: この画面の中で戻るなら true を返す } */
  function start(o) {
    readWho();
    lang = App.getLang();
    document.body.className = { guest: '', staff: 'theme-navy', reception: 'theme-green', desk: 'theme-orange' }[who.kind];
    $('top').innerHTML = '<button class="bk" id="back" type="button">‹</button>' + FACE + '<span class="nm"><span id="ttl"></span> <span class="who hidden" id="whoTag"></span></span><select id="lang" aria-label="Language"></select>';
    function words() {
      I18N.apply(lang);
      $('ttl').textContent = t(o.title);
      document.title = '総合展2027 ' + t(o.title);
      $('back').setAttribute('aria-label', t('pBack'));
      var tag = { staff: 'staffLabel', reception: 'receptionLabel', desk: 'pDesk' }[who.kind];
      $('whoTag').textContent = tag ? t(tag) : ''; $('whoTag').classList.toggle('hidden', !tag);
    }
    App.setupLangSelect($('lang'), lang, function (l) {
      lang = l;
      var u = new URL(location.href); u.searchParams.set('lang', l);
      history.replaceState(history.state, '', u);
      words(); (o.lang || o.draw)();
    }, who.id);
    $('back').onclick = function () {
      if (o.back && o.back()) return;
      if (App.params().get('b') === 'memos') { location.href = memosUrl(); return; }
      if (history.length > 1 && document.referrer.indexOf(location.origin + '/') === 0) { history.back(); return; }
      location.href = home();
    };
    words();
    if (who.mode && !who.pass) { location.replace('../reception/'); return; }
    if (o.guestOnly && who.kind !== 'guest') { location.replace(home()); return; } // メモとアンケートはお客様だけ
    if (!App.configured()) { $('main').innerHTML = list(msg(t('noData'))); return; }
    o.draw();
    if (o.begin) o.begin();
  }

  /* ---------- 小さな部品 ---------- */
  function list(h) { return '<div class="list"><div class="in">' + h + '</div></div>'; }
  function say(s) { return '<div class="l">' + FACE + '<div class="b">' + esc(s) + '</div></div>'; }
  function msg(s, c) { return '<div class="msg ' + (c || '') + '" role="status">' + esc(s) + '</div>'; }
  function safe() { return '<div class="safe">' + esc(t('safeNote')) + '</div>'; }
  function exRow(e, href) { return '<a class="ex" href="' + esc(href || url('booth', { ex: e.id })) + '"><span class="no">' + esc(e.booth) + '</span><span class="t">' + esc(e.name) + (e.checked ? ' <span class="ok">✓ ' + esc(t('checked')) + '</span>' : '') + '</span><span class="ar">›</span></a>'; }
  function trial(rows) { return rows.some(function (e) { return /^2026-/.test(e.id); }) ? '<div class="sub" style="text-align:center;margin-top:8px">' + esc(t('askTrialNote')) + '</div>' : ''; }
  function errText(res, stop) { return t(res && res.error === 'pass' ? 'passExpired' : res && res.error === 'busy' ? 'askBusy' : stop || 'pFail'); }

  /* ---------- 入力欄（横いっぱい・5行）と、右上の角のマイク（C1・C2、V-1〜V-8） ---------- */
  function writeBox(o) {
    return '<div class="write"><div class="wbox"><textarea id="' + o.id + '" rows="5" maxlength="' + (o.max || 1000) + '" aria-label="' + esc(o.ph) + '" placeholder="' + esc(o.ph) + '"></textarea><button type="button" class="mic" id="' + o.id + 'Mic">🎤</button></div><div class="st" id="' + o.id + 'St" role="status"></div><button type="button" class="go" id="' + o.id + 'Go">' + esc(o.go) + '</button></div>';
  }
  var VOICE = { ja: 'ja-JP', en: 'en-US', zh: 'zh-CN', ko: 'ko-KR' };
  var live = null;
  function stopVoice() { if (live) live(); }
  /** o: { id, draft?: 端末に一時保存する名前, go: ボタンを押したとき } */
  function bindWrite(o) {
    stopVoice();
    var box = $(o.id), mic = $(o.id + 'Mic'), st = $(o.id + 'St'), SR = window.SpeechRecognition || window.webkitSpeechRecognition, rec = null, on = false;
    function show(k) { st.textContent = t(k); }
    function look() { mic.classList.toggle('on', on); mic.textContent = on ? '■ ' + t('pStop') : '🎤'; mic.setAttribute('aria-label', t(on ? 'pStop' : 'talk')); }
    function end() { on = false; live = null; if (rec) { rec.onresult = rec.onend = rec.onerror = null; try { rec.stop(); } catch (e) {} rec = null; } look(); }
    function keep() { if (o.draft) { try { if (box.value) localStorage.setItem(o.draft, box.value); else localStorage.removeItem(o.draft); } catch (e) {} } }
    look();
    if (!SR) { mic.disabled = true; show('noVoice'); } else show('pIdle');
    if (o.draft && !box.value) { try { box.value = localStorage.getItem(o.draft) || ''; } catch (e) {} }
    box.addEventListener('input', keep);
    mic.onclick = function () {
      if (on) { end(); show('pIdle'); return; }
      var said = '';
      rec = new SR(); rec.lang = VOICE[lang]; rec.interimResults = false; rec.continuous = true;
      rec.onresult = function (ev) { // 確定した言葉だけを足す（V-3）
        var all = '';
        for (var i = 0; i < ev.results.length; i++) if (ev.results[i].isFinal) {
          var s = ev.results[i][0].transcript;
          all = all && s.indexOf(all) === 0 ? s : all + s; // 前の言葉を含めて返す端末では、二重に足さない
        }
        var add = all.indexOf(said) === 0 ? all.slice(said.length) : all;
        said = all;
        if (add) { box.value = (box.value + add).slice(0, Number(box.maxLength)); keep(); }
      };
      rec.onerror = function (ev) { if (ev.error === 'aborted') return; end(); show(ev.error === 'not-allowed' || ev.error === 'service-not-allowed' ? 'pMicDenied' : ev.error === 'no-speech' ? 'pNoSpeech' : 'pMicErr'); };
      rec.onend = function () { end(); show('pIdle'); };
      try { rec.start(); } catch (e) { end(); show('pMicErr'); return; }
      on = true; live = end; look(); show('pListening');
    };
    $(o.id + 'Go').onclick = function () {
      end();
      var v = box.value.trim();
      if (!v) { show('pEmpty'); box.focus(); return; }
      o.go(v);
    };
    return { show: function (s) { st.textContent = s; }, clear: function () { box.value = ''; keep(); }, busy: function (b) { $(o.id + 'Go').disabled = b; box.readOnly = b; if (SR) mic.disabled = b; } };
  }

  /* ---------- 重ねて出す画面 ---------- */
  function close() { stopVoice(); $('pop').innerHTML = ''; }
  function pop(text, yes, fn) {
    stopVoice();
    $('pop').innerHTML = '<div class="ov"><div class="bx" role="dialog"><div>' + esc(text) + '</div>' + (yes ? '<div class="row" style="margin-top:14px"><button type="button" class="bt" id="pNo">' + esc(t('pCancel')) + '</button><button type="button" class="bt p" id="pYes">' + esc(yes) + '</button></div>' : '<button type="button" class="go" id="pNo">' + esc(t('close')) + '</button>') + '</div></div>';
    $('pNo').onclick = close;
    if (yes) $('pYes').onclick = function () { close(); fn(); };
  }
  function sheet(title, h) {
    stopVoice();
    $('pop').innerHTML = '<div class="sheet"><div class="bx" role="dialog"><div class="row"><b style="flex:3;font-size:19px">' + esc(title) + '</b><button type="button" class="bt" id="pNo">' + esc(t('pCancel')) + '</button></div>' + h + '</div></div>';
    $('pNo').onclick = close;
  }
  /** 問い合わせ（A17）。o: { exhibitor?: {id,name,booth}, send: 送る（Promise を返す） }。連絡先は端末に残さない */
  function inquiry(o) {
    var e = o.exhibitor, id = rid();
    var f = function (k, i, need, type) { return '<label class="f">' + esc(t(k)) + '<i class="' + (need ? '' : 'n') + '">' + esc(t(need ? 'pMust' : 'pAny')) + '</i><input type="' + (type || 'text') + '" id="' + i + '" maxlength="' + (type ? 40 : 120) + '"></label>'; };
    sheet(t(e ? 'iTitle' : 'iOther'), (e ? '<div class="memo"><b>' + esc(e.booth + ' ' + e.name) + '</b></div>'
      : '<div class="hd">' + esc(t('iKind')) + '</div>' + ['organizer', 'notFound', 'app'].map(function (k) { return '<label class="ck"><input type="radio" name="iKind" value="' + k + '"><span>' + esc(t('iKind_' + k)) + '</span></label>'; }).join(''))
      + '<label class="f">' + esc(t('iText')) + '<i>' + esc(t('pMust')) + '</i><textarea id="iText" rows="5" maxlength="2000"></textarea></label>'
      + f('iCompany', 'iCompany', 1) + f('iName', 'iName', 1) + f('iPhone', 'iPhone', 1, 'tel') + f('iDept', 'iDept') + f('iPost', 'iPost')
      + '<label class="ck"><input type="checkbox" id="iAgree"><span>' + esc(t('iAgree')) + '</span></label><div class="st" id="iErr" role="status"></div><button type="button" class="go" id="iGo">' + esc(t('send')) + '</button>');
    $('iGo').onclick = function () {
      var v = function (i) { return $(i).value.trim(); };
      var kd = document.querySelector('input[name=iKind]:checked');
      var ng = !e && !kd ? 'iNeedKind' : !v('iText') ? 'iNeedText' : !v('iCompany') ? 'iNeedCompany' : !v('iName') ? 'iNeedName' : !v('iPhone') ? 'iNeedPhone' : !$('iAgree').checked ? 'iNeedAgree' : '';
      if (ng) { $('iErr').textContent = t(ng); return; }
      $('iErr').textContent = ''; $('iGo').disabled = true;
      var fail = function (res) { if ($('iGo')) { $('iGo').disabled = false; $('iErr').textContent = errText(res); } };
      o.send({ rid: id, kind: kd ? kd.value : '', exhibitor: e ? e.id : '', text: v('iText'), company: v('iCompany'), name: v('iName'), phone: v('iPhone'), dept: v('iDept'), title: v('iPost'), agree: true })
        .then(function (res) { if (res && res.ok) pop(t('iDone')); else fail(res); }, function () { fail(); });
    };
  }

  /* ---------- 会場図を描く ---------- */
  function sizeOf(map) { // ブースの印の大きさ。会場図のファイルに書いていなければ、となりとの間から決める
    var w = Infinity, h = Infinity, b = map.booths;
    b.forEach(function (p, i) { for (var j = i + 1; j < b.length; j++) { var q = b[j], dx = Math.abs(p.x - q.x), dy = Math.abs(p.y - q.y); if (dx && dy < dx / 3) w = Math.min(w, dx); if (dy && dx < dy / 3) h = Math.min(h, dy); } });
    if (w === Infinity) w = map.w / 6; if (h === Infinity) h = w;
    return { w: w * 0.8, h: Math.min(h, w) * 0.6 };
  }
  /** o: { view, hit: {type,id,booth}, route, start, id, href: ブースの行き先 } */
  function svg(map, o) {
    var d = sizeOf(map), s = Math.min(d.h / 34, d.w / 54) || 1, v = o.view, hit = o.hit || {}, h;
    h = '<svg ' + (o.id ? 'id="' + o.id + '" ' : '') + 'viewBox="' + [v.x, v.y, v.w, v.h].join(' ') + '" xmlns="http://www.w3.org/2000/svg"><rect width="' + map.w + '" height="' + map.h + '" fill="#faf7f4" stroke="#b9aca4" stroke-width="' + 2 * s + '"/>';
    if (map.image) h += '<image href="' + esc('../data/' + map.image) + '" width="' + map.w + '" height="' + map.h + '"/>';
    else map.aisles.forEach(function (a) { h += '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + a[2] + '" y2="' + a[3] + '" stroke="#ece1d8" stroke-width="' + 16 * s + '" stroke-linecap="round"/>'; });
    if (o.route && o.route.length) h += '<polyline id="rt" points="' + o.route.join(' ') + '" fill="none" stroke="#1769c2" stroke-width="' + 6 * s + '" stroke-linejoin="round" stroke-linecap="round"/>';
    var pin = null;
    map.booths.forEach(function (b) {
      var on = hit.type === 'booth' && hit.booth === b.no, w = b.w || d.w, hh = b.h || d.h, fs = Math.min(hh * 0.5, w / 3.2);
      if (on) pin = { x: b.x, y: b.y - hh / 2 };
      h += (o.href && b.exId ? '<a href="' + esc(o.href(b)) + '" data-no="' + esc(b.no) + '" draggable="false">' : '<g>') + '<rect x="' + (b.x - w / 2) + '" y="' + (b.y - hh / 2) + '" width="' + w + '" height="' + hh + '" rx="' + 7 * s + '" fill="' + (on ? 'var(--main)' : '#fff') + '" stroke="var(--main)" stroke-width="' + 2 * s + '"/><text x="' + b.x + '" y="' + (b.y + fs * 0.35) + '" text-anchor="middle" font-size="' + fs + '" font-weight="700" fill="' + (on ? '#fff' : 'var(--deep)') + '">' + esc(b.no) + '</text>' + (o.href && b.exId ? '</a>' : '</g>');
    });
    map.places.forEach(function (p) {
      var on = hit.type === 'place' && hit.id === p.id, fs = 13 * s, w = (p.name.replace(/[ -~]/g, '').length + p.name.replace(/[^ -~]/g, '').length * 0.6 + 1.6) * fs;
      if (on) pin = { x: p.x, y: p.y - fs };
      h += '<g data-place="' + esc(p.id) + '"><rect x="' + (p.x - w / 2) + '" y="' + (p.y - fs) + '" width="' + w + '" height="' + fs * 2 + '" rx="' + fs + '" fill="' + (on ? '#8a4b00' : '#fff4d6') + '" stroke="#8a4b00" stroke-width="' + s + '"/><text x="' + p.x + '" y="' + (p.y + fs * 0.36) + '" text-anchor="middle" font-size="' + fs + '" font-weight="700" fill="' + (on ? '#fff' : '#6b4b00') + '">' + esc(p.name) + '</text></g>';
    });
    if (o.start) h += '<circle id="now" cx="' + (o.start.x + d.w / 2) + '" cy="' + (o.start.y - d.h / 2) + '" r="' + 11 * s + '" fill="#1769c2" stroke="#fff" stroke-width="' + 3 * s + '"/>';
    if (pin) { var r = 10 * s; h += '<path id="pin" d="M' + pin.x + ' ' + pin.y + 'l' + -r + ' ' + -1.7 * r + 'a' + 1.16 * r + ' ' + 1.16 * r + ' 0 1 1 ' + 2 * r + ' 0z" fill="#e02020" stroke="#fff" stroke-width="' + 1.5 * s + '" pointer-events="none"/>'; }
    return h + '</svg>';
  }
  /** ブースのカードに出す、印のまわりだけの小さな会場図 */
  function smallMap(map, booth) {
    var b = map.booths.filter(function (x) { return x.no === booth; })[0];
    if (!b) return '';
    var d = sizeOf(map), w = Math.min(map.w, Math.max(b.w || 0, d.w) * 5), h = w * 0.55;
    return '<div class="small">' + svg(map, { view: { x: b.x - w / 2, y: b.y - h / 2, w: w, h: h }, hit: { type: 'booth', booth: booth } }) + '</div>';
  }

  window.Parts = { $: $, t: t, esc: esc, FACE: FACE, who: function () { return who; }, lang: function () { return lang; }, setLang: function (l) { lang = I18N.norm(l); }, start: start, url: url, memosUrl: memosUrl, home: home, post: post, rid: rid, list: list, say: say, msg: msg, safe: safe, exRow: exRow, trial: trial, errText: errText, writeBox: writeBox, bindWrite: bindWrite, stopVoice: stopVoice, pop: pop, sheet: sheet, close: close, inquiry: inquiry, svg: svg, sizeOf: sizeOf, smallMap: smallMap };
})();
