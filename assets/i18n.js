/* 総合展2027 画面の文字（日本語・英語・中国語・韓国語。要件 H-7）
   日本語以外は AI が訳したもの。GitHub の画面と GAS の画面の両方がこのファイルを読む。 */
(function () {
  var D = {
    ja: {
      langName: '日本語', appName: '総合展2027', dates: '6月23日（水）・24日（木）グランメッセ熊本',
      loading: '読み込んでいます…', noData: 'データを取れませんでした。しばらくしてから開き直してください。',
      consentTitle: 'ご利用の前に',
      consentTemp: '【仮の文】この同意文は仮のものです。正式な文に差し替えます。',
      consentBody: 'このアプリでは、ご相談やメモの内容をAIで処理し、記録します。記録は総合展の運営と、担当の営業からのご案内に使います。お名前や取引先名は入れなくて大丈夫です。',
      agree: '同意する', privacyLink: '個人情報とAIの利用について', close: '閉じる',
      sales: '担当営業', recTitle: 'あなたへのおすすめ', recCommon: '共通', recNone: 'おすすめは、まだありません。',
      recError: 'おすすめを取れませんでした。しばらくしてから開き直してください。',
      booth: 'ブース', checked: '確認済み',
      ask: '相談する', seminars: 'セミナー・実演', memo: 'メモを残す', memos: 'メモの一覧', search: 'ブースを探す', map: '地図', survey: '帰りのアンケート',
      qrPrompt: '入場証のQRを読めば、セミナー・実演の予約と知らせも使えます。', qrButton: '入場証のQRを読む',
      notFound: '入場証の情報をまだ確かめられませんでした。このままでも使えます（予約と知らせは、あとで使えるようになります）。',
      passExpired: '入口を通ってから時間がたちました。もう一度、入口から入ってください。',
      staffTitle: '営業の入口', staffLabel: '営業', staffGroup: '丸菱グループの社員の方', staffGroupNote: '会社の Google アカウントで入ります', staffGroupBtn: '丸菱グループ社員はこちら',
      overseasTitle: '海外の社員の方', overseasNote: '国と会社名を登録して入ります', overseasBtn: '海外社員はこちら',
      regTitle: '海外社員の登録', country: '国', company: '会社名', register: '登録する', regNote: '登録すると、12時間使えます。', required: '国と会社名を入れてください。',
      countryEx: '例：台湾', companyEx: '例：〇〇有限公司',
      loginOK: '確かめました。', next: '進む',
      loginNG: 'このアカウントでは入れません。海外社員の方は『海外社員はこちら』から入ってください',
      loginNGReception: 'このアカウントでは受付モードを開けません。',
      notSignedIn: 'Google のログインを確かめられませんでした。会社の Google アカウントでログインしてから、もう一度開いてください。',
      backToEntry: '入口へ戻る',
      qrTitle: '入場証のQRを読む', qrGuide: '入場証のQRを、枠の中に写してください', qrFail: '読み取れませんでした。もう一度写してください', camError: 'カメラを使えません。ブラウザのカメラの許可を確かめてください。', back: 'もどる',
      receptionTitle: '受付', receptionLabel: '受付', receptionOpening: '受付モードを開いています…', receptionLogin: '会社の Google アカウントで確かめます', receptionNG: '受付モードを開けませんでした。もう一度開いてください。',
      rSearch: 'ブースを探す', rAsk: 'AIに聞く', rMap: '会場MAPを見る', customerLabel: 'お客様', retry: 'もう一度開く'
    },
    en: {
      langName: 'English', appName: 'Sogoten 2027', dates: 'June 23 (Wed) & 24 (Thu), Grand Messe Kumamoto',
      loading: 'Loading…', noData: 'Could not load the data. Please reopen the page in a while.',
      consentTitle: 'Before you start',
      consentTemp: '[Provisional text] This consent text is provisional and will be replaced with the official text.',
      consentBody: 'This app processes and records your questions and notes with AI. The records are used to run the exhibition and for follow-up from your Marubishi sales representative. You do not need to enter your name or company name.',
      agree: 'I agree', privacyLink: 'About personal information and AI', close: 'Close',
      sales: 'Your sales representative', recTitle: 'Recommended for you', recCommon: 'For everyone', recNone: 'No recommendations yet.',
      recError: 'Could not load recommendations. Please reopen the page in a while.',
      booth: 'Booth', checked: 'Verified',
      ask: 'Ask AI', seminars: 'Seminars & demos', memo: 'Take a note', memos: 'My notes', search: 'Find booths', map: 'Map', survey: 'Exit survey',
      qrPrompt: 'Scan your admission QR to also use seminar booking and notifications.', qrButton: 'Scan admission QR',
      notFound: 'We could not confirm your admission yet. You can still use the app (booking and notifications will be available later).',
      passExpired: 'Your entry has expired. Please enter again from the entrance page.',
      staffTitle: 'Staff entrance', staffLabel: 'Staff', staffGroup: 'Marubishi Group employees', staffGroupNote: 'Sign in with your company Google account', staffGroupBtn: 'Marubishi Group employees',
      overseasTitle: 'Overseas staff', overseasNote: 'Register your country and company to enter', overseasBtn: 'Overseas staff',
      regTitle: 'Overseas staff registration', country: 'Country', company: 'Company name', register: 'Register', regNote: 'After registering, you can use the app for 12 hours.', required: 'Please enter your country and company name.',
      countryEx: 'e.g. Taiwan', companyEx: 'e.g. ABC Co., Ltd.',
      loginOK: 'Confirmed.', next: 'Continue',
      loginNG: 'This account cannot be used. Overseas staff, please use "Overseas staff".',
      loginNGReception: 'This account cannot open reception mode.',
      notSignedIn: 'We could not confirm your Google sign-in. Please sign in with your company Google account and open this page again.',
      backToEntry: 'Back to entrance',
      qrTitle: 'Scan admission QR', qrGuide: 'Fit your admission QR inside the frame', qrFail: 'Could not read it. Please try again.', camError: 'The camera is not available. Please check the camera permission in your browser.', back: 'Back',
      receptionTitle: 'Reception', receptionLabel: 'Reception', receptionOpening: 'Opening reception mode…', receptionLogin: 'Checking your company Google account', receptionNG: 'Could not open reception mode. Please open it again.',
      rSearch: 'Find booths', rAsk: 'Ask AI', rMap: 'Venue map', customerLabel: 'Visitors', retry: 'Open again'
    },
    zh: {
      langName: '中文', appName: '综合展2027', dates: '6月23日（周三）・24日（周四）熊本Grand Messe',
      loading: '正在加载…', noData: '无法获取数据。请稍后重新打开。',
      consentTitle: '使用前须知',
      consentTemp: '【暂定文本】本同意书为暂定文本，之后将替换为正式文本。',
      consentBody: '本应用会使用AI处理并记录您的咨询和备忘内容。记录将用于展会运营以及负责您的营业人员的后续联系。无需输入姓名或公司名称。',
      agree: '同意', privacyLink: '关于个人信息与AI的使用', close: '关闭',
      sales: '负责营业人员', recTitle: '为您推荐', recCommon: '通用', recNone: '暂无推荐。',
      recError: '无法获取推荐内容。请稍后重新打开。',
      booth: '展位', checked: '已确认',
      ask: '咨询', seminars: '讲座・演示', memo: '记备忘', memos: '备忘一览', search: '查找展位', map: '地图', survey: '离场问卷',
      qrPrompt: '读取入场证二维码后，还可以使用讲座・演示的预约和通知。', qrButton: '读取入场证二维码',
      notFound: '暂时无法确认您的入场证信息。您仍可继续使用（预约和通知稍后可用）。',
      passExpired: '入场已超过有效时间。请从入口重新进入。',
      staffTitle: '员工入口', staffLabel: '员工', staffGroup: '丸菱集团员工', staffGroupNote: '使用公司 Google 账号登录', staffGroupBtn: '丸菱集团员工请点此',
      overseasTitle: '海外员工', overseasNote: '登记国家和公司名称后进入', overseasBtn: '海外员工请点此',
      regTitle: '海外员工登记', country: '国家', company: '公司名称', register: '登记', regNote: '登记后可使用12小时。', required: '请输入国家和公司名称。',
      countryEx: '例：台湾', companyEx: '例：〇〇有限公司',
      loginOK: '已确认。', next: '继续',
      loginNG: '此账号无法进入。海外员工请从“海外员工请点此”进入。',
      loginNGReception: '此账号无法打开前台模式。',
      notSignedIn: '无法确认 Google 登录。请使用公司 Google 账号登录后重新打开。',
      backToEntry: '返回入口',
      qrTitle: '读取入场证二维码', qrGuide: '请将入场证二维码对准框内', qrFail: '无法读取。请重新对准。', camError: '无法使用相机。请检查浏览器的相机权限。', back: '返回',
      receptionTitle: '前台', receptionLabel: '前台', receptionOpening: '正在打开前台模式…', receptionLogin: '正在确认公司 Google 账号', receptionNG: '无法打开前台模式。请重新打开。',
      rSearch: '查找展位', rAsk: '问AI', rMap: '查看会场地图', customerLabel: '来宾', retry: '重新打开'
    },
    ko: {
      langName: '한국어', appName: '종합전2027', dates: '6월 23일(수)・24일(목) 그랑메세 구마모토',
      loading: '불러오는 중…', noData: '데이터를 가져오지 못했습니다. 잠시 후 다시 열어 주세요.',
      consentTitle: '이용 전 안내',
      consentTemp: '【임시 문안】이 동의 문안은 임시 문안이며, 정식 문안으로 교체됩니다.',
      consentBody: '이 앱은 상담 및 메모 내용을 AI로 처리하고 기록합니다. 기록은 전시회 운영과 담당 영업 사원의 안내에 사용됩니다. 이름이나 거래처명은 입력하지 않으셔도 됩니다.',
      agree: '동의합니다', privacyLink: '개인정보와 AI 이용에 대하여', close: '닫기',
      sales: '담당 영업', recTitle: '추천', recCommon: '공통', recNone: '아직 추천이 없습니다.',
      recError: '추천을 가져오지 못했습니다. 잠시 후 다시 열어 주세요.',
      booth: '부스', checked: '확인 완료',
      ask: '상담하기', seminars: '세미나・실연', memo: '메모 남기기', memos: '메모 목록', search: '부스 찾기', map: '지도', survey: '퇴장 설문',
      qrPrompt: '입장증 QR을 읽으면 세미나・실연 예약과 알림도 이용할 수 있습니다.', qrButton: '입장증 QR 읽기',
      notFound: '입장증 정보를 아직 확인하지 못했습니다. 그대로 이용하실 수 있습니다(예약과 알림은 나중에 이용 가능합니다).',
      passExpired: '입장 후 시간이 지났습니다. 입구에서 다시 들어와 주세요.',
      staffTitle: '직원 입구', staffLabel: '직원', staffGroup: '마루비시 그룹 직원', staffGroupNote: '회사 Google 계정으로 들어갑니다', staffGroupBtn: '마루비시 그룹 직원은 여기',
      overseasTitle: '해외 직원', overseasNote: '국가와 회사명을 등록하고 들어갑니다', overseasBtn: '해외 직원은 여기',
      regTitle: '해외 직원 등록', country: '국가', company: '회사명', register: '등록하기', regNote: '등록하면 12시간 동안 이용할 수 있습니다.', required: '국가와 회사명을 입력해 주세요.',
      countryEx: '예: 대만', companyEx: '예: 〇〇 유한공사',
      loginOK: '확인했습니다.', next: '계속',
      loginNG: '이 계정으로는 들어갈 수 없습니다. 해외 직원은 "해외 직원은 여기"에서 들어와 주세요.',
      loginNGReception: '이 계정으로는 접수 모드를 열 수 없습니다.',
      notSignedIn: 'Google 로그인을 확인하지 못했습니다. 회사 Google 계정으로 로그인한 뒤 다시 열어 주세요.',
      backToEntry: '입구로 돌아가기',
      qrTitle: '입장증 QR 읽기', qrGuide: '입장증 QR을 틀 안에 맞춰 주세요', qrFail: '읽지 못했습니다. 다시 맞춰 주세요.', camError: '카메라를 사용할 수 없습니다. 브라우저의 카메라 권한을 확인해 주세요.', back: '뒤로',
      receptionTitle: '접수', receptionLabel: '접수', receptionOpening: '접수 모드를 여는 중…', receptionLogin: '회사 Google 계정을 확인합니다', receptionNG: '접수 모드를 열지 못했습니다. 다시 열어 주세요.',
      rSearch: '부스 찾기', rAsk: 'AI에게 묻기', rMap: '회장 지도 보기', customerLabel: '고객', retry: '다시 열기'
    }
  };
  var CODES = ['ja', 'en', 'zh', 'ko'];
  function norm(code) { return CODES.indexOf(code) >= 0 ? code : 'ja'; }
  window.I18N = {
    codes: CODES,
    norm: norm,
    t: function (lang, key) { var d = D[norm(lang)]; return (d && d[key]) || D.ja[key] || key; },
    /** 端末の言葉から最初の言葉を決める */
    guess: function () {
      var n = (navigator.language || 'ja').toLowerCase();
      if (n.indexOf('zh') === 0) return 'zh';
      if (n.indexOf('ko') === 0) return 'ko';
      if (n.indexOf('ja') === 0) return 'ja';
      return 'en';
    },
    /** data-t="key" の付いた要素の文字を入れ替える */
    apply: function (lang, root) {
      (root || document).querySelectorAll('[data-t]').forEach(function (el) { el.textContent = window.I18N.t(lang, el.getAttribute('data-t')); });
      (root || document).querySelectorAll('[data-tp]').forEach(function (el) { el.setAttribute('placeholder', window.I18N.t(lang, el.getAttribute('data-tp'))); });
      document.documentElement.lang = norm(lang) === 'zh' ? 'zh-Hans' : norm(lang);
    },
    /** 言葉の切り替え（C5）の選択肢を作る */
    fillSelect: function (sel, lang) {
      sel.innerHTML = '';
      CODES.forEach(function (c) { var o = document.createElement('option'); o.value = c; o.textContent = D[c].langName; if (c === norm(lang)) o.selected = true; sel.appendChild(o); });
    }
  };
})();
