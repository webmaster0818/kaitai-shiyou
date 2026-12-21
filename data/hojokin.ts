// 自治体の解体（除却）補助制度。すべて各自治体の公式ページ（と、そこから開ける公式PDF）で確認した内容。
// 初回確認 2026-12-04、全20制度を 2026-12-21 に再確認（変更点は HOJOKIN_CHANGES）。
// 値は公式の表記どおり。公式に記載がない項目は「記載なし」と書き、推測で埋めない。
// type: 空き家 = 空き家・老朽危険家屋の除却を対象とする制度 / 耐震 = 耐震性が不足する住宅の除却（空き家に限らない） / 地区限定 = 特定の地区だけが対象
export const HOJOKIN_CHECKED = '2026-12-21'
export const HOJOKIN_FIRST_CHECKED = '2026-12-04'

export type Hojokin = {
  pref: string
  city: string
  name: string
  type: '空き家' | '耐震' | '地区限定' | '都の事業'
  amount: string
  conditions: string[]
  contractor: string // 施工業者の条件（公式の記載）
  period: string // 令和8年度の受付期間・状況
  url: string
  pdf?: { title: string; url: string }
  updated?: string // ページに表示されている更新日
}

export const PREFS = ['東京都', '神奈川県', '埼玉県', '千葉県', '北海道', '大阪府', '愛知県', '福岡県', '兵庫県', '静岡県'] as const

export const hojokin: Hojokin[] = [
  // ── 東京都
  {
    pref: '東京都', city: '東京都（都の事業）', name: '東京都空き家家財整理・解体促進事業', type: '都の事業',
    amount: '解体費用（税抜）の2分の1、限度10万円',
    conditions: ['東京都空き家ワンストップ相談窓口に相談した空き家の所有者が対象'],
    contractor: '記載なし', period: '記載なし',
    url: 'https://www.juutakuseisaku.metro.tokyo.lg.jp/akiya/hojo/kaitai_seiri',
  },
  {
    pref: '東京都', city: '荒川区', name: '荒川区老朽空家除却助成事業（危険な古い空き家の解体費助成）', type: '空き家',
    amount: '解体費用の実支出額（石綿含有分析調査費・消費税相当額を除く）、1棟100万円が上限。区が不良住宅と判定した場合は延べ面積1㎡あたり26,000円（延べ面積500㎡まで）が上限。管理不全空家等・特定空家等は助成額が異なる',
    conditions: ['昭和56年5月31日以前の建築', '1年以上使用されていない', '住民税・国民健康保険料の滞納がない', '内定の決定より前に着工すると対象外'],
    contractor: '記載なし', period: '期間の記載なし（予算の範囲内）。2026年11月1日に要綱を改正',
    url: 'https://www.city.arakawa.tokyo.jp/a041/seikatsu/sumai/rokyuakiya_jyosei.html',
    pdf: { title: '荒川区老朽空家除却助成事業要綱（令和8年10月28日改正）', url: 'https://www.city.arakawa.tokyo.jp/documents/2582/r81028akiyayoukou.pdf' },
    updated: '2026-11-01',
  },
  {
    pref: '東京都', city: '八王子市', name: '八王子市未耐震空き家除却支援補助金', type: '空き家',
    amount: '除却工事経費の3分の2以内。上限は相続から3年以内100万円／5年以内50万円／10年以内25万円',
    conditions: ['相続で取得した空き家', '昭和56年5月31日以前の住宅で耐震性が不足すると判定されたもの', '市税の滞納がない', '交付決定の前に契約していない'],
    contractor: '記載なし', period: '令和8年度の受付は終了（3区分とも「受付終了」の表示）',
    url: 'https://www.city.hachioji.tokyo.jp/kurashi/life/003/001/akiya/p029655.html',
    updated: '2026-09-16',
  },
  {
    pref: '東京都', city: '足立区', name: '木造住宅の耐震助成（除却工事）', type: '耐震',
    amount: '戸建住宅は除却工事費用の9割、上限150万円',
    conditions: ['昭和56年5月以前の木造', '区の助成を受けた耐震診断が必要', '工事契約の前に申請'],
    contractor: '記載なし', period: '記載なし（金額は「令和８年度まで１年間延長」と記載）',
    url: 'https://www.city.adachi.tokyo.jp/k-bousai/machi/taishinka/sokushin-taishin.html',
    updated: '2026-11-20',
  },
  // ── 神奈川県
  {
    pref: '神奈川県', city: '横浜市', name: '横浜市住宅除却補助事業', type: '耐震',
    amount: '次のうち最も低い額：上限額（旧耐震50万円／新耐震は一般世帯20万円・非課税世帯40万円）、21,800円×延床面積×1/3、補助対象工事費',
    conditions: ['平成12年5月末以前に着工し、耐震性が低いと判断された建物', '所有者（法人を除く）', '不燃化推進地区は対象外', '交付決定前の契約・着手は不可'],
    contractor: '市内に本社があり、建設リサイクル法の解体工事業登録、または土木・建築・解体工事業の建設業許可を受けた業者。見積金額が100万円以上の場合は2者以上の見積書が必要', period: '令和8年4月1日〜12月28日（予算の都合で早く締め切る可能性あり）。工事は2月末までに完了',
    url: 'https://www.city.yokohama.lg.jp/business/bunyabetsu/kenchiku/bosai/taishin/hojokinshienseido/mokutai/jyuutakujyokyaku.html',
    updated: '2026-04-02',
  },
  {
    pref: '神奈川県', city: '川崎市', name: '住宅等不燃化推進事業（老朽建築物除却工事）', type: '地区限定',
    amount: '工事請負契約額と延べ面積×20,000円の低い方に3分の2を掛けた額、上限100万円',
    conditions: ['不燃化重点対策地区（小田周辺・幸町周辺）だけが対象', '旧耐震、または耐用年数を過ぎた2階建以下・500㎡以内の木造・鉄骨造', '令和8年4月1日から個人のみ', '着工前に補助対象確認申請'],
    contractor: '記載なし', period: '記載なし',
    url: 'https://www.city.kawasaki.jp/500/page/0000018063.html',
    updated: '2026-11-12',
  },
  {
    pref: '神奈川県', city: '相模原市', name: '危険な老朽空き家等除却費補助金', type: '空き家',
    amount: '次のうち最も低い額：補助対象経費×1/2、床面積×標準除却費（木造36,000円・非木造51,000円）、上限50万円（世帯全員が非課税なら80万円）',
    conditions: ['平成12年5月31日以前に確認済証を取得した戸建て', '1年以上居住なし', '不良度評点100点以上、または接道していない', '個人のみ・世帯に市税の滞納がない', '交付決定前の契約は不可'],
    contractor: '建設業許可または解体工事業登録のある業者', period: '事前調査は10月末まで、交付申請は11月末まで（予算に達し次第終了）。確認日の時点で、令和8年度の交付申請の期限は過ぎています',
    url: 'https://www.city.sagamihara.kanagawa.jp/kurashi/1026489/sumai/1026511/1035079.html',
    updated: '2026-06-10',
  },
  // ── 埼玉県
  {
    pref: '埼玉県', city: '川口市', name: '川口市空家除却補助金', type: '空き家',
    amount: '補助対象工事費の5分の4と、床面積1㎡につき2万5千円の低い額。上限100万円',
    conditions: ['1年以上居住・使用なし', '不良住宅と判定され、かつ接道がなく建替えできない（または隣地所有者が取得・一体利用）', '地方税の完納'],
    contractor: '市内に本社がある事業者（交付決定後に着工）', period: '事前診断は令和8年7月1日〜10月30日、交付申請は7月1日〜11月13日。令和8年度の受付は終了',
    url: 'https://www.city.kawaguchi.lg.jp/soshiki/01130/040/akiyatoutaisaku/27633.html',
    updated: '2026-11-02',
  },
  // ── 千葉県
  {
    pref: '千葉県', city: '千葉市', name: '住宅の除却費補助制度', type: '耐震',
    amount: '工事費の23％、20万円が限度（密集住宅市街地は30万円）',
    conditions: ['昭和56年5月31日以前の住宅', '評点0.7未満などの耐震判定', '申請者の所有・市税の滞納がない'],
    contractor: '市内に本店・支店・営業所があり、建設業許可または解体工事業登録のある者', period: '令和8年5月1日〜8月31日。令和8年度の受付は終了',
    url: 'https://www.city.chiba.jp/toshi/kenchiku/shido/jutaku_jokyaku.html',
    updated: '2026-09-02',
  },
  {
    pref: '千葉県', city: '船橋市', name: '木造住宅除却助成事業', type: '耐震',
    amount: '除却工事費の23％（上限30万円）',
    conditions: ['昭和56年5月以前の平屋・2階建て木造', '耐震診断調査票で倒壊の危険あり、または評点1.0未満', '所有者（法人を除く）・市税の滞納がない', '契約の前に交付決定が必要'],
    contractor: '建設業許可または解体工事業登録のある施工者', period: '令和8年度の受付は終了（令和9年度分は4月上旬頃に告知予定）',
    url: 'https://www.city.funabashi.lg.jp/machi/juutaku/006/p010090.html',
    updated: '2026-12-01',
  },
  // ── 北海道
  {
    pref: '北海道', city: '札幌市', name: '札幌市危険空家等除却補助制度', type: '空き家',
    amount: '通常型は次のうち低い額：除却工事費×1/3、標準除却費×延べ面積×8/10、50万円',
    conditions: ['事前確認で危険空家等と判定', '原則1年以上使用なし', '個人のみ・市税の滞納がない', '交付決定前の契約は不可'],
    contractor: '土木・建築・解体工事業の許可、または北海道知事の解体工事業登録を受けた業者', period: '令和8年5月15日〜9月30日（事前確認の依頼は9月16日まで。予算に達し次第終了）。確認日の時点で、令和8年度の申請期間は過ぎています',
    url: 'https://www.city.sapporo.jp/s105/102150.html',
    updated: '2026-09-04',
  },
  {
    pref: '北海道', city: '旭川市', name: '旭川市不良空き家住宅等除却費補助金', type: '空き家',
    amount: '次のうち低い額：除却工事費×1/3以内、標準除却費×8/10×1/2以内（木造14,400円/㎡）、30万円',
    conditions: ['市街化区域内の不良空き家', '個人のみ・市税の滞納がない', '交付決定前の契約・着手は不可'],
    contractor: '市内に営業所があり、許可または北海道知事の解体工事業登録を受けた施工者', period: '令和8年度は「申込を締め切りました」と表示（受付期間は4月20日〜5月29日、予算に満たない場合の延長は最長11月27日まで）',
    url: 'https://www.city.asahikawa.hokkaido.jp/kurashi/401/ju01/ju002/d053128.html',
    updated: '2026-04-15',
  },
  // ── 大阪府
  {
    pref: '大阪府', city: '大阪市', name: '民間戸建住宅等の耐震診断・改修等補助制度（解体工事〔耐震除却工事〕）', type: '耐震',
    amount: '3分の1、1戸あたり70万円／1棟あたり140万円が限度（別途、床面積による上限あり）',
    conditions: ['平成12年5月31日以前に建築された住宅', '耐震診断で耐震性が不足', '市民税・固定資産税・都市計画税を滞納していない'],
    contractor: '記載なし', period: '申請締切は12月28日（予算額に達した場合は受付を停止・終了することあり）。耐震改修工事の補助は受付終了と表示されていますが、耐震除却工事の締切は12月28日のままです',
    url: 'https://www.city.osaka.lg.jp/toshiseibi/page/0000370839.html',
    pdf: { title: '大阪市 耐震除却の手引き（令和8年度）', url: 'https://www.city.osaka.lg.jp/toshiseibi/cmsfiles/contents/0000370/370839/R8_tebiki_jyokyaku.pdf' },
    updated: '2026-12-16',
  },
  {
    pref: '大阪府', city: '堺市', name: '耐震性能不足木造住宅除却補助', type: '耐震',
    amount: '次のうち低い額：60万円/戸（120万円/棟）、除却費用の1/3、39,900円×延床面積×1/3 または 51,200円×延床面積×1/3',
    conditions: ['昭和56年5月31日以前に着工した木造住宅', '耐震診断で「倒壊する可能性がある」または「高い」と判定', '住宅1棟全てを解体', '市税を滞納していない'],
    contractor: '記載なし', period: '令和9年1月29日まで（予算の執行状況により期限前に終了する場合あり）。耐震改修工事の補助は予算額に達して受付終了、木造住宅除却の補助は引き続き受付と表示',
    url: 'https://www.city.sakai.lg.jp/kurashi/jutaku/kenchiku/anzen/taishinkaishu/26taisinkaisyuu.html',
    updated: '2026-11-18',
  },
  // ── 愛知県
  {
    pref: '愛知県', city: '名古屋市', name: '名古屋市老朽危険空家等除却費補助金', type: '空き家',
    amount: '評価75点以上は工事費の3分の1（最大40万円）、125点以上は3分の2（最大80万円）',
    conditions: ['市が特定空家等と判断し、老朽危険空家等の評価で75点以上', '法人・不動産業を営む方は対象外', '市税の滞納がない', '交付決定前に着手した工事は対象外'],
    contractor: '解体事業者等に請け負わせるものに限る', period: '期間の記載なし。先着順で、予算額に達し次第終了',
    url: 'https://www.city.nagoya.jp/bousai/anzen/1034530/1014550/1034531/1014557.html',
    pdf: { title: '名古屋市 老朽危険空家等除却費補助金チラシ（令和8年度）', url: 'https://www.city.nagoya.jp/_res/projects/default_project/_page_/001/014/557/r8jokyakuchirashi.pdf' },
    updated: '2026-08-19',
  },
  // ── 福岡県
  {
    pref: '福岡県', city: '北九州市', name: '老朽空き家等除却促進事業', type: '空き家',
    amount: '契約額と市の基準額（面積基準単価×延床面積）のいずれか低い額の3分の1以内、上限1棟30万円',
    conditions: ['昭和56年5月以前に建築された老朽空き家で、市場流通が困難と判定され、一定の危険度がある', '着工前に判定依頼申出書の提出が必要', '市税の滞納がない（納税証明書）', '交付決定前の着手は対象外'],
    contractor: '建設業許可（解体工事業）または建設リサイクル法の登録を受けた業者（要領）', period: '令和8年4月20日から。判定依頼申出書は12月21日（確認日当日）、交付申請書は12月28日が締切（予算枠に到達した時点で終了）',
    url: 'https://www.city.kitakyushu.lg.jp/contents/07200004.html',
    pdf: { title: '北九州市 老朽空き家等除却促進事業 要領', url: 'https://www.city.kitakyushu.lg.jp/files/001141584.pdf' },
    updated: '2026-06-10',
  },
  {
    pref: '福岡県', city: '福岡市', name: '福岡市木造戸建住宅耐震建替費等補助事業（除却工事）', type: '耐震',
    amount: '除却のみは除却工事に要する経費の23％、上限30万円。既存住宅の延べ床面積×39,900円の23％以内も上限',
    conditions: ['昭和56年5月31日以前の2階建て以下の木造戸建', '耐震診断で「倒壊する可能性が高い」', '除却のみの場合は、居住住宅、相続空き家（期限あり）、新築のための空き家購入に限る', '契約は交付決定の後'],
    contractor: '記載なし', period: '契約・着工のおおむね1か月前までに申請（予算に限りあり）。完了報告は申請年度の1月末まで',
    url: 'https://www.city.fukuoka.lg.jp/jutaku-toshi/bid_safe/life/1656.html',
    updated: '2026-10-07',
  },
  // ── 兵庫県
  {
    pref: '兵庫県', city: '神戸市', name: '老朽空家等解体補助制度', type: '空き家',
    amount: '床面積に応じた定額（30㎡未満20万円〜80㎡以上60万円）。補助対象事業費が上限',
    conditions: ['1986年（昭和61年）12月31日以前に建てられた、腐朽・破損のある空き家', '個人・法人とも対象', '附属建物・門塀なども全て解体', '申請前に契約・着手していると対象外'],
    contractor: '建設業法の許可、または建設リサイクル法にもとづく兵庫県知事の登録を受けた業者（手引き）', period: '2026年3月2日〜2027年1月12日（先着順）。2026年12月1日時点で予算上限額の88%に到達',
    url: 'https://www.city.kobe.lg.jp/a92551/business/todokede/jutakutoshikyoku/building/work/roukyuakiyahojo.html',
    pdf: { title: '神戸市 老朽空家等解体補助 手引き（令和8年度）', url: 'https://www.city.kobe.lg.jp/documents/25370/r8_9rokyutebiki.pdf' },
    updated: '2026-12-01',
  },
  // ── 静岡県
  {
    pref: '静岡県', city: '静岡市', name: '空き家建替え促進事業補助金（令和8・9年度限定）', type: '空き家',
    amount: '母屋部分の解体費用の2分の1以内、上限100万円',
    conditions: ['1年以上居住・使用されていない一戸建て住宅', '耐震診断で「倒壊のおそれがある」（木造の自己診断なら評点7点以下）', '市税の滞納がない・法人所有は対象外', '申請は必ず工事着手前'],
    contractor: '解体工事業に係る建設業許可を受けた者、または解体工事業登録がある者', period: '受付は12月中旬までの予定（予算の残額が少ないと掲載）。令和9年度も実施予定で、4月からの受付開始を予定',
    url: 'https://www.city.shizuoka.lg.jp/s7345/s013027.html',
    updated: '2026-12-02',
  },
  {
    pref: '静岡県', city: '浜松市', name: '浜松市空家等除却促進事業費補助金（浜松市空き家解体補助金）', type: '空き家',
    amount: '解体費用の3分の1、最大50万円',
    conditions: ['全日本不動産協会静岡県本部により取引（売却）不可能と判断される物件', '昭和56年5月31日以前に建築済みまたは建築確認済み', '令和4年12月31日以前に相続・遺贈が発生し、相続人名義で登記', '申請日から過去1年間空き家・浜松市税を完納'],
    contractor: '許可通知書または登録通知書の写しを提出（手引き）', period: '事前相談は令和8年4月20日〜12月25日必着（先着順・定員20名）',
    url: 'https://www.city.hamamatsu.shizuoka.jp/simink/akiya/akiyahozixyo.html',
    pdf: { title: '浜松市 空き家解体補助金 申請の手引き（令和8年度）', url: 'https://www.city.hamamatsu.shizuoka.jp/documents/88466/r8sinseitebiki.pdf' },
    updated: '2026-04-01',
  },
]

// 2026-12-21 の再確認で内容を更新した制度（前回 2026-12-04 との差分）
export const HOJOKIN_CHANGES: { city: string; before: string; after: string }[] = [
  { city: '荒川区', before: '不良住宅の場合は1㎡あたり26,000円で「算定することも可能」', after: '1㎡あたり26,000円（延べ面積500㎡まで）が「上限」と表記を公式どおりに修正。管理不全空家等・特定空家等は助成額が異なる旨を追加' },
  { city: '横浜市', before: '業者の条件は「市内に本社があり、許可を持つ業者」', after: '解体工事業登録も対象であることと、見積金額100万円以上は2者以上の見積書が必要なことを追加。工事は2月末までに完了' },
  { city: '相模原市', before: '事前調査10月末・交付申請11月末まで', after: '確認日の時点で令和8年度の交付申請の期限が過ぎていることを追記' },
  { city: '札幌市', before: '令和8年5月15日〜9月30日', after: '事前確認の依頼は9月16日までであることと、申請期間が過ぎていることを追記' },
  { city: '旭川市', before: '4月20日〜5月29日（最長11月27日まで延長）', after: '公式ページに「申込を締め切りました」と表示' },
  { city: '大阪市', before: '申請締切は12月28日（ページ更新 2026年9月1日）', after: '2026年12月16日にページ更新。耐震改修工事は受付終了、耐震除却工事の締切は12月28日のまま' },
  { city: '堺市', before: '令和9年1月29日まで', after: '耐震改修工事は予算到達で受付終了、木造住宅除却は引き続き受付と表示されていることを追記' },
  { city: '北九州市', before: '公式URL …/ken-to/07200004.html', after: '…/contents/07200004.html に転送されるため新URLに変更。判定依頼申出書の締切（12月21日）は確認日当日' },
  { city: '福岡市', before: '除却工事費の23％、上限30万円', after: '延べ床面積×39,900円の23％以内も上限であることと、完了報告は1月末までであることを追加' },
  { city: '静岡市', before: '受付は12月中旬までの予定', after: '令和9年度も実施予定で、4月から受付開始予定と掲載されていることを追加' },
]

// 空き家の除却に特化した補助が公式サイトで確認できなかった主な都市（公式ページの記載にもとづく）
export const noDedicated: { city: string; note: string; url: string }[] = [
  { city: 'さいたま市', note: '空き家を除却するだけの補助は公式サイトで確認できませんでした。令和7年3月の空き家等対策協議会の議事録に「現在、市としては独自の制度を設けていない」との記載があります。耐震補強等助成事業の建替え（30万円／棟）は、令和8年度の受付を終了しています。', url: 'https://www.city.saitama.lg.jp/006/008/002/012/004/011/p112802_d/fil/R72gijiroku.pdf' },
  { city: '大阪市', note: '市の補助制度案内（2026年10月）では、解体への支援は耐震除却（表に掲載）と、地区を限った狭あい道路沿道老朽住宅除却促進制度だけが掲載されています。', url: 'https://www.city.osaka.lg.jp/toshikeikaku/cmsfiles/contents/0000406/406807/20261001hojyoseidoannai.pdf' },
  { city: '堺市', note: '空き家施策一覧（2026年7月1日更新）では、除却への補助は耐震除却（表に掲載）と、密集市街地（新湊地区）を対象とする制度だけが掲載されています。', url: 'https://www.city.sakai.lg.jp/kurashi/jutaku/jutaku/akiya_rikatsuyou/package.html' },
  { city: '福岡市', note: '空き家のページには活用（改修）の補助と譲渡所得の3,000万円特別控除だけが掲載されており、除却は耐震建替費等補助（表に掲載）の中で扱われています。', url: 'https://www.city.fukuoka.lg.jp/jutaku-toshi/jigyochosei/life/top_2.html' },
]

// 都道府県の役割（公式ページの記載）
export const prefNotes: { pref: string; note: string; url: string }[] = [
  { pref: '東京都', note: '東京都住宅政策本部の空き家ポータルに、区市町村の支援制度の一覧（PDF）が掲載されています。一覧のファイルは2025年9月版のため、最新の内容は各区市町村のページで確かめる必要があります。', url: 'https://www.juutakuseisaku.metro.tokyo.lg.jp/akiya/hojo/kushichoson_jyokyo' },
  { pref: '福岡県', note: '県の空き家対策のページ（2026年12月1日更新）に、除却タイプの補助を行う市町村（北九州市・大牟田市・久留米市・直方市など）が掲載されています。', url: 'https://www.pref.fukuoka.lg.jp/contents/akiyataisaku.html' },
  { pref: '兵庫県', note: '県は所有者に直接補助するのではなく、危険な空き家の解体に補助を行う市町を支援しています（県のページ、2026年10月22日更新）。', url: 'https://web.pref.hyogo.lg.jp/ks26/ju-so-kei/akiyataisaku.html' },
]
