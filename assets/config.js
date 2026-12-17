/* 総合展2027 GitHub の画面の設定。
   会期の前に sogoten.jp に切り替えるときも、GAS の公開の住所は変わらない。 */
window.APP_CONFIG = {
  // GAS の公開①（お客様・営業の画面と受け口。だれでも開ける）。会社のドメインを指定した住所にする理由は、下の公開②と同じ
  publicExec: 'https://script.google.com/a/macros/marubishi-group.co.jp/s/AKfycbx876coQwV_DGfC6zR2Gz5yxmVQhwvxPa_nTuO0uiBXX6zI9PRk-PFg4SPb-UblUkU/exec',
  // GAS の公開②（丸菱グループ社員のログインを確かめる。社内の人だけ）
  // 会社のドメインを指定した住所にする（Chrome に複数の Google アカウントがあっても、会社のアカウントで開くため）
  staffExec: 'https://script.google.com/a/macros/marubishi-group.co.jp/s/AKfycbwz99u0krnU1tQHp_xLKzliVhAHkhCfzswZbf8JSSTz3HkbwufJcS_5YBWaUG428cs/exec',
  // 試験のときだけ使えるリセット（?reset=1）。本番の前に false にする（要件 Z-9）
  testMode: true
};
