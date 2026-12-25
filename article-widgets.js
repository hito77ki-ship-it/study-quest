(function(){
'use strict';

function insertBeforeFooterOrAppendToBody(element){
  const footer = document.querySelector('footer');
  if(footer) footer.insertAdjacentElement('beforebegin', element);
  else document.body.appendChild(element);
}

const ARTICLES = {
  'ai-shiwake-kikikata.html': {label:'AI活用・時短術', title:'Claude/ChatGPTで簿記の仕訳が一瞬でわかる「聞き方」のコツ'},
  'boki.html':           {label:'簿記3級・2級',    title:'日商簿記3級・2級の独学勉強法と合格スケジュール', thumb:'images/study-quest-boki-category.webp'},
  'boki2.html':          {label:"簿記2級", title:"簿記2級の独学計画｜2026・2027年度の範囲と学習時間を自分で組む", thumb:"images/boki2-roadmap-checked.svg?v=20261103", dialogue:false},
  'boki2-progress.html': {label:"簿記2級", title:"簿記2級の読了チェック｜33記事の保存と習熟度を分ける記録例", thumb:"images/boki2-progress-map.svg?v=20261102", dialogue:false},
  'boki2-kessan.html':   {label:"簿記2級", title:"簿記2級の決算整理｜仕訳・利益・貸借対照表を同じ数値例で検算", thumb:"images/boki2-kessan-map.svg?v=20261102", dialogue:false},
  'boki-kessansho-analysis.html': {label:'会計・実務', title:'簿記2級・1級を財務諸表分析に活かす｜決算書の見る順番', thumb:'images/boki-kessansho-analysis-map.svg'},
  'boki2-shohin-baibai.html': {label:"簿記2級", title:"簿記2級の商品売買｜数量不足・正味売却価額・表示を自作例で確認", thumb:"images/boki2-inventory-checked.svg?v=20261103", dialogue:false},
  'boki2-junshisan.html': {label:"簿記2級", title:"純資産と剰余金配当｜準備金・自己株式・現金の動きを自作例で確認", thumb:"images/boki2-junshisan-map.svg?v=20261102", dialogue:false},
  'boki2-hojinzei-shohizei.html': {label:"簿記2級", title:"法人税等・消費税の仕訳｜中間納付・還付・税抜方式を例題で確認", thumb:"images/boki2-tax-puzzle-map.svg?v=20261102", dialogue:false},
  'boki2-software.html': {label:"簿記2級", title:"簿記2級のソフトウェア｜資産計上・導入費用・使用開始を自作例で確認", thumb:"images/boki2-software-checked.svg?v=20261103", dialogue:false},
  'boki2-ginko-chosei.html': {label:"簿記2級", title:"銀行勘定調整表｜未渡小切手・未記帳・誤記の修正を自作例で確認", thumb:"images/boki2-ginko-chosei-map.svg?v=20261102", dialogue:false},
  'boki2-seizo-kansetsuhi.html': {label:"簿記2級", title:"簿記2級の製造間接費｜予定配賦と差異の符号を2例で検算", thumb:"images/boki2-overhead-checked.svg?v=20261103", dialogue:false},
  'boki2-bumonbetsu.html': {label:"簿記2級", title:"部門別原価計算｜直接配賦と相互配賦の分母・負担額を自作例で比較", thumb:"images/boki2-bumonbetsu-map.svg?v=20261102", dialogue:false},
  'boki2-seizo-genka-hokokusho.html': {label:"簿記2級", title:"簿記2級の製造原価報告書｜仕掛品・差異・売上原価を一続きで検算", thumb:"images/boki2-seizo-genka-hokokusho-map.svg?v=20261102", dialogue:false},
  'boki2-net-test.html': {label:"簿記2級", title:"簿記2級ネット試験の受験前チェック｜申込経路・休止期間・入力例", thumb:"images/boki2-net-test-map.svg?v=20261221", dialogue:false},
  'boki2-next-exam.html': {label:"簿記2級", title:"簿記2級の試験日程｜第175〜178回とネット試験の休止期間", thumb:"images/boki2-start-roadmap.svg?v=20261102", dialogue:false},
  'boki2-cbt-vs-paper.html': {label:"簿記2級", title:"簿記2級のネット試験と統一試験｜日程・入力・下書きで選ぶ判断例", thumb:"images/boki2-format-checked.svg?v=20261103", dialogue:false},
  'boki2-kogyo-enshu.html': {label:"簿記2級", title:"工業簿記の演習ロードマップ｜論点カードと換算量の自作診断例", thumb:"images/boki2-kogyo-enshu-map.svg?v=20261102", dialogue:false},
  'boki2-shogyo-enshu.html': {label:"簿記2級", title:"簿記2級の商業簿記演習｜失点を記録して復習を選ぶ自作ケース", thumb:"images/boki2-commercial-review.svg?v=20261103", dialogue:false},
  'boki2-oyoryoku-kabe.html': {label:"簿記2級", title:"簿記2級で仕訳から総合問題へ進む練習｜売掛金の残高を自作例で検算", thumb:"images/boki2-oyoryoku-kabe-map.svg?v=20261102", dialogue:false},
  'boki2-renketsu-suteru.html': {label:"簿記2級", title:"簿記2級の連結会計は捨てるべき？配点の決めつけを避ける復習判断", thumb:"images/boki2-renketsu-suteru-map.svg?v=20261102", dialogue:false},
  'boki2-moshi-honban.html': {label:"簿記2級", title:"簿記2級の模試と本番の点差｜比較条件と失点を分ける記録シート", thumb:"images/boki2-moshi-honban-map.svg?v=20261102", dialogue:false},
  'boki-careless-miss.html': {label:'簿記3級・2級',  title:'電卓の打ち間違い・桁ミスをなくす「ミス記録ノート」の作り方'},
  'boki-zasetsu-type.html':  {label:'簿記3級・2級',  title:'勉強が続かない挫折する人の4タイプ診断とタイプ別の乗り越え方'},
  'boki-benkyo-basho.html':  {label:'簿記3級・2級',  title:'簿記の勉強場所はどこがいい？場所別・できる勉強メニュー表', thumbnail:'images/article-thumbnails/boki-benkyo-basho.jpg'},
  'boki-note-sekkei.html':   {label:'簿記3級・2級',  title:'簿記のノートは何を書く？本番の筆記条件から逆算する3つの書く枠', thumbnail:'images/article-thumbnails/boki-note-sekkei.jpg', thumb:'images/study-quest-boki-category.webp'},
  'boki-net-id-check.html': {label:'簿記3級・2級', title:'簿記ネット試験の本人確認書類｜保険証は使える？当日に確認する5点'},
  'boki-net-test-mac-ipad.html': {label:'簿記3級・2級', title:'Mac・iPadで簿記を勉強している人へ。ネット試験前に埋めるべき「本番との差」3つ', thumbnail:'images/article-thumbnails/boki-net-test-mac-ipad.jpg', thumb:'images/study-quest-boki-category.webp'},
  'boki2-3kyu-fukushu.html': {label:"簿記2級", title:"簿記2級で3級を忘れていたら｜7分野の復習マップと自作チェック", thumb:"images/study-quest-boki-category.webp", dialogue:false, thumbnail:'images/article-thumbnails/boki2-3kyu-fukushu.jpg'},
  'boki3-tobashi-2kyu.html': {label:"簿記3級", title:"簿記3級を受けずに2級へ進む？受験資格と基礎の確認を分ける", thumb:"images/study-quest-boki-category.webp", dialogue:false},
  'boki1.html':          {label:'簿記1級',          title:'日商簿記1級の独学合格ガイド', thumb:'images/boki1-balance-map.svg'},
  'boki1-next-exam.html':{label:'簿記1級', title:"日商簿記1級の試験日程と学習ロードマップ｜申込・年度・演習の確認", thumb:'images/boki1-start-roadmap.svg?v=20261220', dialogue:false},
  'boki1-11month-strategy.html':{label:"簿記1級", title:"簿記1級の11月試験に間に合う？申込状況と演習から決める学習計画", thumb:'images/boki1-11month-strategy.svg?v=20261220', dialogue:false},
  'boki1-yobikou.html':  {label:"簿記1級", title:"簿記1級は予備校か独学か｜2027年向け講座の条件と予算の比べ方", thumb:"images/boki1-route-map.svg?v=20261102", dialogue:false},
  'boki1-akirameta-tatenaoshi.html': {label:"簿記1級", title:"簿記1級に落ちた後の立て直し｜得点と演習記録から作る再開シート", dialogue:false},
  'boki1-kigyoketsugo-vs-renketsu.html': {label:'簿記1級', title:"企業結合会計と連結会計の違い｜個別・連結を書き分ける自作例", thumb:'images/boki1-kigyoketsugo-vs-renketsu-map.svg?v=20261102', dialogue:false},
  'boki1-renketsu-seika.html': {label:'簿記1級', title:"成果連結の未実現利益｜売価・原価と翌期の実現を追う自作例", thumb:'images/boki1-seikarenketsu-strategy-map.svg?v=20261102', dialogue:false},
  'boki1-shasai-teigaku-vs-risokuho.html': {label:'簿記1級', title:"社債の定額法と利息法｜満期まで一致する2年間の自作比較例", thumb:'images/boki1-shasai-teigaku-vs-risokuho-map.svg?v=20261102', dialogue:false},
  'boki1-asshuku-kicho-chokusetsu-vs-tsumitatekin.html': {label:"簿記1級", title:"圧縮記帳の直接減額方式と積立金方式｜仕訳と翌期の自作比較例", thumb:'images/boki1-asshuku-kicho-map.svg?v=20261102', dialogue:false},
  'boki1-sogo-vs-kobetsu-shokyaku.html': {label:"簿記1級", title:"総合償却と個別償却｜平均年数・端数処理をそろえる自作例", thumb:"images/boki1-sogo-vs-kobetsu-shokyaku-map.svg?v=20261102", dialogue:false},
  'boki1-taishoku-kanbenho-vs-gensokuho.html': {label:"簿記1級", title:"退職給付の簡便法と原則法｜債務・年金資産・費用の自作検算", thumb:"images/boki1-taishoku-kanbenho-vs-gensokuho-map.svg?v=20261102", dialogue:false},
  'boki1-kawase-yoyaku-furiate-vs-dokuritsu.html': {label:'簿記1級', title:"為替予約の振当処理と独立処理｜期間配分と期別損益の自作例", thumb:'images/boki1-kawase-yoyaku-furiate-vs-dokuritsu-map.svg?v=20261102', dialogue:false},
  'cpa.html':            {label:'公認会計士',        title:'公認会計士試験の勉強法｜科目と最終合格率の読み方', thumb:'images/study-quest-cpa-tax-category.webp'},
  'cpa-juken-shukatsu-heiko.html': {label:'公認会計士', title:'公認会計士受験と一般就活を並行するか｜予定を照合する判断シート', thumbnail:'images/study-quest-cpa-tax-category.webp', hero:false, dialogue:false, reflection:false},
  'cpa-tanto-gokaku-ronbun-tetsuzuki.html': {label:'公認会計士', title:'公認会計士の短答式に合格した後、論文式に向けて確認すること｜通知書・当年案内・予定のチェックリスト', thumbnail:'images/study-quest-cpa-tax-category.webp', hero:false, dialogue:false, reflection:false},
  'fp.html':             {label:"FP2級", title:"FP2級の独学準備｜受検資格・実技の違いと比較計算の自作例", thumb:"images/article-diagrams/fp.svg?v=20261103", dialogue:false, hero:false},
  'takken.html':         {label:"宅建", title:"宅建の独学準備｜年度別の合格点と登録までの確認シート", thumb:"images/article-diagrams/takken.svg?v=20261103", dialogue:false, hero:false},
  'gyosei.html':         {label:"行政書士", title:"行政書士の独学準備｜法令基準日・合格条件と答案確認シート", thumb:"images/article-diagrams/gyosei.svg?v=20261103", dialogue:false, hero:false},
  'sharoshi.html':       {label:"社労士", title:"社労士の独学準備｜8科目・7科目の基準と復習記録の自作例", thumb:"images/article-diagrams/sharoshi.svg?v=20261103", dialogue:false, hero:false},
  'zeirishi.html':       {label:'税理士',           title:'税理士試験の科目選択と独学戦略', thumb:'images/study-quest-cpa-tax-category.webp'},
  'shihoshoshi.html':    {label:"司法書士", title:"司法書士の独学準備｜2026年の試験構成・三つの基準点と計画例", thumb:"images/article-diagrams/shihoshoshi.svg?v=20261103", dialogue:false, hero:false},
  'shihoshoshi-start.html': {label:"司法書士", title:"司法書士の最初の7日間｜公式案内と学習の記録を照合する", thumb:"images/article-diagrams/shihoshoshi-start.svg?v=20261103", dialogue:false, hero:false},
  'shihoshoshi-roniten.html': {label:"司法書士", title:"司法書士の科目別論点一覧｜公式構成と条文・申請をつなぐ地図", thumb:"images/article-diagrams/shihoshoshi-roniten.svg?v=20261103", dialogue:false, hero:false},
  'shihoshoshi-minpo-sosoku.html': {label:"司法書士", title:"司法書士の民法総則｜代理の条文別条件と消滅時効の確認例", thumb:"images/article-diagrams/shihoshoshi-minpo-sosoku.svg?v=20261103", dialogue:false, hero:false},
  'shihoshoshi-minpo-bukken.html': {label:"司法書士", title:"司法書士の民法・物権｜根抵当権と法定地上権を自作例で整理", thumb:'images/shihoshoshi-minpo-bukken-map.svg?v=20261102', dialogue:false},
  'shihoshoshi-futoki.html': {label:"司法書士", title:"司法書士の不動産登記法｜申請人・原因証明・連件の自作例", thumb:"images/article-diagrams/shihoshoshi-futoki.svg?v=20261103", dialogue:false, hero:false},
  'shihoshoshi-kaishaho.html': {label:"司法書士", title:"司法書士の会社法｜取締役の任期・代表・決議要件を自作例で整理", thumb:'images/shihoshoshi-kaishaho-map.svg?v=20261102', dialogue:false},
  'mansion.html':        {label:"マンション管理士", title:"マンション管理士の独学準備｜2026年の法令・科目・条件の照合例", thumb:"images/article-diagrams/mansion.svg?v=20261103", dialogue:false, hero:false},
  'toeic.html':          {label:'TOEIC',            title:'TOEIC L&Rの独学スコアアップ戦略', thumb:'images/study-quest-english-category.webp'},
  'eiken.html':          {label:"英検の級別案内", title:"英検の級別案内｜8つの級・CSE・従来型とS-CBTを確認", thumbnail:"images/article-diagrams/eiken.svg?v=20261119", thumb:"images/article-thumbnails/eiken.jpg", dialogue:false, hero:false},
  'itp.html':            {label:'ITパスポート',      title:'ITパスポートの独学計画・合格基準と見直し方', thumb:'images/study-quest-it-category.webp'},
  'fe.html':             {label:'基本情報',          title:'基本情報技術者試験の独学合格ガイド', thumb:'images/fe-map.svg'},
  'fe-variable-trace.html': {label:'基本情報',       title:'基本情報の科目B｜変数トレースを紙に書く理由'},
  'fe-stack-queue.html': {label:'基本情報', title:'スタックとキューの違い｜操作順と確認2問', thumb:'images/study-quest-it-category.webp', hero:false, dialogue:false, reflection:false},
  'itp-ch01-business.html': {label:'ITパスポート', title:'第1章 企業活動｜学習目次', thumbnail:'images/article-thumbnails/itp-ch01-business.svg', hero:false, dialogue:false, reflection:false},
  'itp-ch01-1-organization.html': {label:'ITパスポート', title:'1-1 経営・組織論｜例題3問', thumbnail:'images/article-thumbnails/itp-ch01-business.svg', hero:false, dialogue:false, reflection:false},
  'itp-ch01-2-accounting.html': {label:'ITパスポート', title:'1-2 会計・財務｜例題5問', thumbnail:'images/article-thumbnails/itp-ch01-business.svg', hero:false, dialogue:false, reflection:false},
  'itp-ch02-data.html': {label:'ITパスポート', title:'第2章 業務分析・データ利活用｜学習目次', thumbnail:'images/article-thumbnails/itp-ch02-data.svg', hero:false, dialogue:false, reflection:false},
  'itp-ch02-1-analysis.html': {label:'ITパスポート', title:'2-1 業務分析と図表｜例題4問', thumbnail:'images/article-thumbnails/itp-ch02-data.svg', hero:false, dialogue:false, reflection:false},
  'itp-ch02-2-data-use.html': {label:'ITパスポート', title:'2-2 データ利活用と統計｜例題4問', thumbnail:'images/article-thumbnails/itp-ch02-data.svg', hero:false, dialogue:false, reflection:false},
  'itp-ch03-law.html': {label:'ITパスポート', title:'第3章 法務｜学習目次', thumbnail:'images/article-thumbnails/itp-ch03-law.svg', hero:false, dialogue:false, reflection:false},
  'itp-ch03-1-rights-privacy.html': {label:'ITパスポート', title:'3-1 知的財産と情報保護｜例題4問', thumbnail:'images/article-thumbnails/itp-ch03-law.svg', hero:false, dialogue:false, reflection:false},
  'itp-ch03-2-contracts-standards.html': {label:'ITパスポート', title:'3-2 契約・取引・標準化｜例題4問', thumbnail:'images/article-thumbnails/itp-ch03-law.svg', hero:false, dialogue:false, reflection:false},
  'itp-ch04-strategy.html': {label:'ITパスポート', title:'第4章 経営・技術戦略マネジメント｜学習目次', thumbnail:'images/article-thumbnails/itp-ch04-strategy.svg', hero:false, dialogue:false, reflection:false},
  'itp-ch04-1-management.html': {label:'ITパスポート', title:'4-1 経営戦略マネジメント｜例題6問', thumbnail:'images/article-thumbnails/itp-ch04-strategy.svg', hero:false, dialogue:false, reflection:false},
  'itp-ch04-2-technology.html': {label:'ITパスポート', title:'4-2 技術戦略マネジメント｜例題2問', thumbnail:'images/article-thumbnails/itp-ch04-strategy.svg', hero:false, dialogue:false, reflection:false},
  'itp-ch05-1-business-systems.html': {label:'ITパスポート', title:'5-1 ビジネスシステム・製造・EC｜例題6問', thumbnail:'images/article-thumbnails/itp-ch05-industry.svg', hero:false, dialogue:false, reflection:false},
  'itp-ch05-2-ai-iot.html': {label:'ITパスポート', title:'5-2 AIの利活用とIoTシステム｜例題6問', thumbnail:'images/article-thumbnails/itp-ch05-industry.svg', hero:false, dialogue:false, reflection:false},
  'itp-ch06-1-system-strategy.html': {label:'ITパスポート', title:'6-1 システム戦略｜例題6問', thumbnail:'images/article-thumbnails/itp-ch06-systems.svg', hero:false, dialogue:false, reflection:false},
  'itp-ch06-2-system-planning.html': {label:'ITパスポート', title:'6-2 システム企画｜例題6問', thumbnail:'images/article-thumbnails/itp-ch06-systems.svg', hero:false, dialogue:false, reflection:false},
  'itp-ch07-1-system-development.html': {label:'ITパスポート', title:'7-1 システム開発技術｜例題6問', thumbnail:'images/article-thumbnails/itp-ch07-development.svg', hero:false, dialogue:false, reflection:false},
  'itp-ch07-2-development-methods.html': {label:'ITパスポート', title:'7-2 ソフトウェア開発管理技術｜例題6問', thumbnail:'images/article-thumbnails/itp-ch07-development.svg', hero:false, dialogue:false, reflection:false},
  'itp-ch08-1-project-management.html': {label:'ITパスポート', title:'8-1 プロジェクトの計画とリスク管理｜例題6問', thumbnail:'images/article-thumbnails/itp-ch08-project.svg', hero:false, dialogue:false, reflection:false},
  'itp-ch08-2-project-scheduling.html': {label:'ITパスポート', title:'8-2 プロジェクトの日程と進捗管理｜例題6問', thumbnail:'images/article-thumbnails/itp-ch08-project.svg', hero:false, dialogue:false, reflection:false},
  'itp-ch09-1-service-management.html': {label:'ITパスポート', title:'9-1 サービスマネジメント｜例題6問', thumbnail:'images/article-thumbnails/itp-ch09-service.svg', hero:false, dialogue:false, reflection:false},
  'itp-ch09-2-facility-management.html': {label:'ITパスポート', title:'9-2 ファシリティマネジメント｜例題6問', thumbnail:'images/article-thumbnails/itp-ch09-service.svg', hero:false, dialogue:false, reflection:false},
  'itp-ch10-1-system-audit.html': {label:'ITパスポート', title:'10-1 システム監査と内部統制｜例題8問', thumbnail:'images/article-thumbnails/itp-ch10-audit.svg', hero:false, dialogue:false, reflection:false},
  'itp-ch11-1-discrete-mathematics.html': {label:'ITパスポート', title:'11-1 離散数学と応用数学｜例題8問', thumbnail:'images/article-thumbnails/itp-ch11-theory.svg', hero:false, dialogue:false, reflection:false},
  'itp-ch11-2-information-theory.html': {label:'ITパスポート', title:'11-2 情報に関する理論とAI｜例題8問', thumbnail:'images/article-thumbnails/itp-ch11-theory.svg', hero:false, dialogue:false, reflection:false},
  'itp-ch12-1-algorithms-data-structures.html': {label:'ITパスポート', title:'12-1 アルゴリズムとデータ構造｜例題8問', thumbnail:'images/article-thumbnails/itp-ch12-algorithms.svg', hero:false, dialogue:false, reflection:false},
  'itp-ch12-2-programming.html': {label:'ITパスポート', title:'12-2 プログラミングと擬似言語｜例題8問', thumbnail:'images/article-thumbnails/itp-ch12-algorithms.svg', hero:false, dialogue:false, reflection:false},
  'itp-ch13-1-hardware-io.html': {label:'ITパスポート', title:'13-1 ハードウェアと入出力装置｜例題6問', thumbnail:'images/article-thumbnails/itp-ch13-hardware.svg', hero:false, dialogue:false, reflection:false},
  'itp-ch13-2-computer-components.html': {label:'ITパスポート', title:'13-2 コンピュータ構成要素｜例題8問', thumbnail:'images/article-thumbnails/itp-ch13-hardware.svg', hero:false, dialogue:false, reflection:false},
  'itp-ch13-3-system-architecture.html': {label:'ITパスポート', title:'13-3 システム構成と信頼性｜例題8問', thumbnail:'images/article-thumbnails/itp-ch13-hardware.svg', hero:false, dialogue:false, reflection:false},
  'itp-ch14-1-operating-systems.html': {label:'ITパスポート', title:'14-1 OSの役割と種類｜例題6問', thumbnail:'images/article-thumbnails/itp-ch14-software.svg', hero:false, dialogue:false, reflection:false},
  'itp-ch14-2-files-and-backups.html': {label:'ITパスポート', title:'14-2 ファイル管理とバックアップ｜例題8問', thumbnail:'images/article-thumbnails/itp-ch14-software.svg', hero:false, dialogue:false, reflection:false},
  'itp-ch14-3-office-tools-and-oss.html': {label:'ITパスポート', title:'14-3 オフィスツール・表計算・OSS｜例題10問', thumbnail:'images/article-thumbnails/itp-ch14-software.svg', hero:false, dialogue:false, reflection:false},
  'itp-ch15-1-information-design.html': {label:'ITパスポート', title:'15-1 情報デザイン｜例題8問', thumbnail:'images/article-thumbnails/itp-ch15-design-media.svg', hero:false, dialogue:false, reflection:false},
  'itp-ch15-2-information-media.html': {label:'ITパスポート', title:'15-2 情報メディア｜例題10問', thumbnail:'images/article-thumbnails/itp-ch15-design-media.svg', hero:false, dialogue:false, reflection:false},
  'itp-ch16-1-database.html': {label:'ITパスポート', title:'16-1 データベース｜例題10問', thumbnail:'images/article-thumbnails/itp-ch16-database.svg', hero:false, dialogue:false, reflection:false},
  'itp-ch16-2-transaction-processing.html': {label:'ITパスポート', title:'16-2 トランザクション処理｜例題10問', thumbnail:'images/article-thumbnails/itp-ch16-database.svg', hero:false, dialogue:false, reflection:false},
  'itp-ch17-1-network-fundamentals.html': {label:'ITパスポート', title:'17-1 ネットワーク方式｜例題9問', thumbnail:'images/article-thumbnails/itp-ch17-network.svg', hero:false, dialogue:false, reflection:false},
  'itp-ch17-2-network-protocols.html': {label:'ITパスポート', title:'17-2 通信プロトコル｜例題9問', thumbnail:'images/article-thumbnails/itp-ch17-network.svg', hero:false, dialogue:false, reflection:false},
  'itp-ch17-3-internet-and-mobile.html': {label:'ITパスポート', title:'17-3 ネットワーク応用｜例題11問', thumbnail:'images/article-thumbnails/itp-ch17-network.svg', hero:false, dialogue:false, reflection:false},
  'itp-ch18-1-security-threats.html': {label:'ITパスポート', title:'18-1 脅威とサイバー攻撃｜例題10問', thumbnail:'images/article-thumbnails/itp-ch18-security.svg', hero:false, dialogue:false, reflection:false},
  'itp-ch18-2-security-management.html': {label:'ITパスポート', title:'18-2 情報セキュリティ管理｜例題9問', thumbnail:'images/article-thumbnails/itp-ch18-security.svg', hero:false, dialogue:false, reflection:false},
  'itp-ch18-3-security-controls.html': {label:'ITパスポート', title:'18-3 前編 情報セキュリティ対策｜例題9問', thumbnail:'images/article-thumbnails/itp-ch18-security.svg', hero:false, dialogue:false, reflection:false},
  'itp-ch18-3-cryptography-and-authentication.html': {label:'ITパスポート', title:'18-3 後編 暗号と認証｜例題10問', thumbnail:'images/article-thumbnails/itp-ch18-security.svg', hero:false, dialogue:false, reflection:false},
  'itp-original-mock-exam.html': {label:'ITパスポート', title:'第1〜18章 総復習模擬問題36問', thumbnail:'images/article-thumbnails/itp-original-mock-exam.svg', hero:false, dialogue:false, reflection:false},
  'itp-authentication-authorization.html': {label:'ITパスポート', title:'認証と認可の違い｜自作例題3問', thumbnail:'images/article-thumbnails/itp-authentication-authorization.svg', hero:false, dialogue:false, reflection:false},
  'itp-security-cia.html': {label:'ITパスポート', title:'機密性・完全性・可用性｜予約表と確認2問', thumb:'images/study-quest-it-category.webp', hero:false, dialogue:false, reflection:false},
  'ap.html':             {label:'応用情報',          title:'応用情報技術者試験の完全ガイド', thumb:'images/ap-map.svg'},
  'mos.html':            {label:"MOSの受験準備", title:"MOSの独学準備｜科目・50分・受験料・操作環境を確認する", thumb:"images/article-diagrams/mos.svg?v=20261103", dialogue:false, hero:false},
  'shindanshi.html':     {label:'中小企業診断士',    title:'中小企業診断士の独学合格ガイド', thumb:'images/shindanshi-strategy-map.svg'},
  'kiken.html':          {label:"危険物取扱者乙4", title:"危険物乙4の独学準備｜科目別60％と免状・物性を確認する", thumb:"images/article-diagrams/kiken.svg?v=20261103", dialogue:false, hero:false},
  'denki.html':          {label:"第二種電気工事士", title:"第二種電気工事士の独学準備｜120分の学科・技能の欠陥・2027年度CBT", thumb:"images/article-diagrams/denki.svg?v=20261103", dialogue:false, hero:false},
  'chori.html':          {label:"調理師", title:"調理師試験の独学準備｜受験資格・四肢択一・科目別の条件を確認", thumb:"images/study-quest-general-study-category.webp", dialogue:false},
  'kaigo.html':          {label:"ケアマネジャー", title:"ケアマネ試験の準備｜受験対象業務・5年と900日・登録までを確認", thumb:"images/article-diagrams/kaigo.svg?v=20261103", dialogue:false, hero:false},
  'nurse.html':          {label:"看護師国家試験", title:"看護師国家試験の準備｜第116回の日程と二つの合格基準", thumb:"images/article-diagrams/nurse.svg?v=20261103", dialogue:false, hero:false},
  'hoikushi.html':       {label:"保育士", title:"保育士試験の独学計画｜筆記9科目・実技・科目合格を自作例で確認", thumb:"images/article-diagrams/hoikushi.svg?v=20261103", dialogue:false, hero:false},
  'shakai-fukushi.html': {label:"社会福祉士", title:"社会福祉士の独学準備｜19科目と6科目群・第39回の確認例", thumb:"images/article-diagrams/shakai-fukushi.svg?v=20261103", dialogue:false, hero:false},
  'iryo-jimu.html':      {label:"医療事務", title:"医療事務資格を選ぶ前の確認｜終了した試験と診療報酬の条件を区別", thumb:"images/article-diagrams/iryo-jimu.svg?v=20261103", dialogue:false, hero:false},
  'kaigo-fukushi.html':  {label:"介護福祉士", title:"介護福祉士第39回の準備｜13科目・パート判定・実務経験を確認", thumb:"images/article-diagrams/kaigo-fukushi.svg?v=20261103", dialogue:false, hero:false},
  'keizoku.html':        {label:"学習計画・資格選び", title:"資格の勉強を続けるには｜習慣研究の限界と中断後の戻り方", thumb:"images/article-diagrams/keizoku.svg?v=20261103", dialogue:false, hero:false},
  'shakaijin-benkyou-jikan.html': {label:"学習計画・資格選び", title:"社会人の勉強時間を確保するには｜勤務週の枠と実績を計算する", thumb:"images/article-diagrams/shakaijin-benkyou-jikan.svg?v=20261103", dialogue:false, hero:false},
  'shikaku-app.html':    {label:"資格選び", title:"資格勉強アプリの比較｜6サービスの役割と料金表示の確認例", thumb:"images/article-diagrams/shikaku-app.svg?v=20261103", dialogue:false, hero:false},
  'boki-vs-fp.html':           {label:'資格比較',    title:'簿記2級 vs FP2級 どっちを先に取るべき？', thumb:'images/boki-fp-synergy-map.svg'},
  'takken-vs-gyosei.html':     {label:"資格比較", title:"宅建と行政書士の比較｜試験合格・登録・事業免許を分ける自作例", thumb:"images/article-diagrams/takken-vs-gyosei.svg?v=20261103", dialogue:false, hero:false},
  'itp-vs-fe.html':            {label:'資格比較',    title:'ITパスポート vs 基本情報 どっちを先に取るべき？', thumb:'images/itp-vs-fe-map.svg'},
  'sharoshi-vs-gyosei.html':   {label:"資格比較", title:"社労士と行政書士の選び方｜受験資格・業務の境界と自作判断例", thumb:"images/article-diagrams/sharoshi-vs-gyosei.svg?v=20261103", dialogue:false, hero:false},
  'fe-vs-ap.html':             {label:'資格比較',    title:'基本情報 vs 応用情報 どっちを先に取るべき？', thumb:'images/fe-ap-synergy-map.svg?v=20261221'},
  'zeirishi-vs-cpa.html':      {label:"資格比較", title:"税理士と公認会計士の比較｜科目・免除・登録の条件を自作例で確認", thumb:"images/article-diagrams/zeirishi-vs-cpa.svg?v=20261103", dialogue:false, hero:false},
  'sharoshi-vs-shindanshi.html':{label:"資格比較", title:"社労士と中小企業診断士の選び方｜相談の切り分けと得点の自作例", thumb:"images/article-diagrams/sharoshi-vs-shindanshi.svg?v=20261103", dialogue:false, hero:false},
  'toeic-vs-eiken.html':       {label:"英語資格の比較", title:"TOEICと英検の選び方｜技能・方式・提出条件を比較する", thumb:"images/article-diagrams/toeic-vs-eiken.svg?v=20261103", dialogue:false, hero:false},
  'takken-vs-mansion.html':    {label:"資格比較", title:"宅建とマンション管理士の比較｜役割・申込期限と自作判断例", thumb:"images/article-diagrams/takken-vs-mansion.svg?v=20261103", dialogue:false, hero:false},
  'osusume-shikaku.html':      {label:"資格選び", title:"社会人の資格の選び方｜10候補の制度と目的別の判断シート", thumb:"images/article-diagrams/osusume-shikaku.svg?v=20261103", dialogue:false, hero:false},
  'cospa-shikaku.html':        {label:"資格比較", title:"資格のコスパを比較する10候補｜受験条件と総費用の自作計算例", thumb:"images/study-quest-general-study-category.webp", dialogue:false},
  'tenshoku-shikaku.html':     {label:"資格選び", title:"転職の資格選び｜経験・募集条件と費用を比較する自作例", thumb:"images/article-diagrams/tenshoku-shikaku.svg?v=20261103", dialogue:false, hero:false},
  'shikaku-jinsei-kawaru.html':{label:"資格選び", title:"資格で何を変えたい？｜取得後の目的と保留を考える自作シート", thumb:"images/article-diagrams/shikaku-jinsei-kawaru.svg?v=20261103", dialogue:false, hero:false},
  'daigakusei-shikaku-heiyou.html':{label:"大学生の資格学習", title:"大学生の資格は同時に二つ勉強できる？｜期限と学習枠の比較例", thumb:"images/article-diagrams/daigakusei-shikaku-heiyou.svg?v=20261103", dialogue:false, hero:false},
  'cpa-akirameta-boki1.html': {label:'会計士→簿記1級', title:'公認会計士を諦めたら簿記1級は狙える？勉強時間はどれくらい活きるのか', thumb:'images/cpa-boki1-convert-map.svg'},
  'cpa-akirameta-shinro.html': {label:'会計士の進路', title:'公認会計士を諦めた後の進路は？4つの選択肢と確認すること', thumb:'images/cpa-shinro-flow-map.svg?v=20260909', hero:false, dialogue:false, reflection:false},
  'shikaku-zasetsu-riyu.html': {label:"学習計画・資格選び", title:"資格勉強を中断したら｜原因を決めつけず再開・延期・終了を選ぶ", thumb:"images/article-diagrams/shikaku-zasetsu-riyu.svg?v=20261103", dialogue:false, hero:false},
  'hatarakinagara-shikaku.html': {label:"学習計画・資格選び", title:"働きながら学ぶ資格10候補｜仕事との対応・受験条件・勤務予定で選ぶ", thumb:"images/article-diagrams/hatarakinagara-shikaku.svg?v=20261103", dialogue:false, hero:false},
  'shukatsu-shikaku.html': {label:"資格選び", title:"就活の資格選び｜応募条件・提出期限と面接で説明する自作例", thumb:"images/article-diagrams/shukatsu-shikaku.svg?v=20261103", dialogue:false, hero:false},
  'daigakusei-keizoku.html': {label:"大学生の資格学習", title:"大学生が資格の勉強を続けるには｜中断後に戻れる週間記録", thumb:"images/article-diagrams/daigakusei-keizoku.svg?v=20261103", dialogue:false, hero:false},
  'univ-boki-units.html':  {label:"大学生の簿記学習", title:"大学の簿記授業と資格勉強｜評価条件・試験範囲・質問をつなぐ", thumb:"images/article-diagrams/univ-boki-units.svg?v=20261103", dialogue:false, hero:false},
  'shikaku-women.html':        {label:"資格選び", title:"女性の資格選び｜再就職・勤務条件と受験経路の確認シート", thumb:"images/article-diagrams/shikaku-women.svg?v=20261103", dialogue:false, hero:false},
  'shikaku-30dai.html':        {label:"資格選び", title:"30代の資格選び｜実務経験の条件と週の学習枠を照合する", thumb:"images/article-diagrams/shikaku-30dai.svg?v=20261103", dialogue:false, hero:false},
  'dokugaku-shikaku.html':     {label:"独学・資格比較", title:"独学で学ぶ資格12候補｜受験条件と教材・練習の不足を点検", thumb:"images/article-diagrams/dokugaku-shikaku.svg?v=20261103", dialogue:false, hero:false},
  'shikaku-20dai.html':        {label:"資格選び", title:"20代の資格選び｜応募期限・大学の単位と学習枠の自作例", thumb:"images/article-diagrams/shikaku-20dai.svg?v=20261103", dialogue:false, hero:false},
  'shikaku-eigyo.html':        {label:"資格選び", title:"営業職の資格の選び方｜商材・業務権限と説明資料の自作例", thumb:"images/article-diagrams/shikaku-eigyo.svg?v=20261103", dialogue:false, hero:false},
  'shikaku-3months.html':      {label:"学習計画・資格選び", title:"3ヶ月で資格を目指す前に｜申込・受験・結果の期限から計画する", thumb:"images/article-diagrams/shikaku-3months.svg?v=20261103", dialogue:false, hero:false},
  'toroku-hanbai.html':        {label:"登録販売者", title:"登録販売者の独学準備｜地域別基準・販売従事登録・管理者要件", thumb:"images/article-diagrams/toroku-hanbai.svg?v=20261103", dialogue:false, hero:false},
  'eisei-kanri.html':          {label:"衛生管理者", title:"衛生管理者の受験条件と配点｜第一種44問・範囲別の合格基準を確認", thumb:"images/article-diagrams/eisei-kanri.svg?v=20261103", dialogue:false, hero:false},
  'hisho.html':                {label:"秘書検定", title:"秘書検定2級・準1級の準備｜CBTとの違いと敬語の自作確認例", thumb:"images/article-diagrams/hisho.svg?v=20261103", dialogue:false, hero:false},
  'kanken.html':               {label:'漢字検定',    title:'漢検2級の独学勉強法・配点・自作例題3問', dialogue:false, thumb:'images/kanken-strategy-map.svg?v=20261102'},
  'gaibuin.html':              {label:"証券外務員", title:"証券外務員一種・二種の準備｜受験料・配点・登録を分ける自作例", thumb:"images/article-diagrams/gaibuin.svg?v=20261103", dialogue:false, hero:false},
  'kenchiku.html':             {label:"二級建築士", title:"二級建築士の独学準備｜受験資格・学科と製図・法令集を確認する", thumb:"images/article-diagrams/kenchiku.svg?v=20261103", dialogue:false, hero:false},
  'toefl.html':                {label:'TOEFL',       title:'TOEFL iBTの独学スコアアップ戦略', thumb:'images/toefl-strategy-map.svg'},
  'eiken1.html':               {label:"英検1級", title:"英検1級の要約・論述・スピーチ｜90〜110語と3理由を確認", thumb:"images/article-diagrams/eiken1.svg?v=20261103", dialogue:false, hero:false},
  'fp3.html':                  {label:"FP3級", title:"FP3級の独学準備｜CBTの6分野と家計比較の自作例", thumb:"images/article-diagrams/fp3.svg?v=20261103", dialogue:false, hero:false},
  'fp3-same-day.html':         {label:'FP3級', title:'FP3級は学科・実技を同じ日に受ける？ 別日に分ける？', thumb:'images/study-quest-fp-category.jpg', dialogue:false, hero:false, authorBox:false},
  'fp3-textbook-edition.html': {label:'FP3級', title:'FP3級の教材は何年版を買えばいい？受検日から判断する方法', thumb:'images/study-quest-fp-category.jpg', dialogue:false, hero:false, authorBox:false},
  'fp3-partial-pass.html':     {label:'FP3級', title:'FP3級で学科・実技の片方だけ合格したら？免除期限と次の申込み', thumb:'images/study-quest-fp-category.jpg', dialogue:false, hero:false, authorBox:false},
  'fp3-lifeplanning.html':     {label:'FP3級',       title:'ライフプランニングと資金計画', thumb:'images/article-diagrams/fp3-lifeplanning.svg'},
  'fp3-risk.html':             {label:'FP3級',       title:'リスク管理・保険', thumb:'images/fp3-risk-map.svg'},
  'fp3-finance.html':          {label:'FP3級',       title:'金融資産運用', thumb:'images/article-diagrams/fp3-finance.svg'},
  'fp3-tax.html':              {label:'FP3級',       title:'タックスプランニング', thumb:'images/fp3-tax-map.svg'},
  'fp3-realestate.html':       {label:'FP3級',       title:'不動産', thumb:'images/fp3-realestate-map.svg'},
  'fp3-inheritance.html':      {label:'FP3級',       title:'相続・事業承継', thumb:'images/article-diagrams/fp3-inheritance.svg'},
  'fp3-iminai.html':           {label:'FP3級',       title:'FP3級は意味ない？取る価値を整理', thumb:'images/article-diagrams/fp3-iminai.svg'},
  'fp3-nannichi.html':         {label:'FP3級',       title:'FP3級のCBT試験日程と学習計画', thumb:'images/article-diagrams/fp3-nannichi.svg'},
  'cpa-yobikou.html':          {label:"公認会計士", title:"会計士・税理士の予備校と独学｜費用の条件をそろえる比較例", thumb:"images/study-quest-cpa-tax-category.webp", dialogue:false},
  'boki-zero-01.html':  {label:'簿記3級', title:'ゼロからの簿記①取引・簿記とは？', thumb:'images/boki-zero-01-map.svg'},
  'boki-zero-02.html':  {label:'簿記3級', title:'ゼロからの簿記2：簿記の使い道', thumb:'images/study-quest-boki-category.webp'},
  'boki-zero-03.html':  {label:'簿記3級', title:'ゼロからの簿記3：記録から報告まで', thumb:'images/study-quest-boki-category.webp'},
  'boki-zero-04.html':  {label:'簿記3級', title:'ゼロからの簿記4：借方・貸方の確認', thumb:'images/study-quest-boki-category.webp'},
  'boki-zero-05.html':  {label:'簿記3級', title:'ゼロからの簿記5：利益と現金を照合', thumb:'images/study-quest-boki-category.webp'},
  'boki2-kotei-shisan.html': {label:"簿記2級", title:"固定資産の仕訳｜取得・期中売却・残材のある除却・買換えを検算", thumb:"images/boki2-kotei-shisan-map.svg?v=20261102", dialogue:false},
  'boki2-hikiatekin.html': {label:"簿記2級", title:"引当金の仕訳｜貸倒の差額補充と退職給付の残高を自作例で確認", thumb:"images/boki2-hikiatekin-map.svg?v=20261102", dialogue:false},
  'boki3-genkin.html':  {label:"簿記3級", title:"現金・当座預金の仕訳｜小切手3パターンと残高を自作例で照合", thumb:"images/boki3-genkin-verified.svg?v=20261103", dialogue:false},
  'boki3-kafusoku.html':{label:"簿記3級", title:"現金過不足の仕訳｜原因判明で残高が逆転する自作例まで確認", thumb:"images/study-quest-boki-category.webp", dialogue:false},
  'boki3-kashidaore.html':{label:"簿記3級", title:"貸倒引当金の計算と仕訳｜差額補充・貸倒れ・回収の年度別例題", thumb:"images/study-quest-boki-category.webp", dialogue:false},
  'boki3-genka.html':   {label:"簿記3級", title:"減価償却の定額法｜費用配分・月割り・取得原価の逆算を3例で確認", thumb:"images/study-quest-boki-category.webp", dialogue:false},
  'boki3-keika.html':   {label:"簿記3級", title:"経過勘定の仕訳｜前払・未払・前受・未収と再振替を5例で検算", thumb:"images/boki3-keika-verified.svg?v=20261103", dialogue:false},
  'boki3-keika2.html':  {label:"簿記3級", title:"毎年同額の前払保険料｜18か月になる条件を残高で確認", thumb:"images/boki3-keika2-verified.svg?v=20261103", dialogue:false},
  'boki3-shisanhyo.html':{label:"簿記3級", title:"試算表3種類の違い｜合計・残高と一致しても残る誤りを検算", thumb:"images/study-quest-boki-category.webp", dialogue:false},
  'boki3-denpyo.html':  {label:"簿記3級", title:"伝票会計の解き方｜分解・擬制と証ひょうを3つの自作例で確認", thumb:"images/study-quest-boki-category.webp", dialogue:false},
  'boki3-nikkei.html':  {label:"簿記3級", title:"仕訳日計表の作り方｜5伝票の集計と一致しても残る誤りを確認", thumb:"images/study-quest-boki-category.webp", dialogue:false},
  'boki3-sanpou.html':  {label:"簿記3級", title:"三分法の商品売買｜通常取引・返品・諸掛り・売上原価を検算", thumb:"images/study-quest-boki-category.webp", dialogue:false},
  'boki3-kake.html':    {label:"簿記3級", title:"売掛金・買掛金の仕訳｜発生・返品・回収を残高で検算", thumb:"images/study-quest-boki-category.webp", dialogue:false},
  'boki3-tegata.html':  {label:"簿記3級", title:"手形・電子記録債権の仕訳｜決済と資金貸借を年度別に確認", thumb:"images/boki3-tegata-verified.svg?v=20261103", dialogue:false},
  'boki3-kyuryo.html':  {label:"簿記3級", title:"給料の仕訳｜総支給・預り金・会社負担を残高で検算", thumb:"images/study-quest-boki-category.webp", dialogue:false},
  'boki3-kotei.html':  {label:"簿記3級", title:"固定資産の取得・売却｜付随費用・償却・修繕を3例で検算", thumb:"images/study-quest-boki-category.webp", dialogue:false},
  'boki3-sonota.html': {label:"簿記3級", title:"前払金・仮払金・立替金の違い｜6勘定と訂正仕訳を自作例で確認", thumb:"images/study-quest-boki-category.webp", dialogue:false},
  'boki3-kabushiki.html':{label:"簿記3級", title:"株式会社の仕訳｜出資・配当・利益準備金と現金を自作例で区別", thumb:"images/study-quest-boki-category.webp", dialogue:false},
  'boki3-shohi.html':  {label:"簿記3級", title:"消費税の税抜仕訳｜税込価格・納付・還付を条件付きで検算", thumb:"images/study-quest-boki-category.webp", dialogue:false},
  'boki3-seisanhyo.html':{label:'簿記3級',title:'精算表の書き方｜8桁の自作例題と検算', thumb:'images/boki3-seisanhyo-map.svg?v=20261102', dialogue:false},
  'boki3-koguchi.html': {label:"簿記3級", title:"小口現金の仕訳｜報告・補給の順序と未補給残高を自作例で確認", thumb:"images/study-quest-boki-category.webp", dialogue:false},
  'boki3-shohinuriage.html': {label:"簿記3級", title:"商品有高帳の書き方｜先入先出・移動平均と端数を3例で検算", thumb:"images/boki3-shohinuriage-verified.svg?v=20261103", dialogue:false},
  'boki3-hojosho.html':      {label:'簿記3級', title:'主要簿と補助簿の違い｜掛売上と自作5問', thumb:'images/boki3-hojosho-map.svg?v=20261102', dialogue:false},
  'boki3-hojinzei.html':     {label:"簿記3級", title:"法人税等の仕訳｜中間納付・決算・還付を自作例で確認", thumb:"images/study-quest-boki-category.webp", dialogue:false},
  'boki3-credit.html':       {label:"簿記3級", title:"クレジット売掛金の仕訳｜手数料の計上時点と回収残高を2例で確認", thumb:"images/boki3-credit-verified.svg?v=20261103", dialogue:false},
  'univ-ai-report-hack.html':        {label:"大学生のAI活用", title:"大学の録音・AI活用とレポート｜許可・文字起こし・根拠を確認する", thumb:"images/article-diagrams/univ-ai-report-hack.svg?v=20261103", dialogue:false, hero:false},
  'univ-qualification-strategy.html':{label:"大学生の進路と資格", title:"大学生の資格選び｜志望分野・募集条件・自分の証拠から考える", thumb:"images/article-diagrams/univ-qualification-strategy.svg?v=20261103", dialogue:false, hero:false},
  'boki2-renketsu.html':           {label:"簿記2級", title:"簿記2級の連結会計｜80%取得・翌期・内部利益を自作3例で検算", thumb:"images/boki2-renketsu-map.svg?v=20261102", dialogue:false},
  'boki2-zeikouka.html':           {label:"簿記2級", title:"簿記2級の税効果会計｜回収可能性・残高差額・永久差異を自作例で確認", thumb:"images/boki2-tax-checked.svg?v=20261103", dialogue:false},
  'boki2-kurinobe-shisan-vs-fusai.html': {label:"簿記2級", title:"繰延税金資産と負債の違い｜翌期取崩し・評価差額・相殺を自作例で確認", thumb:"images/boki2-kurinobe-shisan-vs-fusai-map.svg?v=20261102", dialogue:false},
  'boki2-lease.html':              {label:"簿記2級", title:"簿記2級のリース｜2026・2027年度の違いと利息・償却の自作例", thumb:"images/boki2-lease-map.svg?v=20261102", dialogue:false},
  'boki2-gaika.html':              {label:"簿記2級", title:"外貨換算会計｜決算から決済の為替差損益と振当処理を自作例で確認", thumb:"images/boki2-gaika-map.svg?v=20261102", dialogue:false},
  'boki2-yukashoken.html':         {label:"簿記2級", title:"簿記2級の有価証券｜保有目的・金利調整・税効果を3例で検算", thumb:"images/boki2-securities-checked.svg?v=20261103", dialogue:false},
  'boki2-arai-kirihanashi.html':   {label:"簿記2級", title:"有価証券の洗替と切放｜期首・売却・期別損益をつなぐ自作例", thumb:"images/boki2-arai-kirihanashi-map.svg?v=20261102", dialogue:false},
  'boki2-shasai.html':             {label:"簿記2級", title:"簿記2級の社債は保有側で考える｜満期保有目的債券の自作例題", thumb:'images/boki2-shasai-map.svg?v=20261102', dialogue:false},
  'boki2-noren-vs-fu-no-noren.html': {label:"簿記2級", title:"のれんと負ののれんの違い｜配分の見直しと個別・連結を自作例で確認", thumb:"images/boki2-noren-vs-fu-no-noren-map.svg?v=20261102", dialogue:false},
  'boki2-kotei-shisan-why.html':   {label:"簿記2級", title:"定額法と定率法の違い｜費用配分・保証額・期末残高を自作例で確認", thumb:"images/depreciation-why-map.svg?v=20261102", dialogue:false},
  'boki2-kogyo.html':              {label:"簿記2級", title:"工業簿記とは｜商業簿記との接点と原価の流れを自作例で確認", thumb:"images/boki2-kogyo-map.svg?v=20261102", dialogue:false},
  'boki2-zairyouhi.html':          {label:"簿記2級", title:"簿記2級の材料費｜直接・間接・材料副費の違いと自作例題", thumb:'images/boki2-zairyouhi-map.svg?v=20261102', dialogue:false},
  'boki2-roumuhi.html':            {label:"簿記2級", title:"簿記2級の労務費｜直接作業・要支払額・賃率差異を自作例で確認", thumb:"images/boki2-roumuhi-map.svg?v=20261102", dialogue:false},
  'boki2-keihi.html':              {label:"簿記2級", title:"工業簿記の経費｜費目の分類と発生・振替の仕訳を自作例で確認", thumb:"images/boki2-keihi-map.svg?v=20261102", dialogue:false},
  'boki2-kobetsu-genka.html':      {label:"簿記2級", title:"個別原価計算｜製造指図書から仕掛品・製品・売上原価まで検算", thumb:"images/boki2-kobetsu-genka-map.svg?v=20261102", dialogue:false},
  'boki2-sogo-genka.html':         {label:"簿記2級", title:"簿記2級の総合原価計算｜平均法・先入先出法と材料投入点を4例で確認", thumb:"images/boki2-process-checked.svg?v=20261103", dialogue:false},
  'boki2-hyojun-genka.html':       {label:"簿記2級", title:"標準原価計算｜材料・労務費の差異と記帳方法を自作4問で検算", thumb:"images/boki2-hyojun-genka-map.svg?v=20261102", dialogue:false},
  'boki2-hyojun-vs-jissai.html':   {label:"簿記2級", title:"標準原価計算と実際原価計算の違い｜予定価格・差異・分類を例題で整理", thumb:"images/boki2-hyojun-vs-jissai-map.svg?v=20261102", dialogue:false},
  'boki2-kotei-betsu-genka.html':  {label:"簿記2級", title:"工程別総合原価計算｜前工程費と二つの仕掛品残高を自作例で検算", thumb:"images/boki2-kotei-betsu-genka-map.svg?v=20261102", dialogue:false},
  'boki2-chokusetsu-genka.html':   {label:"簿記2級", title:"直接原価計算と全部原価計算｜在庫の固定費と2期間の利益を検算", thumb:"images/boki2-chokusetsu-genka-map.svg?v=20261102", dialogue:false},
  'boki2-cvp.html':                {label:"簿記2級", title:"CVP分析｜損益分岐点・目標利益・安全余裕率を条件付き例題で確認", thumb:"images/boki2-cvp-map.svg?v=20261102", dialogue:false},
  'boki2-after-pass.html': {label:'簿記2級', title:'簿記2級合格後は何をする？1級・FP・実務の判断シート', thumb:'images/article-diagrams/boki2-after-pass.svg', dialogue:false, hero:false},
  'boki2-ochita.html':             {label:'簿記2級',          title:'簿記2級に落ちた後の立て直し', thumb:'images/boki2-ochita-strategy-map.svg'},
  'boki3-cbt-vs-paper.html':       {label:"簿記3級", title:"簿記3級のネット試験と統一試験｜予約・入力・下書きの選び方", thumb:"images/study-quest-boki-category.webp", dialogue:false},
  'boki3-kashitsuke-uriage.html':  {label:"簿記3級", title:"貸付金と売掛金の違い｜発生原因・利息・資産区分を自作例で確認", thumb:"images/study-quest-boki-category.webp", dialogue:false},
  'boki3-next-exam.html':          {label:"簿記3級", title:"簿記3級の次の試験日｜休止期間・申込期限と準備を確認", thumb:"images/study-quest-boki-category.webp", dialogue:false},
  'boki3-next.html':               {label:"簿記3級", title:"簿記3級の次は何を学ぶ？簿記2級・FPを目的と受検条件で比較", thumb:"images/study-quest-boki-category.webp", dialogue:false},
  'boki3-ochita.html':             {label:"簿記3級", title:"簿記3級の不合格後｜失点の根拠と再受験条件から復習を決める", thumb:"images/study-quest-boki-category.webp", dialogue:false},
  'boki3-progress.html':           {label:"簿記3級", title:"簿記3級の読了チェック｜30記事の保存と理解を分けて記録", thumb:"images/study-quest-boki-category.webp", dialogue:false},
  'cpa-akirameta-shukatsu.html':   {label:'会計士の進路',     title:'会計士断念後の就活｜事実を整理する記入例', thumb:'images/cpa-shukatsu-convert-map.svg?v=20261102', dialogue:false},
  'cpa-akirameta-zeirishi-boki1.html': {label:"税理士・簿記1級", title:"会計士を諦めた後の簿財と簿記1級｜受験資格の違いと自作判断例", thumb:"images/study-quest-cpa-tax-category.webp", dialogue:false},
  'cpa-daigakusei-kakugo.html':    {label:"公認会計士", title:"大学生が会計士を目指す前に｜試験年・生活費・時間を確認する判断例", thumb:"images/study-quest-cpa-tax-category.webp", dialogue:false},
  'cpa-dokugaku.html':             {label:"公認会計士", title:"公認会計士の独学を選ぶ前に｜教材・疑問・改正対応の点検シート", thumb:"images/study-quest-cpa-tax-category.webp", dialogue:false},
  'cpa-kigyoho-kikansekkei.html':  {label:"公認会計士", title:"株式会社の機関設計｜327条・328条と委員会型の例外を自作例で整理", thumb:'images/cpa-kigyoho-map.svg?v=20261102', dialogue:false},
  'cpa-subjects.html':             {label:"公認会計士", title:"会計士の財務会計論｜令和9年の形式と計算・理由をつなぐ自作例", thumb:"images/study-quest-cpa-tax-category.webp", dialogue:false},
  'daigakusei-kojin-jigyo-fuyo.html': {label:'大学生向け',    title:'大学生の扶養、アルバイトと個人事業を掛け持ちしたら？', thumb:'images/daigakusei-kojin-jigyo-fuyo-diagram.svg'},
  'daigakusei-keizai-shikaku.html': {label:"大学生の資格学習", title:"経済・経営学部の資格選び｜授業・志望分野・受験条件で比べる", thumb:"images/article-diagrams/daigakusei-keizai-shikaku.svg?v=20261103", dialogue:false, hero:false},
  'daigakusei-nenkin.html':        {label:'大学生向け',       title:'大学生の国民年金「学生納付特例制度」とは？', thumb:'images/student-nenkin-strategy-map.svg'},
  'daigakusei-zeikin-yougo.html':  {label:'大学生向け',       title:'学生のための税金用語まるわかりガイド', thumb:'images/tax-calculation-flow-map.svg'},
  'denshi-chobo-hozon-ho.html':    {label:'会計・実務',       title:'電子帳簿保存法をわかりやすく解説'},
  'invoice-2wari-3wari-tokurei.html': {label:'会計・実務',    title:'インボイス「2割特例」はいつまで？「3割特例」新設と経過措置', thumb:'images/invoice-special-step-map.svg'},
  'kakutei-shinkoku-okure-bassoku.html': {label:'会計・実務', title:'確定申告が遅れたら・嘘をついたらどうなる？', thumb:'images/tax-penalty-boundary-map.svg'},
  'kessansho-yomikata-sony.html':  {label:"決算書・ソニー", title:"ソニーの決算書を読む｜のれん・非支配持分と注記の照合例", thumb:"images/article-diagrams/kessansho-yomikata-sony.svg?v=20261103", dialogue:false, hero:false},
  'shikaku-list.html':             {label:"資格選び", title:"資格探索ハブ｜資格名・目的と公式条件から探す", thumb:"images/article-diagrams/shikaku-list.svg?v=20261103", dialogue:false, hero:false},
  'eiken-jun1.html':               {label:"英検準1級", title:"英検準1級の準備｜要約・意見論述・4コマを分ける自作練習", thumb:"images/article-diagrams/eiken-jun1.svg?v=20261103", dialogue:false, hero:false},
  'eiken-jun2.html':               {label:"英検準2級", title:"英検準2級のEメール・面接｜質問を返す返信と2枚の絵を確認", thumb:"images/article-diagrams/eiken-jun2.svg?v=20261103", dialogue:false, hero:false},
  'eiken2.html':                   {label:"英検2級", title:"英検2級の要約・英作文｜内容を足さない要約と意見の自作例", thumb:"images/article-diagrams/eiken2.svg?v=20261103", dialogue:false, hero:false},
  'eiken3.html':                   {label:"英検3級", title:"英検3級の返信・面接｜二つの問いと1回放送を自作例で確認", thumb:"images/article-diagrams/eiken3.svg?v=20261103", dialogue:false, hero:false},
  'eiken3-grammar.html':           {label:"英検3級の文法", title:"英検3級の文法復習｜名詞・関係代名詞・間接疑問を自作例で確認", thumb:"images/article-diagrams/eiken3-grammar.svg?v=20261103", dialogue:false, hero:false},
  'eiken4.html':                   {label:"英検4級", title:"英検4級の形式と学習例｜35分の筆記・読解・時制を確認", thumb:"images/article-diagrams/eiken4.svg?v=20261103", dialogue:false, hero:false},
  'eiken5.html':                   {label:"英検5級", title:"英検5級の形式と自作練習｜50問・語句整序・be動詞を確認", thumb:"images/article-diagrams/eiken5.svg?v=20261103", dialogue:false, hero:false},
  'fp3-daigakusei.html':           {label:'FP3級',            title:'大学生のFP3級｜進路別の確認手順', thumb:'images/article-diagrams/fp3-daigakusei.svg'},
  'ielts.html':                    {label:'IELTS',            title:'IELTSの勉強法・スコア別攻略ガイド', thumb:'images/ielts-strategy-map.svg'},
  'toeic-730.html':                {label:"TOEIC730点の学習", title:"TOEIC730点の学習計画｜時間配分と複数文書の照合例", thumb:"images/article-diagrams/toeic-730.svg?v=20261103", dialogue:false, hero:false},
  'toeic-860.html':                {label:"TOEIC860点の学習", title:"TOEIC860点の学習計画｜断定の強さと複数条件を確認する自作例", thumb:"images/article-diagrams/toeic-860.svg?v=20261103", dialogue:false, hero:false},
  'toeic-900.html':                {label:"TOEIC", title:"TOEIC 900点を目指す勉強計画｜CEFRの読み方と技能別の自作例", thumb:'images/toeic-900-map.svg?v=20261102', dialogue:false},
  'toeic-600.html':                {label:"TOEIC600点の学習", title:"TOEIC600点を目標にする学習計画｜公式形式と基礎の確認例", thumb:"images/article-diagrams/toeic-600.svg?v=20261103", dialogue:false, hero:false},
};

/* ── サムネイル HTML（カードは記事固有の図解を最優先にする） ── */
Object.keys(ARTICLES).forEach(file => { ARTICLES[file].file = file; });

function escapeAttr(value){
  return String(value || '').replace(/[&<>"']/g, ch => ({
    '&':'&amp;',
    '<':'&lt;',
    '>':'&gt;',
    '"':'&quot;',
    "'":'&#39;'
  }[ch]));
}

function diagramThumbPath(slug){
  return slug ? `images/article-diagrams/${slug}.svg` : '';
}

function photoThumbPath(slug){
  return slug ? `images/article-thumbnails/${slug}.jpg` : '';
}

function thumbFallbacks(slug, original, current){
  return [...new Set([photoThumbPath(slug), original].filter(src => src && src !== current))].join('||');
}

function thumbHTML(a, cls){
  const c = cls || 'sq-thumb';
  const slug = a?.file?.replace(/\.html$/, '');
  const diagramThumb = diagramThumbPath(slug);
  const src = a?.thumbnail || diagramThumb || a?.thumb;
  if(src){
    const alt = `${a.title || a.label || 'Study Quest'} の記事サムネイル`;
    const fallbacks = thumbFallbacks(slug, a?.thumb, src);
    const fallback = fallbacks ? ` data-sq-thumb-fallbacks="${escapeAttr(fallbacks)}"` : '';
    return `<img class="${c}" src="${escapeAttr(src)}"${fallback} alt="${escapeAttr(alt)}" loading="lazy" decoding="async" width="640" height="360">`;
  }
  const label = (a && a.label) ? a.label : 'Study Quest';
  return `<div class="${c} ${c}--ph">${label}</div>`;
}

document.addEventListener('error', event => {
  const img = event.target;
  if(!(img instanceof HTMLImageElement)) return;
  const fallbacks = (img.dataset.sqThumbFallbacks || '').split('||').filter(Boolean);
  const index = Number(img.dataset.sqThumbFallbackIndex || '0');
  const fallback = fallbacks[index];
  if(!fallback) return;
  img.dataset.sqThumbFallbackIndex = String(index + 1);
  img.src = fallback;
}, true);

const CATS = {
  'IT・技術系':      {color:'#10B981', files:['itp.html','fe.html','ap.html','mos.html']},
  'ビジネス・経済系': {color:'#3B82F6', files:['boki.html','boki2.html','boki1.html','boki1-yobikou.html','fp3.html','fp.html','shindanshi.html','gaibuin.html','hisho.html','eisei-kanri.html']},
  '法律・会計系':    {color:'#8B5CF6', files:['cpa.html','takken.html','gyosei.html','sharoshi.html','zeirishi.html','shihoshoshi.html','mansion.html']},
  '医療・福祉系':    {color:'#EC4899', files:['kaigo.html','nurse.html','hoikushi.html','shakai-fukushi.html','iryo-jimu.html','kaigo-fukushi.html']},
  '技術・工業系':    {color:'#F97316', files:['kiken.html','denki.html','chori.html','kenchiku.html']},
  '語学・教養系':    {color:'#F59E0B', files:['toeic.html','eiken.html','eiken4.html','toefl.html','eiken1.html','kanken.html']},
  '継続・ツール':    {color:'#8CC63F', files:['keizoku.html','shakaijin-benkyou-jikan.html','shikaku-app.html']},
};

let LATEST = ['univ-boki-units.html','univ-ai-report-hack.html','univ-qualification-strategy.html','boki1-yobikou.html','daigakusei-keizoku.html','shukatsu-shikaku.html','hatarakinagara-shikaku.html','shikaku-zasetsu-riyu.html'];

async function loadLatestFromSitemap() {
  try {
    const res = await fetch('sitemap.xml');
    const text = await res.text();
    const xml = new DOMParser().parseFromString(text, 'text/xml');
    const entries = [...xml.querySelectorAll('url')]
      .map(u => ({
        file: (u.querySelector('loc')?.textContent || '').split('/').pop(),
        lastmod: u.querySelector('lastmod')?.textContent || ''
      }))
      .filter(e => e.lastmod && e.file.endsWith('.html') && ARTICLES[e.file])
      .sort((a, b) => b.lastmod.localeCompare(a.lastmod));
    if (entries.length > 0) LATEST = entries.slice(0, 8).map(e => e.file);
  } catch(e) {}
}

let POPULAR = [];

async function loadPopularArticles() {
  try {
    const res = await fetch(
      `${_SB_URL}/rest/v1/article_views?select=article_id,view_count&order=view_count.desc&limit=12`,
      { headers: { apikey: _SB_ANON, Authorization: 'Bearer ' + _SB_ANON } }
    );
    const data = await res.json();
    const files = data.map(d => d.article_id).filter(f => ARTICLES[f]);
    if (files.length >= 3) POPULAR = files;
  } catch(e) {}
}

const PAGE = location.pathname.split('/').pop() || '';
const IS_SEARCH_PAGE = PAGE === 'search.html';

/* 本文の判断を補助する、記事固有の情景ビジュアル。
   文章の代わりではなく、読者が自分の状況を重ねる導入にだけ使う。 */
const ARTICLE_STORY_VISUALS = {
  'takken-vs-gyosei.html': {
    src: 'images/article-story/takken-vs-gyosei-choice.jpg',
    alt: '家の模型と法律書類を前に、宅建と行政書士の学習ルートを考える学習者',
    caption: '先に決めるのは「どちらが上か」ではなく、自分が目指す働き方と今かけられる学習時間です。'
  },
  'boki2-ochita.html': {
    src: 'images/article-story/boki2-retry-plan.jpg',
    alt: '練習問題の答案と学習ノートを前に、簿記2級の再受験計画を立て直す学習者',
    caption: '不合格直後は、全部をやり直すより先に失点を分けて、次の一手を小さく決めます。'
  }
};

/*
 * AdSenseの「独自性が著しく低い」という指摘への第一段階。
 * 記事ごとに編集部の判断基準・運営者の実体験との接点・読者が試す手順を変える。
 * 汎用的な励まし文を全ページへ複製するのではなく、代表記事だけに固有のメモを表示する。
 */
const ORIGINALITY_NOTES = {
  'boki.html': {
    title: 'Study Quest編集部の入口判断',
    lead: '簿記を始める人が最初に迷うのは、教材選びより「どこまでを今日やるか」です。この入口では、3級の全体像をつかんだあと、論点記事へ迷わず移れる順番を優先しています。',
    points: [
      '最初の1周は、仕訳・決算・財務諸表を完璧にせず、取引が帳簿から決算書へ流れる道筋を確認する。',
      '2周目からは、間違いを「勘定科目」「金額」「タイミング」「問題文の読み落とし」に分類する。',
      '同じ分類のミスが3回続いたら、先へ進む前に該当する論点記事へ戻る。これをStudy Questの進捗チェックで記録する。'
    ]
  },
  'boki1.html': {
    title: 'Study Quest編集部の判断メモ',
    lead: 'このページは簿記1級の合格体験談ではありません。1級の学習経験がある若葉が、2級合格後に感じた段差を「理解」「演習」「時間配分」の3つに分け、学習計画へ落とし込むための編集部メモです。',
    points: [
      '4科目を毎日均等に触るのではなく、週の前半に理解、後半に時間を測った混合問題を置く。',
      '解けなかった問題は、知識不足と計算手順の崩れを分けて記録する。対策が違うため、同じ「不正解」でまとめない。',
      '1科目を伸ばす週でも、他の科目を完全に止めない。足切りを意識した最低限の接触時間を残す。'
    ]
  },
  'boki3-progress.html': {
    title: 'このページを学習記録として使う方法',
    lead: 'ここは読み物ではなく、簿記3級の学習順を見失わないためのチェックページです。記事を開いた数ではなく、「説明できる」「例題を解ける」の2段階で進捗を判断します。',
    points: [
      '最初はゼロからの簿記シリーズを上から進め、用語だけでなく仕訳が決まる理由を1行で説明する。',
      '論点記事を読んだら、過去問で1問だけ確認してからチェックする。読了と理解を同じ扱いにしない。',
      'チェックが止まった場所は弱点ではなく、次に戻る場所。未完了を失敗扱いせず、再開地点として使う。'
    ]
  },
  'boki3-genkin.html': {
    title: '小切手を見たら、振出人を先に見る',
    lead: '若葉が「現金の範囲」で一度手を止めた経験から、このページでは用語を増やす前に、問題文のどこを見るかを固定しています。小切手を受け取ったら、まず振出人、次に直ちに当座預金へ入れたかを確認します。',
    points: [
      '取引先が振り出した小切手を受け取っただけなら、通貨代用証券として「現金」を考える。',
      '当社が以前に振り出した小切手なら、「自己振出小切手」として当座預金の減少を取り消す。',
      '取引先振出でも、直ちに当座預金へ預け入れたと書かれていれば、現金を経由せず当座預金で処理する。'
    ]
  },
  'cpa-dokugaku.html': {
    title: '合格者目線ではなく、挑戦者目線で読む',
    lead: '運営者は公認会計士試験に合格したわけではなく、約1年半学習して途中で簿記1級へ切り替えました。そのため、このページでは合格を保証する口調を避け、独学を選ぶ条件と撤退ラインを整理しています。',
    points: [
      '独学を選ぶ前に、学習時間・答案の採点・質問先を自分で用意できるか確認する。',
      '教材費だけでなく、勉強の遅れを発見する模試や答練の費用も計画に入れる。',
      '一定期間たっても弱点が特定できない場合は、独学へのこだわりを見直す。手段の変更は失敗ではない。'
    ]
  },
  'cpa-akirameta-shukatsu.html': {
    title: '会計士を諦めた経験を、進路判断に変える',
    lead: '受験中にしたこと、証拠にできる記録、応募先の業務との接点を分けて整理します。架空の記入例と、自分の事実へ置き換えるための確認点を掲載しています。採用評価や本人の経歴を創作するものではありません。',
    points: [
      'まず「試験が嫌になった」のか、「会計の学習自体が合わない」のかを分ける。',
      '学習で残った知識、使った時間、今後ほしい働き方を表にして、次の資格との重なりを確認する。',
      '撤退を失敗と決めつけず、次の選択で過去の学習をどこまで活かせるかを見直す。'
    ]
  },
  'cpa-daigakusei-kakugo.html': {
    title: '大学生が長期資格に入る前の確認表',
    lead: '大学生の資格挑戦は、勉強時間だけでなく授業・試験・生活費との衝突まで含めて考える必要があります。運営者自身の大学生活と会計士試験の学習経験をもとに、始める前の確認項目をまとめています。',
    points: [
      '週の固定予定を先に書き、毎日できる前提ではなく、崩れても戻れる最低学習量を決める。',
      '予備校や教材を買う前に、半年分の費用と、アルバイト・授業との両立方法を確認する。',
      '受験を続ける理由を「周りが取るから」以外の言葉で書けないなら、まず短い資格で学習習慣を試す。'
    ]
  },
  'daigakusei-nenkin.html': {
    title: '学生向けに、制度説明を行動へつなげる',
    lead: '学生納付特例は、制度を知るだけでは手続きにつながりません。このページでは「自分が対象か」「どこへ申請するか」「将来追納するか」を順番に確認できるようにしています。',
    points: [
      'まず学生であることと対象期間を確認し、前年所得の条件を家族の収入と混同しない。',
      '申請先と必要書類を公式案内で確認し、未納のまま放置する選択をしない。',
      '猶予された保険料を将来どう扱うか、卒業後の収入見込みと一緒に考える。'
    ],
    source: '<a href="https://www.nenkin.go.jp/service/kokunen/menjo/20150514.html?id=3896" target="_blank" rel="noopener">日本年金機構の学生納付特例案内</a>を基準に更新しています。'
  },
  'kessansho-yomikata-sony.html': {
    title: '決算書を「読む順番」に落とす',
    lead: '決算書解説で数字を並べるだけでは、読者は自分で判断できません。このページでは、ソニーの公開資料を題材に、会社名を変えても使える読み方の順番へ分解しています。',
    points: [
      '最初に売上高と営業利益を見て、本業の規模と利益の方向をつかむ。',
      '次に営業キャッシュフローと投資キャッシュフローを見て、利益が現金の動きと一致しているか確かめる。',
      '最後に注記とセグメント情報へ進み、数字の増減を事業の出来事に結びつける。'
    ],
    source: '数値は対象年度の企業開示資料を確認し、年度が変わった場合は本文の更新日と資料リンクを更新する方針です。'
  },
  'keizoku.html': {
    title: '「やる気」ではなく、再開まで設計する',
    lead: 'Study Questは、勉強が続かなかった運営者自身の課題から作っています。独自の視点として、毎日完璧に続ける方法ではなく、途切れた翌日に戻れる仕組みを中心に整理しました。',
    points: [
      '目標を勉強時間だけにせず、今日やる論点と終了条件まで小さくする。',
      '記録が空いた日を削除せず、再開した日から次の小さなクエストを置く。',
      'アプリは記録のために使い、勉強そのものを長くする通知や装飾は増やしすぎない。'
    ]
  },
  'shikaku-app.html': {
    title: '学習アプリを機能数で比較しない',
    lead: '学習アプリ比較でありがちな「機能が多い順ランキング」を避け、資格勉強を続けられるかという観点で比較軸を作っています。Study Quest自身も比較対象に含め、向かない人を隠しません。',
    points: [
      '記録の入力が勉強を止めるほど重くないかを確認する。',
      '試験日・教材・論点の進捗を、自分の勉強単位で残せるかを見る。',
      'ランキング機能が必要な人と、一人で静かに記録したい人を同じ結論にしない。'
    ]
  },
  'itp.html': {
    title: 'ITパスポートを、学習の入口として使う',
    lead: 'このページでは、IT用語を大量に暗記する順番ではなく、ストラテジ・マネジメント・テクノロジの3分野を生活や大学の課題に接続して覚える順番を提案しています。',
    points: [
      '知らない用語を単語帳へ送る前に、誰が・何を・何のために使う言葉かを1文で書く。',
      '過去問で間違えた理由を、用語の意味・計算・選択肢の読み違いに分ける。',
      '合格後にFEや業務へ進むかどうかを、試験勉強の途中で考えられるよう関連記事へ接続する。'
    ]
  },
  'toeic.html': {
    title: 'スコアではなく、次の行動を決める',
    lead: 'TOEIC対策は、点数のランキングを見るだけでは学習が続きません。Study Questでは、模試の失点をPartと原因に分け、次の1週間の練習へ変換する方法を重視しています。',
    points: [
      '正解数だけでなく、語彙・文法・聞き取り・時間切れのどれで落としたかを記録する。',
      '毎週すべてのPartを触るのではなく、最も多い失点原因を1つだけ優先する。',
      '目標スコアを上げる前に、次回受験で変える行動を1行で書く。'
    ]
  }
};

const ARTICLE_DIALOGUES = {
  'toeic-600.html': [
    ['question', '受験生', '公式問題集のPart7を開いたら、長文が大量すぎて……全部ちゃんと読まなきゃと思ったら、それだけで心が折れました。'],
    ['note', '若葉', 'その気持ち、めちゃくちゃ分かります。でも600点突破のチート技は、満点を狙いにいかないことなんだ！全部読もうとするから絶望するんだよ。'],
    ['question', '受験生', 'え、読まなくていいんですか……？'],
    ['note', '若葉', 'まずは点数が伸びやすいリスニングと、パターンで秒殺できるPart5の「文法・単語のハコ」を最優先で味方につける。そしてPart7の最後は、綺麗に塗り絵（選択肢を統一してマーク）する。600点はそういう割り切りゲームなんだよ。']
  ],
  'fe-vs-ap.html': [
    ['question', '受験生', 'プログラミングが本当に苦手で、基本情報の午後試験（アルゴリズム必須）が不安すぎます……。'],
    ['note', '若葉', 'その悩み、めちゃくちゃ分かります。実はプログラミングが苦手なら、無理に基本情報で消耗するより、最初から応用情報を狙う手もあるんだよ。'],
    ['question', '受験生', 'え、応用情報の方が難しいんじゃないんですか？'],
    ['note', '若葉', '応用情報の午後試験は11題から5題を選べるから、「経営戦略」「サービスマネジメント」みたいな文系科目だけで固めれば、プログラミングなしで合格ラインに届く。実は基本情報より戦いやすいケースもあるんだよ。']
  ],
  'daigakusei-keizai-shikaku.html': [
    ['question', '後輩', 'なんとなく周りに流されて、就活のためにTOEICでも受けようかなと思ってます……600点くらい取れれば安心ですよね？'],
    ['note', '若葉', 'ちょっと待って。経済・経営学部の最大の強みは「数字（会計）が読めること」なんだ。評価のブレが大きい英語に先に逃げる前に、市場価値がほぼ確定している日商簿記2級のハコ（盾）を最優先で回収しにいくのが、一番賢いチート戦略だよ。'],
    ['question', '後輩', 'TOEICより簿記の方が優先なんですか？意外です……。'],
    ['note', '若葉', 'TOEIC600点台は、正直なところ就活市場ではほとんど評価されないのが現実。同じ時間を使うなら簿記2級を取った方が、面接官の反応は全然違う。英語は簿記を固めてから、730点以上を本気で狙う方が費用対効果が高いよ。']
  ],
  'boki2-moshi-honban.html': [
    ['question', '受験生', '模試だと7割取れるのに、本番の過去問だと急に解けなくなります……。自分は本番に弱いんでしょうか？'],
    ['note', '若葉', 'その結論、実はちょっと早いです。原因は「性格」じゃなく、①言い回しへの対応力②時間配分③特定分野の穴のどれかであることがほとんどですよ。'],
    ['question', '受験生', 'どうやって見分ければいいですか？'],
    ['note', '若葉', '直近の模試の間違いを「知識不足・読み取りミス・計算ミス・時間切れ」に分類してみてください。どれが一番多いかで、直す場所がかなり絞れます。']
  ],
  'boki2-cbt-vs-paper.html': [
    ['question', '受験生', 'ネット試験と紙の試験、どっちの方が合格しやすいですか？'],
    ['note', '若葉', '難易度の安定性はCBTが有利です。ただし2級は複雑な下書きが増えるので、PC画面だと計算用紙のやりくりが大変になります。どちらが合うかは自分のスタイル次第です。'],
    ['question', '受験生', '計算用紙って、どうやって工夫すればいいですか？'],
    ['note', '若葉', '1枚を4分割して、問題番号ごとにエリアを決めておくのが一番です。本番前の模試で練習しておくと焦らなくなります。']
  ],
  'boki2-next-exam.html': [
    ['question', '受験生', '統一試験の日にネット試験でも受けられますか？'],
    ['note', '若葉', '第176回の2027年6月13日はネット試験の休止期間に入ります。方式ごとに日程を見てみましょう。'],
    ['question', '受験生', '12週間のうち1週間は勉強できそうにありません。'],
    ['note', '若葉', '使える11週で予定を組みましょう。週405分を確保する例なら、合計74時間15分です。']
  ],
  'boki2.html': [
    ['question', '受験生', '簿記2級って、3級の延長だと思って始めても大丈夫ですか？'],
    ['note', '若葉', '半分はその通りです。ただ、工業簿記はまったく新しい科目なので、3級の延長だけで考えると途中で止まりやすいです。'],
    ['question', '受験生', 'じゃあ最初に何を意識すればいいですか？'],
    ['note', '若葉', '商業簿記を進めながら、早い段階で工業簿記の全体像だけでも見てください。「原価が材料から製品へ流れる」とわかるだけで、後半の伸び方が変わります。']
  ],
  'boki.html': [
    ['question', '受験生', '簿記って、3級から始めるべきですか？いきなり2級は無理ですか？'],
    ['note', '若葉', '初学者なら3級からがいいです。仕訳の感覚がないまま2級に入ると、工業簿記以前に商業簿記で苦しくなります。'],
    ['question', '受験生', '3級を取ったあと、すぐ2級に進んだ方がいいですか？'],
    ['note', '若葉', '記憶が新しいうちに進むのがおすすめです。3級の仕訳感覚が残っているうちに、2級の商業簿記へ橋をかけるとスムーズです。']
  ],
  'boki1.html': [
    ['question', '受験生', '簿記1級って、独学でも本当に狙えますか？'],
    ['note', '若葉', '狙えます。ただし、短期勝負というより長期戦です。特に会計学の理論で止まりやすいので、質問できる環境や動画教材を組み合わせた方が現実的です。'],
    ['question', '受験生', '最初から4科目を全部進めるべきですか？'],
    ['note', '若葉', '最初は工業簿記・原価計算から入るのがおすすめです。2級の知識が活きやすく、早めに得点源を作れるからです。']
  ],
  'fp.html': [
    ['question', '受験生', 'FP2級って、暗記だけでいけますか？'],
    ['note', '若葉', '暗記だけだと税金・金融・相続の計算で止まりやすいです。用語を覚えたら、すぐ過去問で「どう聞かれるか」まで確認しましょう。'],
    ['question', '受験生', '金財とFP協会はどっちを選べばいいですか？'],
    ['note', '若葉', '迷うならFP協会が入りやすいです。金融業界寄りで計算問題をしっかり鍛えたいなら金財も選択肢になります。']
  ],
  'keizoku.html': [
    ['question', '受験生', '勉強を続けたいのに、毎回途中で止まります。意志が弱いんでしょうか？'],
    ['note', '若葉', '意志だけの問題ではないです。続く人は、やる気がある日だけ頑張っているのではなく、記録・時間帯・小さい目標を仕組みにしています。'],
    ['question', '受験生', 'まず何から変えればいいですか？'],
    ['note', '若葉', '今日やる量を小さくしてください。「30分だけ」「問題3問だけ」でも記録に残す。継続は、完璧な日より途切れない日の方が強いです。']
  ],
  'shukatsu-shikaku.html': [
    ['question', '大学生', '就活のために資格を取るなら、何から始めるのがいいですか？'],
    ['note', '若葉', '志望業界が決まっているなら、その業界に直結する資格からです。迷っているなら、簿記2級・TOEIC・ITパスポートは使いやすい土台になります。'],
    ['question', '大学生', '資格があれば就活で有利になりますか？'],
    ['note', '若葉', '資格だけで決まるわけではありません。ただ、勉強を継続して結果を出した証拠として語れるなら、面接でかなり強くなります。']
  ],
  'hatarakinagara-shikaku.html': [
    ['question', '社会人', '働きながら資格を取るのって、やっぱりきついですか？'],
    ['note', '若葉', 'きついです。だからこそ、最初から長時間を狙わない方がいいです。平日は短く、休日に少し厚くする設計が現実的です。'],
    ['question', '社会人', '途中で疲れて止まるのが怖いです。'],
    ['note', '若葉', '疲れる前提で計画しましょう。毎日2時間ではなく、平日30分でも進む資格を選ぶと、合格までの道が見えやすくなります。']
  ],
  'tenshoku-shikaku.html': [
    ['question', '社会人', '転職のために資格を取れば、すぐ有利になりますか？'],
    ['note', '若葉', '資格単体ではなく、実務経験と組み合わせて強くなります。経理なら簿記、不動産なら宅建、ITなら基本情報のように、職種とつなげて選ぶのが大事です。'],
    ['question', '社会人', '迷ったらどの資格を選ぶべきですか？'],
    ['note', '若葉', '転職先の求人票を見て、よく出てくる資格を選んでください。市場が求めている言葉に合わせるのが一番堅いです。']
  ],
  'univ-boki-units.html': [
    ['question', '大学生', '大学の会計の授業って、資格勉強と一緒に進めた方がいいですか？'],
    ['note', '若葉', '絶対に一緒に進めた方がいいです。資格テキストで予備知識があると、同じ内容が講義で出たとき「知ってる！」となって定着率が全然違います。'],
    ['question', '大学生', '教授への質問って、実際に行ったことありますか？'],
    ['note', '若葉', 'あります。連結会計の内部取引消去で詰まっていたとき、オフィスアワーで教授に聞いたら1時間みっちり教えてもらいました。無料の個別指導は本当に最強です。']
  ]
};

function getArticleDialogue(){
  if(ARTICLE_DIALOGUES[PAGE]) return ARTICLE_DIALOGUES[PAGE];
  const article = ARTICLES[PAGE];
  if(!article || article.dialogue === false || PAGE === 'boki2-ochita.html') return null;
  if(article.label.includes('簿記')){
    return [
      ['question', '受験生', 'この論点、テキストを読んでもいまいちつながりません。'],
      ['note', '若葉', '簿記は用語だけを追うと難しく見えます。まず「何が増えて、何が減ったのか」を先に見てから仕訳に戻ると理解しやすいです。'],
      ['question', '受験生', 'いきなり暗記しなくてもいいんですか？'],
      ['note', '若葉', '最初は暗記より流れです。例題を1つ解いて、なぜその科目が左・右に来るのかを確認しましょう。']
    ];
  }
  if(article.label.includes('資格比較')){
    return [
      ['question', '受験生', 'どっちを選べばいいか、調べるほど迷います。'],
      ['note', '若葉', '迷ったときは、難易度より「合格後に何へつながるか」で見てください。資格は取ることより、次の行動に使えることが大事です。'],
      ['question', '受験生', '自分に合う方を選ぶコツはありますか？'],
      ['note', '若葉', '今の生活で続けられる勉強量と、目指す仕事に近い方を選ぶのが現実的です。続かない計画は、どれだけ正しくても機能しません。']
    ];
  }
  if(['まとめ','社会人向け','大学生向け','勉強法','継続・ツール','挫折・再開'].some(label => article.label.includes(label))){
    return [
      ['question', '受験生', '資格が多すぎて、何から始めればいいかわかりません。'],
      ['note', '若葉', 'まずは「今の自分に必要な理由」がある資格に絞りましょう。人気ランキングより、生活に組み込めるかが大切です。'],
      ['question', '受験生', '途中で飽きそうなのが不安です。'],
      ['note', '若葉', '飽きる前提で、記録と小さな達成感を作るのがおすすめです。続けられる仕組みまで含めて資格選びです。']
    ];
  }
  return [
    ['question', '受験生', 'この資格、独学でも進められますか？'],
    ['note', '若葉', '独学でも進められます。ただし、最初に試験範囲と必要時間を把握して、教材を1つに絞ることが大事です。'],
    ['question', '受験生', '最初に全部理解しようとしなくてもいいですか？'],
    ['note', '若葉', '大丈夫です。1周目は全体像、2周目で理解、問題演習で定着。この順番で進めると迷いにくくなります。']
  ];
}

/*
 * 旧記事の会話は「受験生が若葉先生へ質問する」構図で書かれていた。
 * 左を匿名の学習中の受験生、右を同じ受験生である若葉の学習メモにして、
 * 教える／教わる関係ではなく、つまずきと調べたことを共有する短い導入へ統一する。
 * ARTICLE_DIALOGUES は新規・個別設計用のデータなので、旧形式の置換では使わない。
 */
function getPeerLearningDialogue(){
  const article = ARTICLES[PAGE] || {};
  const label = article.label || '';

  if(label.includes('簿記')){
    return [
      ['student', '学習中の受験生', 'この論点、仕訳だけを追うと途中で迷ってしまいます。まず何が増えて、何が減ったのかを整理したいです。'],
      ['note', '若葉', '私も最初は用語を暗記しようとして止まりました。例題を1つ使って、お金やモノの流れを先に確認すると、仕訳の理由がつながりました。', 'research'],
      ['student', '学習中の受験生', '次に問題を解くとき、どこを見直せばよさそうですか？'],
      ['note', '若葉', '間違えた理由を「用語・計算・読み取り」に分けてメモします。1つだけ直す場所を決めてから次の問題へ進むと、復習が続けやすくなります。', 'plan']
    ];
  }
  if(label.includes('FP')){
    return [
      ['student', '学習中の受験生', '数字や制度が多くて、最初から全部を覚えようとすると手が止まりそうです。'],
      ['note', '若葉', '私も同じところで迷いました。先に全体の流れを見て、問題で出会った数字だけを根拠と一緒に確認する方法にすると整理しやすくなりました。', 'research'],
      ['student', '学習中の受験生', '今日の学習では、何を1つ持ち帰ればいいですか？'],
      ['note', '若葉', 'この記事の図や例題から、判断の軸を1行で書き残します。次に似た問題を見たとき、同じ軸で確認できる状態を目指します。', 'plan']
    ];
  }
  if(/TOEIC|英検|TOEFL|IELTS|英語/.test(label)){
    return [
      ['student', '学習中の受験生', 'やることが多すぎて、どの勉強から始めるべきか迷っています。'],
      ['note', '若葉', '私も一度に全部を進めようとして続きませんでした。模試や演習で止まった理由を1つ選び、次の1週間はそこだけに絞ると動き出しやすくなります。', 'insight'],
      ['student', '学習中の受験生', '次の学習で試せる小さな行動はありますか？'],
      ['note', '若葉', '今日の失点や知らなかった語句を、短く記録しておきます。次回はその記録を開いてから始めるだけでも、同じ迷いを減らせます。', 'plan']
    ];
  }
  if(label.includes('資格比較')){
    return [
      ['student', '学習中の受験生', '比べる項目が多くて、調べるほどどちらを選ぶか迷っています。'],
      ['note', '若葉', '私が迷ったときは、難しさだけで決めず、合格後に何へつながるかと今の生活で続けられる量を並べました。比較する軸が決まると選びやすくなります。', 'insight'],
      ['student', '学習中の受験生', '最後に確認しておきたいことは何ですか？'],
      ['note', '若葉', '選んだ後の最初の1週間で何をするかまで書いておきます。資格を選ぶことより、始められる計画にすることを優先します。', 'plan']
    ];
  }
  return [
    ['student', '学習中の受験生', 'この記事の内容、自分の状況にどう当てはめればいいか迷っています。'],
    ['note', '若葉', '私も同じように迷ったので、まず試験範囲・必要な準備・今日できることに分けて調べました。順番を小さくすると、次に読む場所が見えやすくなります。', 'research'],
    ['student', '学習中の受験生', '今の自分が最初に確認するなら、どこですか？'],
    ['note', '若葉', 'この記事から持ち帰ることを1つだけ選び、次の学習で試します。記録に残しておけば、次に同じところで止まったときもやり直しやすくなります。', 'plan']
  ];
}

function getDialoguePresentation(role, text, explicitTone){
  if(role === 'student' || role === 'question'){
    const isWorry = /不安|怖|苦手|落ち|真っ白|あやふや|迷|きつ|止ま|心が折|飽き|焦/.test(text);
    return isWorry
      ? {tone:'worry', name:'受験生のつまずき', image:'images/chat-avatar-student-worry-v1.png', alt:'困っている学習中の受験生'}
      : {tone:'question', name:'学習中の受験生', image:'images/chat-avatar-student-question-v1.png', alt:'考えている学習中の受験生'};
  }
  if(explicitTone){
    return {
      question: {tone:'question', name:'学習中の受験生', image:'images/chat-avatar-student-question-v1.png', alt:'考えている学習中の受験生'},
      worry: {tone:'worry', name:'受験生のつまずき', image:'images/chat-avatar-student-worry-v1.png', alt:'困っている学習中の受験生'},
      research: {tone:'research', name:'若葉（勉強中）の学習メモ', image:'images/chat-avatar-wakaba-research-v1.png', alt:'考えを整理している若葉'},
      insight: {tone:'insight', name:'若葉（勉強中）の気づき', image:'images/chat-avatar-wakaba-insight-v1.png', alt:'気づいた若葉'},
      plan: {tone:'plan', name:'若葉（勉強中）の次の一歩', image:'images/chat-avatar-wakaba-plan-v1.png', alt:'前向きに考える若葉'}
    }[explicitTone];
  }
  if(/次|始め|まず|計画|進め|確認|練習|取り組|記録|申し込|選ぶ|行動/.test(text)){
    return {tone:'plan', name:'若葉（勉強中）の次の一歩', image:'images/chat-avatar-wakaba-plan-v1.png', alt:'前向きに考える若葉'};
  }
  if(/理由|流れ|見分け|整理|分類|なぜ|考え|イメージ|覚え/.test(text)){
    return {tone:'insight', name:'若葉（勉強中）の気づき', image:'images/chat-avatar-wakaba-insight-v1.png', alt:'気づいた若葉'};
  }
  return {tone:'research', name:'若葉（勉強中）の学習メモ', image:'images/chat-avatar-wakaba-research-v1.png', alt:'考えを整理している若葉'};
}

function renderDialogue(rows){
  return rows.map(([role, _name, text, explicitTone]) => {
    const participant = role === 'note' ? 'note' : 'student';
    const presentation = getDialoguePresentation(participant, text, explicitTone);
    return `
    <div class="sq-chat-row ${participant} ${presentation.tone}">
      <div class="sq-chat-avatar ${presentation.tone}"><img src="${presentation.image}" alt="${presentation.alt}" width="56" height="56" loading="lazy"></div>
      <div>
        <div class="sq-chat-name">${presentation.name}</div>
        <div class="sq-chat-bubble">${_escHtml(text)}</div>
      </div>
    </div>
  `;
  }).join('');
}

/* ── Supabase / Auth ── */
const _SB_URL  = 'https://ydexcwnwrbrfikujocon.supabase.co';
const _SB_ANON = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlkZXhjd253cmJyZmlrdWpvY29uIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzM5ODk5ODAsImV4cCI6MjA4OTU2NTk4MH0.dO4PGYDlVrYsrcPgPuQFgzU8fCVvJ0R4gdGBmeAs-OQ';

let _sb = null;
let _artUser = null;

async function _initSB() {
  if (_sb) return;
  return new Promise(resolve => {
    const init = () => {
      _sb = window.supabase.createClient(_SB_URL, _SB_ANON);
      _sb.auth.getSession().then(({ data }) => {
        _artUser = data.session?.user || null;
        resolve();
      }).catch(() => resolve());
    };
    if (window.supabase && window.supabase.createClient) { init(); return; }
    const s = document.createElement('script');
    s.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.js';
    s.onload = init;
    s.onerror = () => resolve();
    document.head.appendChild(s);
  });
}

function _loginGoogle() {
  if (!_sb) return;
  _sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: location.href } });
}

async function _loginAnonymous(nickname) {
  if (!_sb) return;
  const { data, error } = await _sb.auth.signInAnonymously();
  if (error || !data?.user) {
    alert('エラーが発生しました。時間をおいて再度お試しください。');
    return;
  }
  await _sb.auth.updateUser({ data: { full_name: nickname } });
  location.reload();
}

// ニックネーム入力フォーム（Googleログイン不要の匿名投稿用）
function _buildNicknameForm(container) {
  const wrap = document.createElement('div');
  wrap.className = 'sq-anon-login';
  wrap.innerHTML = `
    <input type="text" class="sq-anon-nickname" placeholder="ニックネーム" maxlength="20">
    <button class="sq-anon-start-btn">この名前で始める</button>
  `;
  container.appendChild(wrap);
  const input = wrap.querySelector('.sq-anon-nickname');
  const btn = wrap.querySelector('.sq-anon-start-btn');
  const start = () => {
    const name = input.value.trim();
    if (!name) { input.focus(); return; }
    btn.disabled = true;
    btn.textContent = '開始中...';
    _loginAnonymous(name);
  };
  btn.addEventListener('click', start);
  input.addEventListener('keydown', e => { if (e.key === 'Enter') start(); });
}

async function _logoutArt() {
  if (_sb) await _sb.auth.signOut();
  _artUser = null;
  location.reload();
}

async function _getToken() {
  if (!_sb) return _SB_ANON;
  const { data } = await _sb.auth.getSession();
  return data.session?.access_token || _SB_ANON;
}

async function _fetchCounts(id) {
  try {
    const r = await fetch(
      `${_SB_URL}/rest/v1/article_reactions?article_id=eq.${encodeURIComponent(id)}&select=reaction_type`,
      { headers: { 'apikey': _SB_ANON, 'Authorization': 'Bearer ' + _SB_ANON } }
    );
    const data = await r.json();
    const c = { helpful: 0, learned: 0, motivated: 0 };
    if (Array.isArray(data)) data.forEach(row => { if (c[row.reaction_type] !== undefined) c[row.reaction_type]++; });
    return c;
  } catch { return { helpful: 0, learned: 0, motivated: 0 }; }
}

function _relTime(ts) {
  const diff = Date.now() - new Date(ts).getTime();
  const min = Math.floor(diff / 60000);
  if (min < 1) return 'たった今';
  if (min < 60) return min + '分前';
  const h = Math.floor(min / 60);
  if (h < 24) return h + '時間前';
  const d = Math.floor(h / 24);
  if (d < 30) return d + '日前';
  return new Date(ts).toLocaleDateString('ja-JP');
}

function _escHtml(str) {
  return String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

const ARTICLE_THEME_KEY = 'sq2_theme';
const ARTICLE_THEME_MANUAL_KEY = 'sq2_theme_manual';
const ARTICLE_THEME_MODE_KEY = 'sq2_theme_mode';

function getArticleThemeMode(){
  const mode = localStorage.getItem(ARTICLE_THEME_MODE_KEY);
  if(mode === 'system' || mode === 'light' || mode === 'dark') return mode;

  const saved = localStorage.getItem(ARTICLE_THEME_KEY);
  const manual = localStorage.getItem(ARTICLE_THEME_MANUAL_KEY);
  if(saved && manual && (saved === 'light' || saved === 'dark')) return saved;
  return 'system';
}

function resolveArticleTheme(mode = getArticleThemeMode()){
  if(mode === 'light' || mode === 'dark') return mode;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function applyArticleTheme(theme){
  document.documentElement.setAttribute('data-theme', theme);
  document.documentElement.setAttribute('data-theme-mode', getArticleThemeMode());
}

function setArticleThemeMode(mode){
  if(mode === 'system'){
    localStorage.setItem(ARTICLE_THEME_MODE_KEY, 'system');
    localStorage.removeItem(ARTICLE_THEME_MANUAL_KEY);
  } else {
    localStorage.setItem(ARTICLE_THEME_MODE_KEY, mode);
    localStorage.setItem(ARTICLE_THEME_KEY, mode);
    localStorage.setItem(ARTICLE_THEME_MANUAL_KEY, '1');
  }
  applyArticleTheme(resolveArticleTheme(mode));
  syncThemeControls();
}

function syncThemeControls(){
  const group = document.getElementById('sq-article-theme-toggle');
  if(!group) return;
  const mode = getArticleThemeMode();
  group.querySelectorAll('[data-theme-mode]').forEach(btn => {
    const active = btn.getAttribute('data-theme-mode') === mode;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  });
}

applyArticleTheme(resolveArticleTheme());
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
  if(getArticleThemeMode() === 'system'){
    applyArticleTheme(e.matches ? 'dark' : 'light');
    syncThemeControls();
  }
});

/* ── スタイル ── */
function injectStyles(){
  const s = document.createElement('style');
  s.textContent = `
html[data-theme="light"]{
  --sq-text:#1A202C;
  --sq-muted:#718096;
  --sq-soft:#4A5568;
  --sq-border:rgba(26,32,44,.10);
  --sq-border-strong:rgba(140,198,63,.28);
  --sq-page:#FFFFFF;
  --sq-surface:#FFFFFF;
  --sq-surface-soft:#F7FAFC;
  --sq-surface-strong:#EEF3FB;
  --sq-accent:#8CC63F;
  --sq-accent-bright:#A9D86F;
  --sq-highlight-text:#547C17;
  --sq-highlight-bg:rgba(140,198,63,.16);
  --sq-marker-bg:rgba(140,198,63,.18);
  --sq-marker-shadow:rgba(140,198,63,.26);
  --sq-cta-text:#0A0A0F;
  --sq-shadow:0 12px 28px rgba(15,23,42,.08);
  --sq-shadow-strong:0 18px 36px rgba(15,23,42,.10);
  --bg:#FFFFFF;
  --light:#F7FAFC;
  --text:#1A202C;
  --muted:#718096;
  --border:#E2E8F0;
  --green:#8CC63F;
  --green2:#6AAF2B;
}
html[data-theme="dark"]{
  --sq-text:#E8EEF8;
  --sq-muted:#9BA7BB;
  --sq-soft:#CCD6E5;
  --sq-border:#273247;
  --sq-border-strong:rgba(140,198,63,.24);
  --sq-page:#0B0F17;
  --sq-surface:#121826;
  --sq-surface-soft:#151A2A;
  --sq-surface-strong:#101522;
  --sq-accent:#8CC63F;
  --sq-accent-bright:#B6E27C;
  --sq-highlight-text:#C8F08D;
  --sq-link:var(--sq-highlight-text);
  --sq-highlight-bg:rgba(140,198,63,.18);
  --sq-marker-bg:rgba(140,198,63,.20);
  --sq-marker-shadow:rgba(140,198,63,.30);
  --sq-cta-text:#0A0A0F;
  --sq-shadow:0 12px 28px rgba(0,0,0,.18);
  --sq-shadow-strong:0 18px 36px rgba(5,10,20,.26);
  --bg:#0B0F17;
  --light:#151A2A;
  --text:#E8EEF8;
  --muted:#9BA7BB;
  --border:#273247;
  --green:#8CC63F;
  --green2:#B6E27C;
}
html[data-theme="dark"]{
  background:var(--sq-page) !important;
}
html[data-theme="light"]{
  background:#FFFFFF !important;
}
html[data-theme="light"] section.sq-facts-sources > ul > li > a[href]{
  --green2:#3B7A16;
}
html[data-theme="light"] body{
  background:#FFFFFF !important;
  color:var(--sq-text) !important;
}
html[data-theme="light"] nav{
  background:rgba(255,255,255,.75) !important;
  backdrop-filter:blur(20px) saturate(200%) !important;
  -webkit-backdrop-filter:blur(20px) saturate(200%) !important;
  border-bottom:1px solid rgba(26,32,44,.08) !important;
}
nav{
  box-shadow:inset 0 1px 0 rgba(255,255,255,.55), inset 0 -1px 0 rgba(255,255,255,.06);
}
html[data-theme="dark"] nav{
  box-shadow:inset 0 1px 0 rgba(255,255,255,.10), inset 0 -1px 0 rgba(0,0,0,.15);
}
html[data-theme="light"] .nav-inner{max-width:1100px;}
html[data-theme="light"] .nav-logo{color:#8CC63F;}
html[data-theme="light"] .nav-cta{box-shadow:0 10px 24px rgba(140,198,63,.16);}
html[data-theme="light"] .breadcrumb,
html[data-theme="light"] .breadcrumb a,
html[data-theme="light"] .meta{color:#718096;}
html[data-theme="light"] h1,
html[data-theme="light"] h2,
html[data-theme="light"] h3{color:#1A202C !important;}
html[data-theme="light"] p,
html[data-theme="light"] ul,
html[data-theme="light"] ol,
html[data-theme="light"] li,
html[data-theme="light"] td{color:#2D3748;}
html[data-theme="light"] strong{color:#1A202C;}
html[data-theme="light"] .lead{
  background:#F7FAFC !important;
  border:1px solid rgba(26,32,44,.06) !important;
  border-left:3px solid #8CC63F !important;
  color:#2D3748 !important;
}
html[data-theme="light"] h2{border-left-color:#8CC63F;}
html[data-theme="light"] h3{color:#2D3748;}
html[data-theme="light"] th{background:#8CC63F;color:#0A0A0F;}
html[data-theme="light"] td{border-bottom-color:rgba(26,32,44,.06);}
html[data-theme="light"] tr:nth-child(even) td{background:#F8FAFC;}
html[data-theme="light"] table{border-color:rgba(26,32,44,.08);}
html[data-theme="light"] .tip-box{background:linear-gradient(180deg,#F4FBEA,#EDF8DF) !important;border-color:rgba(140,198,63,.22) !important;}
html[data-theme="light"] .tip-box strong{color:#547C17;}
html[data-theme="light"] .warn-box{background:linear-gradient(180deg,#FFF9E8,#FFF3CF) !important;border-color:rgba(246,224,94,.34) !important;}
html[data-theme="light"] .warn-box strong{color:#A06A00;}
html[data-theme="light"] .tip{
  background:linear-gradient(180deg,#F4FBEA,#EDF8DF) !important;
  border-color:rgba(140,198,63,.24) !important;
  color:#2D3748 !important;
}
html[data-theme="light"] .tip strong{color:#547C17 !important;}
html[data-theme="light"] .warn{
  background:linear-gradient(180deg,#FFF9E8,#FFF3CF) !important;
  border-color:rgba(246,224,94,.34) !important;
  color:#2D3748 !important;
}
html[data-theme="light"] .warn strong{color:#A06A00 !important;}
html[data-theme="light"] .formula{
  background:linear-gradient(180deg,#F7FAFF,#EEF4FF) !important;
  border-color:rgba(59,130,246,.24) !important;
  color:#1F2937 !important;
  box-shadow:var(--sq-shadow);
}
html[data-theme="light"] .formula strong{color:#111827 !important;}
html[data-theme="light"] .flow-item{
  background:#FFFFFF !important;
  border-color:rgba(26,32,44,.10) !important;
  color:#1F2937 !important;
  font-weight:500;
  box-shadow:var(--sq-shadow);
}
html[data-theme="light"] .flow-item strong{color:#1A202C !important;}
html[data-theme="light"] .journal{
  background:#F8FAFC !important;
  border:1px solid rgba(26,32,44,.10) !important;
  color:#1F2937 !important;
  box-shadow:var(--sq-shadow);
}
html[data-theme="light"] .journal table{color:#1F2937 !important;}
html[data-theme="light"] .journal th{background:#8CC63F !important;color:#0A0A0F !important;}
html[data-theme="light"] .journal td{color:#1F2937 !important;border-bottom-color:rgba(26,32,44,.08) !important;}
html[data-theme="light"] .journal tr:nth-child(even) td{background:#EEF3FB !important;}
html[data-theme="light"] .app-cta{
  background:linear-gradient(180deg,#F6FBEF,#EEF6DF) !important;
  border:1px solid rgba(140,198,63,.22) !important;
  box-shadow:var(--sq-shadow) !important;
}
html[data-theme="light"] .app-cta p,
html[data-theme="light"] .app-cta h2{color:#1A202C !important;}
html[data-theme="light"] details{
  background:#FFFFFF;
  border-color:rgba(26,32,44,.10) !important;
}
html[data-theme="light"] details summary{color:#1A202C !important;}
html[data-theme="light"] details div{color:#2D3748 !important;}
html[data-theme="light"] footer{
  background:#FFFFFF !important;
  border-top:1px solid rgba(26,32,44,.08) !important;
}
html[data-theme="light"] footer a{color:#718096;}
html[data-theme="light"] footer p{color:#718096;}
html[data-theme="light"] .num-box{
  background:#F7FAFC !important;
  border:1px solid rgba(26,32,44,.08) !important;
  box-shadow:var(--sq-shadow);
}
html[data-theme="light"] .num-box .num{
  background:#8CC63F !important;
  color:#0A0A0F !important;
}
html[data-theme="light"] .num-box .body strong{color:#1A202C !important;}
html[data-theme="light"] .num-box .body p{color:#718096 !important;}
html[data-theme="light"] .rank-card{
  background:#FFFFFF !important;
  border-color:rgba(26,32,44,.08) !important;
  box-shadow:var(--sq-shadow);
}
html[data-theme="light"] .rank-card .rank-title,
html[data-theme="light"] .rank-card strong{color:#1A202C !important;}
html[data-theme="light"] .rank-card .rank-meta,
html[data-theme="light"] .rank-card p,
html[data-theme="light"] .rank-card li{color:#4A5568 !important;}
html[data-theme="light"] .tip-box,
html[data-theme="light"] .warn-box,
html[data-theme="light"] .app-cta,
html[data-theme="light"] .sq-author,
html[data-theme="light"] .sq-mid-cta,
html[data-theme="light"] .sq-sidebar-box,
html[data-theme="light"] .sq-mini-card,
html[data-theme="light"] .sq-side-link,
html[data-theme="light"] .sq-card{
  color:#1A202C !important;
}
html[data-theme="light"] .sq-sidebar-box,
html[data-theme="light"] .sq-mini-card,
html[data-theme="light"] .sq-side-link,
html[data-theme="light"] .sq-card,
html[data-theme="light"] .sq-author{
  background:linear-gradient(180deg,#FFFFFF,#F7FAFC) !important;
  border-color:rgba(26,32,44,.10) !important;
  box-shadow:var(--sq-shadow);
}
html[data-theme="light"] .sq-mid-cta{
  background:linear-gradient(180deg,#F6FBEF,#EEF6DF) !important;
  border-color:rgba(140,198,63,.22) !important;
}
html[data-theme="light"] .sq-sidebar-cta{
  background:linear-gradient(180deg,#F6FBEF,#EDF7E0) !important;
  border-color:rgba(140,198,63,.22) !important;
  box-shadow:var(--sq-shadow-strong);
}
html[data-theme="light"] .sq-sidebar-cta p,
html[data-theme="light"] .sq-author-bio,
html[data-theme="light"] .sq-mini-card-text,
html[data-theme="light"] .sq-sidebar-box p,
html[data-theme="light"] .sq-sidebar-box div,
html[data-theme="light"] .sq-sidebar-box li,
html[data-theme="light"] .sq-sidebar-box span{color:#4A5568 !important;}
html[data-theme="light"] .sq-card-title,
html[data-theme="light"] .sq-side-link-title,
html[data-theme="light"] .sq-mini-card-title,
html[data-theme="light"] .sq-author-name,
html[data-theme="light"] .sq-toc-title,
html[data-theme="light"] .sq-widget-title{color:#1A202C !important;}
html[data-theme="light"] .sq-side-link-label,
html[data-theme="light"] .sq-card-label,
html[data-theme="light"] .sq-sidebar-box-title,
html[data-theme="light"] .sq-author-title,
html[data-theme="light"] .sq-toc a{color:#6AAF2B !important;}
html[data-theme="light"] .sq-boki3-title,
html[data-theme="light"] .sq-boki2-title,
html[data-theme="light"] .sq-boki3-progress-link{color:#3B82F6 !important;}
html[data-theme="light"] .sq-boki3-progress-card{
  background:rgba(59,130,246,.08) !important;
  color:#1A202C !important;
}
html[data-theme="light"] .sq-boki3-progress-track{background:rgba(59,130,246,.15) !important;}
html[data-theme="light"] .sq-boki3-progress-fill{background:#3B82F6 !important;}
html[data-theme="light"] .sq-side-link--active{
  border-left:3px solid #3B82F6 !important;
  font-weight:700 !important;
}
html[data-theme="light"] section[style*="background:#F7FAFC"],
html[data-theme="light"] div[style*="background:#F7FAFC"]{
  background:#F7FAFC !important;
}
html[data-theme="light"] .container [style*="background:#111827"],
html[data-theme="light"] .container [style*="background:#151A2A"],
html[data-theme="light"] .container [style*="background:#121826"],
html[data-theme="light"] .sq-sidebar [style*="background:#111827"],
html[data-theme="light"] .sq-sidebar [style*="background:#151A2A"],
html[data-theme="light"] .sq-sidebar [style*="background:#121826"]{
  background:#FFFFFF !important;
  border-color:rgba(26,32,44,.08) !important;
  box-shadow:var(--sq-shadow) !important;
}
html[data-theme="light"] .container [style*="color:#F8FAFC"],
html[data-theme="light"] .container [style*="color:#E8EEF8"],
html[data-theme="light"] .container [style*="color:#CCD6E5"],
html[data-theme="light"] .container [style*="color:#9BA7BB"],
html[data-theme="light"] .sq-sidebar [style*="color:#F8FAFC"],
html[data-theme="light"] .sq-sidebar [style*="color:#E8EEF8"],
html[data-theme="light"] .sq-sidebar [style*="color:#CCD6E5"],
html[data-theme="light"] .sq-sidebar [style*="color:#9BA7BB"]{
  color:#2D3748 !important;
}
html[data-theme="light"] .container [style*="color:#B6E27C"],
html[data-theme="light"] .container [style*="color:#A9D86F"],
html[data-theme="light"] .sq-sidebar [style*="color:#B6E27C"],
html[data-theme="light"] .sq-sidebar [style*="color:#A9D86F"]{
  color:#6AAF2B !important;
}
html[data-theme="light"] section[style*="background:#F7FAFC"] a[style*="background:#fff"],
html[data-theme="light"] section[style*="background:#F7FAFC"] div[style*="background:#fff"],
html[data-theme="light"] div[style*="background:#F7FAFC"] a[style*="background:#fff"],
html[data-theme="light"] div[style*="background:#F7FAFC"] div[style*="background:#fff"]{
  background:#FFFFFF !important;
  border-color:rgba(26,32,44,.08) !important;
  box-shadow:var(--sq-shadow);
}
html[data-theme="dark"] body{background:
  radial-gradient(circle at top right, rgba(140,198,63,.08), transparent 24%),
  linear-gradient(180deg,#0B0F17,#0F1421 55%,#0B1019) !important;
  color:var(--sq-text) !important;
}
html[data-theme="dark"] nav{background:rgba(10,14,22,.72) !important;backdrop-filter:blur(20px) saturate(200%) !important;-webkit-backdrop-filter:blur(20px) saturate(200%) !important;border-bottom:1px solid rgba(140,198,63,.14) !important;}
html[data-theme="dark"] .nav-inner{max-width:1100px;}
html[data-theme="dark"] .nav-logo{color:#C4EB89;}
html[data-theme="dark"] .nav-cta{box-shadow:0 10px 24px rgba(140,198,63,.22);}
html[data-theme="dark"] .breadcrumb,
html[data-theme="dark"] .breadcrumb a,
html[data-theme="dark"] .meta{color:#8F9BB0;}
html[data-theme="dark"] h1,
html[data-theme="dark"] h2,
html[data-theme="dark"] h3{color:#F8FAFC !important;}
html[data-theme="dark"] p,
html[data-theme="dark"] ul,
html[data-theme="dark"] ol,
html[data-theme="dark"] li,
html[data-theme="dark"] td{color:#CCD6E5;}
html[data-theme="dark"] strong{color:#F8FAFC;}
html[data-theme="dark"] .lead{background:linear-gradient(180deg,#121826,#0F1523) !important;border:1px solid rgba(140,198,63,.18) !important;border-left:3px solid #8CC63F !important;color:#E4ECF8 !important;}
html[data-theme="dark"] h2{border-left-color:#8CC63F;}
html[data-theme="dark"] h3{color:#B6E27C;}
html[data-theme="dark"] th{background:#8CC63F;color:#0A0A0F;}
html[data-theme="dark"] td{border-bottom-color:rgba(255,255,255,.06);}
html[data-theme="dark"] tr:nth-child(even) td{background:#111827;}
html[data-theme="dark"] table{border-color:rgba(255,255,255,.06);}
html[data-theme="dark"] .tip-box{background:linear-gradient(180deg,#102218,#0E1A15) !important;border-color:rgba(140,198,63,.26) !important;}
html[data-theme="dark"] .tip-box strong{color:#B6E27C;}
html[data-theme="dark"] .warn-box{background:linear-gradient(180deg,#2A210E,#1C160A) !important;border-color:rgba(246,224,94,.32) !important;}
html[data-theme="dark"] .warn-box strong{color:#F7D774;}
html[data-theme="dark"] .tip{
  background:linear-gradient(180deg,#102218,#0E1A15) !important;
  border-color:rgba(140,198,63,.30) !important;
  color:#DDEBCF !important;
}
html[data-theme="dark"] .tip strong{color:#B6E27C !important;}
html[data-theme="dark"] .warn{
  background:linear-gradient(180deg,#2A210E,#1C160A) !important;
  border-color:rgba(246,224,94,.34) !important;
  color:#F4E8C2 !important;
}
html[data-theme="dark"] .warn strong{color:#F7D774 !important;}
html[data-theme="dark"] .formula{
  background:linear-gradient(180deg,#182033,#111827) !important;
  border-color:rgba(140,198,63,.28) !important;
  color:#DDE7F5 !important;
  box-shadow:0 0 0 1px rgba(140,198,63,.04), 0 14px 30px rgba(5,10,20,.18) !important;
}
html[data-theme="dark"] .formula strong{color:#F8FAFC !important;}
html[data-theme="dark"] .flow-item{
  background:linear-gradient(180deg,#151A2A,#111728) !important;
  border-color:rgba(140,198,63,.14) !important;
  color:#E8EEF8 !important;
  font-weight:600;
  box-shadow:0 0 0 1px rgba(140,198,63,.03), 0 12px 28px rgba(5,10,20,.12) !important;
}
html[data-theme="dark"] .flow-item strong{color:#F8FAFC !important;}
html[data-theme="dark"] .journal{
  background:linear-gradient(180deg,#121826,#0E1421) !important;
  border:1px solid rgba(140,198,63,.18) !important;
  color:#E8EEF8 !important;
  box-shadow:0 0 0 1px rgba(140,198,63,.03), 0 14px 30px rgba(5,10,20,.18) !important;
}
html[data-theme="dark"] .journal table{color:#E8EEF8 !important;}
html[data-theme="dark"] .journal th{background:#8CC63F !important;color:#0A0A0F !important;}
html[data-theme="dark"] .journal td{color:#E8EEF8 !important;border-bottom-color:rgba(255,255,255,.08) !important;}
html[data-theme="dark"] .journal tr:nth-child(even) td{background:#151D2E !important;}
html[data-theme="dark"] .app-cta{background:radial-gradient(circle at top right, rgba(140,198,63,.16), transparent 34%),linear-gradient(135deg,#12192A,#152233 68%, #172A21 100%) !important;border:1px solid rgba(140,198,63,.24) !important;box-shadow:0 0 0 1px rgba(140,198,63,.04), 0 14px 30px rgba(5,10,20,.16) !important;}
html[data-theme="dark"] .app-cta p{color:#D9E6C7;}
html[data-theme="dark"] details{background:linear-gradient(180deg,#13192A,#101522);border-color:rgba(140,198,63,.14) !important;}
html[data-theme="dark"] details summary{color:#F8FAFC !important;}
html[data-theme="dark"] details div{color:#CCD6E5 !important;}
html[data-theme="dark"] section[style*="background:#F7FAFC"],
html[data-theme="dark"] div[style*="background:#F7FAFC"]{background:linear-gradient(180deg,#0F1523,#0B1019) !important;}
html[data-theme="dark"] .container [style*="background:#fff"],
html[data-theme="dark"] .container [style*="background:#FFFFFF"],
html[data-theme="dark"] .container [style*="background:#F7FAFC"],
html[data-theme="dark"] .container [style*="background:#FFFBEB"],
html[data-theme="dark"] .container [style*="background:#F0FFF4"],
html[data-theme="dark"] .sq-sidebar [style*="background:#fff"],
html[data-theme="dark"] .sq-sidebar [style*="background:#FFFFFF"],
html[data-theme="dark"] .sq-sidebar [style*="background:#F7FAFC"],
html[data-theme="dark"] .sq-sidebar [style*="background:#FFFBEB"],
html[data-theme="dark"] .sq-sidebar [style*="background:#F0FFF4"]{
  background:linear-gradient(180deg,#151A2A,#111728) !important;
  border-color:rgba(140,198,63,.16) !important;
  box-shadow:0 0 0 1px rgba(140,198,63,.03), 0 12px 28px rgba(5,10,20,.12) !important;
}
/* ── 著者カード / いいね誘導ボックス (linear-gradient #F0FFF4,#EBF5FB) ダークモード ── */
html[data-theme="dark"] [style*="#EBF5FB"]{background:linear-gradient(135deg,#0A1E14,#0D1A3A) !important;border-color:rgba(140,198,63,.28) !important;}
html[data-theme="dark"] [style*="#EBF5FB"] [style*="color:#276749"]{color:#B6E27C !important;}
html[data-theme="dark"] [style*="#EBF5FB"] [style*="color:#1A202C"]{color:#CCD6E5 !important;}
html[data-theme="dark"] section[style*="background:#F7FAFC"] a[style*="background:#fff"],
html[data-theme="dark"] section[style*="background:#F7FAFC"] div[style*="background:#fff"],
html[data-theme="dark"] div[style*="background:#F7FAFC"] a[style*="background:#fff"],
html[data-theme="dark"] div[style*="background:#F7FAFC"] div[style*="background:#fff"]{
  background:linear-gradient(180deg,#151A2A,#111728) !important;
  border-color:rgba(140,198,63,.16) !important;
  box-shadow:0 0 0 1px rgba(140,198,63,.03), 0 12px 28px rgba(5,10,20,.12);
}
html[data-theme="dark"] section[style*="background:#F7FAFC"] a[style*="background:#fff"] div[style*="color:#1A202C"],
html[data-theme="dark"] div[style*="background:#F7FAFC"] div[style*="color:#1A202C"]{color:#F8FAFC !important;}
html[data-theme="dark"] .container [style*="color:#1A202C"],
html[data-theme="dark"] .container [style*="color:#374151"],
html[data-theme="dark"] .container [style*="color:#4A5568"],
html[data-theme="dark"] .container [style*="color:#2D3748"],
html[data-theme="dark"] .container [style*="color:#718096"],
html[data-theme="dark"] .sq-sidebar [style*="color:#1A202C"],
html[data-theme="dark"] .sq-sidebar [style*="color:#374151"],
html[data-theme="dark"] .sq-sidebar [style*="color:#4A5568"],
html[data-theme="dark"] .sq-sidebar [style*="color:#2D3748"],
html[data-theme="dark"] .sq-sidebar [style*="color:#718096"]{
  color:#CCD6E5 !important;
}
html[data-theme="dark"] section[style*="background:#F7FAFC"] a[style*="background:#fff"] div[style*="color:#8CC63F"],
html[data-theme="dark"] div[style*="background:#F7FAFC"] div[style*="color:#8CC63F"]{color:#A9D86F !important;}
html[data-theme="dark"] footer{background:#080B12 !important;border-top:1px solid rgba(140,198,63,.10) !important;}
html[data-theme="dark"] footer a{color:#8F9BB0;}
html[data-theme="dark"] footer p{color:#6B7280;}
html[data-theme="dark"] .container .point-card,
html[data-theme="dark"] .container .calc-box,
html[data-theme="dark"] .container .step-item,
html[data-theme="dark"] .container .article-item,
html[data-theme="dark"] .container .summary-card,
html[data-theme="dark"] .container .quick-card,
html[data-theme="dark"] .container .book-card,
html[data-theme="dark"] .container .video-card,
html[data-theme="dark"] .container .related-card,
html[data-theme="dark"] .container .rule-item{
  background:linear-gradient(180deg,#151A2A,#111728) !important;
  border-color:rgba(140,198,63,.20) !important;
  color:#E8EEF8 !important;
  box-shadow:0 0 0 1px rgba(140,198,63,.03), 0 12px 28px rgba(5,10,20,.12) !important;
}
html[data-theme="dark"] .container .point-card *,
html[data-theme="dark"] .container .calc-box *,
html[data-theme="dark"] .container .step-item *,
html[data-theme="dark"] .container .article-item *,
html[data-theme="dark"] .container .summary-card *,
html[data-theme="dark"] .container .quick-card *,
html[data-theme="dark"] .container .book-card *,
html[data-theme="dark"] .container .video-card *,
html[data-theme="dark"] .container .related-card *,
html[data-theme="dark"] .container .rule-item *{
  color:inherit;
}
html[data-theme="dark"] .container .quick-card__label,
html[data-theme="dark"] .container .book-card__kicker,
html[data-theme="dark"] .container .video-card__source,
html[data-theme="dark"] .container .related-card__tag{
  color:#B6E27C !important;
}
html[data-theme="dark"] .container .quick-card__note,
html[data-theme="dark"] .container .book-card__desc,
html[data-theme="dark"] .container .video-card__note{
  color:#9BA7BB !important;
}
html[data-theme="dark"] .num-box{
  background:linear-gradient(180deg,#151A2A,#111728) !important;
  border:1px solid rgba(140,198,63,.16) !important;
  box-shadow:0 0 0 1px rgba(140,198,63,.03), 0 12px 28px rgba(5,10,20,.12);
}
html[data-theme="dark"] .num-box .num{
  background:#8CC63F !important;
  color:#0A0A0F !important;
}
html[data-theme="dark"] .num-box .body strong{color:#F8FAFC !important;}
html[data-theme="dark"] .num-box .body p{color:#9BA7BB !important;}
html[data-theme="dark"] .rank-card{
  background:linear-gradient(180deg,#151A2A,#111728) !important;
  border-color:rgba(140,198,63,.16) !important;
  box-shadow:0 0 0 1px rgba(140,198,63,.03), 0 12px 28px rgba(5,10,20,.12);
}
html[data-theme="dark"] .rank-card .rank-title,
html[data-theme="dark"] .rank-card strong{color:#F8FAFC !important;}
html[data-theme="dark"] .rank-card .rank-meta,
html[data-theme="dark"] .rank-card p,
html[data-theme="dark"] .rank-card li{color:#CCD6E5 !important;}
html[data-theme="dark"] .sq-sidebar-box,
html[data-theme="dark"] .sq-mini-card,
html[data-theme="dark"] .sq-side-link,
html[data-theme="dark"] .sq-card,
html[data-theme="dark"] .sq-author{
  background:linear-gradient(180deg,#151A2A,#111728) !important;
  border-color:rgba(140,198,63,.16) !important;
}
html[data-theme="dark"] .sq-mid-cta{
  background:radial-gradient(circle at top right, rgba(140,198,63,.16), transparent 34%),linear-gradient(135deg,#12192A,#152233 68%, #172A21 100%) !important;
  border-color:rgba(140,198,63,.24) !important;
}
html[data-theme="dark"] .sq-sidebar-cta{
  background:radial-gradient(circle at top right, rgba(140,198,63,.16), transparent 38%),linear-gradient(135deg,#12192A 0%, #152233 60%, #172A21 100%) !important;
  border-color:rgba(140,198,63,.24) !important;
}
html[data-theme="dark"] .sq-card-title,
html[data-theme="dark"] .sq-side-link-title,
html[data-theme="dark"] .sq-mini-card-title,
html[data-theme="dark"] .sq-author-name,
html[data-theme="dark"] .sq-toc-title,
html[data-theme="dark"] .sq-widget-title{color:#F8FAFC !important;}
html[data-theme="dark"] .sq-sidebar-box p,
html[data-theme="dark"] .sq-sidebar-box div,
html[data-theme="dark"] .sq-sidebar-box li,
html[data-theme="dark"] .sq-sidebar-box span,
html[data-theme="dark"] .sq-author-bio,
html[data-theme="dark"] .sq-mini-card-text{color:#9BA7BB !important;}
html[data-theme="dark"] .sq-side-link-label,
html[data-theme="dark"] .sq-card-label,
html[data-theme="dark"] .sq-sidebar-box-title,
html[data-theme="dark"] .sq-author-title,
html[data-theme="dark"] .sq-toc a{color:#B6E27C !important;}
html[data-theme="dark"] .sq-boki3-title,
html[data-theme="dark"] .sq-boki2-title,
html[data-theme="dark"] .sq-boki3-progress-link{color:#90CDF4 !important;}
html[data-theme="dark"] .sq-boki3-progress-card{
  background:rgba(59,130,246,.12) !important;
  color:#CCD6E5 !important;
}
html[data-theme="dark"] .sq-boki3-progress-track{background:rgba(59,130,246,.18) !important;}
html[data-theme="dark"] .sq-boki3-progress-fill{background:#60A5FA !important;}
html[data-theme="dark"] .sq-side-link--active{
  border-left:3px solid #60A5FA !important;
  font-weight:700 !important;
}

/* ── 簿記3級記事 固有コンポーネント ダークモード ── */
/* 仕訳ボックス */
html[data-theme="dark"] .shiwake-col.kari{background:rgba(59,130,246,.12) !important;border-color:rgba(59,130,246,.3) !important;}
html[data-theme="dark"] .shiwake-col.kashi{background:rgba(237,137,54,.10) !important;}
html[data-theme="dark"] .shiwake-col.kari .shiwake-label{color:#90CDF4 !important;}
html[data-theme="dark"] .shiwake-col.kashi .shiwake-label{color:#FBD38D !important;}
html[data-theme="dark"] .shiwake-item .kamoku{color:#F8FAFC !important;}
html[data-theme="dark"] .shiwake-item .amount{color:#9BA7BB !important;}
/* 例題・解答 */
html[data-theme="dark"] .mondai{background:linear-gradient(180deg,#111826,#0E1421) !important;border-color:rgba(140,198,63,.14) !important;}
html[data-theme="dark"] .mondai p{color:#CCD6E5 !important;}
html[data-theme="dark"] .kaitou-label{color:#B6E27C !important;}
/* ポイントカード */
html[data-theme="dark"] .point-card{background:linear-gradient(180deg,#151A2A,#111728) !important;border-color:rgba(140,198,63,.3) !important;}
html[data-theme="dark"] .point-card p{color:#F8FAFC !important;}
/* ○×グリッド */
html[data-theme="dark"] .mb-card.maru{background:linear-gradient(180deg,#0E2218,#0B1A14) !important;border-color:rgba(140,198,63,.3) !important;}
html[data-theme="dark"] .mb-card.batu{background:linear-gradient(180deg,#2A0E0E,#1E0A0A) !important;border-color:rgba(252,129,129,.28) !important;}
html[data-theme="dark"] .mb-card.maru .mb-badge{color:#B6E27C !important;}
html[data-theme="dark"] .mb-card.batu .mb-badge{color:#FC8181 !important;}
html[data-theme="dark"] .mb-item{color:#CCD6E5 !important;border-bottom-color:rgba(255,255,255,.06) !important;}
html[data-theme="dark"] .mb-item .note{color:#9BA7BB !important;}
/* フローステップ（現金過不足） */
html[data-theme="dark"] .flow-step.s1{background:rgba(59,130,246,.12) !important;border-color:rgba(59,130,246,.3) !important;}
html[data-theme="dark"] .flow-step.s2{background:rgba(140,198,63,.10) !important;border-color:rgba(140,198,63,.28) !important;}
html[data-theme="dark"] .flow-step.s3{background:rgba(246,224,94,.08) !important;border-color:rgba(246,224,94,.28) !important;}
html[data-theme="dark"] .flow-step.s1 .flow-num{color:#90CDF4 !important;}
html[data-theme="dark"] .flow-step.s2 .flow-num{color:#B6E27C !important;}
html[data-theme="dark"] .flow-step.s3 .flow-num{color:#F7D774 !important;}
html[data-theme="dark"] .flow-title{color:#F8FAFC !important;}
/* 比較カード（現金過不足） */
html[data-theme="dark"] .compare-card.over{background:linear-gradient(180deg,#0E2218,#0B1A14) !important;border-color:rgba(140,198,63,.3) !important;}
html[data-theme="dark"] .compare-card.under{background:linear-gradient(180deg,#2A0E0E,#1E0A0A) !important;border-color:rgba(252,129,129,.28) !important;}
html[data-theme="dark"] .compare-card.over .compare-badge{background:rgba(140,198,63,.22) !important;color:#B6E27C !important;}
html[data-theme="dark"] .compare-card.under .compare-badge{background:rgba(252,129,129,.22) !important;color:#FC8181 !important;}
html[data-theme="dark"] .compare-card p{color:#CCD6E5 !important;}
html[data-theme="dark"] .compare-card .compare-eg{background:rgba(255,255,255,.05) !important;color:#9BA7BB !important;}
/* 計算ボックス（貸倒引当金） */
html[data-theme="dark"] .calc-box{background:linear-gradient(180deg,#151A2A,#111728) !important;border-color:rgba(140,198,63,.3) !important;}
html[data-theme="dark"] .calc-row .label{color:#9BA7BB !important;}
html[data-theme="dark"] .calc-row .val{color:#F8FAFC !important;}
html[data-theme="dark"] .calc-operator{color:#9BA7BB !important;}
/* パターンカード（貸倒引当金） */
html[data-theme="dark"] .pattern-card.enough{background:linear-gradient(180deg,#0E2218,#0B1A14) !important;border-color:rgba(140,198,63,.3) !important;}
html[data-theme="dark"] .pattern-card.short{background:linear-gradient(180deg,#2A0E0E,#1E0A0A) !important;border-color:rgba(252,129,129,.28) !important;}
html[data-theme="dark"] .pattern-card.enough .pattern-badge{background:rgba(140,198,63,.22) !important;color:#B6E27C !important;}
html[data-theme="dark"] .pattern-card.short .pattern-badge{background:rgba(252,129,129,.22) !important;color:#FC8181 !important;}
html[data-theme="dark"] .pattern-card p{color:#CCD6E5 !important;}
html[data-theme="dark"] .pattern-card .pattern-note{color:#9BA7BB !important;}
/* まとめカード（共通） */
html[data-theme="dark"] .matome{background:linear-gradient(135deg,#0E2218,#0B1A12) !important;border-color:rgba(140,198,63,.3) !important;}
html[data-theme="dark"] .matome h3{color:#B6E27C !important;}
html[data-theme="dark"] .matome-row{color:#CCD6E5 !important;border-bottom-color:rgba(255,255,255,.06) !important;}
html[data-theme="dark"] .matome-row .trigger{color:#F8FAFC !important;}
html[data-theme="dark"] .matome-row .result{color:#B6E27C !important;}
/* ── ここまで ── */

/* ── 試算表記事 固有コンポーネント ダークモード ── */
html[data-theme="dark"] .type-card.t-gokei{background:rgba(59,130,246,.12) !important;border-color:rgba(59,130,246,.3) !important;}
html[data-theme="dark"] .type-card.t-both{background:rgba(140,198,63,.10) !important;border-color:rgba(140,198,63,.28) !important;}
html[data-theme="dark"] .type-card.t-zandaka{background:rgba(251,211,141,.08) !important;border-color:rgba(251,211,141,.3) !important;}
html[data-theme="dark"] .type-card.t-gokei .tc-badge{background:rgba(59,130,246,.25) !important;color:#90CDF4 !important;}
html[data-theme="dark"] .type-card.t-both .tc-badge{background:rgba(140,198,63,.22) !important;color:#B6E27C !important;}
html[data-theme="dark"] .type-card.t-zandaka .tc-badge{background:rgba(251,211,141,.2) !important;color:#F7D774 !important;}
html[data-theme="dark"] .tc-name{color:#F8FAFC !important;}
html[data-theme="dark"] .tc-desc{color:#CCD6E5 !important;}
html[data-theme="dark"] .type-card.t-gokei .tc-rule{color:#90CDF4 !important;}
html[data-theme="dark"] .type-card.t-both .tc-rule{color:#B6E27C !important;}
html[data-theme="dark"] .type-card.t-zandaka .tc-rule{color:#F7D774 !important;}
html[data-theme="dark"] .rule-item.ri-gokei{background:rgba(59,130,246,.12) !important;border-color:rgba(59,130,246,.3) !important;}
html[data-theme="dark"] .rule-item.ri-zandaka{background:rgba(140,198,63,.10) !important;border-color:rgba(140,198,63,.28) !important;}
html[data-theme="dark"] .rule-item.ri-gokei .ri-title{color:#90CDF4 !important;}
html[data-theme="dark"] .rule-item.ri-zandaka .ri-title{color:#B6E27C !important;}
html[data-theme="dark"] .rule-item .ri-body{color:#CCD6E5 !important;}
html[data-theme="dark"] .shisan-table th.kamoku-head{background:#151A2A !important;color:#9BA7BB !important;}
html[data-theme="dark"] .shisan-table th.gokei-kari{background:rgba(59,130,246,.18) !important;color:#90CDF4 !important;}
html[data-theme="dark"] .shisan-table th.gokei-kashi{background:rgba(237,137,54,.14) !important;color:#FBD38D !important;}
html[data-theme="dark"] .shisan-table th.zandaka-kari{background:rgba(140,198,63,.14) !important;color:#B6E27C !important;}
html[data-theme="dark"] .shisan-table th.zandaka-kashi{background:rgba(246,224,94,.10) !important;color:#F7D774 !important;}
html[data-theme="dark"] .shisan-table td{background:#121826 !important;color:#CCD6E5 !important;border-color:rgba(255,255,255,.06) !important;}
html[data-theme="dark"] .shisan-table td.kamoku-cell{color:#F8FAFC !important;}
html[data-theme="dark"] .shisan-table td.gokei-kari{background:rgba(59,130,246,.07) !important;}
html[data-theme="dark"] .shisan-table td.gokei-kashi{background:rgba(237,137,54,.06) !important;}
html[data-theme="dark"] .shisan-table td.zandaka-kari{background:rgba(140,198,63,.07) !important;}
html[data-theme="dark"] .shisan-table td.zandaka-kashi{background:rgba(246,224,94,.05) !important;}
html[data-theme="dark"] .shisan-table tfoot td{border-color:rgba(255,255,255,.12) !important;}
html[data-theme="dark"] .shisan-table tfoot td.gokei-kari{background:rgba(59,130,246,.18) !important;color:#90CDF4 !important;}
html[data-theme="dark"] .shisan-table tfoot td.gokei-kashi{background:rgba(237,137,54,.14) !important;color:#FBD38D !important;}
html[data-theme="dark"] .shisan-table tfoot td.zandaka-kari{background:rgba(140,198,63,.18) !important;color:#B6E27C !important;}
html[data-theme="dark"] .shisan-table tfoot td.zandaka-kashi{background:rgba(246,224,94,.12) !important;color:#F7D774 !important;}
html[data-theme="dark"] .shisan-table td.empty{color:#4A5568 !important;}
html[data-theme="dark"] .legend-item{color:#9BA7BB !important;}
/* ── ここまで ── */

/* ── 伝票会計記事 固有コンポーネント ダークモード ── */
html[data-theme="dark"] .dp-card.nyukin{background:rgba(59,130,246,.12) !important;border-color:rgba(59,130,246,.3) !important;}
html[data-theme="dark"] .dp-card.shukin{background:rgba(252,129,129,.10) !important;border-color:rgba(252,129,129,.3) !important;}
html[data-theme="dark"] .dp-card.furikae{background:rgba(140,198,63,.10) !important;border-color:rgba(140,198,63,.28) !important;}
html[data-theme="dark"] .dp-card.nyukin .dp-badge{background:rgba(59,130,246,.25) !important;color:#90CDF4 !important;}
html[data-theme="dark"] .dp-card.shukin .dp-badge{background:rgba(252,129,129,.22) !important;color:#FC8181 !important;}
html[data-theme="dark"] .dp-card.furikae .dp-badge{background:rgba(140,198,63,.22) !important;color:#B6E27C !important;}
html[data-theme="dark"] .dp-name{color:#F8FAFC !important;}
html[data-theme="dark"] .dp-cond{color:#9BA7BB !important;}
html[data-theme="dark"] .dp-shiwake{background:rgba(255,255,255,.05) !important;color:#CCD6E5 !important;}
html[data-theme="dark"] .shiwake-row{background:rgba(255,255,255,.05) !important;}
html[data-theme="dark"] .shiwake-row .sw-kari{color:#90CDF4 !important;}
html[data-theme="dark"] .shiwake-row .sw-sep{color:#4A5568 !important;}
html[data-theme="dark"] .shiwake-row .sw-kashi{color:#FBD38D !important;}
html[data-theme="dark"] .shiwake-row .sw-amt{color:#9BA7BB !important;}
html[data-theme="dark"] .ticket.t-nyukin{background:rgba(59,130,246,.12) !important;border-color:rgba(59,130,246,.4) !important;}
html[data-theme="dark"] .ticket.t-shukin{background:rgba(252,129,129,.10) !important;border-color:rgba(252,129,129,.4) !important;}
html[data-theme="dark"] .ticket.t-furikae{background:rgba(140,198,63,.10) !important;border-color:rgba(140,198,63,.35) !important;}
html[data-theme="dark"] .ticket.t-nyukin .tk-badge{background:rgba(59,130,246,.25) !important;color:#90CDF4 !important;}
html[data-theme="dark"] .ticket.t-shukin .tk-badge{background:rgba(252,129,129,.22) !important;color:#FC8181 !important;}
html[data-theme="dark"] .ticket.t-furikae .tk-badge{background:rgba(140,198,63,.22) !important;color:#B6E27C !important;}
html[data-theme="dark"] .ticket.t-nyukin .tk-shiwake{color:#90CDF4 !important;}
html[data-theme="dark"] .ticket.t-shukin .tk-shiwake{color:#FC8181 !important;}
html[data-theme="dark"] .ticket.t-furikae .tk-shiwake{color:#B6E27C !important;}
html[data-theme="dark"] .mc-card.m-bunkai{background:rgba(59,130,246,.12) !important;border-color:rgba(59,130,246,.3) !important;}
html[data-theme="dark"] .mc-card.m-gisei{background:rgba(140,198,63,.10) !important;border-color:rgba(140,198,63,.28) !important;}
html[data-theme="dark"] .mc-card.m-bunkai .mc-badge{background:rgba(59,130,246,.25) !important;color:#90CDF4 !important;}
html[data-theme="dark"] .mc-card.m-gisei .mc-badge{background:rgba(140,198,63,.22) !important;color:#B6E27C !important;}
html[data-theme="dark"] .mc-title{color:#F8FAFC !important;}
html[data-theme="dark"] .mc-cond{color:#9BA7BB !important;}
html[data-theme="dark"] .mc-card.m-bunkai .mc-key{color:#90CDF4 !important;}
html[data-theme="dark"] .mc-card.m-gisei .mc-key{color:#B6E27C !important;}
html[data-theme="dark"] .step-body{background:linear-gradient(180deg,#151A2A,#111728) !important;border-color:rgba(140,198,63,.16) !important;color:#CCD6E5 !important;}
html[data-theme="dark"] .step-body strong{color:#F8FAFC !important;}
/* ── ここまで ── */

/* ── 仕訳日計表記事 固有コンポーネント ダークモード ── */
html[data-theme="dark"] .dd-row.r-nyukin{background:rgba(59,130,246,.12) !important;}
html[data-theme="dark"] .dd-row.r-shukin{background:rgba(252,129,129,.10) !important;}
html[data-theme="dark"] .dd-row.r-furikae{background:rgba(140,198,63,.10) !important;}
html[data-theme="dark"] .dd-row .kari{color:#90CDF4 !important;}
html[data-theme="dark"] .dd-row .kashi{color:#FBD38D !important;}
html[data-theme="dark"] .dd-row .sep{color:#4A5568 !important;}
html[data-theme="dark"] .dd-type-label.nyukin{background:rgba(59,130,246,.25) !important;color:#90CDF4 !important;}
html[data-theme="dark"] .dd-type-label.shukin{background:rgba(252,129,129,.22) !important;color:#FC8181 !important;}
html[data-theme="dark"] .dd-type-label.furikae{background:rgba(140,198,63,.22) !important;color:#B6E27C !important;}
html[data-theme="dark"] .collect-item.c-kari{background:rgba(59,130,246,.12) !important;border-color:rgba(59,130,246,.3) !important;}
html[data-theme="dark"] .collect-item.c-kashi{background:rgba(237,137,54,.10) !important;border-color:rgba(237,137,54,.3) !important;}
html[data-theme="dark"] .ci-kamoku{color:#F8FAFC !important;}
html[data-theme="dark"] .ci-calc{color:#9BA7BB !important;}
html[data-theme="dark"] .collect-item.c-kari .ci-total{color:#90CDF4 !important;}
html[data-theme="dark"] .collect-item.c-kashi .ci-total{color:#FBD38D !important;}
html[data-theme="dark"] .nikkei-table th.kamoku-head{background:#151A2A !important;color:#9BA7BB !important;}
html[data-theme="dark"] .nikkei-table th.n-kari{background:rgba(59,130,246,.18) !important;color:#90CDF4 !important;}
html[data-theme="dark"] .nikkei-table th.n-kashi{background:rgba(237,137,54,.14) !important;color:#FBD38D !important;}
html[data-theme="dark"] .nikkei-table td{background:#121826 !important;color:#CCD6E5 !important;border-color:rgba(255,255,255,.06) !important;}
html[data-theme="dark"] .nikkei-table td.kamoku-cell{color:#F8FAFC !important;}
html[data-theme="dark"] .nikkei-table td.n-kari{background:rgba(59,130,246,.07) !important;}
html[data-theme="dark"] .nikkei-table td.n-kashi{background:rgba(237,137,54,.06) !important;}
html[data-theme="dark"] .nikkei-table tfoot td{border-color:rgba(255,255,255,.12) !important;}
html[data-theme="dark"] .nikkei-table tfoot td.n-kari{background:rgba(59,130,246,.18) !important;color:#90CDF4 !important;}
html[data-theme="dark"] .nikkei-table tfoot td.n-kashi{background:rgba(237,137,54,.14) !important;color:#FBD38D !important;}
html[data-theme="dark"] .nikkei-table td.empty{color:#4A5568 !important;}
/* ── ここまで ── */

/* ── 毎年同額前払い記事 固有コンポーネント ダークモード ── */
html[data-theme="dark"] .tl-month-cell.m-rev{background:rgba(246,173,85,.12) !important;border-color:rgba(246,173,85,.3) !important;color:#FBD38D !important;}
html[data-theme="dark"] .tl-month-cell.m-paid{background:rgba(59,130,246,.18) !important;color:#90CDF4 !important;}
html[data-theme="dark"] .tl-month-cell.m-next{background:rgba(237,137,54,.18) !important;border-color:rgba(237,137,54,.4) !important;color:#FBD38D !important;}
html[data-theme="dark"] .tl-month-nums span{color:#9BA7BB !important;}
html[data-theme="dark"] .tl-legend{color:#9BA7BB !important;}
html[data-theme="dark"] .balance-box{border-color:rgba(140,198,63,.16) !important;}
html[data-theme="dark"] .bb-item.rev{background:rgba(246,173,85,.10) !important;border-color:rgba(246,173,85,.3) !important;}
html[data-theme="dark"] .bb-item.paid{background:rgba(59,130,246,.12) !important;}
html[data-theme="dark"] .bb-item.rev .bb-label{color:#FBD38D !important;}
html[data-theme="dark"] .bb-item.paid .bb-label{color:#90CDF4 !important;}
html[data-theme="dark"] .bb-item.rev .bb-val{color:#F6AD55 !important;}
html[data-theme="dark"] .bb-item.paid .bb-val{color:#90CDF4 !important;}
html[data-theme="dark"] .bb-item .bb-sub{color:#9BA7BB !important;}
html[data-theme="dark"] .bb-plus{background:transparent !important;color:#9BA7BB !important;border-color:rgba(140,198,63,.16) !important;}
html[data-theme="dark"] .ba-col.before{background:rgba(252,129,129,.10) !important;border-color:rgba(252,129,129,.28) !important;}
html[data-theme="dark"] .ba-col.after{background:rgba(140,198,63,.10) !important;border-color:rgba(140,198,63,.28) !important;}
html[data-theme="dark"] .ba-col.before .ba-title{color:#FC8181 !important;}
html[data-theme="dark"] .ba-col.after .ba-title{color:#B6E27C !important;}
html[data-theme="dark"] .ba-item{background:linear-gradient(180deg,#151A2A,#111728) !important;border-color:rgba(140,198,63,.16) !important;color:#CCD6E5 !important;}
html[data-theme="dark"] .ba-item strong{color:#F8FAFC !important;}
html[data-theme="dark"] .ba-arrow{color:#9BA7BB !important;}
/* ── ここまで ── */

/* ── 経過勘定記事 固有コンポーネント ダークモード ── */
html[data-theme="dark"] .pc-card.type-a{background:rgba(59,130,246,.12) !important;border-color:rgba(59,130,246,.3) !important;}
html[data-theme="dark"] .pc-card.type-b{background:rgba(140,198,63,.10) !important;border-color:rgba(140,198,63,.28) !important;}
html[data-theme="dark"] .pc-card.type-a .pc-badge{background:rgba(59,130,246,.25) !important;color:#90CDF4 !important;}
html[data-theme="dark"] .pc-card.type-b .pc-badge{background:rgba(140,198,63,.22) !important;color:#B6E27C !important;}
html[data-theme="dark"] .pc-title{color:#F8FAFC !important;}
html[data-theme="dark"] .pc-sub{color:#9BA7BB !important;}
html[data-theme="dark"] .pc-card.type-a .pc-examples{color:#90CDF4 !important;}
html[data-theme="dark"] .pc-card.type-b .pc-examples{color:#B6E27C !important;}
html[data-theme="dark"] .fg-card.maebara{background:rgba(59,130,246,.12) !important;border-color:#3B82F6 !important;}
html[data-theme="dark"] .fg-card.mibarai{background:rgba(252,129,129,.10) !important;border-color:#FC8181 !important;}
html[data-theme="dark"] .fg-card.maeuke{background:rgba(246,224,94,.08) !important;border-color:#F6E05E !important;}
html[data-theme="dark"] .fg-card.mishuu{background:rgba(140,198,63,.10) !important;border-color:#9AE6B4 !important;}
html[data-theme="dark"] .fg-card.maebara .fg-name{color:#90CDF4 !important;}
html[data-theme="dark"] .fg-card.mibarai .fg-name{color:#FC8181 !important;}
html[data-theme="dark"] .fg-card.maeuke .fg-name{color:#F7D774 !important;}
html[data-theme="dark"] .fg-card.mishuu .fg-name{color:#B6E27C !important;}
html[data-theme="dark"] .fg-card .fg-type{color:#9BA7BB !important;}
html[data-theme="dark"] .fg-card .fg-body{color:#CCD6E5 !important;}
html[data-theme="dark"] .timeline-box{background:linear-gradient(180deg,#111826,#0E1421) !important;border-color:rgba(140,198,63,.14) !important;}
html[data-theme="dark"] .tl-label{color:#9BA7BB !important;}
html[data-theme="dark"] .tl-bar .tl-next{background:rgba(59,130,246,.14) !important;border-color:rgba(59,130,246,.3) !important;color:#90CDF4 !important;}
html[data-theme="dark"] .tl-legend{color:#9BA7BB !important;}
/* ── ここまで ── */

/* ── ゼロからの簿記シリーズ 共通ダークモード ── */
/* シリーズナビ */
html[data-theme="dark"] .series-nav{background:linear-gradient(180deg,#0E2218,#0B1A14) !important;border-color:rgba(140,198,63,.3) !important;}
html[data-theme="dark"] .series-nav-title{color:#B6E27C !important;}
html[data-theme="dark"] .series-nav li{color:#CCD6E5 !important;}
html[data-theme="dark"] .series-nav li a{color:#90CDF4 !important;}
/* メリットカード（第2回） */
html[data-theme="dark"] .merit-card{background:linear-gradient(180deg,#151A2A,#111728) !important;border-color:rgba(140,198,63,.16) !important;}
html[data-theme="dark"] .merit-card .title{color:#F8FAFC !important;}
html[data-theme="dark"] .merit-card .desc{color:#9BA7BB !important;}
/* ポイントカード（全記事共通） */
html[data-theme="dark"] .point-card{background:linear-gradient(180deg,#151A2A,#111728) !important;border-color:rgba(140,198,63,.3) !important;}
html[data-theme="dark"] .point-card p{color:#F8FAFC !important;}
/* フローステップ（第3回 簿記の流れ） */
html[data-theme="dark"] .flow-step{background:linear-gradient(180deg,#151A2A,#111728) !important;border-color:rgba(140,198,63,.14) !important;}
html[data-theme="dark"] .flow-step-body{background:linear-gradient(180deg,#151A2A,#111728) !important;color:#CCD6E5 !important;}
html[data-theme="dark"] .flow-step-body strong{color:#F8FAFC !important;}
html[data-theme="dark"] .flow-step-body p{color:#9BA7BB !important;}
/* 財務諸表カード（第3・5回） */
html[data-theme="dark"] .fs-card.pl{background:linear-gradient(135deg,#0E2218,#0B1A12) !important;border-color:rgba(140,198,63,.3) !important;}
html[data-theme="dark"] .fs-card.bs{background:linear-gradient(135deg,rgba(59,130,246,.12),rgba(59,130,246,.06)) !important;border-color:rgba(59,130,246,.3) !important;}
html[data-theme="dark"] .fs-card .name{color:#F8FAFC !important;}
html[data-theme="dark"] .fs-card .desc{color:#CCD6E5 !important;}
/* 比較カード（第4回 貸方/借方） */
html[data-theme="dark"] .compare-card.tan{background:rgba(246,224,94,.08) !important;border-color:rgba(246,224,94,.28) !important;}
html[data-theme="dark"] .compare-card.fuku{background:rgba(140,198,63,.10) !important;border-color:rgba(140,198,63,.28) !important;}
html[data-theme="dark"] .compare-card.tan .badge{background:rgba(246,224,94,.2) !important;color:#F7D774 !important;}
html[data-theme="dark"] .compare-card.fuku .badge{background:rgba(140,198,63,.2) !important;color:#B6E27C !important;}
html[data-theme="dark"] .compare-card .eg{background:rgba(255,255,255,.05) !important;color:#9BA7BB !important;}
html[data-theme="dark"] .compare-card p{color:#CCD6E5 !important;}
/* 借方・貸方 記憶カード（第4回） */
html[data-theme="dark"] .memory-card{border-color:rgba(140,198,63,.16) !important;}
html[data-theme="dark"] .memory-half.left{background:rgba(59,130,246,.14) !important;}
html[data-theme="dark"] .memory-half.right{background:rgba(237,137,54,.12) !important;}
html[data-theme="dark"] .memory-half.left .memory-char{color:#90CDF4 !important;}
html[data-theme="dark"] .memory-half.right .memory-char{color:#FBD38D !important;}
html[data-theme="dark"] .memory-title{color:#F8FAFC !important;}
html[data-theme="dark"] .memory-desc{color:#9BA7BB !important;}
/* 仕訳エントリー（第5回 je-kari/je-kashi） */
html[data-theme="dark"] .je-kari{background:rgba(59,130,246,.12) !important;border-color:rgba(59,130,246,.3) !important;color:#CCD6E5 !important;}
html[data-theme="dark"] .je-kashi{background:rgba(237,137,54,.10) !important;border-color:rgba(237,137,54,.25) !important;color:#CCD6E5 !important;}
/* 財務諸表ボックス（第5回） */
html[data-theme="dark"] .fs-row .label{color:#CCD6E5 !important;}
html[data-theme="dark"] .grad-card p{color:#CCD6E5 !important;}
/* ── ここまで ── */

/* ── 新4記事 共通コンポーネント ダークモード ── */
/* shiwake-box（三分法・掛取引・手形・給料で共通使用） */
html[data-theme="dark"] .shiwake-box{background:rgba(255,255,255,.04) !important;}
html[data-theme="dark"] .sw-row .kari{color:#90CDF4 !important;}
html[data-theme="dark"] .sw-row .kashi{color:#FBD38D !important;}
html[data-theme="dark"] .sw-row .sep{color:#4A5568 !important;}
html[data-theme="dark"] .sw-row .amt{color:#9BA7BB !important;}
/* ── 三分法記事 ── */
html[data-theme="dark"] .san-card.s-shii{background:rgba(59,130,246,.12) !important;border-color:rgba(59,130,246,.3) !important;}
html[data-theme="dark"] .san-card.s-uriage{background:rgba(140,198,63,.10) !important;border-color:rgba(140,198,63,.28) !important;}
html[data-theme="dark"] .san-card.s-kuri{background:rgba(251,211,141,.08) !important;border-color:rgba(251,211,141,.3) !important;}
html[data-theme="dark"] .san-card.s-shii .san-badge{background:rgba(59,130,246,.25) !important;color:#90CDF4 !important;}
html[data-theme="dark"] .san-card.s-uriage .san-badge{background:rgba(140,198,63,.22) !important;color:#B6E27C !important;}
html[data-theme="dark"] .san-card.s-kuri .san-badge{background:rgba(251,211,141,.2) !important;color:#F7D774 !important;}
html[data-theme="dark"] .san-card.s-shii .san-name{color:#90CDF4 !important;}
html[data-theme="dark"] .san-card.s-uriage .san-name{color:#B6E27C !important;}
html[data-theme="dark"] .san-card.s-kuri .san-name{color:#F7D774 !important;}
html[data-theme="dark"] .san-desc{color:#CCD6E5 !important;}
html[data-theme="dark"] .c2-card.buy{background:rgba(59,130,246,.12) !important;border-color:rgba(59,130,246,.25) !important;}
html[data-theme="dark"] .c2-card.sell{background:rgba(140,198,63,.10) !important;border-color:rgba(140,198,63,.25) !important;}
html[data-theme="dark"] .c2-card.buy .c2-title{color:#90CDF4 !important;}
html[data-theme="dark"] .c2-card.sell .c2-title{color:#B6E27C !important;}
/* ── 掛取引記事 ── */
html[data-theme="dark"] .kake-card.urikake{background:rgba(59,130,246,.12) !important;border-color:rgba(59,130,246,.3) !important;}
html[data-theme="dark"] .kake-card.kaikake{background:rgba(252,129,129,.10) !important;border-color:rgba(252,129,129,.3) !important;}
html[data-theme="dark"] .kake-card.urikake .kake-badge{background:rgba(59,130,246,.25) !important;color:#90CDF4 !important;}
html[data-theme="dark"] .kake-card.kaikake .kake-badge{background:rgba(252,129,129,.22) !important;color:#FC8181 !important;}
html[data-theme="dark"] .kake-card.urikake .kake-name{color:#90CDF4 !important;}
html[data-theme="dark"] .kake-card.kaikake .kake-name{color:#FC8181 !important;}
html[data-theme="dark"] .kake-type{color:#9BA7BB !important;}
html[data-theme="dark"] .kake-desc{color:#CCD6E5 !important;}
html[data-theme="dark"] .flow-node{background:rgba(255,255,255,.06) !important;border-color:rgba(255,255,255,.1) !important;color:#CCD6E5 !important;}
html[data-theme="dark"] .flow-node.highlight{background:rgba(59,130,246,.15) !important;border-color:rgba(59,130,246,.3) !important;color:#90CDF4 !important;}
/* ── 手形記事 ── */
html[data-theme="dark"] .role-card.meiate{background:rgba(59,130,246,.12) !important;border-color:rgba(59,130,246,.3) !important;}
html[data-theme="dark"] .role-card.furidashi{background:rgba(252,129,129,.10) !important;border-color:rgba(252,129,129,.3) !important;}
html[data-theme="dark"] .role-card.meiate .role-badge{background:rgba(59,130,246,.25) !important;color:#90CDF4 !important;}
html[data-theme="dark"] .role-card.furidashi .role-badge{background:rgba(252,129,129,.22) !important;color:#FC8181 !important;}
html[data-theme="dark"] .role-card.meiate .role-name{color:#90CDF4 !important;}
html[data-theme="dark"] .role-card.furidashi .role-name{color:#FC8181 !important;}
html[data-theme="dark"] .role-desc{color:#CCD6E5 !important;}
html[data-theme="dark"] .denshi-card.urike{background:rgba(59,130,246,.12) !important;border-color:rgba(59,130,246,.4) !important;}
html[data-theme="dark"] .denshi-card.shiike{background:rgba(252,129,129,.10) !important;border-color:rgba(252,129,129,.4) !important;}
html[data-theme="dark"] .denshi-title{color:#F8FAFC !important;}
html[data-theme="dark"] .denshi-sub{color:#9BA7BB !important;}
html[data-theme="dark"] .denshi-card.urike .denshi-kamoku{color:#90CDF4 !important;}
html[data-theme="dark"] .denshi-card.shiike .denshi-kamoku{color:#FC8181 !important;}
/* ── 給料記事 ── */
html[data-theme="dark"] .kyuryo-breakdown{border-color:rgba(255,255,255,.1) !important;}
html[data-theme="dark"] .kb-row{border-bottom-color:rgba(255,255,255,.06) !important;}
html[data-theme="dark"] .kb-row.total{background:rgba(59,130,246,.12) !important;}
html[data-theme="dark"] .kb-row.deduct{background:rgba(252,129,129,.08) !important;}
html[data-theme="dark"] .kb-row.net{background:rgba(140,198,63,.10) !important;}
html[data-theme="dark"] .kb-label{color:#CCD6E5 !important;}
html[data-theme="dark"] .kb-row.deduct .kb-label{color:#FC8181 !important;}
html[data-theme="dark"] .kb-row.net .kb-label{color:#B6E27C !important;}
html[data-theme="dark"] .kb-amt{color:#F8FAFC !important;}
html[data-theme="dark"] .kb-row.deduct .kb-amt{color:#FC8181 !important;}
html[data-theme="dark"] .kb-row.net .kb-amt{color:#B6E27C !important;}
html[data-theme="dark"] .kb-row.total .kb-amt{color:#90CDF4 !important;}
/* ── 固定資産記事 ── */
html[data-theme="dark"] .uriage-calc{border-color:rgba(255,255,255,.12) !important;}
html[data-theme="dark"] .uc-row{border-bottom-color:rgba(255,255,255,.08) !important;background:#1A2232 !important;color:#CCD6E5 !important;}
html[data-theme="dark"] .uc-row.uc-total{background:rgba(59,130,246,.14) !important;}
html[data-theme="dark"] .uc-row.uc-total .uc-label{color:#90CDF4 !important;}
html[data-theme="dark"] .uc-row.uc-total .uc-amt{color:#90CDF4 !important;}
html[data-theme="dark"] .uc-row.uc-sub{background:rgba(255,255,255,.04) !important;}
html[data-theme="dark"] .uc-row.uc-result-loss{background:rgba(252,129,129,.10) !important;}
html[data-theme="dark"] .uc-row.uc-result-loss .uc-label{color:#FC8181 !important;}
html[data-theme="dark"] .uc-row.uc-result-loss .uc-amt{color:#FC8181 !important;}
html[data-theme="dark"] .uc-row.uc-result-gain{background:rgba(140,198,63,.10) !important;}
html[data-theme="dark"] .uc-row.uc-result-gain .uc-label{color:#B6E27C !important;}
html[data-theme="dark"] .uc-row.uc-result-gain .uc-amt{color:#B6E27C !important;}
html[data-theme="dark"] .lg-card.loss{background:rgba(252,129,129,.10) !important;border-color:rgba(252,129,129,.35) !important;}
html[data-theme="dark"] .lg-card.gain{background:rgba(140,198,63,.10) !important;border-color:rgba(140,198,63,.35) !important;}
html[data-theme="dark"] .lg-card.loss .lg-badge{background:rgba(252,129,129,.18) !important;color:#FC8181 !important;}
html[data-theme="dark"] .lg-card.gain .lg-badge{background:rgba(140,198,63,.18) !important;color:#B6E27C !important;}
html[data-theme="dark"] .lg-card.loss .lg-name{color:#FC8181 !important;}
html[data-theme="dark"] .lg-card.gain .lg-name{color:#B6E27C !important;}
html[data-theme="dark"] .lg-desc{color:#9BA7BB !important;}
/* ── その他の債権債務記事 ── */
html[data-theme="dark"] .st-card.saiken{background:rgba(59,130,246,.10) !important;border-color:rgba(59,130,246,.35) !important;}
html[data-theme="dark"] .st-card.saimu{background:rgba(252,129,129,.08) !important;border-color:rgba(252,129,129,.35) !important;}
html[data-theme="dark"] .st-badge{background:transparent !important;}
html[data-theme="dark"] .st-card.saiken .st-badge{background:rgba(59,130,246,.18) !important;color:#90CDF4 !important;}
html[data-theme="dark"] .st-card.saimu .st-badge{background:rgba(252,129,129,.18) !important;color:#FC8181 !important;}
html[data-theme="dark"] .st-card.saiken .st-name{color:#90CDF4 !important;}
html[data-theme="dark"] .st-card.saimu .st-name{color:#FC8181 !important;}
html[data-theme="dark"] .st-desc{color:#9BA7BB !important;}
html[data-theme="dark"] .pair-table th{background:#1A2232 !important;border-color:rgba(255,255,255,.08) !important;color:#CCD6E5 !important;}
html[data-theme="dark"] .pair-table td{border-color:rgba(255,255,255,.08) !important;color:#9BA7BB !important;}
html[data-theme="dark"] .pair-table .col-saiken{color:#90CDF4 !important;}
html[data-theme="dark"] .pair-table .col-saimu{color:#FC8181 !important;}
/* ── 株式会社記事 ── */
html[data-theme="dark"] .equity-diagram{border-color:rgba(255,255,255,.12) !important;}
html[data-theme="dark"] .eq-header{background:rgba(139,92,246,.15) !important;color:#C4B5FD !important;}
html[data-theme="dark"] .eq-row{border-top-color:rgba(255,255,255,.08) !important;}
html[data-theme="dark"] .eq-row.cap .eq-label{color:#C4B5FD !important;}
html[data-theme="dark"] .eq-row.rep .eq-label{color:#90CDF4 !important;}
html[data-theme="dark"] .eq-row.prep .eq-label{color:#B6E27C !important;}
html[data-theme="dark"] .eq-note{color:#9BA7BB !important;}
html[data-theme="dark"] .haito-calc{border-color:rgba(255,255,255,.12) !important;}
html[data-theme="dark"] .hc-row{border-bottom-color:rgba(255,255,255,.08) !important;background:#1A2232 !important;color:#CCD6E5 !important;}
html[data-theme="dark"] .hc-row.hc-total{background:rgba(139,92,246,.12) !important;}
html[data-theme="dark"] .hc-row.hc-total .hc-label,html[data-theme="dark"] .hc-row.hc-total .hc-amt{color:#C4B5FD !important;}
html[data-theme="dark"] .hc-row.hc-haito{background:rgba(59,130,246,.10) !important;}
html[data-theme="dark"] .hc-row.hc-haito .hc-label,html[data-theme="dark"] .hc-row.hc-haito .hc-amt{color:#90CDF4 !important;}
html[data-theme="dark"] .hc-row.hc-junbi{background:rgba(140,198,63,.10) !important;}
html[data-theme="dark"] .hc-row.hc-junbi .hc-label,html[data-theme="dark"] .hc-row.hc-junbi .hc-amt{color:#B6E27C !important;}
/* ── 消費税記事 ── */
html[data-theme="dark"] .tf-card.kari-tax{background:rgba(59,130,246,.10) !important;border-color:rgba(59,130,246,.35) !important;}
html[data-theme="dark"] .tf-card.kashi-tax{background:rgba(252,129,129,.08) !important;border-color:rgba(252,129,129,.35) !important;}
html[data-theme="dark"] .tf-card.kari-tax .tf-title{color:#90CDF4 !important;}
html[data-theme="dark"] .tf-card.kashi-tax .tf-title{color:#FC8181 !important;}
html[data-theme="dark"] .tf-body{color:#9BA7BB !important;}
html[data-theme="dark"] .zei-calc{border-color:rgba(255,255,255,.12) !important;}
html[data-theme="dark"] .zc-row{border-bottom-color:rgba(255,255,255,.08) !important;background:#1A2232 !important;color:#CCD6E5 !important;}
html[data-theme="dark"] .zc-row.zc-uriage{background:rgba(252,129,129,.08) !important;}
html[data-theme="dark"] .zc-row.zc-uriage .zc-label,html[data-theme="dark"] .zc-row.zc-uriage .zc-amt{color:#FC8181 !important;}
html[data-theme="dark"] .zc-row.zc-shii{background:rgba(59,130,246,.10) !important;}
html[data-theme="dark"] .zc-row.zc-shii .zc-label,html[data-theme="dark"] .zc-row.zc-shii .zc-amt{color:#90CDF4 !important;}
html[data-theme="dark"] .zc-row.zc-nofu{background:rgba(140,198,63,.10) !important;}
html[data-theme="dark"] .zc-row.zc-nofu .zc-label,html[data-theme="dark"] .zc-row.zc-nofu .zc-amt{color:#B6E27C !important;}
/* ── 精算表記事 ── */
html[data-theme="dark"] .seisan-table th{background:#1A2232 !important;border-color:rgba(255,255,255,.08) !important;color:#CCD6E5 !important;}
html[data-theme="dark"] .seisan-table th.h-shisan{background:rgba(59,130,246,.12) !important;color:#90CDF4 !important;}
html[data-theme="dark"] .seisan-table th.h-keika{background:rgba(252,129,129,.10) !important;color:#FC8181 !important;}
html[data-theme="dark"] .seisan-table th.h-pl{background:rgba(140,198,63,.10) !important;color:#B6E27C !important;}
html[data-theme="dark"] .seisan-table th.h-bs{background:rgba(139,92,246,.10) !important;color:#C4B5FD !important;}
html[data-theme="dark"] .seisan-table td{border-color:rgba(255,255,255,.06) !important;background:#111827 !important;color:#9BA7BB !important;}
html[data-theme="dark"] .seisan-table td.col-name{color:#CCD6E5 !important;}
html[data-theme="dark"] .seisan-table .row-total td{background:#1A2232 !important;}
html[data-theme="dark"] .seisan-table .row-rieki td{background:rgba(255,248,220,.04) !important;}
html[data-theme="dark"] .seisan-table .val-blue{color:#90CDF4 !important;}
html[data-theme="dark"] .seisan-table .val-red{color:#FC8181 !important;}
html[data-theme="dark"] .seisan-table .val-green{color:#B6E27C !important;}
html[data-theme="dark"] .seisan-table .val-purple{color:#C4B5FD !important;}
html[data-theme="dark"] .step-item{border-color:rgba(255,255,255,.10) !important;background:#111827 !important;}
html[data-theme="dark"] .step-text{color:#9BA7BB !important;}
html[data-theme="dark"] .step-text strong{color:#CCD6E5 !important;}
/* ── 小口現金記事 ── */
html[data-theme="dark"] .rf-box.kaisha{background:rgba(139,92,246,.10) !important;border-color:rgba(139,92,246,.35) !important;}
html[data-theme="dark"] .rf-box.koguchi{background:rgba(59,130,246,.10) !important;border-color:rgba(59,130,246,.35) !important;}
html[data-theme="dark"] .rf-box.kaisha .rf-title{color:#C4B5FD !important;}
html[data-theme="dark"] .rf-box.koguchi .rf-title{color:#90CDF4 !important;}
html[data-theme="dark"] .rf-desc{color:#9BA7BB !important;}
html[data-theme="dark"] .koguchi-table th{background:#1A2232 !important;border-color:rgba(255,255,255,.08) !important;color:#CCD6E5 !important;}
html[data-theme="dark"] .koguchi-table td{border-color:rgba(255,255,255,.06) !important;background:#111827 !important;color:#9BA7BB !important;}
html[data-theme="dark"] .koguchi-table .row-hokyuu td{background:rgba(139,92,246,.08) !important;}
html[data-theme="dark"] .koguchi-table .row-total td{background:#1A2232 !important;color:#CCD6E5 !important;}
html[data-theme="dark"] .koguchi-table .val-purple{color:#C4B5FD !important;}
html[data-theme="dark"] .koguchi-table .val-blue{color:#90CDF4 !important;}
/* ── 銀行勘定調整表記事 ── */
html[data-theme="dark"] .reason-card.jisha{background:rgba(59,130,246,.10) !important;border-color:rgba(59,130,246,.35) !important;}
html[data-theme="dark"] .reason-card.ginko{background:rgba(252,129,129,.08) !important;border-color:rgba(252,129,129,.35) !important;}
html[data-theme="dark"] .reason-card.jisha .rc-badge{background:rgba(59,130,246,.18) !important;color:#90CDF4 !important;}
html[data-theme="dark"] .reason-card.ginko .rc-badge{background:rgba(252,129,129,.18) !important;color:#FC8181 !important;}
html[data-theme="dark"] .reason-card.jisha .rc-title{color:#90CDF4 !important;}
html[data-theme="dark"] .reason-card.ginko .rc-title{color:#FC8181 !important;}
html[data-theme="dark"] .rc-desc{color:#9BA7BB !important;}
html[data-theme="dark"] .chosei-table th{background:#1A2232 !important;border-color:rgba(255,255,255,.08) !important;color:#CCD6E5 !important;}
html[data-theme="dark"] .chosei-table td{border-color:rgba(255,255,255,.06) !important;color:#9BA7BB !important;}
html[data-theme="dark"] .chosei-table .row-start td{background:rgba(59,130,246,.10) !important;color:#90CDF4 !important;}
html[data-theme="dark"] .chosei-table .row-add td{background:rgba(140,198,63,.06) !important;color:#B6E27C !important;}
html[data-theme="dark"] .chosei-table .row-sub td{background:rgba(252,129,129,.06) !important;color:#FC8181 !important;}
html[data-theme="dark"] .chosei-table .row-result td{background:rgba(140,198,63,.12) !important;color:#B6E27C !important;}
/* ── ここまで ── */

.sq-key,
.sq-important{
  color:var(--sq-highlight-text);
  font-weight:800;
}
.sq-underline{
  text-decoration:underline;
  text-decoration-color:var(--sq-accent);
  text-decoration-thickness:2px;
  text-underline-offset:3px;
}
.sq-marker,
mark{
  color:inherit;
  background:linear-gradient(transparent 42%, var(--sq-marker-bg) 42%);
  box-shadow:inset 0 -1px 0 var(--sq-marker-shadow);
  padding:0 .16em;
  border-radius:.2em;
}
.sq-badge{
  display:inline-flex;
  align-items:center;
  gap:6px;
  padding:3px 9px;
  border-radius:999px;
  border:1px solid var(--sq-border-strong);
  background:var(--sq-highlight-bg);
  color:var(--sq-highlight-text);
  font-size:.84em;
  font-weight:800;
  vertical-align:middle;
}
.sq-note-inline{
  display:inline;
  padding:.06em .38em;
  border-radius:.32em;
  background:var(--sq-surface-soft);
  border:1px solid var(--sq-border);
}
.sq-article-theme-group{
  display:inline-flex;
  align-items:center;
  gap:6px;
  padding:4px;
  border:1px solid var(--sq-border-strong);
  background:var(--sq-surface);
  color:var(--sq-text);
  border-radius:999px;
  box-shadow:0 10px 24px rgba(15,23,42,.08);
}
.sq-article-theme-option{
  display:inline-flex;
  align-items:center;
  justify-content:center;
  gap:6px;
  min-width:74px;
  border:none;
  background:transparent;
  color:var(--sq-soft);
  border-radius:999px;
  padding:8px 12px;
  font-size:12px;
  font-weight:700;
  cursor:pointer;
  transition:transform .2s, box-shadow .2s, color .2s, background .2s;
}
.sq-article-theme-option:hover{
  transform:translateY(-1px);
  color:var(--sq-text);
}
.sq-article-theme-option.is-active{
  background:#8CC63F;
  color:var(--sq-cta-text);
  box-shadow:0 8px 22px rgba(140,198,63,.22);
}
.sq-theme-icon{font-size:13px;line-height:1;}
.sq-theme-text{letter-spacing:.04em;}
html[data-theme="dark"] .sq-article-theme-group{
  background:rgba(17,24,39,.82);
  border-color:rgba(140,198,63,.24);
  box-shadow:0 10px 28px rgba(0,0,0,.18);
}
.nav-inner{
  display:grid;
  grid-template-columns:minmax(0,1fr) auto auto auto;
  align-items:center;
  column-gap:12px;
}
.nav-logo{justify-self:start;white-space:nowrap;min-width:0;overflow:hidden;text-overflow:ellipsis;}
#sq-article-theme-toggle{justify-self:center;}
.sq-search-btn{justify-self:end;}
.nav-cta{justify-self:end;}
@media(max-width:640px){
  .nav-inner{
    grid-template-columns:minmax(0,1fr) auto auto;
    row-gap:8px;
    column-gap:8px;
  }
  .nav-logo{grid-column:1;grid-row:1;font-size:14px;}
  .sq-search-btn{grid-column:2;grid-row:1;}
  .sq-search-btn span{display:none;}
  .nav-cta{grid-column:3;grid-row:1;}
  #sq-article-theme-toggle{grid-column:1 / -1;grid-row:2;justify-self:start;}
  .sq-article-theme-option{min-width:auto;padding:8px 10px;}
  .sq-theme-text{display:none;}
}
@media(max-width:380px){
  .nav-logo{font-size:13px;}
  .nav-cta{font-size:12px;padding:8px 13px;}
}
/* サイドバー：fixed で記事の右に配置（1450px以上のみ） */
@media(min-width:1450px){
  .sq-sidebar{
    position:fixed;
    top:72px;
    left:min(calc(50% + 462px), calc(100vw - 272px));
    width:260px;
    max-height:calc(100vh - 88px);
    overflow-y:auto;
    scrollbar-width:thin;
    scrollbar-color:#E2E8F0 transparent;
    display:flex;
    flex-direction:column;
    gap:16px;
    padding-bottom:40px;
    z-index:10;
  }
  .sq-sidebar-left{
    position:fixed;
    top:72px;
    left:max(12px, calc(50% - 722px));
    width:260px;
    max-height:calc(100vh - 88px);
    overflow-y:auto;
    scrollbar-width:thin;
    scrollbar-color:#E2E8F0 transparent;
    display:flex;
    flex-direction:column;
    gap:16px;
    padding-bottom:40px;
    z-index:10;
  }
  .sq-sidebar::-webkit-scrollbar{width:3px;}
  .sq-sidebar::-webkit-scrollbar-thumb{background:rgba(140,198,63,.28);}
  .sq-sidebar-left::-webkit-scrollbar{width:3px;}
  .sq-sidebar-left::-webkit-scrollbar-thumb{background:rgba(140,198,63,.28);}
  .sq-sidebar-box{background:linear-gradient(180deg,var(--sq-surface-soft) 0%, var(--sq-surface-strong) 100%);border:1px solid var(--sq-border-strong);box-shadow:var(--sq-shadow-strong);border-radius:12px;padding:16px;}
  .sq-sidebar-box-title{font-size:12px;font-weight:700;color:var(--sq-accent-bright);margin-bottom:10px;letter-spacing:.12em;text-transform:uppercase;}
  .sq-sidebar-box p,
  .sq-sidebar-box div,
  .sq-sidebar-box li,
  .sq-sidebar-box span{color:var(--sq-soft);}
  .sq-sidebar-cta{background:radial-gradient(circle at top right, rgba(140,198,63,.16), transparent 38%),linear-gradient(135deg,var(--sq-surface) 0%, var(--sq-surface-soft) 60%, color-mix(in srgb, var(--sq-surface-strong) 70%, #20311a 30%) 100%);border:1px solid var(--sq-border-strong);box-shadow:var(--sq-shadow-strong);border-radius:12px;padding:18px 16px;text-align:center;}
  .sq-sidebar-cta p{font-size:13.5px;color:var(--sq-text);margin-bottom:12px;line-height:1.75;}
  .sq-sidebar-cta a{background:#8CC63F;color:var(--sq-cta-text);font-size:13.5px;font-weight:700;padding:8px 16px;border-radius:100px;text-decoration:none;display:inline-block;transition:opacity .2s, transform .2s, box-shadow .2s;box-shadow:0 8px 22px rgba(140,198,63,.22);}
  .sq-sidebar-cta a:hover{opacity:.85;text-decoration:none;transform:translateY(-1px);box-shadow:0 10px 26px rgba(140,198,63,.28);}
  .sq-sidebar-ad{background:linear-gradient(180deg,var(--sq-surface-soft),var(--sq-surface-strong));border:1px dashed var(--sq-border-strong);border-radius:12px;min-height:250px;display:flex;align-items:center;justify-content:center;color:var(--sq-muted);font-size:11px;}
  .sq-mini-card{background:radial-gradient(circle at top left, rgba(140,198,63,.12), transparent 34%),linear-gradient(180deg,var(--sq-surface-soft),var(--sq-surface-strong));border:1px solid var(--sq-border-strong);box-shadow:var(--sq-shadow-strong);border-radius:12px;padding:16px;}
  .sq-mini-card-title{font-size:14px;font-weight:700;color:var(--sq-text);line-height:1.65;margin-bottom:8px;}
  .sq-mini-card-text{font-size:13px;color:var(--sq-soft);line-height:1.85;}
  .sq-side-links{display:flex;flex-direction:column;gap:8px;}
  .sq-side-link{display:block;background:linear-gradient(180deg, color-mix(in srgb, var(--sq-surface) 82%, transparent 18%), color-mix(in srgb, var(--sq-surface-soft) 88%, transparent 12%));border:1px solid var(--sq-border);border-radius:10px;padding:12px 13px;text-decoration:none;color:inherit;transition:box-shadow .2s,border-color .2s,transform .2s;}
  .sq-side-link:hover{box-shadow:0 10px 24px rgba(0,0,0,.16);border-color:rgba(140,198,63,.32);transform:translateY(-1px);text-decoration:none;}
  .sq-side-link-label{font-size:11px;font-weight:700;color:var(--sq-accent-bright);letter-spacing:.06em;margin-bottom:4px;}
  .sq-side-link-title{font-size:13.5px;font-weight:700;color:var(--sq-text);line-height:1.65;}
  /* 左の「おすすめ記事」だけは、内容判断を速くする小さなサムネイルを添える。 */
  .sq-side-link--recommended{display:grid;grid-template-columns:72px minmax(0,1fr);gap:10px;align-items:center;padding:8px;}
  .sq-side-link-thumb{display:block;width:72px;height:40px;aspect-ratio:16/9;object-fit:contain;object-position:center;background:var(--sq-surface,#F7FAFC);border:1px solid var(--sq-border,#E2E8F0);border-radius:5px;}
  .sq-side-link-copy{display:block;min-width:0;}
  .sq-side-link--recommended .sq-side-link-label{font-size:10px;line-height:1.35;margin-bottom:2px;}
  .sq-side-link--recommended .sq-side-link-title{font-size:12px;line-height:1.5;}
}
/* TOC（サイドバー内） */
.sq-toc-title{font-weight:700;color:var(--sq-text);margin-bottom:10px;font-size:13px;letter-spacing:.06em;}
.sq-toc ol{margin:0;padding-left:16px;}
.sq-toc li{margin-bottom:5px;line-height:1.6;}
.sq-toc a{font-size:13.5px;color:var(--sq-accent-bright);text-decoration:none;}
.sq-toc a:hover{text-decoration:underline;}
/* TOC（モバイル：アコーディオン） */
@media(max-width:959px){
  .sq-toc-inline{background:radial-gradient(circle at top right, rgba(140,198,63,.12), transparent 30%),linear-gradient(180deg,var(--sq-surface-soft),var(--sq-surface-strong));border:1px solid var(--sq-border-strong);border-left:3px solid #8CC63F;border-radius:0 12px 12px 0;margin:20px 0 28px;overflow:hidden;}
  .sq-toc-inline details{padding:0;}
  .sq-toc-inline summary{list-style:none;padding:14px 18px;cursor:pointer;font-size:13px;font-weight:700;color:var(--sq-text);display:flex;align-items:center;justify-content:space-between;gap:8px;user-select:none;}
  .sq-toc-inline summary::-webkit-details-marker{display:none;}
  .sq-toc-inline summary::after{content:'▼';font-size:10px;color:var(--sq-muted);transition:transform .2s;flex-shrink:0;}
  .sq-toc-inline details[open] summary::after{transform:rotate(-180deg);}
  .sq-toc-inline ol{margin:0;padding:0 18px 14px 32px;}
  .sq-toc-inline li{margin-bottom:7px;line-height:1.6;}
  .sq-toc-inline a{color:var(--sq-accent-bright);text-decoration:none;font-size:13px;}
  /* コンテナのモバイル余白 */
  body .container{padding-left:16px !important;padding-right:16px !important;}
  /* シェアボタンモバイル */
  .sq-share-btns{flex-direction:column;gap:10px;}
  .sq-share-btn{justify-content:center;}
  /* リアクションモバイル */
  .sq-reaction{padding:24px 16px;}
  .sq-reaction-btn{padding:14px 16px;flex:1;min-width:90px;}
  .sq-reaction-emoji{width:22px;height:22px;}
  .sq-reaction-btns{gap:8px;}
  /* 関連記事グリッドモバイル */
  .sq-card-grid{grid-template-columns:1fr !important;}
  /* 途中CTAモバイル */
  .sq-mid-cta{flex-direction:column;gap:12px;text-align:center;}
  .sq-mid-cta a{width:100%;text-align:center;padding:12px 20px;font-size:14px;}
  /* 著者モバイル */
  .sq-author{flex-direction:column;text-align:center;gap:10px;}
}
/* カテゴリーバッジ */
.sq-cat-badge{margin-bottom:8px;}
.sq-cat-badge span{display:inline-block;font-size:10px;font-weight:700;padding:4px 12px;border-radius:100px;color:#fff;letter-spacing:.12em;box-shadow:0 8px 20px rgba(0,0,0,.12);}
/* 代表記事への戻り導線 */
.sq-hub-return{margin:18px 0 24px;padding:14px 16px;border:1px solid var(--sq-border-strong);border-radius:10px;background:linear-gradient(135deg,var(--sq-surface-soft),var(--sq-surface));box-shadow:var(--sq-shadow);display:flex;align-items:center;gap:14px;}
.sq-hub-return-label{font-size:10px;font-weight:800;letter-spacing:.12em;color:var(--sq-highlight-text);background:var(--sq-highlight-bg);padding:4px 9px;border-radius:100px;white-space:nowrap;}
.sq-hub-return-link{display:flex;flex-direction:column;gap:2px;text-decoration:none;color:var(--sq-text);min-width:0;}
.sq-hub-return-main{font-size:13px;font-weight:800;line-height:1.45;color:var(--sq-text);}
.sq-hub-return-title{font-size:11px;color:var(--sq-muted);line-height:1.55;}
.sq-hub-return-link:hover .sq-hub-return-main{text-decoration:underline;}
/* 途中CTA */
.sq-mid-cta{background:radial-gradient(circle at top right, rgba(140,198,63,.16), transparent 34%),linear-gradient(135deg,var(--sq-surface-soft),var(--sq-surface-strong) 68%, color-mix(in srgb, var(--sq-surface-strong) 78%, #1d2e18 22%) 100%);border:1px solid var(--sq-border-strong);box-shadow:var(--sq-shadow);border-radius:12px;padding:18px 20px;margin:32px 0;display:flex;align-items:center;gap:16px;flex-wrap:wrap;}
.sq-mid-cta p{font-size:13px;color:var(--sq-text);margin:0;flex:1;line-height:1.8;}
.sq-mid-cta a{background:#8CC63F;color:var(--sq-cta-text);font-size:12px;font-weight:700;padding:8px 18px;border-radius:100px;text-decoration:none;white-space:nowrap;flex-shrink:0;transition:opacity .2s, transform .2s, box-shadow .2s;box-shadow:0 8px 22px rgba(140,198,63,.22);}
.sq-mid-cta a:hover{opacity:.88;text-decoration:none;transform:translateY(-1px);}
/* 広告プレースホルダー（本文内） */
.sq-ad-slot{background:var(--sq-surface-soft);border:1px dashed var(--sq-border);border-radius:8px;min-height:90px;display:flex;align-items:center;justify-content:center;color:var(--sq-muted);font-size:11px;margin:24px 0;}
/* 会話UI */
.sq-ad-disclosure{font-size:11px;line-height:1.6;color:var(--sq-muted,#718096);margin:0 0 14px;padding:6px 10px;border:1px solid var(--sq-border,#E2E8F0);border-radius:6px;background:var(--sq-surface-soft,#F7FAFC);}
.sq-ad-disclosure a{color:var(--sq-muted,#718096);text-decoration:underline;margin-left:6px;}
.sq-table-scroll{overflow-x:auto;-webkit-overflow-scrolling:touch;margin:20px 0;border-radius:8px;}
.sq-table-scroll>table{margin:0;min-width:100%;width:max-content;}
.sq-table-scroll::-webkit-scrollbar{height:6px;}
.sq-table-scroll::-webkit-scrollbar-thumb{background:rgba(140,198,63,.45);border-radius:3px;}
.sq-chat{margin:28px 0;display:flex;flex-direction:column;gap:16px;}
.sq-chat-row{display:flex;align-items:flex-start;gap:12px;}
.sq-chat-row>div:not(.sq-chat-avatar){min-width:0;max-width:calc(100% - 68px);}
.sq-chat-row.student .sq-chat-bubble{border-radius:0 12px 12px 12px;}
.sq-chat-row.note{align-self:flex-end;flex-direction:row-reverse;}
.sq-chat-row.note .sq-chat-name{text-align:right;}
.sq-chat-avatar{width:56px;height:56px;border-radius:50%;flex-shrink:0;display:flex;align-items:center;justify-content:center;overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,.10);}
.sq-chat-avatar.question{background:linear-gradient(135deg,var(--sq-info-soft,#E0F0FF),var(--sq-info,#BAD9F5));}
.sq-chat-avatar.worry{background:linear-gradient(135deg,var(--sq-warn-soft,#FFF0D5),var(--sq-warn,#F4C66A));}
.sq-chat-avatar.research,.sq-chat-avatar.insight,.sq-chat-avatar.plan{background:linear-gradient(135deg,var(--sq-accent-soft,#E8F7B8),var(--sq-accent,#8CC63F));}
.sq-chat-avatar img{width:100%;height:100%;object-fit:cover;}
.sq-chat-avatar img{object-position:center 42%;}
.sq-chat-name{font-size:10px;font-weight:700;color:var(--sq-muted);margin-bottom:4px;letter-spacing:.05em;}
.sq-chat-bubble{position:relative;background:var(--sq-surface-soft);border:1px solid var(--sq-border);border-radius:0 12px 12px 12px;padding:12px 16px;font-size:13px;color:var(--sq-text);line-height:1.8;max-width:calc(100% - 60px);}
.sq-chat-row.note .sq-chat-bubble{background:linear-gradient(135deg,rgba(140,198,63,.08),rgba(140,198,63,.03));border-color:rgba(140,198,63,.3);border-radius:12px 0 12px 12px;}
html[data-theme="dark"] .sq-chat-bubble{background:rgba(255,255,255,.04);}
html[data-theme="dark"] .sq-chat-row.note .sq-chat-bubble{background:rgba(140,198,63,.06);}
@media(max-width:600px){.sq-chat-row>div:not(.sq-chat-avatar){max-width:calc(100% - 60px);}.sq-chat-avatar{width:48px;height:48px;}.sq-chat-bubble{max-width:100%;}}
/* 記事の本文を読み切る前に、要点を自分の言葉に戻すための小さな節目。 */
.sq-article-reflection{display:flex;align-items:center;justify-content:flex-end;gap:12px;max-width:680px;margin:30px 0 12px;padding:10px 0;border-top:1px solid var(--sq-border,#E2E8F0);border-bottom:1px solid var(--sq-border,#E2E8F0);}
.sq-article-reflection img{display:block;width:92px;height:92px;object-fit:contain;flex:0 0 auto;filter:drop-shadow(0 5px 9px rgba(0,0,0,.14));}
.sq-article-reflection figcaption{max-width:310px;margin:0;color:var(--sq-soft,#718096);font-size:12px;font-weight:700;line-height:1.7;text-align:left;}
@media(max-width:600px){.sq-article-reflection{justify-content:flex-start;gap:9px;margin:24px 0 10px;padding:8px 0;}.sq-article-reflection img{width:76px;height:76px;}.sq-article-reflection figcaption{font-size:11px;line-height:1.65;}}
/* 記事固有の情景ビジュアル */
.sq-story-visual{max-width:920px;margin:28px auto 34px;overflow:hidden;background:var(--sq-surface);border:1px solid var(--sq-border-strong);border-radius:16px;box-shadow:var(--sq-shadow);}
.sq-story-visual img{display:block;width:100%;height:auto;aspect-ratio:16/9;object-fit:cover;}
.sq-story-visual figcaption{padding:11px 15px 12px;font-size:12px;line-height:1.75;color:var(--sq-soft);background:linear-gradient(180deg,var(--sq-surface),var(--sq-surface-soft));}
html[data-theme="dark"] .sq-story-visual{box-shadow:0 16px 34px rgba(0,0,0,.22);}
@media(max-width:600px){.sq-story-visual{margin:22px 0 28px;border-radius:12px;}.sq-story-visual figcaption{padding:10px 12px;font-size:11px;}}
/* 記事タイトル直下の要点ビジュアル。カード用画像を、本文を読み始めるための導入としても使う。 */
.sq-article-hero{max-width:640px;margin:18px 0 24px;overflow:hidden;background:var(--sq-surface);border:1px solid var(--sq-border-strong);border-radius:14px;box-shadow:var(--sq-shadow);}
.sq-article-hero__eyebrow{display:block;padding:9px 13px 0;color:var(--sq-accent-bright);font-size:10px;font-weight:800;letter-spacing:.12em;line-height:1.4;text-transform:uppercase;}
.sq-article-hero img{display:block;width:100%;height:auto;aspect-ratio:16/9;object-fit:contain;object-position:center;background:var(--sq-surface-strong);margin-top:8px;}
.sq-article-hero figcaption{padding:10px 13px 12px;color:var(--sq-soft);font-size:12px;line-height:1.65;background:linear-gradient(180deg,var(--sq-surface),var(--sq-surface-soft));}
html[data-theme="dark"] .sq-article-hero{box-shadow:0 16px 34px rgba(0,0,0,.22);}
@media(max-width:600px){.sq-article-hero{margin:16px 0 22px;border-radius:12px;}.sq-article-hero__eyebrow{padding:8px 11px 0;font-size:9px;}.sq-article-hero figcaption{padding:9px 11px 10px;font-size:11px;}}
/* 著者プロフィール */
.sq-author{display:flex;align-items:center;gap:14px;background:linear-gradient(180deg,var(--sq-surface-soft),var(--sq-surface-strong));border:1px solid var(--sq-border-strong);box-shadow:var(--sq-shadow);border-radius:12px;padding:14px 18px;margin:24px 0 32px;}
.sq-author-avatar{width:44px;height:44px;border-radius:50%;background:radial-gradient(circle at 30% 30%,#E8F7B8,#8CC63F 55%,#416F14);display:flex;align-items:center;justify-content:center;flex-shrink:0;overflow:hidden;box-shadow:0 0 24px rgba(140,198,63,.22);}
.sq-author-avatar img{width:100%;height:100%;object-fit:cover;}
.sq-author-name{font-size:13px;font-weight:700;color:var(--sq-text);margin-bottom:2px;}
.sq-author-title{font-size:11px;color:var(--sq-accent-bright);font-weight:700;margin-bottom:4px;letter-spacing:.06em;}
.sq-author-bio{font-size:12px;color:var(--sq-soft);line-height:1.7;}
/* シェアボタン */
.sq-share{max-width:800px;margin:0 auto;padding:32px 24px 0;}
.sq-share-title{font-size:11px;font-weight:700;color:var(--sq-muted);letter-spacing:.16em;margin-bottom:12px;text-transform:uppercase;}
.sq-share-btns{display:flex;gap:10px;flex-wrap:wrap;}
.sq-share-btn{display:inline-flex;align-items:center;gap:7px;padding:10px 20px;border-radius:100px;font-size:13px;font-weight:700;text-decoration:none;transition:opacity .2s, transform .2s, box-shadow .2s;}
.sq-share-btn:hover{opacity:.9;text-decoration:none;transform:translateY(-1px);}
.sq-share-btn:active{transform:scale(.96);}
.sq-share-btn-x{background:#000;color:#fff;}
.sq-share-btn-line{background:#06C755;color:#fff;}
/* 新着・同カテゴリ */
.sq-widget{padding:44px 24px;background:linear-gradient(180deg,var(--sq-surface-soft),color-mix(in srgb, var(--sq-surface-strong) 85%, #dbe7f4 15%));}
.sq-widget-inner{max-width:800px;margin:0 auto;}
.sq-widget-title{font-size:15px;font-weight:700;color:var(--sq-text);margin:0 0 16px;padding-left:12px;border-left:3px solid #8CC63F;letter-spacing:.04em;}
.sq-card-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:10px;margin-bottom:36px;}
.sq-card{display:block;background:linear-gradient(180deg,var(--sq-surface-soft),var(--sq-surface-strong));border:1px solid var(--sq-border-strong);box-shadow:var(--sq-shadow);border-radius:12px;padding:14px 16px;color:inherit;text-decoration:none;transition:box-shadow .2s,border-color .2s,transform .2s;overflow:hidden;}
.sq-thumb{display:block;width:calc(100% + 32px);height:auto;margin:-14px -16px 12px;aspect-ratio:16/9;object-fit:cover;object-position:center top;background:#fff;border-bottom:1px solid var(--sq-border-strong);}
.sq-thumb--ph{display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;letter-spacing:.1em;color:#fff;background:linear-gradient(135deg,#1E293B,#334155);border-bottom:1px solid var(--sq-border-strong);}
.sq-card:hover .sq-thumb{filter:brightness(1.02);}
.sq-card:hover{box-shadow:0 16px 34px rgba(0,0,0,.16);border-color:rgba(140,198,63,.3);transform:translateY(-2px);text-decoration:none;}
.sq-card-label{font-size:10px;font-weight:700;color:var(--sq-accent-bright);margin-bottom:5px;letter-spacing:.08em;}
.sq-card-title{font-size:13px;font-weight:700;color:var(--sq-text);line-height:1.6;}
.sq-new-badge{display:inline-block;background:#EF4444;color:#fff;font-size:9px;font-weight:700;padding:1px 5px;border-radius:4px;margin-left:5px;vertical-align:middle;}
/* 既存本文の関連記事も、共通カードとして見せる。画像は切り抜かず16:9で全体を表示する。 */
.sq-related-card-grid{display:grid !important;grid-template-columns:repeat(auto-fill,minmax(210px,1fr)) !important;gap:10px !important;margin:0 0 28px !important;padding:0 !important;list-style:none !important;}
.sq-related-card-grid > li{list-style:none !important;margin:0 !important;padding:0 !important;}
.sq-related-card{display:block !important;min-width:0;overflow:hidden;background:linear-gradient(180deg,var(--sq-surface-soft),var(--sq-surface-strong)) !important;border:1px solid var(--sq-border-strong) !important;border-radius:12px !important;box-shadow:var(--sq-shadow) !important;color:inherit !important;text-decoration:none !important;transition:box-shadow .2s,border-color .2s,transform .2s !important;}
.sq-related-card__image{display:block;width:100%;height:auto;aspect-ratio:16/9;object-fit:contain;object-position:center;background:#fff;border:0;border-bottom:1px solid var(--sq-border-strong);}
.sq-related-card__body{display:block;padding:12px 14px 14px;}
.sq-related-card__label{display:block;margin-bottom:5px;color:var(--sq-accent-bright);font-size:10px;font-weight:700;letter-spacing:.08em;line-height:1.35;}
.sq-related-card__title{display:block;color:var(--sq-text);font-size:13px;font-weight:700;line-height:1.6;}
.sq-related-card__summary{display:block;margin-top:6px;color:var(--sq-soft);font-size:11px;line-height:1.6;}
.sq-related-card:hover{box-shadow:0 16px 34px rgba(0,0,0,.16) !important;border-color:rgba(140,198,63,.42) !important;transform:translateY(-2px);text-decoration:none !important;}
@media(max-width:600px){.sq-related-card-grid{grid-template-columns:1fr !important;gap:8px !important;}.sq-related-card{display:grid !important;grid-template-columns:112px minmax(0,1fr);align-items:stretch;}.sq-related-card__image{width:112px;height:100%;min-height:74px;aspect-ratio:auto;object-fit:contain;border-right:1px solid var(--sq-border-strong);border-bottom:0;}.sq-related-card__body{padding:10px 12px;}.sq-related-card__summary{display:none;}}
/* リアクション */
.sq-reaction{padding:32px 24px;background:var(--sq-surface-soft);border-top:1px solid var(--sq-border);border-bottom:1px solid var(--sq-border);}
.sq-reaction-inner{max-width:800px;margin:0 auto;text-align:center;}
.sq-reaction-title{font-size:14px;font-weight:700;color:var(--sq-muted);letter-spacing:.06em;margin-bottom:16px;}
.sq-reaction-btns{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;}
.sq-reaction-btn{display:flex;flex-direction:column;align-items:center;gap:4px;padding:12px 22px;background:var(--sq-surface);border:1.5px solid var(--sq-border);border-radius:14px;cursor:pointer;transition:border-color .2s,background .2s,transform .2s,box-shadow .2s;font-family:inherit;color:var(--sq-muted);}
.sq-reaction-btn:hover{border-color:#8CC63F;color:var(--sq-accent-bright);transform:translateY(-2px);box-shadow:0 6px 18px rgba(140,198,63,.15);}
.sq-reaction-btn:active{transform:scale(.95);}
.sq-reaction-btn.sq-reacted{border-color:#8CC63F;background:rgba(140,198,63,.12);color:var(--sq-accent-bright);box-shadow:0 4px 14px rgba(140,198,63,.18);}
.sq-reaction-emoji{width:26px;height:26px;display:flex;align-items:center;justify-content:center;color:inherit;transition:color .2s;}
.sq-reaction-emoji svg{width:100%;height:100%;}
.sq-reaction-label{font-size:11px;font-weight:700;letter-spacing:.04em;}
.sq-reaction-count{font-size:14px;font-weight:700;color:#8CC63F;font-family:'Share Tech Mono',monospace;}
.sq-reaction-note{font-size:12px;color:#8CC63F;margin-top:12px;min-height:18px;font-weight:700;}
.sq-reaction-login-hint{font-size:12px;color:var(--sq-muted);font-weight:400;}
/* Auth bar */
.sq-art-auth-bar{display:flex;align-items:center;justify-content:flex-end;gap:10px;max-width:800px;margin:0 auto 12px;}
.sq-google-login-btn{display:inline-flex;align-items:center;gap:8px;padding:8px 18px;border-radius:100px;border:1px solid var(--sq-border-strong);background:var(--sq-surface);color:var(--sq-text);font-size:13px;font-weight:700;cursor:pointer;transition:transform .2s,box-shadow .2s;font-family:inherit;}
.sq-google-login-btn:hover{transform:translateY(-1px);box-shadow:0 6px 18px rgba(0,0,0,.14);}
.sq-google-login-btn:active{transform:scale(.97);}
.sq-art-user-info{display:flex;align-items:center;gap:8px;}
.sq-art-avatar{width:28px;height:28px;border-radius:50%;object-fit:cover;}
.sq-art-avatar-ph{width:28px;height:28px;border-radius:50%;background:#8CC63F;color:#0A0A0F;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:700;}
.sq-art-user-name{font-size:13px;font-weight:700;color:var(--sq-text);}
.sq-art-logout-btn{font-size:11px;color:var(--sq-muted);background:none;border:1px solid var(--sq-border);border-radius:100px;padding:4px 10px;cursor:pointer;font-family:inherit;transition:color .2s;}
.sq-art-logout-btn:hover{color:var(--sq-text);}
.sq-art-logout-btn:active{transform:scale(.95);}
/* 匿名（ニックネーム）ログイン */
.sq-anon-or{font-size:11px;color:var(--sq-muted);}
.sq-anon-login{display:inline-flex;align-items:center;gap:6px;}
.sq-anon-nickname{width:140px;padding:7px 10px;border-radius:100px;border:1px solid var(--sq-border-strong);background:var(--sq-surface);color:var(--sq-text);font-size:13px;font-family:inherit;box-sizing:border-box;}
.sq-anon-nickname:focus{outline:none;border-color:#8CC63F;}
.sq-anon-start-btn{background:#8CC63F;color:#0A0A0F;border:none;border-radius:100px;padding:8px 16px;font-size:13px;font-weight:700;cursor:pointer;font-family:inherit;transition:opacity .2s;white-space:nowrap;}
.sq-anon-start-btn:hover{opacity:.88;}
.sq-anon-start-btn:active{transform:scale(.96);}
.sq-anon-start-btn:disabled{opacity:.5;cursor:default;}
.sq-comment-login-prompt .sq-anon-login{margin-top:12px;justify-content:center;}
.sq-comment-login-prompt .sq-anon-or{display:block;margin:10px 0;}
/* Comments */
.sq-comment-section{padding:32px 24px;background:var(--sq-surface-soft);border-top:1px solid var(--sq-border);}
.sq-comment-inner{max-width:800px;margin:0 auto;}
.sq-comment-heading{font-size:15px;font-weight:700;color:var(--sq-text);margin-bottom:20px;padding-left:12px;border-left:3px solid #8CC63F;letter-spacing:.04em;}
.sq-comment-form-wrap{background:var(--sq-surface);border:1px solid var(--sq-border-strong);border-radius:12px;padding:16px;margin-bottom:24px;}
.sq-comment-form-title{font-size:13px;font-weight:700;color:var(--sq-text);margin-bottom:10px;}
.sq-comment-textarea{width:100%;min-height:90px;background:var(--sq-surface-soft);border:1px solid var(--sq-border);border-radius:8px;padding:10px 12px;font-size:14px;color:var(--sq-text);font-family:inherit;resize:vertical;box-sizing:border-box;transition:border-color .2s;}
.sq-comment-textarea:focus{outline:none;border-color:#8CC63F;}
.sq-comment-textarea::placeholder{color:var(--sq-muted);}
.sq-comment-form-footer{display:flex;align-items:center;justify-content:space-between;margin-top:8px;}
.sq-comment-char{font-size:11px;color:var(--sq-muted);}
.sq-comment-submit{background:#8CC63F;color:#0A0A0F;border:none;border-radius:100px;padding:9px 20px;font-size:13px;font-weight:700;cursor:pointer;transition:opacity .2s,transform .2s;font-family:inherit;}
.sq-comment-submit:hover{opacity:.88;transform:translateY(-1px);}
.sq-comment-submit:active{transform:scale(.96);}
.sq-comment-submit:disabled{opacity:.45;cursor:default;transform:none;}
.sq-comment-login-prompt{text-align:center;padding:20px;color:var(--sq-muted);font-size:13px;background:var(--sq-surface);border:1px solid var(--sq-border);border-radius:12px;margin-bottom:24px;line-height:1.8;}
.sq-comment-list{display:flex;flex-direction:column;gap:12px;}
.sq-comment-card{background:var(--sq-surface);border:1px solid var(--sq-border);border-radius:12px;padding:14px 16px;}
.sq-comment-card-header{display:flex;align-items:center;gap:10px;margin-bottom:8px;}
.sq-comment-c-avatar{width:32px;height:32px;border-radius:50%;object-fit:cover;flex-shrink:0;}
.sq-comment-c-avatar-ph{width:32px;height:32px;border-radius:50%;background:var(--sq-accent);color:#0A0A0F;display:flex;align-items:center;justify-content:center;font-size:14px;font-weight:700;flex-shrink:0;}
.sq-comment-c-name{font-size:13px;font-weight:700;color:var(--sq-text);}
.sq-comment-c-time{font-size:11px;color:var(--sq-muted);margin-left:auto;}
.sq-comment-c-body{font-size:14px;color:var(--sq-text);line-height:1.75;margin-bottom:10px;white-space:pre-wrap;word-break:break-word;}
.sq-comment-c-actions{display:flex;gap:8px;align-items:center;}
.sq-comment-like-btn,.sq-comment-report-btn,.sq-comment-del-btn{display:inline-flex;align-items:center;gap:4px;padding:4px 10px;border-radius:100px;border:1px solid var(--sq-border);background:transparent;color:var(--sq-muted);font-size:12px;cursor:pointer;transition:border-color .2s,color .2s,background .2s;font-family:inherit;}
.sq-comment-like-btn:hover{border-color:#8CC63F;color:#8CC63F;}
.sq-comment-like-btn:active{transform:scale(.93);}
.sq-comment-like-btn.sq-liked{border-color:#8CC63F;color:#8CC63F;background:rgba(140,198,63,.1);}
.sq-comment-like-btn:disabled{opacity:.5;cursor:default;}
.sq-comment-report-btn{margin-left:auto;}
.sq-comment-report-btn:hover{border-color:#EF4444;color:#EF4444;}
.sq-comment-report-btn:active{transform:scale(.93);}
.sq-comment-report-btn.sq-reported{border-color:#EF4444;color:#EF4444;opacity:.6;cursor:default;}
.sq-comment-del-btn:hover{border-color:#EF4444;color:#EF4444;}
.sq-comment-del-btn:active{transform:scale(.93);}
.sq-comment-empty{text-align:center;color:var(--sq-muted);font-size:13px;padding:24px 0;}
@media(max-width:959px){
  .sq-art-auth-bar{justify-content:flex-start;}
  .sq-comment-section{padding:24px 16px;}
}
@media(max-width:480px){
  .sq-art-auth-bar{flex-wrap:wrap;}
  .sq-anon-login{flex:1 1 100%;justify-content:flex-end;min-width:0;}
  .sq-comment-login-prompt .sq-anon-login{max-width:100%;}
  .sq-anon-nickname{width:auto;min-width:0;flex:1 1 0;}
}
/* ── 読了プログレスバー ── */
.sq-read-progress{position:fixed;top:0;left:0;height:3px;background:linear-gradient(90deg,#8CC63F,#A3E635);z-index:10001;width:0%;transition:width .08s linear;pointer-events:none;}
/* ── 前後記事ナビ ── */
.sq-prevnext{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:36px 0 8px;max-width:800px;margin-left:auto;margin-right:auto;padding:0 24px;}
.sq-pn-btn{display:flex;align-items:center;gap:12px;padding:14px 18px;border:1px solid var(--sq-border);border-radius:12px;text-decoration:none;color:var(--sq-text);transition:border-color .2s,background .2s;}
.sq-pn-btn:hover{border-color:#8CC63F;background:var(--sq-surface-soft);text-decoration:none;}
.sq-pn-btn:active{transform:scale(.98);}
.sq-pn-next{justify-content:flex-end;}
.sq-pn-arrow{font-size:18px;color:#8CC63F;flex-shrink:0;font-weight:700;line-height:1;}
.sq-pn-info{display:flex;flex-direction:column;gap:3px;min-width:0;}
.sq-pn-next .sq-pn-info{text-align:right;}
.sq-pn-label{font-size:10px;color:var(--sq-muted);font-weight:700;letter-spacing:.07em;}
.sq-pn-title{font-size:12px;font-weight:700;line-height:1.5;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;}
@media(max-width:540px){
  .sq-prevnext{grid-template-columns:1fr;padding:0 16px;}
  .sq-pn-next{justify-content:flex-start;}
  .sq-pn-next .sq-pn-info{text-align:left;}
}
/* ── 読んだ！ボタン ── */
.sq-read-btn-wrap{max-width:800px;margin:0 auto 8px;padding:0 24px;text-align:center;}
.sq-read-btn{display:inline-flex;align-items:center;gap:8px;padding:12px 28px;border:2px solid var(--sq-border);border-radius:100px;background:transparent;color:var(--sq-muted);font-size:14px;font-weight:700;cursor:pointer;font-family:inherit;transition:all .2s;}
.sq-read-btn:hover{border-color:#8CC63F;color:#8CC63F;}
.sq-read-btn:active{transform:scale(.96);}
.sq-read-btn.sq-read-btn--done{border-color:#8CC63F;background:rgba(140,198,63,.12);color:#276749;}
.sq-read-btn .sq-rb-icon{font-size:16px;}
/* ── 検索モーダル ── */
.sq-search-btn{background:none;border:none;cursor:pointer;padding:6px 10px;color:var(--sq-muted);border-radius:8px;transition:color .15s,background .15s;display:flex;align-items:center;gap:5px;font-size:14px;font-family:inherit;line-height:1;}
.sq-search-btn:hover{color:var(--sq-text);background:var(--sq-surface-soft);}
.sq-search-btn:active{transform:scale(.92);}
.sq-search-btn svg{flex-shrink:0;}
.sq-search-modal{position:fixed;inset:0;width:100%;height:100%;height:100dvh;max-width:none;max-height:none;margin:0;padding:0;border:0;background:transparent;color:var(--sq-text);overflow:hidden;}
.sq-search-modal::backdrop{background:transparent;}
.sq-search-overlay{position:absolute;inset:0;background:rgba(0,0,0,.55);backdrop-filter:blur(3px);}
.sq-search-box{position:absolute;top:min(72px,9vh);left:50%;transform:translateX(-50%);width:min(560px,90vw);max-height:calc(100% - min(72px,9vh) - 8px);display:flex;flex-direction:column;background:var(--sq-surface);border-radius:14px;box-shadow:0 24px 64px rgba(0,0,0,.3);overflow:hidden;border:1px solid var(--sq-border-strong);}
.sq-search-bar{display:flex;flex:none;align-items:center;border-bottom:1px solid var(--sq-border);}
.sq-search-input{min-width:0;flex:1;padding:16px 14px;font-size:16px;border:none;outline:none;background:transparent;color:var(--sq-text);font-family:inherit;}
.sq-search-close{flex:none;min-width:44px;min-height:44px;margin-right:6px;padding:0 10px;color:var(--sq-text);background:var(--sq-surface-soft);border:1px solid var(--sq-border-strong);border-radius:8px;font:inherit;font-size:14px;cursor:pointer;}
.sq-search-input:focus-visible,.sq-search-close:focus-visible{outline:2px solid currentColor;outline-offset:-3px;}
.sq-search-input::placeholder{color:var(--sq-muted);}
.sq-search-filters-wrap{position:relative;}
.sq-search-filters-wrap::after{content:'';position:absolute;top:0;right:0;bottom:1px;width:36px;pointer-events:none;background:linear-gradient(to right,transparent,var(--sq-surface-soft) 70%);}
.sq-search-filters{display:flex;gap:8px;overflow-x:auto;padding:10px 14px;border-bottom:1px solid var(--sq-border);background:var(--sq-surface-soft);scrollbar-width:thin;}
.sq-search-filters::-webkit-scrollbar{height:4px;}
.sq-search-filters::-webkit-scrollbar-thumb{background:var(--sq-border-strong);border-radius:4px;}
.sq-search-filters::-webkit-scrollbar-track{background:transparent;}
.sq-search-chip{border:1px solid var(--sq-border);background:var(--sq-surface);color:var(--sq-text);border-radius:100px;padding:6px 11px;font-size:11px;font-weight:700;font-family:inherit;white-space:nowrap;cursor:pointer;transition:background .15s,color .15s,border-color .15s;}
.sq-search-chip:hover{color:var(--sq-text);border-color:var(--sq-border-strong);}
.sq-search-chip.active{background:rgba(140,198,63,.18);border-color:rgba(140,198,63,.45);text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:3px;}
.sq-search-chip:focus-visible{outline:2px solid currentColor;outline-offset:-3px;}
.sq-search-results{min-height:0;max-height:min(460px,calc(100vh - 168px));overflow-y:auto;overscroll-behavior:contain;}
.sq-search-item{display:flex;align-items:flex-start;gap:12px;padding:12px 16px;border-bottom:1px solid var(--sq-border);text-decoration:none;color:var(--sq-text);transition:background .12s;}
.sq-search-item:hover{background:var(--sq-surface-soft);text-decoration:none;}
.sq-search-item:focus-visible{outline:2px solid var(--sq-accent-bright);outline-offset:-2px;}
.sq-search-item:last-child{border-bottom:none;}
.sq-sthumb{flex:0 0 auto;width:112px;height:70px;border-radius:8px;object-fit:cover;object-position:center;background:#fff;border:1px solid var(--sq-border);}
.sq-sthumb--ph{display:flex;align-items:center;justify-content:center;font-size:8px;font-weight:700;line-height:1.2;text-align:center;padding:2px;color:#fff;background:linear-gradient(135deg,#1E293B,#334155);border-color:transparent;overflow:hidden;}
.sq-search-item--current{border-left:3px solid #8CC63F;background:rgba(140,198,63,.06);}
.sq-search-content{min-width:0;flex:1;}
.sq-search-meta{display:flex;align-items:center;gap:7px;min-width:0;margin-bottom:3px;}
.sq-search-label{font-size:10px;font-weight:700;background:rgba(140,198,63,.18);color:var(--sq-text);padding:2px 8px;border-radius:100px;flex-shrink:0;white-space:nowrap;}
.sq-search-date{font-size:10px;color:var(--sq-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.sq-search-title{font-size:13px;font-weight:700;line-height:1.5;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;}
.sq-search-snippet{font-size:11px;color:var(--sq-muted);line-height:1.55;margin-top:3px;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;}
.sq-search-summary{color:var(--sq-muted);}
@media(max-width:480px){.sq-search-results{max-height:calc(100vh - 155px);}.sq-search-item{gap:10px;padding:10px 12px;}.sq-sthumb{width:88px;height:56px;}.sq-search-title{font-size:12px;}.sq-search-snippet{font-size:10px;-webkit-line-clamp:1;}.sq-search-date{font-size:9px;}.sq-search-label{font-size:9px;padding:2px 6px;}}
.sq-search-state{padding:10px 20px;font-size:11px;color:var(--sq-muted);border-bottom:1px solid var(--sq-border);}
.sq-search-empty{padding:24px;text-align:center;color:var(--sq-muted);font-size:13px;}
.sq-search-hint{padding:8px 20px 12px;font-size:11px;color:var(--sq-muted);text-align:right;border-top:1px solid var(--sq-border);}
/* ── 検索結果ページ ── */
.sq-search-page{min-height:100vh;padding:100px 24px 88px;background:radial-gradient(ellipse 90% 45% at 50% 0%,rgba(140,198,63,.11),transparent 62%),var(--sq-page);}
.sq-search-page-inner{width:min(900px,100%);margin:0 auto;}
.sq-search-breadcrumb{display:flex;align-items:center;gap:8px;margin:0 0 28px;color:var(--sq-muted);font-size:12px;}
.sq-search-breadcrumb a{color:var(--sq-muted);text-decoration:none;}
.sq-search-breadcrumb a:hover{color:var(--sq-accent-bright);}
.sq-search-page-hero{padding:30px;border:1px solid var(--sq-border-strong);border-radius:18px;background:linear-gradient(135deg,var(--sq-surface),var(--sq-surface-strong));box-shadow:var(--sq-shadow);}
.sq-search-page-eyebrow{margin:0 0 8px;color:var(--sq-accent-bright);font-size:11px;font-weight:700;letter-spacing:.16em;}
.sq-search-page-title{margin:0;color:var(--sq-text);font-size:clamp(25px,4vw,38px);line-height:1.32;letter-spacing:-.03em;}
.sq-search-page-lead{margin:12px 0 22px;color:var(--sq-soft);font-size:14px;line-height:1.8;}
.sq-search-page-form{display:flex;gap:10px;}
.sq-search-page-input{min-width:0;flex:1;padding:14px 16px;border:1px solid var(--sq-border-strong);border-radius:10px;background:var(--sq-surface);color:var(--sq-text);font:500 15px/1.4 inherit;outline:none;}
.sq-search-page-input:focus{border-color:var(--sq-accent);box-shadow:0 0 0 3px rgba(140,198,63,.16);}
.sq-search-page-submit{flex:0 0 auto;border:0;border-radius:10px;padding:0 20px;background:var(--sq-accent);color:var(--sq-cta-text);font:700 14px/1 inherit;cursor:pointer;transition:transform .15s,filter .15s;}
.sq-search-page-submit:hover{filter:brightness(1.04);transform:translateY(-1px);}
.sq-search-page-note{margin:11px 0 0;color:var(--sq-muted);font-size:11px;}
.sq-search-page-filters-wrap{position:relative;margin:20px 0 12px;}
.sq-search-page-filters{display:flex;gap:8px;overflow-x:auto;padding:4px 1px 10px;scrollbar-width:thin;}
.sq-search-page-results{border:1px solid var(--sq-border);border-radius:14px;overflow:hidden;background:var(--sq-surface);box-shadow:var(--sq-shadow);}
.sq-search-page-status{margin:0;padding:14px 18px;color:var(--sq-muted);font-size:12px;font-weight:700;background:var(--sq-surface-soft);border-bottom:1px solid var(--sq-border);}
.sq-search-page-item{gap:18px;padding:16px 18px;}
.sq-search-page-item .sq-sthumb{width:200px;height:112px;border-radius:10px;}
.sq-search-page-item .sq-search-title{font-size:16px;line-height:1.55;}
.sq-search-page-item .sq-search-snippet{font-size:12px;line-height:1.7;margin-top:5px;-webkit-line-clamp:3;}
.sq-search-page-empty{padding:46px 24px;text-align:center;color:var(--sq-muted);font-size:14px;line-height:1.8;}
.sq-search-page-empty p{margin:0 0 8px;}
.sq-search-page-suggestions{display:flex;justify-content:center;gap:8px;flex-wrap:wrap;margin-top:18px;}
.sq-search-page-suggestions button{border:1px solid var(--sq-border-strong);border-radius:100px;padding:8px 12px;background:var(--sq-surface-soft);color:var(--sq-text);font:700 12px/1 inherit;cursor:pointer;}
.sq-search-page-suggestions button:hover{border-color:var(--sq-accent);color:var(--sq-accent-bright);}
.sq-visually-hidden{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0;}
@media(max-width:600px){
  .sq-search-page{padding:82px 16px 56px;}
  .sq-search-breadcrumb{margin-bottom:18px;}
  .sq-search-page-hero{padding:22px 18px;}
  .sq-search-page-form{flex-direction:column;}
  .sq-search-page-input{min-height:48px;font-size:16px;}
  .sq-search-page-submit{min-height:46px;}
  .sq-search-page-item{gap:12px;padding:12px;}
  .sq-search-page-item .sq-sthumb{width:112px;height:63px;border-radius:8px;}
  .sq-search-page-item .sq-search-title{font-size:13px;}
  .sq-search-page-item .sq-search-snippet{font-size:11px;-webkit-line-clamp:2;}
  .sq-search-page-item .sq-search-date{font-size:9px;}
}

/* ── 法人税等・消費税記事 (boki2-hojinzei-shohizei) 固有コンポーネント ダークモード ── */
/* step-flow (3ステップ) */
html[data-theme="dark"] .step-card.s1{background:rgba(59,130,246,.10) !important;border-color:rgba(59,130,246,.35) !important;}
html[data-theme="dark"] .step-card.s2{background:rgba(124,58,237,.10) !important;border-color:rgba(124,58,237,.35) !important;}
html[data-theme="dark"] .step-card.s3{background:rgba(39,103,73,.12) !important;border-color:rgba(39,103,73,.4) !important;}
html[data-theme="dark"] .step-card.s1 .step-kamoku,html[data-theme="dark"] .step-card.s1 .step-amt{color:#90CDF4 !important;}
html[data-theme="dark"] .step-card.s2 .step-kamoku,html[data-theme="dark"] .step-card.s2 .step-amt{color:#C4B5FD !important;}
html[data-theme="dark"] .step-card.s3 .step-kamoku,html[data-theme="dark"] .step-card.s3 .step-amt{color:#B6E27C !important;}
html[data-theme="dark"] .step-timing,html[data-theme="dark"] .step-yomi{color:#9BA7BB !important;}
html[data-theme="dark"] .step-note{color:#CCD6E5 !important;}
html[data-theme="dark"] .step-arrow{color:#B6E27C !important;}
/* calc-bar */
html[data-theme="dark"] .calc-bar{background:rgba(59,130,246,.08) !important;border-color:rgba(59,130,246,.25) !important;color:#CCD6E5 !important;}
html[data-theme="dark"] .calc-bar strong{color:#90CDF4 !important;}
/* sousai-box (消費税相殺パズル) */
html[data-theme="dark"] .sousai-card.kari-uke{background:rgba(79,209,197,.08) !important;border-color:rgba(79,209,197,.35) !important;}
html[data-theme="dark"] .sousai-card.kari-barai{background:rgba(252,129,129,.08) !important;border-color:rgba(252,129,129,.35) !important;}
html[data-theme="dark"] .sousai-card.kari-uke .sousai-badge{background:rgba(79,209,197,.2) !important;color:#81E6D9 !important;}
html[data-theme="dark"] .sousai-card.kari-barai .sousai-badge{background:rgba(252,129,129,.18) !important;color:#FC8181 !important;}
html[data-theme="dark"] .sousai-card.kari-uke .sousai-name{color:#81E6D9 !important;}
html[data-theme="dark"] .sousai-card.kari-barai .sousai-name{color:#FC8181 !important;}
html[data-theme="dark"] .sousai-yomi{color:#9BA7BB !important;}
html[data-theme="dark"] .sousai-card.kari-uke .sousai-amt{color:#81E6D9 !important;}
html[data-theme="dark"] .sousai-card.kari-barai .sousai-amt{color:#FC8181 !important;}
html[data-theme="dark"] .sousai-desc{color:#CCD6E5 !important;}
html[data-theme="dark"] .sousai-card.kari-uke .sousai-move{background:rgba(79,209,197,.15) !important;color:#81E6D9 !important;}
html[data-theme="dark"] .sousai-card.kari-barai .sousai-move{background:rgba(252,129,129,.12) !important;color:#FC8181 !important;}
html[data-theme="dark"] .sousai-center .sc-label{color:#9BA7BB !important;}
html[data-theme="dark"] .sousai-result{background:rgba(217,119,6,.08) !important;border-color:rgba(217,119,6,.35) !important;}
html[data-theme="dark"] .sousai-result .sr-calc{color:#CCD6E5 !important;}
html[data-theme="dark"] .sousai-result .sr-name,html[data-theme="dark"] .sousai-result .sr-amt{color:#F6AD55 !important;}
html[data-theme="dark"] .sousai-result .sr-note{color:#9BA7BB !important;}
/* ── ここまで ── */

/* ── 純資産・剰余金配当記事 (boki2-junshisan) 固有コンポーネント ダークモード ── */
/* group-map (2グループ) */
html[data-theme="dark"] .gm-card.blue{background:rgba(59,130,246,.10) !important;border-color:rgba(59,130,246,.35) !important;}
html[data-theme="dark"] .gm-card.orange{background:rgba(217,119,6,.08) !important;border-color:rgba(217,119,6,.35) !important;}
html[data-theme="dark"] .gm-card.blue .gm-title{color:#90CDF4 !important;}
html[data-theme="dark"] .gm-card.orange .gm-title{color:#F6AD55 !important;}
html[data-theme="dark"] .gm-item{border-bottom-color:rgba(255,255,255,.06) !important;}
html[data-theme="dark"] .gm-item .gm-name{color:#F8FAFC !important;}
html[data-theme="dark"] .gm-item .gm-yomi{color:#9BA7BB !important;}
html[data-theme="dark"] .gm-item .gm-desc{color:#CCD6E5 !important;}
/* minus-box (自己株式) */
html[data-theme="dark"] .minus-box{background:rgba(252,129,129,.08) !important;border-color:rgba(252,129,129,.4) !important;}
html[data-theme="dark"] .minus-badge{background:rgba(252,129,129,.6) !important;}
html[data-theme="dark"] .minus-body{color:#CCD6E5 !important;}
html[data-theme="dark"] .minus-body strong{color:#FC8181 !important;}
/* haito-flow (配当フロー) */
html[data-theme="dark"] .haito-flow{background:rgba(217,119,6,.08) !important;border-color:rgba(217,119,6,.35) !important;}
html[data-theme="dark"] .hf-title{color:#F6AD55 !important;}
html[data-theme="dark"] .hf-center{color:#F6AD55 !important;}
html[data-theme="dark"] .hf-arrow-row{color:#F6AD55 !important;}
html[data-theme="dark"] .hf-card.red{background:rgba(252,129,129,.10) !important;border-color:rgba(252,129,129,.35) !important;}
html[data-theme="dark"] .hf-card.teal{background:rgba(79,209,197,.08) !important;border-color:rgba(79,209,197,.35) !important;}
html[data-theme="dark"] .hf-card.red .hf-name{color:#FC8181 !important;}
html[data-theme="dark"] .hf-card.teal .hf-name{color:#81E6D9 !important;}
html[data-theme="dark"] .hf-card .hf-yomi{color:#9BA7BB !important;}
html[data-theme="dark"] .hf-card.red .hf-amt{color:#FC8181 !important;}
html[data-theme="dark"] .hf-card.teal .hf-amt{color:#81E6D9 !important;}
html[data-theme="dark"] .hf-card .hf-note{color:#9BA7BB !important;}
html[data-theme="dark"] .hf-sum{background:rgba(255,255,255,.05) !important;color:#CCD6E5 !important;}
html[data-theme="dark"] .hf-sum strong{color:#F8FAFC !important;}
/* ── ここまで ── */

/* ── 工業簿記4記事 共通コンポーネント ダークモード ── */
/* mondai (boki2版 — liも対象) */
html[data-theme="dark"] .mondai li{color:#CCD6E5 !important;}
html[data-theme="dark"] .mondai .m-label{color:#90CDF4 !important;}
/* faq */
html[data-theme="dark"] .faq-item{border-color:rgba(255,255,255,.08) !important;}
html[data-theme="dark"] .faq-q{background:linear-gradient(180deg,#151A2A,#111728) !important;color:#F8FAFC !important;}
html[data-theme="dark"] .faq-a{color:#CCD6E5 !important;background:#0F1421 !important;}
/* c2-card.a / c2-card.b (工業簿記記事のバリアント — .buy/.sellとは別) */
html[data-theme="dark"] .c2-card.a{background:rgba(59,130,246,.10) !important;border-color:rgba(59,130,246,.25) !important;}
html[data-theme="dark"] .c2-card.b{background:rgba(140,198,63,.10) !important;border-color:rgba(140,198,63,.25) !important;}
html[data-theme="dark"] .c2-card.a .c2-title{color:#90CDF4 !important;}
html[data-theme="dark"] .c2-card.b .c2-title{color:#B6E27C !important;}
html[data-theme="dark"] .c2-card p,html[data-theme="dark"] .c2-card li{color:#CCD6E5 !important;}
/* table highlight rows */
html[data-theme="dark"] .td-total{background:rgba(140,198,63,.15) !important;color:#F8FAFC !important;}
html[data-theme="dark"] .td-goal{background:rgba(59,130,246,.15) !important;color:#F8FAFC !important;}
html[data-theme="dark"] .td-sub{background:rgba(59,130,246,.10) !important;color:#F8FAFC !important;}
html[data-theme="dark"] td.td-red{color:#FC8181 !important;}
html[data-theme="dark"] td.td-green{color:#B6E27C !important;}
html[data-theme="dark"] td.td-plus{color:#B6E27C !important;}
html[data-theme="dark"] td.td-minus{color:#FC8181 !important;}

/* ── 総合原価計算記事 (boki2-sogo-genka) 固有コンポーネント ── */
/* tbox (材料費・加工費ボックス図) */
html[data-theme="dark"] .tbox-mat{border-color:rgba(59,130,246,.45) !important;}
html[data-theme="dark"] .tbox-kak{border-color:rgba(39,103,73,.55) !important;}
html[data-theme="dark"] .tbox-mat .tbox-col.l{background:rgba(59,130,246,.10) !important;}
html[data-theme="dark"] .tbox-kak .tbox-col.l{background:rgba(39,103,73,.12) !important;}
html[data-theme="dark"] .tbox-col.r{background:rgba(255,255,255,.04) !important;}
html[data-theme="dark"] .tbox-col{border-right-color:rgba(255,255,255,.08) !important;}
html[data-theme="dark"] .tbox-col-title{color:#9BA7BB !important;}
html[data-theme="dark"] .tbox-item{color:#CCD6E5 !important;border-bottom-color:rgba(255,255,255,.06) !important;}
html[data-theme="dark"] .tbox-item.total{border-top-color:rgba(255,255,255,.15) !important;color:#F8FAFC !important;}
html[data-theme="dark"] .tbox-item.answer{color:#B6E27C !important;}
html[data-theme="dark"] .tbox-item.pass{color:#F6AD55 !important;}
html[data-theme="dark"] .tbox-item.newitem{color:#90CDF4 !important;}
html[data-theme="dark"] .tbox-item.sub{color:#9BA7BB !important;}
html[data-theme="dark"] .tbox-badge{background:rgba(255,255,255,.08) !important;color:#9BA7BB !important;}
/* result-box (STEP3合算) */
html[data-theme="dark"] .result-box{background:linear-gradient(180deg,#0E2218,#0B1A14) !important;border-color:rgba(140,198,63,.28) !important;}
html[data-theme="dark"] .result-box .r-label{color:#B6E27C !important;}
html[data-theme="dark"] .result-box p{color:#E8EEF8 !important;}

/* ── 製造原価報告書記事 (boki2-seizo-genka-hokokusho) 固有コンポーネント ── */
/* box-grid (仕掛品T字ボックス) */
html[data-theme="dark"] .box-grid{border-color:rgba(59,130,246,.35) !important;}
html[data-theme="dark"] .box-left{background:rgba(59,130,246,.10) !important;border-right-color:rgba(59,130,246,.3) !important;}
html[data-theme="dark"] .box-right{background:rgba(255,255,255,.04) !important;}
html[data-theme="dark"] .box-header{color:#9BA7BB !important;}
html[data-theme="dark"] .box-row{border-bottom-color:rgba(255,255,255,.06) !important;}
html[data-theme="dark"] .box-row.total{border-top-color:rgba(59,130,246,.4) !important;}
html[data-theme="dark"] .box-row .label{color:#CCD6E5 !important;}
html[data-theme="dark"] .box-row .num{color:#F8FAFC !important;}
html[data-theme="dark"] .box-row.highlight .label,html[data-theme="dark"] .box-row.highlight .num{color:#F6AD55 !important;}
html[data-theme="dark"] .box-row.answer .label,html[data-theme="dark"] .box-row.answer .num{color:#90CDF4 !important;}
/* combo-relay (仕掛品→製品バトンリレーボックス) */
html[data-theme="dark"] .relay-card.wip{border-color:rgba(59,130,246,.4) !important;}
html[data-theme="dark"] .relay-card.prod{border-color:rgba(39,103,73,.45) !important;}
html[data-theme="dark"] .relay-card.wip .relay-col.l{background:rgba(59,130,246,.10) !important;}
html[data-theme="dark"] .relay-card.prod .relay-col.l{background:rgba(39,103,73,.12) !important;}
html[data-theme="dark"] .relay-col.r{background:rgba(255,255,255,.04) !important;}
html[data-theme="dark"] .relay-col{border-right-color:rgba(255,255,255,.08) !important;}
html[data-theme="dark"] .relay-col-title{color:#9BA7BB !important;}
html[data-theme="dark"] .relay-item{color:#CCD6E5 !important;border-bottom-color:rgba(255,255,255,.06) !important;}
html[data-theme="dark"] .relay-item.move{color:#F6AD55 !important;}
html[data-theme="dark"] .relay-item.answer{color:#B6E27C !important;}
html[data-theme="dark"] .relay-item.out{color:#FC8181 !important;}
html[data-theme="dark"] .relay-arrow-col .arr-label{color:#9BA7BB !important;}
/* 図解SVGのカード化（ダークモードで白図解が浮いて見づらい問題への対応） */
.container picture{display:block;background:#fff;border-radius:14px;padding:16px;margin:20px 0;box-shadow:0 4px 16px rgba(0,0,0,.06);}
.container picture img{margin:0 auto !important;}
html[data-theme="dark"] .container picture{box-shadow:0 8px 28px rgba(0,0,0,.4);border:1px solid rgba(255,255,255,.06);}

/* img-explain (図解説明) */
html[data-theme="dark"] .img-explain{background:#111826 !important;}
html[data-theme="dark"] .ie-row{border-bottom-color:rgba(255,255,255,.06) !important;}
html[data-theme="dark"] .ie-label.ie-left{background:rgba(59,130,246,.18) !important;color:#90CDF4 !important;}
html[data-theme="dark"] .ie-label.ie-right{background:rgba(140,198,63,.16) !important;color:#B6E27C !important;}
html[data-theme="dark"] .ie-desc{color:#CCD6E5 !important;}
/* baton-box (バトンリレー説明) */
html[data-theme="dark"] .baton-left{background:rgba(59,130,246,.10) !important;border-color:rgba(59,130,246,.35) !important;}
html[data-theme="dark"] .baton-right{background:rgba(217,119,6,.08) !important;border-color:rgba(217,119,6,.35) !important;}
html[data-theme="dark"] .baton-left .baton-title{color:#90CDF4 !important;}
html[data-theme="dark"] .baton-right .baton-title{color:#F6AD55 !important;}
html[data-theme="dark"] .baton-body{color:#CCD6E5 !important;}
html[data-theme="dark"] .baton-body strong{color:#B6E27C !important;}
html[data-theme="dark"] .baton-arrow{color:#B6E27C !important;}
html[data-theme="dark"] .baton-arrow span{color:#9BA7BB !important;}
/* cross-link */
html[data-theme="dark"] .cross-link{background:rgba(217,119,6,.08) !important;border-color:rgba(217,119,6,.35) !important;}
html[data-theme="dark"] .cross-link .cl-label{color:#F6AD55 !important;}
html[data-theme="dark"] .cross-link p{color:#CCD6E5 !important;}
html[data-theme="dark"] .cross-link a{background:#D97706 !important;color:#0A0A0F !important;}

/* ── 製造間接費記事 (boki2-seizo-kansetsuhi) 固有コンポーネント ── */
/* t-account (T字勘定ビジュアル) */
html[data-theme="dark"] .t-account{border-color:rgba(255,255,255,.15) !important;}
html[data-theme="dark"] .t-left{background:rgba(252,129,129,.08) !important;border-right-color:rgba(255,255,255,.15) !important;}
html[data-theme="dark"] .t-right{background:rgba(140,198,63,.08) !important;}
html[data-theme="dark"] .t-row{border-bottom-color:rgba(255,255,255,.06) !important;}
html[data-theme="dark"] .t-row.balance{border-top-color:rgba(255,255,255,.2) !important;}
html[data-theme="dark"] .t-row .label{color:#CCD6E5 !important;}
html[data-theme="dark"] .t-row .num{color:#F8FAFC !important;}
html[data-theme="dark"] .t-row.unfav .label,html[data-theme="dark"] .t-row.unfav .num{color:#FC8181 !important;}
html[data-theme="dark"] .t-row.fav .label,html[data-theme="dark"] .t-row.fav .num{color:#B6E27C !important;}
html[data-theme="dark"] .t-badge.unfav{background:rgba(252,129,129,.18) !important;color:#FC8181 !important;}
html[data-theme="dark"] .t-badge.fav{background:rgba(140,198,63,.18) !important;color:#B6E27C !important;}
/* story-card (社長ストーリー) */
html[data-theme="dark"] .story-card.bad{background:rgba(252,129,129,.08) !important;border-color:rgba(252,129,129,.3) !important;}
html[data-theme="dark"] .story-card.good{background:rgba(140,198,63,.08) !important;border-color:rgba(140,198,63,.3) !important;}
html[data-theme="dark"] .story-card.bad .story-title{color:#FC8181 !important;}
html[data-theme="dark"] .story-card.good .story-title{color:#B6E27C !important;}
html[data-theme="dark"] .story-card p{color:#CCD6E5 !important;}
/* box-card (シュラッター図ボックス) */
html[data-theme="dark"] .box-card{border-color:rgba(59,130,246,.35) !important;}
html[data-theme="dark"] .box-card.product{border-color:rgba(39,103,73,.4) !important;}
html[data-theme="dark"] .box-card .bc-col.left{background:rgba(59,130,246,.10) !important;}
html[data-theme="dark"] .box-card.product .bc-col.left{background:rgba(39,103,73,.12) !important;}
html[data-theme="dark"] .bc-col.right{background:rgba(255,255,255,.04) !important;}
html[data-theme="dark"] .bc-col{border-right-color:rgba(255,255,255,.08) !important;}
html[data-theme="dark"] .bc-item{color:#CCD6E5 !important;border-bottom-color:rgba(255,255,255,.06) !important;}
html[data-theme="dark"] .bc-item.highlight{color:#90CDF4 !important;}
html[data-theme="dark"] .bc-item.answer{color:#B6E27C !important;}
html[data-theme="dark"] .bc-item.move{color:#F6AD55 !important;}

/* ── 部門別原価計算記事 (boki2-bumonbetsu) 固有コンポーネント ── */
/* flow-box (部門フロー図) */
html[data-theme="dark"] .flow-box.sub{background:rgba(59,130,246,.12) !important;border-color:rgba(59,130,246,.35) !important;color:#90CDF4 !important;}
html[data-theme="dark"] .flow-box.prod{background:rgba(140,198,63,.10) !important;border-color:rgba(140,198,63,.3) !important;color:#B6E27C !important;}
html[data-theme="dark"] .flow-box.item{background:rgba(217,119,6,.10) !important;border-color:rgba(217,119,6,.35) !important;color:#F6AD55 !important;}
/* ── boki-zero-04 仕訳のしくみ 図解追加コンポーネント ── */
html[data-theme="dark"] .or-card.result{background:rgba(59,130,246,.10) !important;border-color:rgba(59,130,246,.3) !important;}
html[data-theme="dark"] .or-card.reason{background:rgba(217,119,6,.10) !important;border-color:rgba(217,119,6,.3) !important;}
html[data-theme="dark"] .or-card.result .or-kamoku{color:#90CDF4 !important;}
html[data-theme="dark"] .or-card.reason .or-kamoku{color:#F6AD55 !important;}
html[data-theme="dark"] .or-note{color:#8899AA !important;}
html[data-theme="dark"] .or-balance{background:rgba(39,103,73,.12) !important;color:#9AE6B4 !important;}
html[data-theme="dark"] .memory-half.left{background:rgba(59,130,246,.10) !important;}
html[data-theme="dark"] .memory-half.right{background:rgba(217,119,6,.08) !important;}
html[data-theme="dark"] .faq-item{border-color:rgba(255,255,255,.08) !important;}
html[data-theme="dark"] .faq-item h3{background:rgba(255,255,255,.04) !important;color:#CCD6E5 !important;}
html[data-theme="dark"] .faq-answer{color:#CCD6E5 !important;}
/* ── 総合原価計算記事 (boki2-sogo-genka) 図解ナビ追加コンポーネント ── */
html[data-theme="dark"] .box-guide{background:rgba(59,130,246,.06) !important;border-color:rgba(59,130,246,.3) !important;}
html[data-theme="dark"] .bg-lead{color:#CCD6E5 !important;}
html[data-theme="dark"] .bg-card.mat{background:rgba(59,130,246,.10) !important;border-color:rgba(59,130,246,.3) !important;}
html[data-theme="dark"] .bg-card.kak{background:rgba(39,103,73,.12) !important;border-color:rgba(39,103,73,.35) !important;}
html[data-theme="dark"] .bg-note{color:#CCD6E5 !important;}
html[data-theme="dark"] .bg-card.mat .bg-eq{background:rgba(59,130,246,.15) !important;color:#90CDF4 !important;}
html[data-theme="dark"] .bg-card.kak .bg-eq{background:rgba(39,103,73,.15) !important;color:#9AE6B4 !important;}
html[data-theme="dark"] .keiro-box{background:rgba(217,119,6,.08) !important;border-color:rgba(217,119,6,.35) !important;}
html[data-theme="dark"] .kb-text{color:#CCD6E5 !important;}
html[data-theme="dark"] .kb-row{color:#CCD6E5 !important;}
html[data-theme="dark"] .kb-note{color:#F6AD55 !important;}
html[data-theme="dark"] .block-map{background:rgba(59,130,246,.06) !important;border-color:rgba(59,130,246,.3) !important;}
html[data-theme="dark"] .bm-label{color:#BFDBFE !important;}
html[data-theme="dark"] .bm-intro{color:#CCD6E5 !important;}
html[data-theme="dark"] .bm-block.i1{background:rgba(59,130,246,.12) !important;border-color:rgba(59,130,246,.3) !important;}
html[data-theme="dark"] .bm-block.i1 .bm-num{color:#93C5FD !important;}
html[data-theme="dark"] .bm-block.i2{background:rgba(39,103,73,.12) !important;border-color:rgba(39,103,73,.3) !important;}
html[data-theme="dark"] .bm-block.i3{background:rgba(217,119,6,.10) !important;border-color:rgba(217,119,6,.3) !important;}
html[data-theme="dark"] .bm-block.i1 .bm-num{color:#93C5FD !important;}
html[data-theme="dark"] .bm-calc{color:#CCD6E5 !important;}
html[data-theme="dark"] .bm-desc{color:#8899AA !important;}
html[data-theme="dark"] .bm-total{background:rgba(124,58,237,.10) !important;border-color:rgba(124,58,237,.3) !important;color:#C4B5FD !important;}
/* ── カスタムボックス類のダークモード対応 ── */
html[data-theme="dark"] .container .warning-box{background:linear-gradient(180deg,#2A1D09,#1C1306) !important;border-color:rgba(245,158,11,.45) !important;}
html[data-theme="dark"] .container .warning-box p,html[data-theme="dark"] .container .warning-box .wb-title{color:#FDE68A !important;}
html[data-theme="dark"] .container .trap-box{background:linear-gradient(180deg,#2A0F0F,#1C0A0A) !important;border-color:rgba(252,129,129,.4) !important;}
html[data-theme="dark"] .container .trap-box p,html[data-theme="dark"] .container .trap-box .trap-title{color:#FCA5A5 !important;}
html[data-theme="dark"] .container .noneed-box{background:linear-gradient(180deg,#0C2414,#091A0E) !important;border-color:rgba(104,211,145,.3) !important;}
html[data-theme="dark"] .container .noneed-box p,html[data-theme="dark"] .container .noneed-box .nn-title{color:#86EFAC !important;}
html[data-theme="dark"] .container .logic-box{background:linear-gradient(180deg,#0C1A2E,#091422) !important;border-color:rgba(59,130,246,.3) !important;}
html[data-theme="dark"] .container .logic-box p,html[data-theme="dark"] .container .logic-box .lb-title{color:#93C5FD !important;}
html[data-theme="dark"] .container .checklist li{background:linear-gradient(180deg,#0C2414,#091A0E) !important;border-color:rgba(104,211,145,.22) !important;color:#86EFAC !important;}
html[data-theme="dark"] .container .rule-card.self-use,html[data-theme="dark"] .container .rule-card.self{background:linear-gradient(180deg,#0C2414,#091A0E) !important;border-color:rgba(104,211,145,.3) !important;}
html[data-theme="dark"] .container .rule-card.market,html[data-theme="dark"] .container .rule-card.sell{background:linear-gradient(180deg,#0C1A2E,#091422) !important;border-color:rgba(59,130,246,.3) !important;}
html[data-theme="dark"] .container .rule-card p{color:#CCD6E5 !important;}
html[data-theme="dark"] .container .rule-card .rc-title{color:#B6E27C !important;}
html[data-theme="dark"] .container .calc-box em{background:rgba(99,102,241,.28) !important;color:#A5B4FC !important;}
html[data-theme="dark"] .container .calc-box .calc-formula{color:#E8EEF8 !important;}
html[data-theme="dark"] .container .calc-box .calc-note{color:#9BA7BB !important;}
html[data-theme="dark"] .container .classify-table .type-r,html[data-theme="dark"] .container .classify-table .type-g,html[data-theme="dark"] .container .classify-table .type-b{background:transparent !important;}
html[data-theme="dark"] .container .classify-table td{color:#CCD6E5 !important;}
html[data-theme="dark"] .container .adj-col{background:linear-gradient(180deg,#151A2A,#111728) !important;border-color:rgba(140,198,63,.2) !important;}
html[data-theme="dark"] .container .adj-col td{color:#CCD6E5 !important;background:transparent !important;}
html[data-theme="dark"] .container .adj-col .adj-total td{background:rgba(255,255,255,.06) !important;color:#F8FAFC !important;}
html[data-theme="dark"] .container .adj-col-title.bank{background:#1565C0 !important;}
html[data-theme="dark"] .container .adj-col-title.co{background:#276749 !important;}
html[data-theme="dark"] .container .pattern-table td{color:#CCD6E5 !important;}
html[data-theme="dark"] .container .badge-bank,html[data-theme="dark"] .container .badge-co{color:#fff !important;}
html[data-theme="dark"] .container .badge-need,html[data-theme="dark"] .container .badge-noneed{color:#fff !important;}
/* ── ここまで ── */
/* ── Phase cards ダークモード ── */
html[data-theme="dark"] .phase-p1{background:linear-gradient(180deg,#0D1A3A,#0A1530) !important;border-color:rgba(59,130,246,.28) !important;}
html[data-theme="dark"] .phase-p1 h3{color:#90CDF4 !important;}
html[data-theme="dark"] .phase-p1 .phase-badge{background:rgba(59,130,246,.20) !important;color:#90CDF4 !important;}
html[data-theme="dark"] .phase-p2{background:linear-gradient(180deg,#1A0D3A,#150A2E) !important;border-color:rgba(124,58,237,.28) !important;}
html[data-theme="dark"] .phase-p2 h3{color:#C4B5FD !important;}
html[data-theme="dark"] .phase-p2 .phase-badge{background:rgba(124,58,237,.20) !important;color:#C4B5FD !important;}
html[data-theme="dark"] .phase-p3{background:linear-gradient(180deg,#2A1D07,#1C1305) !important;border-color:rgba(245,158,11,.28) !important;}
html[data-theme="dark"] .phase-p3 h3{color:#F7D774 !important;}
html[data-theme="dark"] .phase-p3 .phase-badge{background:rgba(245,158,11,.18) !important;color:#F7D774 !important;}
html[data-theme="dark"] .phase-card p,
html[data-theme="dark"] .phase-card li{color:#CCD6E5 !important;}
html[data-theme="dark"] .phase-card strong{color:#F8FAFC !important;}
html[data-theme="dark"] .phase-meta span{color:#9BA7BB !important;}
/* ── ここまで ── */
/* ── Subject cards ダークモード ── */
html[data-theme="dark"] .subject-card{background:linear-gradient(180deg,#151A2A,#111728) !important;border-color:rgba(140,198,63,.16) !important;}
html[data-theme="dark"] .subject-card__title{color:#F8FAFC !important;}
html[data-theme="dark"] .subject-card__note{color:#9BA7BB !important;}
/* ── ここまで ── */
/* ── Exam next / Like CTA / Alert box ダークモード ── */
html[data-theme="dark"] .exam-next{background:linear-gradient(135deg,#0A1E14,#0C2018) !important;border-color:rgba(52,211,153,.30) !important;}
html[data-theme="dark"] .exam-next__date{color:#6EE7B7 !important;}
html[data-theme="dark"] .exam-next__label{color:#34D399 !important;}
html[data-theme="dark"] .exam-next__note{color:#9BA7BB !important;}
html[data-theme="dark"] .like-cta{background:linear-gradient(135deg,#0A1E14,#0D2519) !important;border-color:rgba(140,198,63,.28) !important;}
html[data-theme="dark"] .like-cta p{color:#CCD6E5 !important;}
html[data-theme="dark"] .like-cta .like-note{color:#9BA7BB !important;}
html[data-theme="dark"] .alert-box{background:linear-gradient(180deg,#2A0E0E,#1E0A0A) !important;border-color:rgba(252,129,129,.28) !important;}
html[data-theme="dark"] .alert-box strong{color:#FC8181 !important;}
html[data-theme="dark"] .alert-box p,
html[data-theme="dark"] .alert-box li{color:#F0C6C6 !important;}
/* ── ここまで ── */
/* ── Caution card / Trap box ダークモード ── */
html[data-theme="dark"] .caution-card{background:linear-gradient(135deg,#2A1D07,#1C1305) !important;border-color:rgba(246,173,85,.28) !important;}
html[data-theme="dark"] .caution-card h3{color:#F7D774 !important;}
html[data-theme="dark"] .caution-card p,
html[data-theme="dark"] .caution-card li{color:#CCD6E5 !important;}
html[data-theme="dark"] .caution-card strong{color:#F8FAFC !important;}
html[data-theme="dark"] .trap-box{background:linear-gradient(180deg,#2A0E0E,#1E0A0A) !important;border-color:rgba(252,129,129,.28) !important;}
html[data-theme="dark"] .trap-box strong{color:#FC8181 !important;}
html[data-theme="dark"] .trap-box p,
html[data-theme="dark"] .trap-box li{color:#F0C6C6 !important;}
/* ── ここまで ── */
/* ── Phase boxes / Link cards (boki2-next-exam.html) ダークモード ── */
html[data-theme="dark"] .phase-box.blue{background:linear-gradient(180deg,#0D1A3A,#0A1530) !important;border-color:rgba(59,130,246,.28) !important;}
html[data-theme="dark"] .phase-box.purple{background:linear-gradient(180deg,#1A0D3A,#150A2E) !important;border-color:rgba(124,58,237,.28) !important;}
html[data-theme="dark"] .phase-box.amber{background:linear-gradient(180deg,#2A1D07,#1C1305) !important;border-color:rgba(245,158,11,.28) !important;}
html[data-theme="dark"] .phase-box.green{background:linear-gradient(180deg,#0A1E14,#0C2018) !important;border-color:rgba(34,197,94,.24) !important;}
html[data-theme="dark"] .phase-title.blue{color:#90CDF4 !important;}
html[data-theme="dark"] .phase-title.purple{color:#C4B5FD !important;}
html[data-theme="dark"] .phase-title.amber{color:#F7D774 !important;}
html[data-theme="dark"] .phase-title.green{color:#86EFAC !important;}
html[data-theme="dark"] .phase-box p,
html[data-theme="dark"] .phase-box li{color:#CCD6E5 !important;}
html[data-theme="dark"] .phase-box strong{color:#F8FAFC !important;}
html[data-theme="dark"] .container .phase-box [style*="color:#1E40AF"]{color:#90CDF4 !important;}
html[data-theme="dark"] .container .phase-box [style*="color:#5B21B6"]{color:#C4B5FD !important;}
html[data-theme="dark"] .container .phase-box [style*="color:#92400E"]{color:#F7D774 !important;}
html[data-theme="dark"] .container .phase-box [style*="color:#166534"]{color:#86EFAC !important;}
html[data-theme="dark"] .link-card{background:linear-gradient(180deg,#151A2A,#111728) !important;border-color:rgba(140,198,63,.16) !important;}
/* ── ここまで ── */
/* ── Like nudge / Office steps / Related cards ダークモード ── */
html[data-theme="dark"] .like-nudge{background:linear-gradient(180deg,#2A210E,#1C160A) !important;border-color:rgba(246,224,94,.30) !important;}
html[data-theme="dark"] .like-nudge p{color:#F7D774 !important;}
html[data-theme="dark"] .like-nudge span{color:#E8C866 !important;}
html[data-theme="dark"] .office-step{background:linear-gradient(180deg,#151A2A,#111728) !important;}
html[data-theme="dark"] .office-step strong{color:#B6E27C !important;}
html[data-theme="dark"] .office-step p{color:#CCD6E5 !important;}
html[data-theme="dark"] .related-card{background:linear-gradient(180deg,#151A2A,#111728) !important;border-color:rgba(140,198,63,.16) !important;}
html[data-theme="dark"] .related-card-title{color:#F8FAFC !important;}
html[data-theme="dark"] .related{background:#0D1117 !important;}
html[data-theme="dark"] .related h2{color:#E8EEF8 !important;}
html[data-theme="dark"] .related-section{background:#0D1117 !important;}
html[data-theme="dark"] .related-section h2{color:#E8EEF8 !important;}
html[data-theme="dark"] .faq-answer{color:#CCD6E5 !important;}
/* ── ここまで ── */
/* ── インライングラデーション背景 ダークモード ── */
html[data-theme="dark"] .container [style*="#DBEAFE"],
html[data-theme="dark"] .container [style*="#EFF6FF"]{background:linear-gradient(135deg,#0D1A3A,#0A1530) !important;}
html[data-theme="dark"] .container [style*="#DBEAFE"] [style*="color:#1D4ED8"],
html[data-theme="dark"] .container [style*="#EFF6FF"] [style*="color:#1D4ED8"]{color:#90CDF4 !important;}
html[data-theme="dark"] .container [style*="#DBEAFE"] a[style*="background:#1D4ED8"],
html[data-theme="dark"] .container [style*="#EFF6FF"] a[style*="background:#1D4ED8"]{background:#3B82F6 !important;}
html[data-theme="dark"] section [style*="#C6F6D5"]{background:linear-gradient(135deg,#0A1E14,#0C2018) !important;}
html[data-theme="dark"] section [style*="#C6F6D5"] [style*="color:#22543D"]{color:#6EE7B7 !important;}
html[data-theme="dark"] section [style*="#C6F6D5"] [style*="color:#276749"]{color:#9BA7BB !important;}
html[data-theme="dark"] section [style*="#C6F6D5"] a[style*="background:#fff"]{background:rgba(255,255,255,.08) !important;color:#6EE7B7 !important;}
/* ── ここまで ── */
/* ── 記事固有の編集部メモ（AdSense独自性対策） ── */
.sq-originality-note{
  margin:22px 0 30px;
  padding:20px 22px;
  border:1px solid rgba(59,130,246,.22);
  border-left:4px solid #3B82F6;
  border-radius:12px;
  background:linear-gradient(180deg,#F7FAFF,#EFF6FF);
  color:#1F2937;
}
.sq-originality-note__eyebrow{margin:0 0 7px;font-size:11px;font-weight:700;letter-spacing:.08em;color:#2563EB;text-transform:uppercase;}
.sq-originality-note h2{margin:0 0 8px;padding:0;border:0;font-size:18px;color:#1E3A8A;}
.sq-originality-note__lead{margin:0 0 12px;font-size:13px;line-height:1.9;color:#374151;}
.sq-originality-note ul{margin:0 0 10px;padding-left:20px;}
.sq-originality-note li{margin:6px 0;font-size:13px;line-height:1.8;color:#374151;}
.sq-originality-note__source{margin:10px 0 0;font-size:11px;line-height:1.7;color:#64748B;}
.sq-originality-note__source a{color:#2563EB;text-decoration:underline;}
html[data-theme="dark"] .sq-originality-note{background:linear-gradient(180deg,#0D1A3A,#0A1530) !important;border-color:rgba(96,165,250,.34) !important;color:#E8EEF8;}
html[data-theme="dark"] .sq-originality-note h2{color:#BFDBFE !important;}
html[data-theme="dark"] .sq-originality-note__eyebrow{color:#93C5FD !important;}
html[data-theme="dark"] .sq-originality-note__lead,
html[data-theme="dark"] .sq-originality-note li{color:#CCD6E5 !important;}
html[data-theme="dark"] .sq-originality-note__source{color:#9BA7BB !important;}
html[data-theme="dark"] .sq-originality-note__source a{color:#93C5FD !important;}
/* ── ここまで ── */
/* ── 学習診断 ── */
.sq-learning-diagnosis{margin:24px 0 32px;padding:22px 24px;border:1px solid rgba(140,198,63,.34);border-left:4px solid #8CC63F;border-radius:12px;background:linear-gradient(180deg,#FBFFF4,#F1F8E8);color:#1A202C;}
.sq-learning-diagnosis__eyebrow{margin:0 0 7px;font-size:10px;font-weight:700;letter-spacing:.16em;color:#6AAF2B;}
.sq-learning-diagnosis h2{margin:0 0 8px;padding:0;border:0;font-size:19px;color:#2F4F18;}
.sq-learning-diagnosis__lead{margin:0 0 16px;font-size:13px;line-height:1.8;color:#4A5568;}
.sq-learning-diagnosis__prompt{padding:14px 16px;border-radius:8px;background:#fff;border:1px solid rgba(140,198,63,.28);font-size:14px;font-weight:700;line-height:1.7;}
.sq-learning-diagnosis__choices{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;}
.sq-learning-diagnosis__choices button{flex:1 1 130px;min-height:42px;padding:9px 12px;border:1px solid rgba(74,85,104,.24);border-radius:8px;background:#fff;color:#374151;font:700 12px/1.4 inherit;cursor:pointer;transition:border-color .2s,background .2s,transform .2s;}
.sq-learning-diagnosis__choices button:hover{border-color:#8CC63F;transform:translateY(-1px);}
.sq-learning-diagnosis__choices button:focus-visible{outline:3px solid rgba(59,130,246,.35);outline-offset:2px;}
.sq-learning-diagnosis__choices button.is-selected{border-color:#6AAF2B;background:#E8F7B8;color:#2F4F18;}
.sq-learning-diagnosis__result{min-height:22px;margin-top:14px;font-size:13px;line-height:1.8;color:#276749;font-weight:700;}
.sq-learning-diagnosis__next{display:inline-block;margin-left:8px;color:#4D7C0F;text-decoration:underline;text-underline-offset:3px;font-weight:700;}
html[data-theme="dark"] .sq-learning-diagnosis{background:linear-gradient(180deg,#15210F,#101A0D) !important;border-color:rgba(140,198,63,.34) !important;color:#E8EEF8;}
html[data-theme="dark"] .sq-learning-diagnosis h2{color:#C7F08A !important;}
html[data-theme="dark"] .sq-learning-diagnosis__lead{color:#B7C3D4 !important;}
html[data-theme="dark"] .sq-learning-diagnosis__prompt,
html[data-theme="dark"] .sq-learning-diagnosis__choices button{background:rgba(255,255,255,.06) !important;color:#E8EEF8 !important;border-color:rgba(255,255,255,.16) !important;}
html[data-theme="dark"] .sq-learning-diagnosis__choices button.is-selected{background:rgba(140,198,63,.18) !important;border-color:#8CC63F !important;color:#D9F99D !important;}
html[data-theme="dark"] .sq-learning-diagnosis__result{color:#B6E27C !important;}
html[data-theme="dark"] .sq-learning-diagnosis__next{color:#D9F99D !important;}
@media(max-width:600px){
  .sq-learning-diagnosis{padding:18px 16px;}
  .sq-learning-diagnosis h2{font-size:17px;}
  .sq-learning-diagnosis__choices button{flex-basis:100%;}
}
/* ── 記事FAQ：書式の違う既存HTMLを共通の開閉UIへ寄せる ── */
.faq-item.sq-faq-item{
  margin:12px 0 !important;
  padding:0 !important;
  border:1px solid var(--sq-border-strong,rgba(140,198,63,.28)) !important;
  border-radius:10px !important;
  overflow:hidden;
  background:var(--sq-surface,var(--sq-page,#fff));
  box-shadow:0 1px 0 rgba(255,255,255,.04);
}
.faq-item.sq-faq-item:first-of-type{border-top:1px solid var(--sq-border-strong,rgba(140,198,63,.28)) !important;}
.sq-faq-question{
  display:flex;
  align-items:center;
  gap:10px;
  width:100%;
  min-height:54px;
  padding:14px 16px;
  border:0;
  background:var(--sq-surface-soft,#F7FAFC);
  color:var(--sq-text,#1A202C);
  font:700 15px/1.55 inherit;
  text-align:left;
  cursor:pointer;
  -webkit-tap-highlight-color:transparent;
  touch-action:manipulation;
  transition:background-color 150ms ease,color 150ms ease;
}
.sq-faq-question::before{
  content:'Q';
  display:grid;
  place-items:center;
  flex:0 0 22px;
  width:22px;
  height:22px;
  border:1px solid var(--sq-accent,#8CC63F);
  border-radius:50%;
  color:var(--sq-highlight-text,#547C17);
  font-size:11px;
  line-height:1;
}
.sq-faq-question::after{
  content:'+';
  margin-left:auto;
  color:var(--sq-accent,#8CC63F);
  font-size:22px;
  font-weight:400;
  line-height:1;
  transition:transform 150ms ease;
}
.sq-faq-item.is-open .sq-faq-question,
details.sq-faq-item[open] > .sq-faq-question{background:var(--sq-highlight-bg,rgba(140,198,63,.16));}
.sq-faq-item.is-open .sq-faq-question::after,
details.sq-faq-item[open] > .sq-faq-question::after{transform:rotate(45deg);}
.sq-faq-question:hover{background:var(--sq-highlight-bg,rgba(140,198,63,.16));}
.sq-faq-question:active{background:var(--sq-marker-bg,rgba(140,198,63,.20));}
.sq-faq-question:focus-visible{outline:3px solid rgba(59,130,246,.55);outline-offset:-3px;}
details.sq-faq-item > .sq-faq-question{list-style:none;}
details.sq-faq-item > .sq-faq-question::-webkit-details-marker{display:none;}
details.sq-faq-item .faq-plus{display:none;}
.sq-faq-answer{
  padding:16px 18px 18px;
  border-top:1px solid var(--sq-border,rgba(26,32,44,.10));
  background:var(--sq-surface,var(--sq-page,#fff));
  color:var(--sq-text,#1A202C);
}
.sq-faq-answer p,
.sq-faq-answer > :last-child{margin-bottom:0 !important;}
html[data-theme="dark"] .sq-faq-question{background:#151A2A !important;color:#E8EEF8 !important;}
html[data-theme="dark"] .sq-faq-item.is-open .sq-faq-question,
html[data-theme="dark"] details.sq-faq-item[open] > .sq-faq-question,
html[data-theme="dark"] .sq-faq-question:hover{background:rgba(140,198,63,.16) !important;}
html[data-theme="dark"] .sq-faq-answer{background:#121826 !important;color:#E8EEF8 !important;}
html[data-theme="dark"] .sq-faq-answer p,
html[data-theme="dark"] .sq-faq-answer li{color:#CCD6E5 !important;}
@media(prefers-reduced-motion:reduce){
  .sq-faq-question,.sq-faq-question::after{transition:none;}
}
/* ── ここまで ── */
`;
  document.head.appendChild(s);
}

/* ── 記事内インタラクション ──
   本文そのものは静かに読ませる。その代わり、次の行動へ進む導線だけを
   触感のあるUIにする。共有ウィジェットで出力するため、全記事で同じ
   操作感を保てる。 */
function injectArticleInteractionSystem(){
  if(document.getElementById('sq-article-interactions')) return;
  const s = document.createElement('style');
  s.id = 'sq-article-interactions';
  s.textContent = `
    .sq-toc a,
    .sq-toc-inline summary,
    .sq-toc-inline a,
    .sq-card,
    .sq-side-link,
    .sq-related-card,
    .sq-mid-cta a,
    .sq-sidebar-cta a,
    .app-cta a,
    .related-links a,
    .sq-article-theme-option,
    .sq-search-btn,
    details.sq-faq-disclosure > summary{
      -webkit-tap-highlight-color:transparent;
      touch-action:manipulation;
    }

    .sq-toc a,
    .sq-toc-inline a,
    .related-links a{
      text-decoration-thickness:1px;
      text-underline-offset:4px;
      transition:color 160ms ease, text-decoration-color 160ms ease, padding-left 160ms ease;
    }

    .sq-toc-inline summary{
      position:relative;
      transition:background-color 160ms ease, padding-left 160ms ease, color 160ms ease;
    }
    .sq-toc-inline summary::before{
      content:'';
      position:absolute;
      left:0;
      top:10px;
      bottom:10px;
      width:0;
      background:var(--sq-accent-bright);
      transition:width 160ms ease;
    }

    .sq-card,
    .sq-side-link,
    .sq-related-card{
      position:relative;
      transform-origin:left bottom;
      will-change:transform;
    }
    .sq-card::after,
    .sq-related-card::after{
      content:'読む ↗';
      position:absolute;
      right:10px;
      bottom:9px;
      padding:3px 6px;
      border:1px solid currentColor;
      border-radius:2px;
      color:var(--sq-accent-bright);
      background:var(--sq-surface-strong);
      font-size:9px;
      font-weight:800;
      letter-spacing:.08em;
      opacity:0;
      transform:translateX(-5px);
      transition:opacity 140ms ease, transform 140ms ease;
      pointer-events:none;
    }
    .sq-related-card::after{top:9px;bottom:auto;}

    .sq-mid-cta a,
    .sq-sidebar-cta a,
    .app-cta a{
      position:relative;
      isolation:isolate;
      background-image:linear-gradient(105deg, #8CC63F 0%, #8CC63F 44%, #DDFEAA 50%, #8CC63F 56%, #8CC63F 100%) !important;
      background-size:220% 100% !important;
      background-position:100% 0 !important;
      transition:transform 150ms cubic-bezier(.2,.8,.2,1), box-shadow 150ms ease, background-position 280ms ease, border-color 150ms ease !important;
      will-change:transform;
    }

    .sq-article-theme-group{
      transition:border-color 150ms ease, box-shadow 150ms ease;
    }
    .sq-article-theme-option{
      position:relative;
      border:1px solid transparent !important;
      transform-origin:center;
      transition:transform 150ms cubic-bezier(.2,.8,.2,1), box-shadow 150ms ease, color 150ms ease, background-color 150ms ease, border-color 150ms ease !important;
      will-change:transform;
    }
    .sq-search-btn{
      position:relative;
      border:1px solid transparent !important;
      transform-origin:left center;
      transition:transform 150ms cubic-bezier(.2,.8,.2,1), box-shadow 150ms ease, color 150ms ease, background-color 150ms ease, border-color 150ms ease !important;
      will-change:transform;
    }

    details.sq-faq-disclosure{
      position:relative;
      background:linear-gradient(105deg, var(--sq-surface-soft), var(--sq-surface-strong)) !important;
      border-color:var(--sq-border-strong) !important;
      transform-origin:left top;
      transition:transform 160ms cubic-bezier(.2,.8,.2,1), border-color 160ms ease, box-shadow 160ms ease, background 160ms ease;
    }
    details.sq-faq-disclosure > summary{
      position:relative;
      color:var(--sq-text) !important;
      transition:padding-left 160ms ease, color 160ms ease, background-color 160ms ease;
    }
    details.sq-faq-disclosure > summary::-webkit-details-marker{display:none;}
    details.sq-faq-disclosure > summary::before{
      content:'';
      position:absolute;
      left:0;
      top:11px;
      bottom:11px;
      width:0;
      background:var(--sq-accent-bright);
      transition:width 160ms ease;
    }
    details.sq-faq-disclosure > summary > span:last-child{
      display:inline-flex;
      align-items:center;
      justify-content:center;
      transition:transform 180ms cubic-bezier(.2,.8,.2,1), color 150ms ease;
    }
    details.sq-faq-disclosure[open]{
      border-color:var(--sq-accent-bright) !important;
      box-shadow:6px 7px 0 rgba(140,198,63,.16), 0 14px 28px rgba(0,0,0,.10);
      background:linear-gradient(105deg, var(--sq-surface), var(--sq-surface-strong)) !important;
    }
    details.sq-faq-disclosure[open] > summary{
      color:var(--sq-text,#1A202C) !important;
      padding-left:22px !important;
      background:rgba(140,198,63,.07);
    }
    details.sq-faq-disclosure[open] > summary::before{width:3px;}
    details.sq-faq-disclosure[open] > summary > span:last-child{transform:rotate(45deg);color:var(--sq-accent-bright) !important;}
    details.sq-faq-disclosure[open] > :not(summary){
      animation:sq-faq-reveal 180ms cubic-bezier(.2,.8,.2,1) both;
    }
    @keyframes sq-faq-reveal{
      from{opacity:0;transform:translateY(-6px);}
      to{opacity:1;transform:translateY(0);}
    }

    .point-card{
      border-left-width:4px !important;
      transition:border-color 160ms ease, transform 160ms ease, box-shadow 160ms ease;
    }

    .sq-toc a:focus-visible,
    .sq-toc-inline summary:focus-visible,
    .sq-toc-inline a:focus-visible,
    .sq-card:focus-visible,
    .sq-side-link:focus-visible,
    .sq-related-card:focus-visible,
    .sq-mid-cta a:focus-visible,
    .sq-sidebar-cta a:focus-visible,
    .app-cta a:focus-visible,
    .related-links a:focus-visible{
      outline:3px solid rgba(140,198,63,.72);
      outline-offset:3px;
    }

    @media (hover:hover) and (pointer:fine){
      .sq-toc a:hover,
      .sq-toc-inline a:hover,
      .related-links a:hover{
        color:var(--sq-accent-bright);
        padding-left:4px;
        text-decoration-color:currentColor;
      }
      .sq-toc-inline summary:hover{
        background:rgba(140,198,63,.08);
        color:var(--sq-accent-bright);
        padding-left:22px;
      }
      .sq-toc-inline summary:hover::before{width:3px;}
      .sq-card:hover{
        transform:translate(-3px,-5px) rotate(-.35deg);
        border-color:var(--sq-accent-bright);
        box-shadow:8px 9px 0 rgba(140,198,63,.20), 0 18px 32px rgba(0,0,0,.12);
      }
      .sq-card:hover::after,
      .sq-related-card:hover::after{opacity:1;transform:translateX(0);}
      .sq-side-link:hover{
        transform:translate(-2px,-3px) rotate(.15deg);
        border-color:var(--sq-accent-bright);
        box-shadow:5px 6px 0 rgba(140,198,63,.16), 0 12px 24px rgba(0,0,0,.12);
      }
      .sq-mid-cta a:hover,
      .sq-sidebar-cta a:hover,
      .app-cta a:hover{
        opacity:1 !important;
        transform:translate(-2px,-3px) rotate(-.35deg);
        background-position:0 0 !important;
        box-shadow:5px 6px 0 rgba(55,85,20,.42), 0 14px 24px rgba(140,198,63,.20);
        text-decoration:none;
      }
      .sq-article-theme-group:hover{
        border-color:var(--sq-accent-bright);
        box-shadow:4px 4px 0 rgba(140,198,63,.14), 0 12px 26px rgba(0,0,0,.12);
      }
      .sq-article-theme-option:hover{
        transform:translate(-2px,-2px) rotate(-1deg);
        border-color:var(--sq-accent-bright) !important;
        color:var(--sq-text);
        background:var(--sq-highlight-bg);
        box-shadow:3px 3px 0 rgba(140,198,63,.22);
      }
      .sq-article-theme-option.is-active:hover{background:#DDFEAA;color:#0A0A0F;}
      .sq-search-btn:hover{
        transform:translate(-2px,-2px) rotate(-1deg);
        border-color:var(--sq-accent-bright) !important;
        color:var(--sq-accent-bright);
        background:var(--sq-highlight-bg);
        box-shadow:3px 3px 0 rgba(140,198,63,.20);
      }
      details.sq-faq-disclosure:hover:not([open]){
        transform:translate(-3px,-2px) rotate(-.12deg);
        border-color:var(--sq-accent-bright) !important;
        box-shadow:4px 5px 0 rgba(140,198,63,.14);
      }
      details.sq-faq-disclosure:hover:not([open]) > summary{
        padding-left:22px !important;
        color:var(--sq-accent-bright) !important;
        background:rgba(140,198,63,.06);
      }
      details.sq-faq-disclosure:hover:not([open]) > summary::before{width:3px;}
      .point-card:hover{
        transform:translateX(4px);
        border-color:var(--sq-accent-bright) !important;
        box-shadow:-4px 0 0 rgba(140,198,63,.26);
      }
    }

    .sq-touch-pressed{
      transform:scale(.975) !important;
      transition-duration:70ms !important;
    }
    .sq-toc-inline summary.sq-touch-pressed{
      background:rgba(140,198,63,.12);
      padding-left:22px;
    }
    .sq-mid-cta a.sq-touch-pressed,
    .sq-sidebar-cta a.sq-touch-pressed,
    .app-cta a.sq-touch-pressed{
      background-position:0 0 !important;
      box-shadow:2px 3px 0 rgba(55,85,20,.35) !important;
    }
    .sq-article-theme-option.sq-touch-pressed,
    .sq-search-btn.sq-touch-pressed,
    details.sq-faq-disclosure > summary.sq-touch-pressed{
      background:var(--sq-highlight-bg) !important;
      color:var(--sq-accent-bright) !important;
      box-shadow:2px 3px 0 rgba(140,198,63,.16) !important;
    }
    details.sq-faq-disclosure > summary.sq-touch-pressed{padding-left:22px !important;}

    @media (prefers-reduced-motion:reduce){
      .sq-toc a,
      .sq-toc-inline summary,
      .sq-toc-inline summary::before,
      .sq-toc-inline a,
      .sq-card,
      .sq-card::after,
      .sq-side-link,
      .sq-related-card,
      .sq-related-card::after,
      .sq-mid-cta a,
      .sq-sidebar-cta a,
      .app-cta a,
      .sq-article-theme-group,
      .sq-article-theme-option,
      .sq-search-btn,
      details.sq-faq-disclosure,
      details.sq-faq-disclosure > summary,
      details.sq-faq-disclosure > summary::before,
      details.sq-faq-disclosure > summary > span:last-child,
      .related-links a,
      .point-card{transition:none !important;}
      details.sq-faq-disclosure[open] > :not(summary){animation:none !important;}
      .sq-card:hover,
      .sq-related-card:hover,
      .sq-side-link:hover,
      .sq-mid-cta a:hover,
      .sq-sidebar-cta a:hover,
      .app-cta a:hover,
      .sq-article-theme-option:hover,
      .sq-search-btn:hover,
      details.sq-faq-disclosure:hover,
      .point-card:hover,
      .sq-touch-pressed{transform:none !important;}
    }
  `;
  document.head.appendChild(s);
}

function bindArticleTouchFeedback(){
  const coarsePointer = window.matchMedia('(hover: none), (pointer: coarse)');
  const targetSelector = [
    '.sq-toc a', '.sq-toc-inline summary', '.sq-toc-inline a',
    '.sq-card', '.sq-side-link', '.sq-related-card', '.sq-mid-cta a', '.sq-sidebar-cta a',
    '.app-cta a', '.related-links a', '.sq-article-theme-option',
    '.sq-search-btn', 'details.sq-faq-disclosure > summary'
  ].join(',');
  const release = () => document.querySelectorAll('.sq-touch-pressed').forEach(target => target.classList.remove('sq-touch-pressed'));
  document.addEventListener('pointerdown', event => {
    if(event.pointerType === 'mouse' || !coarsePointer.matches) return;
    const target = event.target.closest(targetSelector);
    if(target) target.classList.add('sq-touch-pressed');
  }, {passive:true});
  document.addEventListener('pointerup', release, {passive:true});
  document.addEventListener('pointercancel', release, {passive:true});
}

function enhanceArticleDisclosures(){
  document.querySelectorAll('details').forEach(details => {
    if(details.closest('.sq-toc-inline') || details.classList.contains('sq-faq-disclosure')) return;
    const summary = details.querySelector(':scope > summary');
    if(!summary || summary.classList.contains('sq-faq-question')) return;
    details.classList.add('sq-faq-disclosure');
  });
}

/* ── 本文に元からある関連記事を共通の画像カードにする ── */
function relatedArticleFile(href){
  if(!href || href.startsWith('#')) return '';
  try {
    const url = new URL(href, location.href);
    const isLocal = url.origin === location.origin || ['study-quest.net', 'www.study-quest.net'].includes(url.hostname);
    if(!isLocal) return '';
    const file = url.pathname.split('/').pop() || '';
    return file.endsWith('.html') ? file : '';
  } catch { return ''; }
}

function relatedSiblingsAfter(heading){
  const nodes = [];
  let node = heading.nextElementSibling;
  while(node && !/^H[1-3]$/.test(node.tagName)){
    nodes.push(node);
    node = node.nextElementSibling;
  }
  return nodes;
}

function relatedCardMarkup(article, title, summary){
  return `${thumbHTML(article, 'sq-related-card__image')}<span class="sq-related-card__body"><span class="sq-related-card__label">${_escHtml(article.label || '関連ガイド')}</span><span class="sq-related-card__title">${_escHtml(title || article.title)}</span>${summary ? `<span class="sq-related-card__summary">${_escHtml(summary)}</span>` : ''}</span>`;
}

function upgradeRelatedLink(link){
  const file = relatedArticleFile(link.getAttribute('href'));
  const article = ARTICLES[file];
  if(!article || link.dataset.sqRelatedCardReady) return null;

  const sourceCard = link.closest('.related-card');
  const title = link.textContent.trim() || article.title;
  const summary = sourceCard && sourceCard !== link
    ? Array.from(sourceCard.querySelectorAll('p')).map(p => p.textContent.trim()).filter(Boolean).join(' ')
    : '';
  let card = link;

  if(sourceCard && sourceCard !== link){
    card = document.createElement('a');
    card.href = link.href;
    sourceCard.replaceWith(card);
  }

  card.className = 'sq-related-card';
  card.dataset.sqRelatedCardReady = 'true';
  card.innerHTML = relatedCardMarkup(article, title, summary);
  return card;
}

function enhanceRelatedCards(){
  const headings = Array.from(document.querySelectorAll('h2, h3, p, div'))
    .filter(heading => heading.textContent.trim().replace(/\s+/g, '') === '関連記事');
  const containers = new Set(document.querySelectorAll('.related-links, .related-grid, .related, .related-section'));

  headings.forEach(heading => {
    relatedSiblingsAfter(heading).forEach(node => containers.add(node));
  });

  containers.forEach(container => {
    if(!container || container.dataset.sqRelatedCardsReady) return;
    const upgraded = Array.from(container.querySelectorAll('a[href]'))
      .map(upgradeRelatedLink)
      .filter(Boolean);
    if(!upgraded.length) return;

    container.dataset.sqRelatedCardsReady = 'true';
    const list = upgraded[0].closest('ul, ol');
    if(list && upgraded.every(card => card.closest('ul, ol') === list)) list.classList.add('sq-related-card-grid');
    if(container.matches('.related-grid, [style*="grid"]')) container.classList.add('sq-related-card-grid');
  });
}

function buildThemeToggle(){
  const navInner = document.querySelector('.nav-inner');
  if(!navInner) return;
  const group = document.createElement('div');
  group.id = 'sq-article-theme-toggle';
  group.className = 'sq-article-theme-group';
  group.setAttribute('role', 'group');
  group.setAttribute('aria-label', '記事テーマ');
  [
    {mode:'system', icon:'◐', label:'System'},
    {mode:'light', icon:'☀', label:'Light'},
    {mode:'dark', icon:'☾', label:'Dark'}
  ].forEach(({mode, icon, label}) => {
    const btn = document.createElement('button');
    btn.className = 'sq-article-theme-option';
    btn.type = 'button';
    btn.setAttribute('data-theme-mode', mode);
    btn.setAttribute('title', `${label} モード`);
    btn.innerHTML = `<span class="sq-theme-icon">${icon}</span><span class="sq-theme-text">${label}</span>`;
    btn.addEventListener('click', () => setArticleThemeMode(mode));
    group.appendChild(btn);
  });
  const cta = navInner.querySelector('.nav-cta');
  if(cta && cta.parentElement) cta.parentElement.insertBefore(group, cta);
  else navInner.appendChild(group);
  syncThemeControls();
}

/* ── 読了プログレスバー ── */
function buildReadProgress(){
  const bar = document.createElement('div');
  bar.className = 'sq-read-progress';
  document.body.appendChild(bar);
  function update(){
    const st = window.scrollY;
    const dh = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (dh > 0 ? Math.min(100, st / dh * 100) : 0) + '%';
  }
  window.addEventListener('scroll', update, {passive: true});
}

/* ── 前後記事ナビ（簿記3級・2級・司法書士シリーズ） ── */
function buildPrevNextNav(){
  const sequence = BOKI3_FILES.includes(PAGE) ? BOKI3_FILES
    : (BOKI2_FILES.includes(PAGE) ? BOKI2_FILES
    : (SHIHOSHO_FILES.includes(PAGE) ? SHIHOSHO_FILES
    : (BOKI1_FILES.includes(PAGE) ? BOKI1_FILES
    : (MISC_GUIDE_FILES.includes(PAGE) ? MISC_GUIDE_FILES : null))));
  if(!sequence) return;
  const idx = sequence.indexOf(PAGE);
  const prev = idx > 0 ? sequence[idx - 1] : null;
  const next = idx < sequence.length - 1 ? sequence[idx + 1] : null;
  if(!prev && !next) return;

  const nav = document.createElement('div');
  nav.className = 'sq-prevnext';
  nav.innerHTML =
    (prev && ARTICLES[prev]
      ? `<a href="${prev}" class="sq-pn-btn sq-pn-prev"><span class="sq-pn-arrow">←</span><span class="sq-pn-info"><span class="sq-pn-label">前の記事</span><span class="sq-pn-title">${ARTICLES[prev].title}</span></span></a>`
      : '<div></div>') +
    (next && ARTICLES[next]
      ? `<a href="${next}" class="sq-pn-btn sq-pn-next"><span class="sq-pn-info"><span class="sq-pn-label">次の記事</span><span class="sq-pn-title">${ARTICLES[next].title}</span></span><span class="sq-pn-arrow">→</span></a>`
      : '<div></div>');

  insertBeforeFooterOrAppendToBody(nav);
}

/* ── 「読んだ！」ボタン（簿記3級シリーズ） ── */
const _READ_KEY = f => `sq_read_${f}`;
function buildReadButton(){
  if(!BOKI3_FILES.includes(PAGE)) return;
  const done = !!localStorage.getItem(_READ_KEY(PAGE));

  const wrap = document.createElement('div');
  wrap.className = 'sq-read-btn-wrap';
  const btn = document.createElement('button');
  btn.className = 'sq-read-btn' + (done ? ' sq-read-btn--done' : '');
  btn.innerHTML = done
    ? '<span class="sq-rb-icon">✓</span> 読了済み'
    : '<span class="sq-rb-icon">📖</span> 読んだ！';
  btn.addEventListener('click', () => {
    localStorage.setItem(_READ_KEY(PAGE), '1');
    btn.className = 'sq-read-btn sq-read-btn--done';
    btn.innerHTML = '<span class="sq-rb-icon">✓</span> 読了済み！';
  });
  wrap.appendChild(btn);

  insertBeforeFooterOrAppendToBody(wrap);
}

/* ── 記事検索インデックス（モーダルと結果ページで共用） ── */
const SEARCH_INDEX_STATE = {entries:null, promise:null, ready:false, receivedIndex:false};
const SEARCH_DATA_REVISION = '01b8fe31a8135466ea93212bee68748a2ef04a1923ff08bebbfaffa5092f3f9f';

function normalizeSearchText(text){
  return String(text || '').normalize('NFKC').toLowerCase().replace(/\s+/g,' ').trim();
}

function createSearchExcerpt(text, query, heading = ''){
  let source = String(text || '').replace(/\s+/g,' ').trim();
  let term = String(query || '').trim();
  if(!term) return '';
  let index = source.toLowerCase().indexOf(term.toLowerCase());
  if(index < 0){
    source = source.normalize('NFKC').replace(/\s+/g,' ').trim();
    term = normalizeSearchText(term);
    index = source.toLowerCase().indexOf(term);
  }
  if(index < 0){
    const terms = [...new Set(term.split(' '))];
    const labelAndTitle = normalizeSearchText(heading);
    const bodyTerms = terms.filter(word => !labelAndTitle.includes(word));
    const visible = source.toLowerCase();
    // Show the evidence for terms missing from the displayed label and title.
    const hits = (bodyTerms.length ? bodyTerms : terms).map(word => {
      const at = visible.indexOf(word);
      return {start:at, end:at + word.length};
    }).filter(hit => hit.start >= 0).slice(0,2).sort((a,b) => a.start - b.start);
    if(!hits.length) return source.slice(0,70);
    const first = hits[0], last = hits[hits.length - 1];
    const left = Math.max(0, first.start - 12);
    const right = Math.min(source.length, Math.max(first.end, last.end) + 18);
    const excerpt = last.start - first.end > 35
      ? source.slice(left, first.end + 12) + ' … ' + source.slice(last.start - 10, right)
      : source.slice(left, right);
    return (left ? '…' : '') + excerpt + (right < source.length ? '…' : '');
  }
  const start = Math.max(0, index - 28);
  const end = Math.min(source.length, index + term.length + 46);
  return `${start ? '...' : ''}${source.slice(start,end)}${end < source.length ? '...' : ''}`;
}

function createSearchBaseEntries(){
  return Object.entries(ARTICLES).map(([file, article]) => ({
    f:file,
    label:article.label,
    title:article.title,
    text:`${article.label} ${article.title}`,
    description:'',
    modified:'',
    normalized:normalizeSearchText(`${article.label} ${article.title}`),
    loaded:false
  }));
}

function findSearchModifiedDate(value){
  if(Array.isArray(value)){
    for(const item of value){
      const date = findSearchModifiedDate(item);
      if(date) return date;
    }
    return '';
  }
  if(!value || typeof value !== 'object') return '';
  const direct = String(value.dateModified || '').match(/\d{4}-\d{2}-\d{2}/)?.[0];
  if(direct) return direct;
  for(const item of Object.values(value)){
    const date = findSearchModifiedDate(item);
    if(date) return date;
  }
  return '';
}

function extractSearchArticleData(html, file){
  const doc = new DOMParser().parseFromString(html, 'text/html');
  const canonical = doc.querySelector('link[rel~="canonical"]')?.getAttribute('href');
  const expected = new URL(file, 'https://study-quest.net/');
  if(!canonical || new URL(canonical, expected).href !== expected.href) return null;
  const description = (doc.querySelector('meta[name="description"]')?.getAttribute('content') || '').replace(/\s+/g,' ').trim();
  let modified = '';
  doc.querySelectorAll('script[type="application/ld+json"]').forEach(script => {
    if(modified) return;
    try { modified = findSearchModifiedDate(JSON.parse(script.textContent || '')); } catch {}
  });
  doc.querySelectorAll('script,style,nav,footer,svg').forEach(element => element.remove());
  const main = doc.querySelector('main,.container,article') || doc.body;
  return {
    description,
    modified,
    text:`${description} ${main.textContent || ''}`.replace(/\s+/g,' ').trim().slice(0,12000)
  };
}

function formatSearchModifiedDate(value){
  const match = String(value || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if(!match) return '';
  return `最終更新 ${match[1]}年${Number(match[2])}月${Number(match[3])}日`;
}

function applySearchArticleData(item, data){
  item.description = data.description;
  item.modified = data.modified;
  item.text = `${item.label} ${item.title} ${data.text}`;
  item.normalized = normalizeSearchText(item.text);
  item.loaded = true;
}

function validSearchIndexRecord(record){
  if(!record || typeof record.description !== 'string' || typeof record.modified !== 'string' ||
      typeof record.text !== 'string' || !record.text.trim() || record.text.length > 12000) return false;
  if(record.modified === '') return true;
  if(!/^\d{4}-\d{2}-\d{2}$/.test(record.modified)) return false;
  const date = new Date(record.modified + 'T00:00:00Z');
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0,10) === record.modified;
}

async function readPublishedSearchIndex(unread){
  try{
    const response = await fetch('article-search-index.json?v=' + SEARCH_DATA_REVISION);
    if(!response.ok) return;
    const data = await response.json();
    if(data?.schema !== 1 || data.revision !== SEARCH_DATA_REVISION ||
        !data.articles || typeof data.articles !== 'object' || Array.isArray(data.articles)) return;
    for(const item of unread){
      if(!Object.hasOwn(data.articles, item.f)) continue;
      const record = data.articles[item.f];
      if(validSearchIndexRecord(record)) applySearchArticleData(item, record);
    }
    SEARCH_INDEX_STATE.receivedIndex = true;
  }catch{
    // A cached article can still supply its own search data when the index is unavailable.
  }
}

async function readUnreadSearchArticles(unread){
  if(!SEARCH_INDEX_STATE.receivedIndex) await readPublishedSearchIndex(unread);
  const missing = unread.filter(item=>!item.loaded);
  const pending = missing.values();
  async function readArticles(){
    for(const item of pending){
      try{
        const response = await fetch(item.f);
        if(!response.ok) continue;
        const data = extractSearchArticleData(await response.text(), item.f);
        if(data && data.text.trim()) applySearchArticleData(item, data);
      }catch{
        // The title remains searchable if this article could not be read.
      }
    }
  }
  const parallelReads = Math.min(6, missing.length);
  await Promise.all(Array.from({length:parallelReads}, readArticles));
}

function ensureArticleSearchIndex(retryMissing = false){
  if(SEARCH_INDEX_STATE.promise) return SEARCH_INDEX_STATE.promise;
  if(!SEARCH_INDEX_STATE.entries) SEARCH_INDEX_STATE.entries = createSearchBaseEntries();
  if(SEARCH_INDEX_STATE.ready && !retryMissing) return Promise.resolve(SEARCH_INDEX_STATE.entries);
  const unread = SEARCH_INDEX_STATE.entries.filter(item=>!item.loaded);
  if(!unread.length) return Promise.resolve(SEARCH_INDEX_STATE.entries);
  SEARCH_INDEX_STATE.ready = false;
  SEARCH_INDEX_STATE.promise = readUnreadSearchArticles(unread).then(() => {
    SEARCH_INDEX_STATE.ready = true;
    return SEARCH_INDEX_STATE.entries;
  }).finally(()=>{ SEARCH_INDEX_STATE.promise = null; });
  return SEARCH_INDEX_STATE.promise;
}

function getSearchCategoryLabels(){
  const labels = [...new Set(Object.values(ARTICLES).map(article => article.label).filter(Boolean))];
  const priority = ['簿記3級','簿記2級','簿記1級','司法書士','FP2級','公認会計士','資格比較','まとめ','勉強継続'];
  return labels.sort((a,b) => {
    const ai = priority.indexOf(a);
    const bi = priority.indexOf(b);
    if(ai >= 0 || bi >= 0) return (ai >= 0 ? ai : 999) - (bi >= 0 ? bi : 999);
    return a.localeCompare(b, 'ja');
  });
}

function renderSearchCategoryFilters(filters, selectedLabel){
  if(!filters.childElementCount){
    filters.innerHTML = ['all', ...getSearchCategoryLabels()].map(label =>
      `<button type="button" class="sq-search-chip" data-label="${_escHtml(label)}">${label === 'all' ? 'すべて' : _escHtml(label)}</button>`
    ).join('');
  }
  for(const chip of filters.children){
    const selected = chip.dataset.label === selectedLabel;
    chip.classList.toggle('active', selected);
    chip.setAttribute('aria-pressed', String(selected));
  }
}

function getSearchEntries(rawQuery, label='all'){
  const query = normalizeSearchText(rawQuery);
  const entries = SEARCH_INDEX_STATE.entries || createSearchBaseEntries();
  const scoped = label === 'all' ? entries : entries.filter(item => item.label === label);
  const terms = query ? query.split(' ') : [];
  const phraseTitle = [], phraseBody = [], separatedTitle = [], separatedBody = [];
  for(const item of scoped){
    const heading = normalizeSearchText(`${item.label} ${item.title}`);
    if(!query || heading.includes(query)) phraseTitle.push(item);
    else if(item.normalized.includes(query)) phraseBody.push(item);
    else if(terms.length > 1 && terms.every(word => heading.includes(word))) separatedTitle.push(item);
    else if(terms.length > 1 && terms.every(word => item.normalized.includes(word))) separatedBody.push(item);
  }
  const sorted = phraseTitle.concat(phraseBody, separatedTitle, separatedBody);
  const loading = !!SEARCH_INDEX_STATE.promise && !SEARCH_INDEX_STATE.ready;
  const incomplete = SEARCH_INDEX_STATE.ready && scoped.some(item=>!item.loaded);
  return {query, entries:sorted, loading, incomplete};
}

function searchCoverageNotice(loading, incomplete){
  if(loading) return '記事の本文を検索しています…';
  if(incomplete) return '一部の記事の本文を読み込めませんでした。再検索で読み直せます。';
  return '';
}

function searchCardHTML(item, rawQuery, extraClass=''){
  const snippet = rawQuery ? createSearchExcerpt(item.text, rawQuery, `${item.label} ${item.title}`) : '';
  const detail = snippet || item.description;
  const modified = formatSearchModifiedDate(item.modified);
  return `<a href="${item.f}" class="sq-search-item${item.f===PAGE?' sq-search-item--current':''}${extraClass ? ` ${extraClass}` : ''}">
    ${thumbHTML(ARTICLES[item.f], 'sq-sthumb')}
    <span class="sq-search-content">
      <span class="sq-search-meta"><span class="sq-search-label">${_escHtml(item.label)}</span>${modified ? `<time class="sq-search-date" datetime="${_escHtml(item.modified)}">${_escHtml(modified)}</time>` : ''}</span>
      <span class="sq-search-title">${_escHtml(item.title)}</span>
      ${detail ? `<span class="sq-search-snippet${snippet ? '' : ' sq-search-summary'}">${_escHtml(detail)}</span>` : ''}
    </span>
  </a>`;
}

/* ── 検索モーダル ── */
function buildSearchModal(){
  const navInner = document.querySelector('.nav-inner');
  if(!navInner) return;

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'sq-search-btn';
  btn.title = '記事を検索（/ キー）';
  btn.setAttribute('aria-haspopup', 'dialog');
  btn.setAttribute('aria-controls', 'sq-search-modal');
  btn.innerHTML = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg><span style="font-size:12px">検索</span>';
  const cta = navInner.querySelector('.nav-cta');
  if(cta && cta.parentElement) cta.parentElement.insertBefore(btn, cta);
  else navInner.appendChild(btn);

  const modal = document.createElement('dialog');
  modal.id = 'sq-search-modal';
  modal.className = 'sq-search-modal';
  modal.setAttribute('aria-label', '記事を検索');
  modal.innerHTML = '<div class="sq-search-overlay" aria-hidden="true"></div><div class="sq-search-box"><div class="sq-search-bar"><input class="sq-search-input" type="text" aria-label="検索語" autofocus placeholder="本文も検索　例：FP3級 係数"><button class="sq-search-close" type="button">閉じる</button></div><div class="sq-search-filters-wrap"><div class="sq-search-filters" role="group" aria-label="記事のカテゴリ"></div></div><div class="sq-search-results"></div><div class="sq-search-hint">Enter で検索結果ページへ　　カテゴリ絞り込み・本文検索対応　　Esc で閉じる</div></div>';
  document.body.appendChild(modal);

  const input  = modal.querySelector('.sq-search-input');
  const filters= modal.querySelector('.sq-search-filters');
  const results= modal.querySelector('.sq-search-results');
  let selectedLabel = 'all';
  let searchedThisOpening = false;
  let returnFocus = btn;
  let composing = false;
  let finishingComposition = false;
  let compositionTimer;

  function guardCompositionTurn(){
    finishingComposition = true;
    clearTimeout(compositionTimer);
    compositionTimer = setTimeout(() => { finishingComposition = false; }, 0);
  }

  function openModal(origin){
    if(modal.open) return;
    returnFocus = origin && origin !== document.body ? origin : btn;
    input.value='';
    selectedLabel='all';
    searchedThisOpening = false;
    composing = false;
    finishingComposition = false;
    renderSearchCategoryFilters(filters, selectedLabel);
    filters.scrollLeft = 0;
    render('');
    modal.showModal();
    input.focus();
  }
  function closeModal(){
    if(!modal.open) return;
    modal.close();
    (returnFocus.isConnected ? returnFocus : btn).focus({preventScroll:true});
  }

  function render(q){
    const {entries, loading, incomplete} = getSearchEntries(q, selectedLabel);
    const notice = searchCoverageNotice(loading, incomplete);
    if(!entries.length && notice){
      results.innerHTML = `<div class="sq-search-state" role="status">${notice}</div>`;
      return;
    }
    if(!entries.length && selectedLabel !== 'all'){
      results.innerHTML=`<div class="sq-search-empty">「${_escHtml(selectedLabel)}」内に一致する記事はありませんでした</div>`;
      return;
    }
    if(!entries.length){
      results.innerHTML=`<div class="sq-search-empty">「${_escHtml(q)}」に一致する記事はありませんでした</div>`;
      return;
    }
    const noticeMarkup = notice ? `<div class="sq-search-state">${notice}</div>` : '';
    results.innerHTML = noticeMarkup + entries.slice(0,10).map(item => searchCardHTML(item, q)).join('');
  }

  btn.addEventListener('click', () => openModal(btn));
  modal.querySelector('.sq-search-close').addEventListener('click', closeModal);
  modal.querySelector('.sq-search-overlay').addEventListener('click', closeModal);
  input.addEventListener('compositionstart', () => { composing = true; });
  input.addEventListener('compositionend', () => {
    composing = false;
    guardCompositionTurn();
  });
  modal.addEventListener('cancel', event => {
    event.preventDefault();
    if(!composing && !finishingComposition) closeModal();
  });
  modal.addEventListener('keydown', event => {
    if(event.key === 'Escape'){
      // Let the IME consume Escape. A dialog close request arrives as a separate cancel event.
      if(composing || event.isComposing || event.keyCode === 229) guardCompositionTurn();
      return;
    }
    if(event.key !== 'Tab' || composing || event.isComposing || event.altKey || event.ctrlKey || event.metaKey) return;
    const controls = Array.from(modal.querySelectorAll('button, input, a[href]'))
      .filter(control => !control.disabled && control.tabIndex >= 0 && control.getClientRects().length);
    if (!controls.length) return;
    // Some browsers skip buttons on Tab. Keep each search action reachable in DOM order.
    const current = controls.indexOf(document.activeElement);
    let next = current + (event.shiftKey ? -1 : 1);
    if (next < 0) next = controls.length - 1;
    if (next >= controls.length) next = 0;
    event.preventDefault();
    controls[next].focus();
  });
  input.addEventListener('input', ()=>{
    if(!searchedThisOpening && normalizeSearchText(input.value)){
      searchedThisOpening = true;
      const index = ensureArticleSearchIndex(true);
      if(!SEARCH_INDEX_STATE.ready) index.then(()=>{
        if(modal.open) render(input.value);
      });
    }
    render(input.value);
  });
  input.addEventListener('keydown', event => {
    if(event.key !== 'Enter' || event.isComposing || composing || finishingComposition || event.keyCode === 229) return;
    event.preventDefault();
    const params = new URLSearchParams();
    const query = input.value.trim();
    if(query) params.set('q', query);
    if(selectedLabel !== 'all') params.set('category', selectedLabel);
    _gaEvent('search_results_open', {from:PAGE, query, category:selectedLabel});
    location.href = `search.html${params.toString() ? `?${params}` : ''}`;
  });
  filters.addEventListener('click', e=>{
    const chip = e.target.closest('.sq-search-chip');
    if(!chip) return;
    selectedLabel = chip.dataset.label || 'all';
    renderSearchCategoryFilters(filters, selectedLabel);
    render(input.value);
  });
  document.addEventListener('keydown', e=>{
    if(e.key==='/' && !modal.open && !e.defaultPrevented && !e.isComposing && !e.altKey && !e.ctrlKey && !e.metaKey &&
        !e.target.isContentEditable && !['INPUT','TEXTAREA','SELECT'].includes(e.target.tagName)){
      e.preventDefault();
      openModal(document.activeElement);
    }
  });
}

/* ── Enterで開く検索結果ページ ── */
function buildSearchResultsPage(){
  const page = document.getElementById('sq-search-page');
  if(!page) return;

  const params = new URLSearchParams(location.search);
  let selectedLabel = params.get('category') || 'all';
  if(selectedLabel !== 'all' && !getSearchCategoryLabels().includes(selectedLabel)) selectedLabel = 'all';
  let submittedQuery = (params.get('q') || '').trim();

  page.innerHTML = `
    <div class="sq-search-page-inner">
      <div class="sq-search-breadcrumb" aria-label="パンくず"><a href="index.html">ホーム</a><span>›</span><span>記事検索</span></div>
      <header class="sq-search-page-hero">
        <p class="sq-search-page-eyebrow">ARTICLE SEARCH</p>
        <h1 class="sq-search-page-title"></h1>
        <p class="sq-search-page-lead"></p>
        <form class="sq-search-page-form" role="search">
          <label class="sq-visually-hidden" for="sq-search-page-input">記事を検索</label>
          <input id="sq-search-page-input" class="sq-search-page-input" type="search" autocomplete="off" placeholder="資格名・論点を入力　例：FP3級 係数">
          <button class="sq-search-page-submit" type="submit">検索する</button>
        </form>
        <p class="sq-search-page-note">タイトルだけでなく、記事本文・要約からも探せます。</p>
      </header>
      <div class="sq-search-page-filters-wrap"><div class="sq-search-page-filters" role="group" aria-label="記事のカテゴリ"></div></div>
      <section class="sq-search-page-results" aria-live="polite">
        <p class="sq-search-page-status"></p>
        <div class="sq-search-page-list"></div>
      </section>
    </div>
  `;

  const input = page.querySelector('.sq-search-page-input');
  const form = page.querySelector('.sq-search-page-form');
  const filters = page.querySelector('.sq-search-page-filters');
  const title = page.querySelector('.sq-search-page-title');
  const lead = page.querySelector('.sq-search-page-lead');
  const status = page.querySelector('.sq-search-page-status');
  const list = page.querySelector('.sq-search-page-list');
  input.value = submittedQuery;

  function updateURL(){
    const next = new URLSearchParams();
    submittedQuery = input.value.trim();
    if(submittedQuery) next.set('q', submittedQuery);
    if(selectedLabel !== 'all') next.set('category', selectedLabel);
    const suffix = next.toString();
    history.replaceState(null, '', `search.html${suffix ? `?${suffix}` : ''}`);
  }


  function render(){
    const rawQuery = submittedQuery;
    const {entries, loading, incomplete} = getSearchEntries(rawQuery, selectedLabel);
    const notice = searchCoverageNotice(loading, incomplete);
    const scopeName = selectedLabel === 'all' ? '' : `「${selectedLabel}」の`;

    title.textContent = rawQuery ? `「${rawQuery}」の検索結果` : (scopeName ? `${scopeName}記事` : '記事を検索');
    lead.textContent = rawQuery
      ? '資格の全体像・学習計画・論点解説から、今の疑問に合う記事を選べます。'
      : '資格名や知りたい論点を入力すると、該当する記事を詳しく紹介します。';

    if(!rawQuery && selectedLabel === 'all'){
      status.textContent = '「FP3級 係数」のように、空白で区切って両方の言葉を含む記事を探せます。';
      list.innerHTML = `<div class="sq-search-page-empty"><p>探したい言葉を入力してください。</p><div class="sq-search-page-suggestions">${['簿記2級','宅建','英検','勉強時間','仕訳'].map(query => `<button type="button" data-sq-search-query="${_escHtml(query)}">${_escHtml(query)}</button>`).join('')}</div></div>`;
      return;
    }

    if(!entries.length){
      if(notice){
        status.textContent = notice;
        list.replaceChildren();
        return;
      }
      status.textContent = '検索結果 0件';
      list.innerHTML = `<div class="sq-search-page-empty"><p>${rawQuery ? `「${_escHtml(rawQuery)}」に一致する記事は見つかりませんでした。` : `「${_escHtml(selectedLabel)}」に記事はありませんでした。`}</p><p>言葉を一つに絞るか、別の言い方で探してみてください。</p></div>`;
      return;
    }

    status.textContent = `検索結果 ${entries.length}件${notice ? '　' + notice : ''}`;
    list.innerHTML = entries.map(item => searchCardHTML(item, rawQuery, 'sq-search-page-item')).join('');
    list.querySelectorAll('.sq-search-item').forEach(link => {
      link.addEventListener('click', () => _gaEvent('search_result_click', {query:rawQuery, category:selectedLabel, to:link.getAttribute('href'), from:'search.html'}));
    });
  }

  function refresh(retryMissing = false){
    const index = (submittedQuery || selectedLabel !== 'all') ? ensureArticleSearchIndex(retryMissing) : null;
    render();
    if(index && !SEARCH_INDEX_STATE.ready) index.then(render);
  }
  renderSearchCategoryFilters(filters, selectedLabel);
  refresh();

  form.addEventListener('submit', event => {
    event.preventDefault();
    updateURL();
    refresh(true);
    _gaEvent('search_results_submit', {query:input.value.trim(), category:selectedLabel, from:'search.html'});
  });
  filters.addEventListener('click', event => {
    const chip = event.target.closest('.sq-search-chip');
    if(!chip) return;
    selectedLabel = chip.dataset.label || 'all';
    renderSearchCategoryFilters(filters, selectedLabel);
    updateURL();
    refresh();
  });
  list.addEventListener('click', event => {
    const suggestion = event.target.closest('[data-sq-search-query]');
    if(!suggestion) return;
    input.value = suggestion.dataset.sqSearchQuery || '';
    updateURL();
    refresh(true);
    input.focus();
  });
}

/* ── サイドバー構築（position:fixed、コンテナは触らない） ── */
function buildLayout(){
  const isDesktop = window.innerWidth >= 1100;
  const isWideDesktop = window.innerWidth >= 1500;
  const layout = {right:null,left:null};
  if(isDesktop){
    const sidebar = document.createElement('aside');
    sidebar.className = 'sq-sidebar';
    document.body.appendChild(sidebar);
    layout.right = sidebar;
  }
  if(isWideDesktop){
    const leftbar = document.createElement('aside');
    leftbar.className = 'sq-sidebar-left';
    document.body.appendChild(leftbar);
    layout.left = leftbar;
  }
  return layout;
}

/* ── TOC ── */
function buildTOC(sidebar){
  const container = document.querySelector('.container');
  if(!container) return;
  const h2s = Array.from(container.querySelectorAll('h2'));
  if(h2s.length < 3) return;
  h2s.forEach((h,i)=>{ if(!h.id) h.id='sec'+i; });

  const ol = '<ol>' + h2s.map(h=>`<li><a href="#${h.id}">${h.textContent.trim()}</a></li>`).join('') + '</ol>';

  if(sidebar){
    // サイドバーに配置
    const box = document.createElement('div');
    box.className = 'sq-sidebar-box';
    box.innerHTML = `<div class="sq-toc-title">📋 目次</div><div class="sq-toc">${ol}</div>`;
    box.querySelectorAll('a').forEach(a=> a.addEventListener('click', ()=> _gaEvent('toc_click', {article_id: PAGE, heading: a.textContent.trim()})));
    sidebar.appendChild(box);
  } else {
    // モバイル：lead直後にアコーディオン配置
    const toc = document.createElement('div');
    toc.className = 'sq-toc-inline';
    toc.innerHTML = `<details><summary>📋 この記事の目次</summary>${ol}</details>`;
    toc.querySelectorAll('a').forEach(a=> a.addEventListener('click', ()=>{
      _gaEvent('toc_click', {article_id: PAGE, heading: a.textContent.trim()});
      // タップ後に閉じる（モバイルUX）
      const det = toc.querySelector('details');
      if(det && window.innerWidth < 960) setTimeout(()=>{ det.open=false; }, 300);
    }));
    const lead = container.querySelector('.lead');
    if(lead) lead.insertAdjacentElement('afterend', toc);
  }
}

/* ── カテゴリーバッジ ── */
function buildCatBadge(){
  let catName='', catColor='';
  for(const [name,cat] of Object.entries(CATS)){
    if(cat.files.includes(PAGE)){ catName=name; catColor=cat.color; break; }
  }
  if(!catName) return;
  const badge = document.createElement('div');
  badge.className = 'sq-cat-badge';
  badge.innerHTML = `<span style="background:${catColor}">${catName}</span>`;
  const h1 = document.querySelector('h1');
  if(h1) h1.insertAdjacentElement('beforebegin', badge);
}

/* ── 記事ごとの導入会話 ── */
function normalizeExistingDialogue(container){
  const legacyChats = Array.from(container.querySelectorAll('.sq-chat')).filter(chat => {
    const hasRows = chat.querySelector('.sq-chat-row');
    const hasNewAvatar = chat.querySelector('.sq-chat-avatar');
    return hasRows && !hasNewAvatar;
  });

  if(legacyChats.length){
    const rows = getPeerLearningDialogue();
    legacyChats.forEach(chat => {
      chat.innerHTML = renderDialogue(rows);
      chat.classList.add('sq-chat-auto', 'sq-chat-peer-learning');
    });
  }

  const rows = Array.from(container.querySelectorAll('.sq-chat-row'));
  if(!rows.length) return false;

  rows.forEach(row => {
    const role = row.classList.contains('note') ? 'note' : 'student';
    const text = row.querySelector('.sq-chat-bubble')?.textContent || '';
    const presentation = getDialoguePresentation(role, text);
    const avatar = row.querySelector('.sq-chat-avatar');
    const image = avatar?.querySelector('img');
    const name = row.querySelector('.sq-chat-name');

    row.classList.remove('student', 'question', 'note', 'worry', 'research', 'insight', 'plan');
    row.classList.add('sq-chat-row', role, presentation.tone);
    if(avatar){
      avatar.className = `sq-chat-avatar ${presentation.tone}`;
      if(image){
        image.src = presentation.image;
        image.alt = presentation.alt;
        image.width = 56;
        image.height = 56;
      }
    }
    if(name) name.textContent = presentation.name;
  });
  return true;
}

function buildArticleDialogue(){
  const container = document.querySelector('.container');
  if(!container) return;
  if(normalizeExistingDialogue(container)) return;
  const rows = getArticleDialogue();
  if(!rows || !rows.length) return;

  const emptyChat = Array.from(container.querySelectorAll('.sq-chat')).find(chat => !chat.textContent.trim());
  if(emptyChat){
    emptyChat.innerHTML = renderDialogue(rows);
    emptyChat.classList.add('sq-chat-auto');
    return;
  }

  if(container.querySelector('.sq-chat')) return;

  const lead = container.querySelector('.lead');
  if(!lead) return;
  const chat = document.createElement('div');
  chat.className = 'sq-chat sq-chat-auto';
  chat.innerHTML = renderDialogue(rows);
  lead.insertAdjacentElement('afterend', chat);
}

/* ── 記事の要点を振り返るリアクション ──
   すべての本文へ画像を散らすのではなく、要点を整理して次へ進む節目に
   1枚だけ置く。会話用の小さな表情アイコンとは役割を分ける。 */
function buildArticleReflection(){
  if(ARTICLES[PAGE]?.reflection === false) return;
  const container = document.querySelector('.container');
  if(!container || container.querySelector('.sq-article-reflection')) return;

  const headings = Array.from(container.querySelectorAll('h2')).filter(heading => {
    return !heading.closest('.sq-sidebar, .sq-toc, .sq-toc-inline, .sq-left-sidebar, .sq-right-sidebar');
  });
  if(!headings.length) return;

  const summaryHeading = headings.find(heading => /まとめ|結論|最後に/.test(heading.textContent.trim()));
  const faqHeading = headings.find(heading => /よくある質問|FAQ/i.test(heading.textContent.trim()));
  const target = summaryHeading || faqHeading || headings[headings.length - 1];
  const reflection = document.createElement('figure');
  reflection.className = 'sq-article-reflection';
  reflection.innerHTML = `
    <img src="images/reactions/wakaba-reflection-v1.png" alt="ノートを抱えて要点を振り返る若葉" width="1254" height="1254" loading="lazy" decoding="async">
    <figcaption>要点を自分の言葉で1行にしてから、次の問題へ。</figcaption>
  `;
  target.insertAdjacentElement('beforebegin', reflection);
}

/* ── サイドバーCTA ── */
function buildSidebarCTA(sidebar){
  if(!sidebar) return;
  const box = document.createElement('div');
  box.className = 'sq-sidebar-cta';
  box.innerHTML = `<p>⚔ 記事で決めた勉強を、毎日の記録へ。<br>Study Questの使い方を確認できます。</p><a href="app-guide.html">学習記録アプリについて →</a>`;
  box.querySelector('a').addEventListener('click', ()=> _gaEvent('cta_click', {article_id: PAGE, cta_position: 'sidebar'}));
  sidebar.appendChild(box);
}

/* ── 簿記3級 記事一覧サイドバー ── */
const BOKI3_FILES = [
  'boki-zero-01.html','boki-zero-02.html','boki-zero-03.html',
  'boki-zero-04.html','boki-zero-05.html',
  'boki3-cbt-vs-paper.html','boki3-next-exam.html','boki3-progress.html',
  'boki3-genkin.html','boki3-kake.html','boki3-sanpou.html',
  'boki3-kashitsuke-uriage.html',
  'boki3-shohinuriage.html','boki3-tegata.html','boki3-credit.html',
  'boki3-sonota.html','boki3-kafusoku.html','boki3-koguchi.html',
  'boki3-kyuryo.html','boki3-kotei.html','boki3-genka.html',
  'boki3-kashidaore.html','boki3-hojosho.html','boki3-shisanhyo.html',
  'boki3-denpyo.html','boki3-nikkei.html','boki3-keika.html',
  'boki3-keika2.html','boki3-shohi.html','boki3-hojinzei.html',
  'boki3-kabushiki.html','boki3-seisanhyo.html',
  'boki3-next.html','boki3-ochita.html',
  'boki-careless-miss.html','boki-note-sekkei.html','boki-net-id-check.html','boki-net-test-mac-ipad.html','boki-zasetsu-type.html','boki-benkyo-basho.html','boki3-tobashi-2kyu.html',
];

const BOKI2_COMMERCIAL_FILES = [
  'boki2-kessan.html','boki2-shohin-baibai.html','boki2-junshisan.html',
  'boki2-hojinzei-shohizei.html','boki2-software.html','boki2-ginko-chosei.html',
  'boki2-renketsu.html','boki2-zeikouka.html','boki2-lease.html',
  'boki2-gaika.html','boki2-yukashoken.html','boki2-kotei-shisan.html',
  'boki2-arai-kirihanashi.html','boki2-hikiatekin.html','boki2-shasai.html',
  'boki2-kurinobe-shisan-vs-fusai.html','boki2-noren-vs-fu-no-noren.html',
  'boki2-kotei-shisan-why.html',
  'boki2-shogyo-enshu.html',
];

const BOKI2_INDUSTRIAL_FILES = [
  'boki2-kogyo.html','boki2-zairyouhi.html','boki2-roumuhi.html','boki2-keihi.html',
  'boki2-seizo-kansetsuhi.html','boki2-bumonbetsu.html','boki2-kobetsu-genka.html',
  'boki2-sogo-genka.html','boki2-hyojun-genka.html','boki2-hyojun-vs-jissai.html',
  'boki2-kotei-betsu-genka.html','boki2-chokusetsu-genka.html',
  'boki2-cvp.html','boki2-seizo-genka-hokokusho.html','boki2-net-test.html',
  'boki2-kogyo-enshu.html',
];

const BOKI2_FILES = ['boki2.html', ...BOKI2_COMMERCIAL_FILES, ...BOKI2_INDUSTRIAL_FILES, 'boki2-oyoryoku-kabe.html', 'boki2-renketsu-suteru.html', 'boki2-moshi-honban.html', 'boki2-ochita.html', 'boki2-after-pass.html', 'boki-careless-miss.html', 'boki-note-sekkei.html', 'boki-net-id-check.html', 'boki-net-test-mac-ipad.html', 'boki2-3kyu-fukushu.html', 'boki-zasetsu-type.html', 'boki-benkyo-basho.html'];
const BOKI2_PROGRESS_FILES = BOKI2_FILES.filter(f => f !== 'boki2-after-pass.html' && f !== 'boki2-ochita.html' && f !== 'boki2-moshi-honban.html' && f !== 'boki-careless-miss.html' && f !== 'boki-note-sekkei.html' && f !== 'boki-zasetsu-type.html' && f !== 'boki2-oyoryoku-kabe.html' && f !== 'boki2-renketsu-suteru.html');

const SHIHOSHO_FILES = [
  'shihoshoshi.html',
  'shihoshoshi-start.html',
  'shihoshoshi-roniten.html',
  'shihoshoshi-minpo-sosoku.html',
  'shihoshoshi-minpo-bukken.html',
  'shihoshoshi-futoki.html',
  'shihoshoshi-kaishaho.html',
];

const SHIHOSHO_CORE_FILES = [
  'shihoshoshi.html',
  'shihoshoshi-start.html',
  'shihoshoshi-roniten.html',
];

const SHIHOSHO_MINPO_FILES = [
  'shihoshoshi-minpo-sosoku.html',
  'shihoshoshi-minpo-bukken.html',
];

const SHIHOSHO_TOKI_FILES = [
  'shihoshoshi-futoki.html',
  'shihoshoshi-kaishaho.html',
];

/* ── 簿記1級 記事一覧サイドバー ── */
const BOKI1_OVERVIEW_FILES = [
  'boki1.html','boki1-yobikou.html','boki1-11month-strategy.html','boki1-next-exam.html',
  'boki1-akirameta-tatenaoshi.html',
];
const BOKI1_TOPIC_FILES = [
  'boki1-kigyoketsugo-vs-renketsu.html','boki1-renketsu-seika.html',
  'boki1-shasai-teigaku-vs-risokuho.html','boki1-asshuku-kicho-chokusetsu-vs-tsumitatekin.html',
  'boki1-sogo-vs-kobetsu-shokyaku.html','boki1-taishoku-kanbenho-vs-gensokuho.html',
  'boki1-kawase-yoyaku-furiate-vs-dokuritsu.html',
];
const BOKI1_FILES = [...BOKI1_OVERVIEW_FILES, ...BOKI1_TOPIC_FILES];

/* ── 資格ガイド追加（単発記事群）相互リンク ── */
const MISC_GUIDE_FILES = [
  'eisei-kanri.html','toroku-hanbai.html','iryo-jimu.html',
  'chori.html','kenchiku.html','mansion.html',
  'gaibuin.html','hisho.html','kanken.html',
];

const HUB_RULES = [
  {name:'簿記2級', file:'boki2.html', files: BOKI2_FILES},
  {name:'簿記1級', file:'boki1.html', files: BOKI1_FILES},
  {name:'簿記', file:'boki.html', files: BOKI3_FILES},
  {name:'FP3級', file:'fp3.html', match:f=>f.startsWith('fp3-')},
  {name:'FP', file:'fp.html', files:['fp.html','boki-vs-fp.html'], match:f=>f.startsWith('fp')},
  {name:'公認会計士', file:'cpa.html', match:f=>f.startsWith('cpa')},
  {name:'税理士', file:'zeirishi.html', match:f=>f.startsWith('zeirishi')},
  {name:'司法書士', file:'shihoshoshi.html', files: SHIHOSHO_FILES},
  {name:'法律資格', file:'takken.html', files:['takken.html','gyosei.html','sharoshi.html','mansion.html','takken-vs-gyosei.html','takken-vs-mansion.html','sharoshi-vs-gyosei.html','sharoshi-vs-shindanshi.html']},
  {name:'IT資格', file:'itp.html', files:['itp.html','itp-ch01-business.html','itp-ch01-1-organization.html','itp-ch01-2-accounting.html','itp-ch02-data.html','itp-ch02-1-analysis.html','itp-ch02-2-data-use.html','itp-ch03-law.html','itp-ch03-1-rights-privacy.html','itp-ch03-2-contracts-standards.html','itp-ch04-strategy.html','itp-ch04-1-management.html','itp-ch04-2-technology.html','itp-ch05-1-business-systems.html','itp-ch05-2-ai-iot.html','itp-ch06-1-system-strategy.html','itp-ch06-2-system-planning.html','itp-ch07-1-system-development.html','itp-ch07-2-development-methods.html','itp-ch08-1-project-management.html','itp-ch08-2-project-scheduling.html','itp-ch09-1-service-management.html','itp-ch09-2-facility-management.html','itp-ch10-1-system-audit.html','itp-ch11-1-discrete-mathematics.html','itp-ch11-2-information-theory.html','itp-ch12-1-algorithms-data-structures.html','itp-ch12-2-programming.html','itp-ch13-1-hardware-io.html','itp-ch13-2-computer-components.html','itp-ch13-3-system-architecture.html','itp-ch14-1-operating-systems.html','itp-ch14-2-files-and-backups.html','itp-ch14-3-office-tools-and-oss.html','itp-ch15-1-information-design.html','itp-ch15-2-information-media.html','itp-ch16-1-database.html','itp-ch16-2-transaction-processing.html','itp-ch17-1-network-fundamentals.html','itp-ch17-2-network-protocols.html','itp-ch17-3-internet-and-mobile.html','itp-ch18-1-security-threats.html','itp-ch18-2-security-management.html','itp-ch18-3-security-controls.html','itp-ch18-3-cryptography-and-authentication.html','itp-original-mock-exam.html','itp-security-cia.html','itp-authentication-authorization.html','fe.html','fe-variable-trace.html','fe-stack-queue.html','ap.html','mos.html','itp-vs-fe.html','fe-vs-ap.html']},
  {name:'英語資格', file:'toeic.html', files:['toeic.html','toeic-600.html','toeic-730.html','toeic-860.html','toeic-900.html','toeic-vs-eiken.html','toefl.html','ielts.html'], match:f=>f.startsWith('eiken')},
  {name:'大学生・社会人', file:'shukatsu-shikaku.html', files:['shukatsu-shikaku.html','hatarakinagara-shikaku.html','shakaijin-benkyou-jikan.html','daigakusei-keizai-shikaku.html','daigakusei-shikaku-heiyou.html','daigakusei-keizoku.html','daigakusei-kojin-jigyo-fuyo.html','daigakusei-nenkin.html','daigakusei-zeikin-yougo.html','univ-boki-units.html','univ-ai-report-hack.html','univ-qualification-strategy.html','shikaku-20dai.html','shikaku-30dai.html','shikaku-women.html','shikaku-eigyo.html','shikaku-3months.html','tenshoku-shikaku.html','osusume-shikaku.html','cospa-shikaku.html','dokugaku-shikaku.html','shikaku-jinsei-kawaru.html','shikaku-zasetsu-riyu.html']},
  {name:'学習継続', file:'keizoku.html', files:['keizoku.html','shikaku-app.html','boki-careless-miss.html','boki-zasetsu-type.html','ai-shiwake-kikikata.html']},
  {name:'資格ガイド一覧', file:'shikaku-list.html', files: MISC_GUIDE_FILES},
];

function getHubForPage(file){
  return HUB_RULES.find(rule => {
    if(rule.files && rule.files.includes(file)) return true;
    if(rule.match && rule.match(file)) return true;
    return false;
  });
}

function buildHubReturn(){
  const container = document.querySelector('.container');
  if(!container || !ARTICLES[PAGE]) return;
  if(container.querySelector('.sq-hub-return')) return;
  const hub = getHubForPage(PAGE);
  if(!hub || hub.file === PAGE || !ARTICLES[hub.file]) return;

  const box = document.createElement('div');
  box.className = 'sq-hub-return';
  box.innerHTML = `
    <div class="sq-hub-return-label">カテゴリ入口</div>
    <a href="${hub.file}" class="sq-hub-return-link">
      <span class="sq-hub-return-main">${hub.name}の代表記事へ戻る</span>
      <span class="sq-hub-return-title">${ARTICLES[hub.file].title}</span>
    </a>
  `;
  box.querySelector('a').addEventListener('click', ()=> _gaEvent('hub_return_click', {from: PAGE, to: hub.file, hub: hub.name}));

  const chat = container.querySelector('.sq-chat');
  const lead = container.querySelector('.lead');
  const anchor = chat || lead || container.querySelector('h1');
  if(anchor) anchor.insertAdjacentElement('afterend', box);
  else container.prepend(box);
}

/* ── 学習診断：読了確認ではなく、昨日からの小さな前進を自己判定する ── */
const LEARNING_DIAGNOSTICS = {
  'kanken.html': {
    prompt: '今日、書けなかった漢字を見本なしで1つ書けますか？',
    next: '誤答を10字だけ手書きし、明日もう一度見ずに再現する。'
  },
  'chori.html': {
    prompt: '受験地の公式案内と、実務経験の確認先を説明できますか？',
    next: '受験地の最新案内を保存し、証明書について確認する。'
  },
  'boki2-zairyouhi.html': {
    prompt: '材料を直接・間接に分ける基準を、一言で説明できますか？',
    next: '問題を1問選び、材料の用途・費目の指定と、製品との関連を確認する。'
  },
  'eiken2.html': {
    prompt: '自分の弱点を「語彙・時間・答案の型」のどれかで言えますか？',
    next: '弱点を1つに絞り、要約1題か音読10分を記録する。'
  },
  'cpa-akirameta-shukatsu.html': {
    prompt: '会計士受験経験を「事実・仕事の言葉・証拠」に分けられますか？',
    next: '応募先を1社選び、伝えられる事実を100字で書く。'
  },
  'boki3-kake.html': {
    prompt: '掛取引を「商品か・先か後か・権利か義務か」で判定できますか？',
    next: '仕訳を1問解き、科目ではなく取引の流れを日本語で説明する。'
  },
  'shindanshi.html': {
    prompt: '7科目を均等に始めるのではなく、今週は「財務・会計」か「企業経営理論」のどちらを優先するか決められますか？',
    next: '2次試験にもつながる科目を1つ選び、過去問を3問解いて失点理由を記録する。'
  },
  'shikaku-eigyo.html': {
    prompt: '次の商談で使いたい知識を、顧客の業界・扱う商材・転職先のどれから選ぶか説明できますか？',
    next: '直近の商談を1件選び、顧客の課題と結びつく資格知識を1つメモする。'
  },
  'takken-vs-mansion.html': {
    prompt: '自分が先に必要なのは、不動産営業の入口としての宅建か、管理組合支援の専門性か説明できますか？',
    next: '求人票または目指す業務を3件並べ、宅建・マンション管理士のどちらに近いか印を付ける。'
  },
  'sharoshi-vs-gyosei.html': {
    prompt: '1年後にやりたい仕事を、人事・労務、会社設立・許認可、独立準備のどれに寄せるか決められますか？',
    next: '希望する仕事を1つ書き、受験資格・学習時間・取得後の業務を社労士と行政書士で比較する。'
  },
  'daigakusei-keizai-shikaku.html': {
    prompt: '卒業までに狙う資格を1つに絞り、就活で示す成果物と毎週の学習時間を決められますか？',
    next: '志望業界を1つ選び、資格で説明できる成果物を1つ作る計画を今週の時間割に入れる。'
  },
  'zeirishi.html': {
    prompt: '税理士試験の科目選択を、得意不得意だけでなく実務で使いたい分野から説明できますか？',
    next: '候補科目を2つに絞り、合格までの年数と取得後の業務を1枚に比較する。'
  },
  'boki2-roumuhi.html': {
    prompt: '労務費を直接・間接に分けるとき、作業時間と製品への追跡可能性を使って説明できますか？',
    next: '作業時間の数字を1つ置き、直接労務費と間接労務費を自分で計算する。'
  },
  'kenchiku.html': {
    prompt: '二級建築士の学科と製図を、今の自分の経験からどちらを先に補強するか決められますか？',
    next: '過去問を1年分だけ確認し、法規・構造・施工のうち最初に直す分野を決める。'
  },
  'boki3-seisanhyo.html': {
    prompt: '精算表の問題で、決算整理仕訳から損益計算書・貸借対照表までの流れを説明できますか？',
    next: '問題を1問選び、修正記入・P/L・B/Sの4行を自分で検算する。'
  },
  'boki-vs-fp.html': {
    prompt: '資格取得後に使いたい場面を、会計処理と家計・金融のどちらに寄せるか説明できますか？',
    next: '求人または生活上の課題を3つ書き、簿記2級とFP2級のどちらに近いか印を付ける。'
  },
  'boki-zero-02.html': {
    prompt: '簿記を学ぶ理由を、就職・仕事の数字・家計のどれかに結びつけて説明できますか？',
    next: '身近な取引を1つ選び、「何が増え、何が減ったか」を言葉で書く。'
  },
  'boki2-kessan.html': {
    prompt: '決算整理を、期末に数字を合わせる作業ではなく、期間の利益を確定する作業として説明できますか？',
    next: '決算整理仕訳を1問解き、P/LとB/Sのどちらに影響するかを横に書く。'
  },
  'boki2-keihi.html': {
    prompt: '費用を発生した時点と支払った時点に分け、決算でどの調整が必要か説明できますか？',
    next: '前払・未払のどちらかを1問解き、期末に残る金額を図で確認する。'
  },
  'boki3-genkin.html': {
    prompt: '小切手を受け取ったとき、振出人と「直ちに当座預金へ預け入れた」かで、借方が現金か当座預金かを判断できますか？',
    next: '上の3問を解き、迷った小切手について「振出人」を1行で書く。'
  },
  'fp3.html': {
    prompt: 'FP3級の6分野から、今週の自分に一番必要な分野を1つ選び、その理由を説明できますか？',
    next: '6分野を並べ、最初に解く過去問の分野と今週の学習時間を決める。'
  },
  'boki2-moshi-honban.html': {
    prompt: '模試で失点した原因を、知識不足・解法の迷い・時間切れのどれかに分類できますか？',
    next: '直近の模試の失点を3問だけ分類し、次回までに直す原因を1つに絞る。'
  },
  'boki-careless-miss.html': {
    prompt: '自分のケアレスミスを、電卓・桁・転記・読み落としのどれかに分類できますか？',
    next: '今日のミスを1件だけ記録し、次の1問で確認するチェック動作を決める。'
  },
  'boki-zasetsu-type.html': {
    prompt: '勉強が止まる原因を、時間不足・難しさ・成果不明・比較疲れのどれかに分類できますか？',
    next: '自分のタイプを1つ選び、明日15分で終わる再開行動をカレンダーに入れる。'
  }
};

const LEARNING_DIAGNOSIS_LINKS = {
  'kanken.html': ['eiken2.html', '英検2級の学習法を見る'],
  'chori.html': ['shikaku-list.html', '資格一覧から次の候補を見る'],
  'boki2-zairyouhi.html': ['boki2-kobetsu-genka.html', '個別原価計算へ進む'],
  'eiken2.html': ['eiken3-grammar.html', '英検の文法対策へ進む'],
  'cpa-akirameta-shukatsu.html': ['cpa-akirameta-shinro.html', '進路の選び方を見る'],
  'boki3-kake.html': ['boki3-shohinuriage.html', '商品売買の仕訳へ進む'],
  'shindanshi.html': ['keizoku.html', '長期学習の続け方を見る'],
  'shikaku-eigyo.html': ['shukatsu-shikaku.html', '就活に活かす資格を見る'],
  'takken-vs-mansion.html': ['takken.html', '宅建の学習法を見る'],
  'sharoshi-vs-gyosei.html': ['gyosei.html', '行政書士の学習法を見る'],
  'daigakusei-keizai-shikaku.html': ['shukatsu-shikaku.html', '就活向け資格を見る'],
  'zeirishi.html': ['zeirishi-vs-cpa.html', '税理士と会計士を比較する'],
  'boki2-roumuhi.html': ['boki2-keihi.html', '費用の論点へ進む'],
  'kenchiku.html': ['takken.html', '不動産資格の学習法を見る'],
  'boki3-seisanhyo.html': ['boki3-genkin.html', '仕訳の基礎へ戻る'],
  'boki-vs-fp.html': ['boki2.html', '簿記2級のロードマップを見る'],
  'boki-zero-02.html': ['boki-zero-03.html', '簿記の流れへ進む'],
  'boki2-kessan.html': ['boki2-seizo-genka-hokokusho.html', '財務諸表の作成へ進む'],
  'boki2-keihi.html': ['boki2-roumuhi.html', '労務費の論点へ進む'],
  'boki3-genkin.html': ['boki3-kake.html', '掛取引の仕訳へ進む'],
  'fp3.html': ['fp3-tax.html', 'FP3級の税金分野へ進む'],
  'boki2-moshi-honban.html': ['boki2-next-exam.html', '次の試験日程を確認する'],
  'boki-careless-miss.html': ['boki2-moshi-honban.html', '模試の失点診断へ進む'],
  'boki-zasetsu-type.html': ['keizoku.html', '勉強を続ける仕組みを見る']
};

function buildLearningDiagnostic(){
  const diagnostic = LEARNING_DIAGNOSTICS[PAGE];
  const container = document.querySelector('.container');
  if(!diagnostic || !container || container.querySelector('.sq-learning-diagnosis')) return;

  const box = document.createElement('section');
  box.className = 'sq-learning-diagnosis';
  box.setAttribute('aria-labelledby', 'sq-learning-diagnosis-title');
  box.innerHTML = `
    <div class="sq-learning-diagnosis__eyebrow">DAILY LEVEL CHECK</div>
    <h2 id="sq-learning-diagnosis-title">昨日の自分より、今日の自分にレベルアップしましたか？</h2>
    <p class="sq-learning-diagnosis__lead">この記事を読んだかではなく、読んだあとに説明・判断・再現が1つ増えたかを確認します。</p>
    <div class="sq-learning-diagnosis__prompt">${_escHtml(diagnostic.prompt)}</div>
    <div class="sq-learning-diagnosis__choices" role="group" aria-label="今日の学習状態">
      <button type="button" data-level="up">できる</button>
      <button type="button" data-level="step">途中までできる</button>
      <button type="button" data-level="next">まだ曖昧</button>
    </div>
    <div class="sq-learning-diagnosis__result" aria-live="polite"></div>
  `;

  const result = box.querySelector('.sq-learning-diagnosis__result');
  const messages = {
    up: '今日のレベルアップを確認できました。明日は別の例題で、同じ説明を再現してみましょう。',
    step: '理解は途中まで進んでいます。表や例題に戻り、あと1つだけ自分の言葉で説明しましょう。',
    next: `未達でも問題ありません。今日の最小行動は「${diagnostic.next}」です。`
  };
  box.querySelectorAll('[data-level]').forEach(button => {
    button.addEventListener('click', () => {
      const level = button.dataset.level;
      box.querySelectorAll('[data-level]').forEach(item => item.classList.toggle('is-selected', item === button));
      result.textContent = messages[level];
      const oldNext = result.querySelector('.sq-learning-diagnosis__next');
      if(oldNext) oldNext.remove();
      const link = LEARNING_DIAGNOSIS_LINKS[PAGE];
      if(link){
        const nextLink = document.createElement('a');
        nextLink.href = link[0];
        nextLink.textContent = `次に読む：${link[1]}`;
        nextLink.className = 'sq-learning-diagnosis__next';
        nextLink.addEventListener('click', () => _gaEvent('learning_diagnosis_next_click', { article_id: PAGE, to: link[0], level }));
        result.append(' ', nextLink);
      }
      try { localStorage.setItem(`sq_learning_diagnosis_${PAGE}`, JSON.stringify({ date: new Date().toISOString().slice(0,10), level })); } catch {}
      if(typeof _gaEvent === 'function') _gaEvent('learning_diagnosis', { article_id: PAGE, level });
    });
  });

  const anchor = container.querySelector('.sq-originality-note') || container.querySelector('.app-cta') || container.querySelector('h1');
  if(anchor) anchor.insertAdjacentElement('afterend', box);
  else container.prepend(box);
}

/* ── 記事固有の編集部メモ ── */
function buildOriginalityNote(){
  const note = ORIGINALITY_NOTES[PAGE];
  const container = document.querySelector('.container');
  if(!note || !container || container.querySelector('.sq-originality-note')) return;

  const box = document.createElement('section');
  box.className = 'sq-originality-note';
  box.setAttribute('aria-label', 'Study Quest編集部の判断メモ');
  box.innerHTML = `
    <div class="sq-originality-note__eyebrow">Study Quest editorial note</div>
    <h2>${note.title}</h2>
    <p class="sq-originality-note__lead">${note.lead}</p>
    <ul>${note.points.map(point => `<li>${point}</li>`).join('')}</ul>
    ${note.source ? `<p class="sq-originality-note__source">${note.source}</p>` : ''}
  `;

  const hub = container.querySelector('.sq-hub-return');
  const chat = container.querySelector('.sq-chat');
  const lead = container.querySelector('.lead');
  const anchor = hub || chat || lead || container.querySelector('h1');
  if(anchor) anchor.insertAdjacentElement('afterend', box);
  else container.prepend(box);
}

/* ── 記事固有の情景ビジュアル ── */
function buildArticleStoryVisual(){
  const visual = ARTICLE_STORY_VISUALS[PAGE];
  const container = document.querySelector('.container');
  if(!visual || !container || container.querySelector('.sq-story-visual')) return;

  const figure = document.createElement('figure');
  figure.className = 'sq-story-visual';
  const image = document.createElement('img');
  image.src = visual.src;
  image.alt = visual.alt;
  image.width = 1200;
  image.height = 675;
  image.decoding = 'async';
  const caption = document.createElement('figcaption');
  caption.textContent = visual.caption;
  figure.append(image, caption);

  const firstArticleHeading = Array.from(container.children)
    .find(element => element.tagName === 'H2');
  if(firstArticleHeading) firstArticleHeading.insertAdjacentElement('beforebegin', figure);
  else container.appendChild(figure);
}

function buildShihoshoSidebar(sidebar){
  if(!sidebar) return;
  if(!SHIHOSHO_FILES.includes(PAGE)) return;

  const box = document.createElement('div');
  box.className = 'sq-sidebar-box';
  box.innerHTML =
    `<div class="sq-sidebar-box-title">⚖ 司法書士 論点一覧</div>` +
    `<div class="sq-side-link-label" style="margin:8px 0 6px;">全体・学習順</div><div class="sq-side-links sq-shihosho-core"></div>` +
    `<div class="sq-side-link-label" style="margin:12px 0 6px;">民法</div><div class="sq-side-links sq-shihosho-minpo"></div>` +
    `<div class="sq-side-link-label" style="margin:12px 0 6px;">登記法・会社法</div><div class="sq-side-links sq-shihosho-toki"></div>`;
  const render = (selector, files) => {
    const list = box.querySelector(selector);
    files.forEach(f => {
      const a = ARTICLES[f]; if(!a) return;
      const isCurrent = f === PAGE;
      const isRead = !!localStorage.getItem(_READ_KEY(f));
      list.innerHTML += `<a href="${f}" class="sq-side-link${isCurrent ? ' sq-side-link--active' : ''}"><div class="sq-side-link-title" style="font-size:0.82rem">${isRead ? '✓ ' : ''}${a.title}</div></a>`;
    });
  };
  render('.sq-shihosho-core', SHIHOSHO_CORE_FILES);
  render('.sq-shihosho-minpo', SHIHOSHO_MINPO_FILES);
  render('.sq-shihosho-toki', SHIHOSHO_TOKI_FILES);
  sidebar.appendChild(box);
}

function buildBoki2Sidebar(sidebar){
  if(!sidebar) return;
  if(!BOKI2_FILES.includes(PAGE)) return;

  const box = document.createElement('div');
  box.className = 'sq-sidebar-box';
  const readCount = BOKI2_PROGRESS_FILES.filter(f => localStorage.getItem(_READ_KEY(f))).length;
  const total = BOKI2_PROGRESS_FILES.length;
  const pct = total ? Math.round(readCount / total * 100) : 0;
  box.innerHTML =
    `<div class="sq-sidebar-box-title sq-boki2-title">📗 日商簿記2級 論点一覧</div>` +
    `<a href="boki2-progress.html" class="sq-boki3-progress-link" style="display:block;margin-bottom:8px;font-size:11px;text-decoration:none;">` +
    `<div class="sq-boki3-progress-card" style="border-radius:6px;padding:6px 10px;">` +
    `<div style="display:flex;justify-content:space-between;margin-bottom:4px;"><span>学習進捗</span><span style="font-weight:700;">${readCount}/${total}</span></div>` +
    `<div class="sq-boki3-progress-track" style="height:4px;border-radius:2px;"><div class="sq-boki3-progress-fill" style="height:4px;border-radius:2px;width:${pct}%;transition:width .4s;"></div></div>` +
    `</div></a>` +
    `<div class="sq-boki2-group"><div class="sq-side-link-label" style="margin:8px 0 6px;">商業簿記</div><div class="sq-side-links sq-boki2-commercial"></div></div>` +
    `<div class="sq-boki2-group"><div class="sq-side-link-label" style="margin:12px 0 6px;">工業簿記</div><div class="sq-side-links sq-boki2-industrial"></div></div>`;

  const render = (selector, files) => {
    const list = box.querySelector(selector);
    files.forEach(f => {
      const a = ARTICLES[f]; if(!a) return;
      const isCurrent = f === PAGE;
      const isRead = !!localStorage.getItem(_READ_KEY(f));
      list.innerHTML += `<a href="${f}" class="sq-side-link${isCurrent ? ' sq-side-link--active' : ''}"><div class="sq-side-link-title" style="font-size:0.82rem">${isRead ? '✓ ' : ''}${a.title}</div></a>`;
    });
  };

  render('.sq-boki2-commercial', BOKI2_COMMERCIAL_FILES);
  render('.sq-boki2-industrial', BOKI2_INDUSTRIAL_FILES);
  sidebar.appendChild(box);
}

function buildBoki3Sidebar(sidebar){
  if(!sidebar) return;
  if(!BOKI3_FILES.includes(PAGE)) return;

  const readCount = BOKI3_FILES.filter(f => localStorage.getItem(_READ_KEY(f))).length;
  const total = BOKI3_FILES.length;
  const pct = Math.round(readCount / total * 100);

  const box = document.createElement('div');
  box.className = 'sq-sidebar-box';
  box.innerHTML =
    `<div class="sq-sidebar-box-title sq-boki3-title">📘 日商簿記3級 記事一覧</div>` +
    `<a href="boki3-progress.html" class="sq-boki3-progress-link" style="display:block;margin-bottom:8px;font-size:11px;text-decoration:none;">` +
    `<div class="sq-boki3-progress-card" style="border-radius:6px;padding:6px 10px;">` +
    `<div style="display:flex;justify-content:space-between;margin-bottom:4px;"><span>学習進捗</span><span style="font-weight:700;">${readCount}/${total}</span></div>` +
    `<div class="sq-boki3-progress-track" style="height:4px;border-radius:2px;"><div class="sq-boki3-progress-fill" style="height:4px;border-radius:2px;width:${pct}%;transition:width .4s;"></div></div>` +
    `</div></a>` +
    `<div class="sq-side-links"></div>`;

  const list = box.querySelector('.sq-side-links');
  BOKI3_FILES.forEach(f => {
    const a = ARTICLES[f]; if(!a) return;
    const isCurrent = f === PAGE;
    const isRead = !!localStorage.getItem(_READ_KEY(f));
    list.innerHTML += `<a href="${f}" class="sq-side-link${isCurrent ? ' sq-side-link--active' : ''}"><div class="sq-side-link-title" style="font-size:0.82rem">${isRead ? '✓ ' : ''}${a.title}</div></a>`;
  });
  sidebar.appendChild(box);
}

function buildBoki1Sidebar(sidebar){
  if(!sidebar) return;
  if(!BOKI1_FILES.includes(PAGE)) return;

  const box = document.createElement('div');
  box.className = 'sq-sidebar-box';
  box.innerHTML =
    `<div class="sq-sidebar-box-title">📕 日商簿記1級 記事一覧</div>` +
    `<div class="sq-side-link-label" style="margin:8px 0 6px;">総論・スケジュール</div><div class="sq-side-links sq-boki1-overview"></div>` +
    `<div class="sq-side-link-label" style="margin:12px 0 6px;">個別論点の違いを整理</div><div class="sq-side-links sq-boki1-topic"></div>`;

  const render = (selector, files) => {
    const list = box.querySelector(selector);
    files.forEach(f => {
      const a = ARTICLES[f]; if(!a) return;
      const isCurrent = f === PAGE;
      list.innerHTML += `<a href="${f}" class="sq-side-link${isCurrent ? ' sq-side-link--active' : ''}"><div class="sq-side-link-title" style="font-size:0.82rem">${a.title}</div></a>`;
    });
  };
  render('.sq-boki1-overview', BOKI1_OVERVIEW_FILES);
  render('.sq-boki1-topic', BOKI1_TOPIC_FILES);
  sidebar.appendChild(box);
}

function buildMiscGuideSidebar(sidebar){
  if(!sidebar) return;
  if(!MISC_GUIDE_FILES.includes(PAGE)) return;

  const box = document.createElement('div');
  box.className = 'sq-sidebar-box';
  box.innerHTML = `<div class="sq-sidebar-box-title">🧾 資格ガイド 関連記事</div><div class="sq-side-links"></div>`;

  const list = box.querySelector('.sq-side-links');
  MISC_GUIDE_FILES.forEach(f => {
    const a = ARTICLES[f]; if(!a) return;
    const isCurrent = f === PAGE;
    list.innerHTML += `<a href="${f}" class="sq-side-link${isCurrent ? ' sq-side-link--active' : ''}"><div class="sq-side-link-title" style="font-size:0.82rem">${a.label}｜${a.title}</div></a>`;
  });
  sidebar.appendChild(box);
}

/* ── 左サイドバー（回遊導線） ── */
function buildLeftSidebar(leftbar){
  if(!leftbar) return;

  const intro = document.createElement('div');
  intro.className = 'sq-mini-card';
  intro.innerHTML = `
    <div class="sq-mini-card-title">🚪 未知の合格ルートに入るための案内板。</div>
    <div class="sq-mini-card-text">このページのまわりに、資格選び・勉強法・進路整理の導線をまとめています。気になったところから辿れば、次の一歩が見えやすくなります。</div>
  `;
  leftbar.appendChild(intro);

  const rec = document.createElement('div');
  rec.className = 'sq-sidebar-box';
  rec.innerHTML = `<div class="sq-sidebar-box-title">おすすめ記事</div><div class="sq-side-links"></div>`;
  const list = rec.querySelector('.sq-side-links');
  const recFiles = (POPULAR.length >= 3 ? POPULAR : LATEST).filter(f=>f!==PAGE).slice(0,4);
  recFiles.forEach(f=>{
    const a = ARTICLES[f]; if(!a) return;
    list.innerHTML += `<a href="${f}" class="sq-side-link sq-side-link--recommended">${thumbHTML(a, 'sq-side-link-thumb')}<span class="sq-side-link-copy"><span class="sq-side-link-label">${a.label}</span><span class="sq-side-link-title">${a.title}</span></span></a>`;
  });
  leftbar.appendChild(rec);

  let catFiles=[], catName='';
  for(const [name,cat] of Object.entries(CATS)){
    if(cat.files.includes(PAGE)){ catFiles=cat.files.filter(f=>f!==PAGE).slice(0,4); catName=name; break; }
  }
  if(catFiles.length > 0){
    const rel = document.createElement('div');
    rel.className = 'sq-sidebar-box';
    rel.innerHTML = `<div class="sq-sidebar-box-title">同カテゴリ（${catName}）</div><div class="sq-side-links"></div>`;
    const relList = rel.querySelector('.sq-side-links');
    catFiles.forEach(f=>{
      const a = ARTICLES[f]; if(!a) return;
      relList.innerHTML += `<a href="${f}" class="sq-side-link"><div class="sq-side-link-label">${a.label}</div><div class="sq-side-link-title">${a.title}</div></a>`;
    });
    leftbar.appendChild(rel);
  }
}

/* ── 途中CTA ── */
function insertMidCTA(){
  const container = document.querySelector('.container');
  if(!container) return;
  const h2s = Array.from(container.querySelectorAll('h2'));
  const idx = Math.ceil(h2s.length / 2);
  const target = h2s[idx];
  if(!target) return;
  const cta = document.createElement('div');
  cta.className = 'sq-mid-cta';
  cta.innerHTML = '<p>📱 <strong>Study Quest</strong> は、記事で決めた勉強を毎日の記録につなげる学習アプリです。自分に合うか、使い方から確認できます。</p><a href="app-guide.html">アプリの使い方を見る →</a>';
  cta.querySelector('a').addEventListener('click', ()=> _gaEvent('cta_click', {article_id: PAGE, cta_position: 'mid'}));
  target.insertAdjacentElement('beforebegin', cta);
}

/* ── 横に長いテーブルをスクロール可能にする ──
   列数の多い表（商品有高帳・補助簿・部門費配賦表など）がモバイルで
   画面幅を突き破るのを防ぐ。テーブルが親要素より広い場合だけラップするので、
   収まっている表の見た目は一切変わらない。 */
function wrapWideTables(){
  const container = document.querySelector('.container');
  if(!container) return;
  container.querySelectorAll('table').forEach(table => {
    if(table.closest('.sq-table-scroll')) return;           // 二重ラップ防止
    if(table.closest('.journal')) return;                   // 仕訳ブロックは既にoverflow指定あり
    const parent = table.parentElement;
    if(!parent) return;
    const overflows = table.scrollWidth > parent.clientWidth + 1;
    if(!overflows) return;
    const wrap = document.createElement('div');
    wrap.className = 'sq-table-scroll';
    table.parentNode.insertBefore(wrap, table);
    wrap.appendChild(table);
  });
}

/* ── BreadcrumbList JSON-LD ── */
function injectBreadcrumbLD(){
  const base = 'https://study-quest.net/';
  const items = Array.from(document.querySelectorAll('.breadcrumb a, .breadcrumb')).reduce((acc, el) => {
    if(el.tagName === 'A'){
      acc.push({name: el.textContent.trim(), url: base.replace(/\/$/, '') + '/' + el.getAttribute('href')});
    }
    return acc;
  }, []);

  // ホームのURLを正規化
  if(items[0]) items[0].url = base;

  // 現在ページをラストに追加
  const h1 = document.querySelector('h1');
  if(h1) items.push({name: h1.textContent.trim(), url: base + PAGE});

  if(items.length < 2) return;

  const ld = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, i) => ({
      "@type": "ListItem",
      "position": i + 1,
      "name": item.name,
      "item": item.url
    }))
  };
  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify(ld);
  document.head.appendChild(script);
}

/* ── 広告・アフィリエイトの明示（もしもアフィリエイト規約／ステマ告示対応） ──
   もしもアフィリエイト「メディア運営ガイドライン」は、収益手段としてアフィリエイトを
   利用していることをメディア上に表示するよう求めている（消費者庁のステマ告示自体の
   規制対象は広告主だが、ASPの規約上はメディア側の表示が必須）。
   全記事に1箇所で入れるため、ここで注入する。 */
function injectAdDisclosure(){
  const container = document.querySelector('.container');
  if(!container) return;
  if(container.querySelector('.sq-ad-disclosure')) return;   // 二重挿入を防ぐ

  /* 実際にアフィリエイトリンクが存在するページにだけ出す。
     リンクが無いのに「含まれます」と書くのは虚偽表示であり、
     AdSenseポリシー「誤解を招く表現」に該当する（2026-08-05修正）。 */
  const AFF = /af\.moshimo\.com|h\.accesstrade\.net|a8\.net|px\.a8|amzn\.to|valuecommerce|rentracks|felmat/i;
  const hasAff = Array.from(container.querySelectorAll('a[href]'))
    .some(a => AFF.test(a.getAttribute('href') || ''));
  if(!hasAff) return;

  const el = document.createElement('p');
  el.className = 'sq-ad-disclosure';
  el.innerHTML = 'このページには広告（アフィリエイトリンク）が含まれます。'
    + '<a href="about.html#ad">広告・収益化について</a>';

  // パンくずの直後に置く。無ければコンテナ先頭。
  const bc = container.querySelector('.breadcrumb');
  if(bc) bc.insertAdjacentElement('afterend', el);
  else container.prepend(el);
}

/* ── 著者プロフィール ── */
function buildAuthorBox(){
  if(ARTICLES[PAGE]?.authorBox === false) return;
  const container = document.querySelector('.container');
  if(!container) return;
  // 記事上部には「カテゴリ|更新日」と「著者：…」の2つの .meta があり、
  // 前者は h1 より上、後者は h1 より下にある。単純に querySelector('.meta') を取ると
  // h1 より上の更新日行を掴んでしまい、著者ボックスが記事タイトルより上に出る（97本で発生）。
  // h1 より後ろにある .meta を優先し、無ければ h1 の直後に挿す。
  const h1 = container.querySelector('h1');
  const metas = Array.from(container.querySelectorAll('.meta'));
  let anchor = null;
  if(h1){
    anchor = metas.find(m => h1.compareDocumentPosition(m) & Node.DOCUMENT_POSITION_FOLLOWING) || h1;
  } else {
    anchor = metas[0];
  }
  if(!anchor) return;
  const meta = anchor;

  const box = document.createElement('div');
  box.className = 'sq-author';
  box.innerHTML = `
    <div class="sq-author-avatar"><img src="images/icon-wakaba.png" alt="若葉" loading="lazy"></div>
    <div>
      <div class="sq-author-name">若葉（わかば）</div>
      <div class="sq-author-title">関西の大学3回生 ／ ITパスポート・基本情報技術者 学習中 ／ Study Quest 開発者</div>
      <div class="sq-author-bio">公認会計士試験を約1年半勉強し、日商簿記1級の学習も経験。現在は簿記1級を中断し、ITパスポート・基本情報技術者を学習中。「勉強が続かない」課題を解決するため、資格学習RPGアプリ Study Quest を個人開発。実際の受験経験をもとに、各資格の勉強法・スケジュールを発信中。X: @wakaba_sq</div>
    </div>`;
  meta.insertAdjacentElement('afterend', box);
}

/* ── 記事タイトル直下の要点ビジュアル ── */
function buildArticleHeroVisual(){
  const article = ARTICLES[PAGE];
  if(article?.hero === false) return;
  const container = document.querySelector('.container');
  const h1 = container?.querySelector('h1');
  if(!article || !container || !h1 || container.querySelector('.sq-article-hero')) return;

  const slug = PAGE.replace(/\.html$/, '');
  if(!slug) return;

  const figure = document.createElement('figure');
  figure.className = 'sq-article-hero';
  figure.setAttribute('aria-label', `${article.title}の要点図解`);

  const eyebrow = document.createElement('span');
  eyebrow.className = 'sq-article-hero__eyebrow';
  eyebrow.textContent = 'Visual guide';

  const image = document.createElement('img');
  image.src = diagramThumbPath(slug);
  image.dataset.sqThumbFallbacks = thumbFallbacks(slug, article.thumb);
  image.alt = `${article.title}の要点を図解したサムネイル`;
  image.width = 640;
  image.height = 360;
  image.decoding = 'async';
  image.fetchPriority = 'high';

  const caption = document.createElement('figcaption');
  caption.textContent = 'この記事で確認するポイントを、最初に図解でつかめます。';
  figure.append(eyebrow, image, caption);

  // 著者カードは本文の信頼情報として残し、図解はタイトル直後の入口に置く。
  const author = container.querySelector('.sq-author');
  if(author) author.insertAdjacentElement('beforebegin', figure);
  else h1.insertAdjacentElement('afterend', figure);
}

/* ── SNSシェアボタン ── */
function buildShareButtons(){
  const artTitle = ARTICLES[PAGE]?.title || document.title;
  const topicTag = ARTICLES[PAGE]?.label || '資格勉強';
  const tweetText = encodeURIComponent(`「${artTitle}」を読んだ！ #${topicTag} #スタディクエスト\n`);
  const url   = encodeURIComponent(location.href);
  const xUrl    = `https://twitter.com/intent/tweet?text=${tweetText}&url=${url}&via=wakaba_sq`;
  const lineUrl = `https://social-plugins.line.me/lineit/share?url=${url}`;

  const wrap = document.createElement('div');
  wrap.className = 'sq-share';
  wrap.innerHTML = `
    <div class="sq-share-title">この記事をシェアする</div>
    <div class="sq-share-btns">
      <a href="${xUrl}" target="_blank" rel="noopener" class="sq-share-btn sq-share-btn-x">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.259 5.63zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
        Xでシェア
      </a>
      <a href="${lineUrl}" target="_blank" rel="noopener" class="sq-share-btn sq-share-btn-line">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.627-.63h2.386c.349 0 .63.285.63.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.627-.63.349 0 .631.285.631.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.281.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314"/></svg>
        LINEでシェア
      </a>
    </div>`;

  wrap.querySelector('.sq-share-btn-x').addEventListener('click', ()=> _gaEvent('share', {article_id: PAGE, method: 'x'}));
  wrap.querySelector('.sq-share-btn-line').addEventListener('click', ()=> _gaEvent('share', {article_id: PAGE, method: 'line'}));

  const related = document.querySelector('section[style*="F7FAFC"]');
  if(related) related.insertAdjacentElement('beforebegin', wrap);
  else insertBeforeFooterOrAppendToBody(wrap);
}

/* ── Auth bar ── */
const _GOOGLE_ICON = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" style="flex-shrink:0"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>`;

function buildAuthBar(container) {
  const bar = document.createElement('div');
  bar.className = 'sq-art-auth-bar';
  if (!_artUser) {
    bar.innerHTML = `<button class="sq-google-login-btn">${_GOOGLE_ICON}Googleでログイン</button><span class="sq-anon-or">または</span>`;
    bar.querySelector('button').addEventListener('click', _loginGoogle);
    _buildNicknameForm(bar);
  } else {
    const name = _artUser.user_metadata?.full_name || _artUser.email || 'ユーザー';
    const avatarUrl = _artUser.user_metadata?.avatar_url;
    const avatarHtml = avatarUrl
      ? `<img src="${avatarUrl}" class="sq-art-avatar" alt="">`
      : `<div class="sq-art-avatar-ph">${_escHtml(name[0] || '?')}</div>`;
    bar.innerHTML = `<div class="sq-art-user-info">${avatarHtml}<span class="sq-art-user-name">${_escHtml(name)}</span></div><button class="sq-art-logout-btn">ログアウト</button>`;
    bar.querySelector('.sq-art-logout-btn').addEventListener('click', _logoutArt);
  }
  container.appendChild(bar);
}

/* ── リアクションウィジェット（要ログイン） ── */
async function buildReactionWidget() {
  if (!PAGE) return;
  const articleId = PAGE;
  const REACTIONS = [
    { type: 'helpful',   emoji: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z"/></svg>', label: '参考になった' },
    { type: 'learned',   emoji: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M9 21c0 .55.45 1 1 1h4c.55 0 1-.45 1-1v-1H9v1zm3-19C8.14 2 5 5.14 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.86-3.14-7-7-7z"/></svg>', label: '勉強になった' },
    { type: 'motivated', emoji: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.5.67s.74 2.65.74 4.8c0 2.06-1.35 3.73-3.41 3.73-2.07 0-3.63-1.67-3.63-3.73l.03-.36C5.21 7.51 4 10.62 4 14c0 4.42 3.58 8 8 8s8-3.58 8-8C20 8.61 17.41 3.8 13.5.67zM11.71 19c-1.78 0-3.22-1.4-3.22-3.14 0-1.62 1.05-2.76 2.81-3.12 1.77-.36 3.6-1.21 4.62-2.58.39 1.29.59 2.65.59 4.04 0 2.65-2.15 4.8-4.8 4.8z"/></svg>', label: 'モチベ上がった' },
  ];

  const wrap = document.createElement('div');
  wrap.className = 'sq-reaction';
  insertBeforeFooterOrAppendToBody(wrap);

  const inner = document.createElement('div');
  inner.className = 'sq-reaction-inner';
  wrap.appendChild(inner);

  buildAuthBar(inner);

  inner.insertAdjacentHTML('beforeend', `
    <div class="sq-reaction-title">この記事はどうでしたか？</div>
    <div class="sq-reaction-btns">
      ${REACTIONS.map(r => `<button class="sq-reaction-btn" data-type="${r.type}">
        <span class="sq-reaction-emoji">${r.emoji}</span>
        <span class="sq-reaction-label">${r.label}</span>
        <span class="sq-reaction-count" id="sqRc-${r.type}">—</span>
      </button>`).join('')}
    </div>
    <div class="sq-reaction-note" id="sqRNote">${!_artUser ? '<span class="sq-reaction-login-hint">↑ ニックネーム入力またはGoogleログインでリアクションできます</span>' : ''}</div>
  `);

  // カウント表示（認証不要）
  _fetchCounts(articleId).then(c => {
    REACTIONS.forEach(r => {
      const el = document.getElementById('sqRc-' + r.type);
      if (el) el.textContent = c[r.type] || 0;
    });
  });

  if (!_artUser) {
    wrap.querySelectorAll('.sq-reaction-btn').forEach(btn => {
      btn.addEventListener('click', _loginGoogle);
      btn.style.opacity = '.65';
      btn.title = 'Googleでログインしてリアクション';
    });
    return;
  }

  // ログイン済み：DB から既存リアクション確認
  let myReaction = null;
  try {
    const token = await _getToken();
    const r = await fetch(
      `${_SB_URL}/rest/v1/article_reactions?article_id=eq.${encodeURIComponent(articleId)}&user_id=eq.${_artUser.id}&select=reaction_type&limit=1`,
      { headers: { 'apikey': _SB_ANON, 'Authorization': 'Bearer ' + token } }
    );
    const rows = await r.json();
    if (Array.isArray(rows) && rows[0]) myReaction = rows[0].reaction_type;
  } catch {}

  if (myReaction) {
    wrap.querySelectorAll('.sq-reaction-btn').forEach(b => b.classList.toggle('sq-reacted', b.dataset.type === myReaction));
    const note = document.getElementById('sqRNote');
    if (note) note.textContent = 'リアクション済みです';
  }

  wrap.querySelectorAll('.sq-reaction-btn').forEach(btn => {
    btn.addEventListener('click', async () => {
      if (myReaction) return;
      const type = btn.dataset.type;
      wrap.querySelectorAll('.sq-reaction-btn').forEach(b => b.disabled = true);
      try {
        const token = await _getToken();
        const res = await fetch(`${_SB_URL}/rest/v1/article_reactions`, {
          method: 'POST',
          headers: {
            'apikey': _SB_ANON,
            'Authorization': 'Bearer ' + token,
            'Content-Type': 'application/json',
            'Prefer': 'return=minimal'
          },
          body: JSON.stringify({ article_id: articleId, reaction_type: type, user_id: _artUser.id })
        });
        if (res.ok) {
          myReaction = type;
          wrap.querySelectorAll('.sq-reaction-btn').forEach(b => b.classList.toggle('sq-reacted', b.dataset.type === type));
          _gaEvent('article_reaction', { article_id: articleId, reaction_type: type });
          const c = await _fetchCounts(articleId);
          REACTIONS.forEach(r => {
            const el = document.getElementById('sqRc-' + r.type);
            if (el) el.textContent = c[r.type] || 0;
          });
          const note = document.getElementById('sqRNote');
          if (note) note.textContent = 'ありがとうございます！';
        }
      } catch {}
      wrap.querySelectorAll('.sq-reaction-btn').forEach(b => b.disabled = false);
    });
  });
}

/* ── コメントウィジェット ── */
async function buildCommentWidget() {
  if (!PAGE) return;
  const articleId = PAGE;

  const wrap = document.createElement('div');
  wrap.className = 'sq-comment-section';
  insertBeforeFooterOrAppendToBody(wrap);

  const inner = document.createElement('div');
  inner.className = 'sq-comment-inner';
  wrap.appendChild(inner);

  // コメント一覧取得（公開）
  let comments = [];
  try {
    const r = await fetch(
      `${_SB_URL}/rest/v1/article_comments?article_id=eq.${encodeURIComponent(articleId)}&order=created_at.desc&limit=50`,
      { headers: { 'apikey': _SB_ANON, 'Authorization': 'Bearer ' + _SB_ANON } }
    );
    const d = await r.json();
    if (Array.isArray(d)) comments = d;
  } catch {}

  // いいね数・自分のいいね取得
  const likeMap = {};
  const myLikedSet = new Set();
  if (comments.length > 0) {
    try {
      const ids = comments.map(c => c.id).join(',');
      const lr = await fetch(
        `${_SB_URL}/rest/v1/comment_reactions?comment_id=in.(${ids})&select=comment_id`,
        { headers: { 'apikey': _SB_ANON, 'Authorization': 'Bearer ' + _SB_ANON } }
      );
      const likes = await lr.json();
      if (Array.isArray(likes)) likes.forEach(l => { likeMap[l.comment_id] = (likeMap[l.comment_id] || 0) + 1; });
      if (_artUser) {
        const token = await _getToken();
        const mr = await fetch(
          `${_SB_URL}/rest/v1/comment_reactions?comment_id=in.(${ids})&user_id=eq.${_artUser.id}&select=comment_id`,
          { headers: { 'apikey': _SB_ANON, 'Authorization': 'Bearer ' + token } }
        );
        const myLikes = await mr.json();
        if (Array.isArray(myLikes)) myLikes.forEach(l => myLikedSet.add(l.comment_id));
      }
    } catch {}
  }

  // 見出し
  const heading = document.createElement('div');
  heading.className = 'sq-comment-heading';
  heading.textContent = `💬 コメント（${comments.length}）`;
  inner.appendChild(heading);

  // フォームまたはログイン促進
  if (!_artUser) {
    inner.insertAdjacentHTML('beforeend', `
      <div class="sq-comment-login-prompt">
        コメント・いいねをするには、ニックネームを入力するか<strong>Googleログイン</strong>してください。<br>
        記事の閲覧はログインなしでできます。<br><br>
        <button class="sq-google-login-btn" id="sqCommentLoginBtn">${_GOOGLE_ICON}Googleでログインする</button>
        <span class="sq-anon-or">または</span>
        <div id="sqCommentAnonForm"></div>
      </div>
    `);
    document.getElementById('sqCommentLoginBtn').addEventListener('click', _loginGoogle);
    _buildNicknameForm(document.getElementById('sqCommentAnonForm'));
  } else {
    const userName = _escHtml(_artUser.user_metadata?.full_name || _artUser.email || 'ユーザー');
    const formWrap = document.createElement('div');
    formWrap.className = 'sq-comment-form-wrap';
    formWrap.innerHTML = `
      <div class="sq-comment-form-title">コメントを投稿する（${userName} として）</div>
      <textarea class="sq-comment-textarea" id="sqCommentBody" placeholder="この記事の感想・質問など（500文字以内）" maxlength="500"></textarea>
      <div class="sq-comment-form-footer">
        <span class="sq-comment-char"><span id="sqCommentLen">0</span> / 500</span>
        <button class="sq-comment-submit" id="sqCommentSubmit" disabled>投稿する</button>
      </div>
    `;
    inner.appendChild(formWrap);

    const textarea = document.getElementById('sqCommentBody');
    const submitBtn = document.getElementById('sqCommentSubmit');
    const lenSpan = document.getElementById('sqCommentLen');

    textarea.addEventListener('input', () => {
      lenSpan.textContent = textarea.value.length;
      submitBtn.disabled = textarea.value.trim().length === 0;
    });

    submitBtn.addEventListener('click', async () => {
      const body = textarea.value.trim();
      if (!body) return;

      // 簡易スパム対策：URLを含むコメントは弾く
      if (/https?:\/\/|www\./i.test(body)) {
        alert('リンクを含むコメントは投稿できません。');
        return;
      }

      // 連投防止：60秒に1回まで
      const lastPostKey = 'sq_last_comment_ts';
      const lastPostAt = parseInt(localStorage.getItem(lastPostKey) || '0', 10);
      const now = Date.now();
      if (now - lastPostAt < 60000) {
        alert('連続投稿はできません。少し時間をおいてから投稿してください。');
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = '投稿中...';
      try {
        const token = await _getToken();
        const res = await fetch(`${_SB_URL}/rest/v1/article_comments`, {
          method: 'POST',
          headers: {
            'apikey': _SB_ANON,
            'Authorization': 'Bearer ' + token,
            'Content-Type': 'application/json',
            'Prefer': 'return=representation'
          },
          body: JSON.stringify({
            article_id: articleId,
            user_id: _artUser.id,
            user_name: _artUser.user_metadata?.full_name || _artUser.email,
            avatar_url: _artUser.user_metadata?.avatar_url || null,
            body: body
          })
        });
        if (res.ok) {
          localStorage.setItem(lastPostKey, String(now));
          const [newComment] = await res.json();
          textarea.value = '';
          lenSpan.textContent = '0';
          submitBtn.disabled = true;
          const list = document.getElementById('sqCommentList');
          if (list) {
            const emptyEl = list.querySelector('.sq-comment-empty');
            if (emptyEl) emptyEl.remove();
            list.insertAdjacentElement('afterbegin', _buildCommentCard(newComment, 0, false));
          }
          heading.textContent = `💬 コメント（${document.querySelectorAll('.sq-comment-card').length}）`;
        } else {
          alert('投稿に失敗しました。しばらくしてから再試行してください。');
        }
      } catch {
        alert('エラーが発生しました。');
      }
      submitBtn.disabled = false;
      submitBtn.textContent = '投稿する';
    });
  }

  // コメント一覧
  const list = document.createElement('div');
  list.className = 'sq-comment-list';
  list.id = 'sqCommentList';
  if (comments.length === 0) {
    list.innerHTML = '<div class="sq-comment-empty">まだコメントはありません。最初のコメントを投稿しましょう！</div>';
  } else {
    comments.forEach(c => list.appendChild(_buildCommentCard(c, likeMap[c.id] || 0, myLikedSet.has(c.id))));
  }
  inner.appendChild(list);
}

function _buildCommentCard(comment, likeCount, isLiked) {
  const card = document.createElement('div');
  card.className = 'sq-comment-card';
  card.dataset.cid = comment.id;

  const avatarHtml = comment.avatar_url
    ? `<img src="${comment.avatar_url}" class="sq-comment-c-avatar" alt="">`
    : `<div class="sq-comment-c-avatar-ph">${_escHtml((comment.user_name || '?')[0])}</div>`;

  const isOwn = _artUser && _artUser.id === comment.user_id;

  card.innerHTML = `
    <div class="sq-comment-card-header">
      ${avatarHtml}
      <span class="sq-comment-c-name">${_escHtml(comment.user_name || '匿名')}</span>
      <span class="sq-comment-c-time">${_relTime(comment.created_at)}</span>
    </div>
    <div class="sq-comment-c-body">${_escHtml(comment.body)}</div>
    <div class="sq-comment-c-actions">
      <button class="sq-comment-like-btn${isLiked ? ' sq-liked' : ''}" data-liked="${isLiked}">
        👍 <span class="sq-like-count">${likeCount}</span>
      </button>
      ${isOwn ? '<button class="sq-comment-del-btn">🗑 削除</button>' : ''}
      ${(_artUser && !isOwn) ? '<button class="sq-comment-report-btn">🚩 通報</button>' : ''}
    </div>
  `;

  // いいねボタン
  const likeBtn = card.querySelector('.sq-comment-like-btn');
  if (!_artUser) {
    likeBtn.addEventListener('click', _loginGoogle);
    likeBtn.title = 'Googleログインでいいねできます';
  } else {
    likeBtn.addEventListener('click', async () => {
      const wasLiked = likeBtn.dataset.liked === 'true';
      const countEl = likeBtn.querySelector('.sq-like-count');
      likeBtn.disabled = true;
      try {
        const token = await _getToken();
        if (wasLiked) {
          await fetch(`${_SB_URL}/rest/v1/comment_reactions?comment_id=eq.${comment.id}&user_id=eq.${_artUser.id}`, {
            method: 'DELETE',
            headers: { 'apikey': _SB_ANON, 'Authorization': 'Bearer ' + token }
          });
          likeBtn.dataset.liked = 'false';
          likeBtn.classList.remove('sq-liked');
          countEl.textContent = Math.max(0, parseInt(countEl.textContent) - 1);
        } else {
          await fetch(`${_SB_URL}/rest/v1/comment_reactions`, {
            method: 'POST',
            headers: { 'apikey': _SB_ANON, 'Authorization': 'Bearer ' + token, 'Content-Type': 'application/json', 'Prefer': 'return=minimal' },
            body: JSON.stringify({ comment_id: comment.id, user_id: _artUser.id })
          });
          likeBtn.dataset.liked = 'true';
          likeBtn.classList.add('sq-liked');
          countEl.textContent = parseInt(countEl.textContent) + 1;
        }
      } catch {}
      likeBtn.disabled = false;
    });
  }

  // 削除ボタン
  const delBtn = card.querySelector('.sq-comment-del-btn');
  if (delBtn) {
    delBtn.addEventListener('click', async () => {
      if (!confirm('このコメントを削除しますか？')) return;
      try {
        const token = await _getToken();
        const res = await fetch(`${_SB_URL}/rest/v1/article_comments?id=eq.${comment.id}`, {
          method: 'DELETE',
          headers: { 'apikey': _SB_ANON, 'Authorization': 'Bearer ' + token }
        });
        if (res.ok) {
          card.remove();
          const heading = document.querySelector('.sq-comment-heading');
          if (heading) heading.textContent = `💬 コメント（${document.querySelectorAll('.sq-comment-card').length}）`;
        }
      } catch {}
    });
  }

  // 通報ボタン
  const reportBtn = card.querySelector('.sq-comment-report-btn');
  if (reportBtn) {
    reportBtn.addEventListener('click', async () => {
      if (!confirm('このコメントを通報しますか？')) return;
      try {
        const token = await _getToken();
        await fetch(`${_SB_URL}/rest/v1/rpc/report_comment`, {
          method: 'POST',
          headers: { 'apikey': _SB_ANON, 'Authorization': 'Bearer ' + token, 'Content-Type': 'application/json' },
          body: JSON.stringify({ p_comment_id: comment.id })
        });
        reportBtn.classList.add('sq-reported');
        reportBtn.textContent = '🚩 通報済み';
        reportBtn.disabled = true;
      } catch {}
    });
  }

  return card;
}

/* ── 新着・同カテゴリウィジェット ── */
function buildWidgets(){
  let catFiles=[], catName='';
  for(const [name,cat] of Object.entries(CATS)){
    if(cat.files.includes(PAGE)){ catFiles=cat.files.filter(f=>f!==PAGE); catName=name; break; }
  }
  const latestFiles = LATEST.filter(f=>f!==PAGE).slice(0,5);
  if(latestFiles.length===0 && catFiles.length===0) return;

  const wrap = document.createElement('div');
  wrap.className = 'sq-widget';
  const inner = document.createElement('div');
  inner.className = 'sq-widget-inner';
  wrap.appendChild(inner);

  if(latestFiles.length > 0){
    const t = document.createElement('div');
    t.className = 'sq-widget-title';
    t.textContent = '🆕 新着記事';
    inner.appendChild(t);
    const grid = document.createElement('div');
    grid.className = 'sq-card-grid';
    latestFiles.forEach(f=>{
      const a = ARTICLES[f]; if(!a) return;
      const isNew = LATEST.indexOf(f) < 3;
      grid.innerHTML += `<a href="${f}" class="sq-card">${thumbHTML(a)}<div class="sq-card-label">${a.label}${isNew?'<span class="sq-new-badge">NEW</span>':''}</div><div class="sq-card-title">${a.title}</div></a>`;
    });
    inner.appendChild(grid);
  }

  if(catFiles.length > 0){
    const t = document.createElement('div');
    t.className = 'sq-widget-title';
    t.textContent = `📂 同カテゴリの記事（${catName}）`;
    inner.appendChild(t);
    const grid = document.createElement('div');
    grid.className = 'sq-card-grid';
    catFiles.forEach(f=>{
      const a = ARTICLES[f]; if(!a) return;
      grid.innerHTML += `<a href="${f}" class="sq-card">${thumbHTML(a)}<div class="sq-card-label">${a.label}</div><div class="sq-card-title">${a.title}</div></a>`;
    });
    inner.appendChild(grid);
  }

  const related = document.querySelector('section[style*="F7FAFC"]');
  if(related) related.insertAdjacentElement('afterend', wrap);
  else insertBeforeFooterOrAppendToBody(wrap);
}

let pendingGA;
function _gaEvent(name, params){
  if(pendingGA){
    if(pendingGA.length < 20) pendingGA.push([name, params]);
    return;
  }
  try{ if(window.gtag) gtag('event', name, params); }catch{}
}

function injectGA(){
  // Keep early events (e.g. search_results_open) until the shared loader decides whether to measure.
  pendingGA = [];
  const script = document.createElement('script');
  script.src = 'site-analytics.js?v=20261210';
  script.onload = () => {
    const queued = pendingGA;
    pendingGA = null;
    for(const [name, params] of queued) _gaEvent(name, params);
  };
  script.onerror = () => { pendingGA = null; };
  document.head.appendChild(script);
}

function trackScrollDepth(){
  const fired = new Set();
  window.addEventListener('scroll', ()=>{
    const el = document.documentElement;
    const pct = Math.round((el.scrollTop + el.clientHeight) / el.scrollHeight * 100);
    [50, 100].forEach(d=>{
      if(pct >= d && !fired.has(d)){
        fired.add(d);
        _gaEvent('scroll_depth', {article_id: PAGE, depth: d});
      }
    });
  }, {passive: true});
}

function trackRelatedArticleClicks(){
  document.querySelectorAll('.sq-card, .sq-side-link, .sq-related-card').forEach(a=>{
    a.addEventListener('click', ()=> _gaEvent('related_article_click', {from: PAGE, to: a.getAttribute('href')}));
  });
}

function trackAppCtaClicks(){
  document.querySelectorAll('a[href^="app.html"]').forEach(a=>{
    a.addEventListener('click', ()=> _gaEvent('app_cta_click', {
      from: PAGE,
      placement: a.className || 'article-link',
      to: a.getAttribute('href')
    }));
  });
  document.querySelectorAll('a[href^="app-guide.html"]').forEach(a=>{
    a.addEventListener('click', ()=> _gaEvent('app_guide_click', {
      from: PAGE,
      placement: a.className || 'article-link',
      to: a.getAttribute('href')
    }));
  });
}

function trackPageView(){
  if(!PAGE) return;
  fetch(`${_SB_URL}/rest/v1/rpc/increment_view`,{
    method:'POST',
    headers:{'apikey':_SB_ANON,'Authorization':'Bearer '+_SB_ANON,'Content-Type':'application/json'},
    body:JSON.stringify({p_article_id:PAGE})
  }).catch(()=>{});
}

/* FAQの既存マークアップには、.faq-q/.faq-a と h3/.faq-answer の2系統がある。
   本文とFAQPageの構造化データを維持したまま、画面上の操作だけを共通化する。 */
function enhanceFAQAccordions(){
  const groups = new Map();
  Array.from(document.querySelectorAll('.faq-item')).forEach(item => {
    const root = item.closest('section#faq, section.faq, section.faq-section, .faq-section')
      || item.closest('[itemtype="https://schema.org/FAQPage"]')
      || item.parentElement;
    if(!root) return;
    if(!groups.has(root)) groups.set(root, []);
    groups.get(root).push(item);
  });

  Array.from(groups.entries()).forEach(([root, items], rootIndex) => {

    const closeOthers = active => {
      items.forEach(item => {
        if(item === active) return;
        if(item.matches('details')) item.open = false;
        else {
          item.classList.remove('is-open');
          const answer = item.querySelector('.sq-faq-answer');
          const button = item.querySelector('.sq-faq-question');
          if(answer) answer.hidden = true;
          if(button) button.setAttribute('aria-expanded', 'false');
        }
      });
    };

    items.forEach((item, itemIndex) => {
      if(item.dataset.sqFaqReady) return;
      item.dataset.sqFaqReady = 'true';
      item.classList.add('sq-faq-item');

      if(item.matches('details')){
        const summary = item.querySelector(':scope > summary');
        const answer = item.querySelector(':scope > .faq-answer, :scope > .faq-a, :scope > [itemprop="acceptedAnswer"]');
        if(!summary || !answer) return;
        summary.classList.add('sq-faq-question');
        answer.classList.add('sq-faq-answer');
        item.open = itemIndex === 0;
        summary.setAttribute('aria-expanded', item.open ? 'true' : 'false');
        // The initial open also queues a toggle. Only count an opening requested via the summary.
        let openingRequested = false;
        summary.addEventListener('click', event => {
          openingRequested = !event.defaultPrevented && !item.open;
        });
        item.addEventListener('toggle', () => {
          summary.setAttribute('aria-expanded', item.open ? 'true' : 'false');
          if(item.open){
            closeOthers(item);
            if(openingRequested) _gaEvent('faq_open', {article_id: PAGE, question: summary.textContent.trim()});
          }
          openingRequested = false;
        });
        return;
      }

      const question = item.querySelector(':scope > .faq-q, :scope > h3, :scope > [itemprop="name"]');
      const answer = item.querySelector(':scope > .faq-answer, :scope > .faq-a, :scope > [itemprop="acceptedAnswer"]')
        || Array.from(item.children).find(child => child.tagName === 'P');
      if(!question || !answer) return;

      const button = document.createElement('button');
      const answerId = `sq-faq-answer-${rootIndex}-${itemIndex}`;
      button.type = 'button';
      button.className = 'sq-faq-question';
      button.innerHTML = question.innerHTML;
      if(question.hasAttribute('itemprop')) button.setAttribute('itemprop', question.getAttribute('itemprop'));
      button.setAttribute('aria-controls', answerId);
      button.setAttribute('aria-expanded', itemIndex === 0 ? 'true' : 'false');
      question.replaceWith(button);

      answer.classList.add('sq-faq-answer');
      answer.id = answerId;
      answer.setAttribute('role', 'region');
      answer.setAttribute('aria-label', '回答');
      answer.hidden = itemIndex !== 0;
      item.classList.toggle('is-open', itemIndex === 0);

      button.addEventListener('click', () => {
        const willOpen = answer.hidden;
        closeOthers(item);
        answer.hidden = !willOpen;
        item.classList.toggle('is-open', willOpen);
        button.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
        if(willOpen) _gaEvent('faq_open', {article_id: PAGE, question: button.textContent.trim()});
      });
    });
  });
}

document.addEventListener('DOMContentLoaded', async function(){
  // Keep the article's private feedback entry independent of analytics and authentication.
  const feedbackStyle = document.createElement('link');
  feedbackStyle.rel = 'stylesheet';
  feedbackStyle.href = 'article-feedback.css?v=20261107';
  document.head.appendChild(feedbackStyle);
  const feedbackScript = document.createElement('script');
  feedbackScript.src = 'article-feedback.js?v=20261107';
  document.head.appendChild(feedbackScript);
  injectGA();
  injectStyles();
  injectArticleInteractionSystem();
  bindArticleTouchFeedback();
  buildThemeToggle();
  if(IS_SEARCH_PAGE){
    buildSearchResultsPage();
    return;
  }
  trackPageView();
  buildReadProgress();
  buildSearchModal();
  injectBreadcrumbLD();
  enhanceFAQAccordions();
  const layout = buildLayout();
  buildTOC(layout.right);
  enhanceArticleDisclosures();
  enhanceRelatedCards();
  buildBoki2Sidebar(layout.right);
  buildBoki3Sidebar(layout.right);
  buildShihoshoSidebar(layout.right);
  buildBoki1Sidebar(layout.right);
  buildMiscGuideSidebar(layout.right);
  buildCatBadge();
  buildArticleDialogue();
  buildArticleReflection();
  buildHubReturn();
  buildOriginalityNote();
  buildArticleStoryVisual();
  buildLearningDiagnostic();
  buildSidebarCTA(layout.right);
  await Promise.all([loadLatestFromSitemap(), loadPopularArticles()]);
  buildLeftSidebar(layout.left);
  injectAdDisclosure();
  buildAuthorBox();
  buildArticleHeroVisual();
  insertMidCTA();
  buildPrevNextNav();
  buildReadButton();
  buildShareButtons();
  buildWidgets();
  wrapWideTables();
  window.addEventListener('resize', wrapWideTables, {passive:true});
  trackScrollDepth();
  trackRelatedArticleClicks();
  trackAppCtaClicks();
  await _initSB();
  await buildReactionWidget();
  await buildCommentWidget();
});

/* 表示実績のある記事へ、記事固有の判断メモを追加する。 */
Object.assign(ORIGINALITY_NOTES, {
  'kenchiku.html': {
    title: '二級建築士は「学科」と「製図」を別の試験として設計する',
    lead: 'このページでは、勉強時間の大きさだけで不安を煽らず、学科と製図を別の作業として分けます。知識を覚える時間と、条件を読み図面へ変換する時間は、同じチェック欄で管理しない方が現在地を見誤りにくいという編集判断です。',
    points: [
      '学科は科目別の正答率、製図は完成時間と失格条件の確認を別々に記録する。',
      '法規は条文を覚えた量ではなく、法令集で目的の条文へ到達する時間を測る。',
      '製図練習では美しさより先に、要求室・面積・動線を満たして時間内に完成するかを確認する。'
    ]
  },
  'boki-zero-02.html': {
    title: '簿記の価値を「資格」から「数字を読む行動」へ変換する',
    lead: 'ゼロからの簿記シリーズでは、簿記を経理職だけの技能として閉じません。学習した内容を、仕事の数字や企業ニュースを読む場面へどう移すかまでを1つの到達点にします。',
    points: [
      '売上・原価・利益の3つを見たら、利益率と現金の動きに追加の疑問を1つ書く。',
      '「役立つ」と感じた場面を抽象的な感想で終わらせず、読めるようになった数字を具体的に残す。',
      '第3回以降は用語の暗記だけでなく、取引が仕訳と財務諸表へ流れる順番を説明できるかで復習する。'
    ]
  },
  'boki1-kawase-yoyaku-furiate-vs-dokuritsu.html': {
  "title": "為替予約は、時期・対象・方法をそろえて比較する",
  "lead": "予約の前後関係と決算・期首・決済を分け、対象債務と予約の増減を別欄で追うのが編集部の確認手順です。振当処理でも期間配分が残る条件と、2級で省略する範囲を区別します。",
  "points": [
    "取引日・予約日・決算日・決済日を並べ、対象と会計処理の指定を書く。",
    "直々差額・直先差額と、期首の洗替または残高の引継ぎを確認する。",
    "各期の損益を合計し、最終の円収支と当初計上額の差へ照合する。"
  ]
},
  'boki1-kigyoketsugo-vs-renketsu.html': {
  "title": "企業結合は、取引形態と個別・連結を組み合わせて読む",
  "lead": "取得日か翌期かだけで二分せず、株式取得か事業譲受か、個別決算か連結決算かを先に記録します。取得日にも連結修正があり、のれん等の処理はその後も続きます。",
  "points": [
    "取引形態・支配関係・個別または連結の指定を先に確認する。",
    "株式取得例では、個別の子会社株式と連結ののれんを別に書く。",
    "翌期は償却・子会社利益・過年度修正など、引き継ぐ項目を確認する。"
  ]
},
  'boki1-taishoku-kanbenho-vs-gensokuho.html': {
  "title": "退職給付は、支払元と3列の増減で確かめる",
  "lead": "簡便法にも給付・掛金を含む費用計算があります。原則法は債務・年金資産・引当金を別欄で追い、個別・連結と差異の費用処理の有無も確認します。",
  "points": [
    "簡便法か原則法か、個別か連結かを先に確定する。",
    "会社の直接払いと基金払いを区別し、掛金と費用を混ぜない。",
    "債務・年金資産・引当金の期首と期末を3列で照合する。"
  ]
},
  'boki2-cvp.html': {
  "title": "CVPは条件・単位・分母をそろえて検算する",
  "lead": "貢献利益率と単位貢献利益を分け、目標を満たす数量へ戻して検算するのが編集部の手順です。費用構造一定の範囲、整数制約、貢献利益が0以下の場合も確認します。",
  "points": [
    "求めるのは売上高・数量・割合のどれかを先に確認する。",
    "固定費・単価・単位変動費の前提と、分母が正かを確認する。",
    "数量を利益式へ戻し、目標の達成と端数処理を確かめる。"
  ]
},
  'itp-vs-fe.html': {
    title: 'IT資格の比較は、難易度ではなく学習の転換点で決める',
    lead: 'ITパスポートと基本情報を単純な上下関係で並べず、どこで学習方法が変わるかを比較します。知識問題の復習からアルゴリズム・擬似言語へ移れる生活環境があるかを、資格名より先に確認する編集判断です。',
    points: [
      '今の目的を「ITの共通知識」か「開発・技術職への準備」かのどちらかに仮置きする。',
      '基本情報を選ぶ場合は、アルゴリズムを読む時間を週に確保できるか先に試す。',
      '2週間だけ過去問と教材を触り、用語学習と手を動かす学習のどちらを継続できるかで最終判断する。'
    ]
  },
  'fe-vs-ap.html': {
    title: 'FEとAPは、資格の格ではなく仕事との接続で選ぶ',
    lead: '基本情報と応用情報の比較で、上位資格を一律にすすめないのがこの記事の立場です。受験できる日、科目Bの解き方、応募先の条件を見比べてから、受験順を決めます。',
    points: [
      'まず求人票や業務内容から、開発・運用・企画のどこへ進みたいかを書き出す。',
      'FEはアルゴリズム、APは記述式の説明というように、苦手の種類を問題演習で確かめる。',
      '試験の休止期間と科目ごとの実施日を手帳に書き込む。'
    ]
  },
  'eiken.html': {
    title: '英検2級の標準ルートは、3か月の実行計画として使う',
    lead: 'このページは、英検2級を初めて計画する人が、3か月で一次・二次の全体像をつかむための入口です。詳しい要約・英作文対策を探している人は、別の攻略ガイドへ進むよう役割を分けています。',
    points: [
      '最初の1週間で語彙・読解・英作文・リスニングを試し、最も大きい失点要因を1つ決める。',
      '一次対策だけに偏らず、面接で使う音読を週の早い段階から少量入れる。',
      '受験日から逆算し、3か月で間に合わない場合は期間を延ばすか、次回受験へ回す判断をする。'
    ]
  },
  'eiken2.html': {
    title: '英検2級攻略ガイドは、高校生・大学受験生の6か月設計に絞る',
    lead: '英検2級の記事が重複しないよう、このページは高校生・大学受験生向けに、要約・英作文・面接を学校生活と並行して積み上げる設計へ絞ります。標準的な3か月の全体像は英検2級の入口記事で確認してください。',
    points: [
      '学校の定期試験・入試日程を先に置き、英検だけで週の計画を埋めない。',
      '要約と英作文は模範解答を写して終わらせず、制限時間内に自分の答案を作って比較する。',
      '面接練習は直前にまとめず、音読・録音・言い直しを小さく繰り返して記録する。'
    ]
  },
  'dokugaku-shikaku.html': {
    title: '資格ランキングの順位より、自分の採点表を残す',
    lead: 'ランキング記事の独自性は、人気順を並べることではなく、独学で続けられる条件を比較できることにあります。Study Questでは、教材の入手性、質問・採点の手段、学習時間、資格取得後の用途を分けて見ます。',
    points: [
      '候補を見つけたら、公式試験案内で受験条件・費用・試験形式を確認する。',
      '「独学向き」を、教材があるかだけでなく、答案を自分で検証できるかで判断する。',
      'ランキングの順位をそのまま信じず、半年後に使いたい場面と週の学習時間で自分用に並べ替える。'
    ]
  }
});
})();
