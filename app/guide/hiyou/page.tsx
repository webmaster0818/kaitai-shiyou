import type { Metadata } from 'next'
import Link from 'next/link'
import Breadcrumbs from '@/components/Breadcrumbs'
import ArticleToc from '@/components/ArticleToc'
import { SourceBlock } from '@/components/SourceBlock'
import Cite from '@/components/Cite'
import Lead from '@/components/Lead'
import Faq from '@/components/Faq'
import EstimateCta from '@/components/EstimateCta'

// 解体費用の目安。公的機関が公表している数字だけを使う（民間各社の相場・坪単価は載せない）。2026-12-04 確認。
// 国・自治体が公表する「解体費用の平均・相場」は見つからなかった（国交省の空き家所有者実態調査にも解体費用の金額はない）。
// 掲載する数字：国の標準除却費（補助金の算定の上限単価）、各自治体が補助金の算定に使う1㎡あたりの単価、国交省調査の割合。
const CHECKED = '2026-12-04'
const SHIMANE = 'https://www1.pref.shimane.lg.jp/kenchikujuutaku/yoko_yoryo.data/hyoujunkensetsuhiR8.pdf'
const MLIT_R7 = 'https://www.mlit.go.jp/jutakukentiku/house/content/001984775.pdf'
const TOKYO_YOKO = 'https://www.juutakuseisaku.metro.tokyo.lg.jp/documents/d/juutakuseisaku/akiyarikatuyoutoukusityosonnjiennjigyouhojyokinnkoufuyoukour5_20251205'
const MLIT_SURVEY = 'https://www.mlit.go.jp/statistics/details/content/001907485.pdf'
const RECYCLE = 'https://laws.e-gov.go.jp/law/412AC0000000104'
const RECYCLE_RULE = 'https://laws.e-gov.go.jp/law/414M60000800017'
const ISHI_CUSTOMER = 'https://www.ishiwata.mhlw.go.jp/customer/'
const ISHI_REFORM = 'https://www.ishiwata.mhlw.go.jp/business/reform-customer/'
const SAGAMIHARA = 'https://www.city.sagamihara.kanagawa.jp/kurashi/1026489/sumai/1026511/1035079.html'
const SAPPORO = 'https://www.city.sapporo.jp/s105/102150.html'
const ASAHIKAWA = 'https://www.city.asahikawa.hokkaido.jp/kurashi/401/ju01/ju002/d053128.html'
const YOKOHAMA = 'https://www.city.yokohama.lg.jp/business/bunyabetsu/kenchiku/bosai/taishin/hojokinshienseido/mokutai/jyuutakujyokyaku.html'
const SAKAI = 'https://www.city.sakai.lg.jp/kurashi/jutaku/kenchiku/anzen/taishinkaishu/26taisinkaisyuu.html'
const KAWAGUCHI = 'https://www.city.kawaguchi.lg.jp/soshiki/01130/040/akiyatoutaisaku/27633.html'
const ARAKAWA = 'https://www.city.arakawa.tokyo.jp/a041/seikatsu/sumai/rokyuakiya_jyosei.html'
const FUKUOKA = 'https://www.city.fukuoka.lg.jp/jutaku-toshi/bid_safe/life/1656.html'
const KAWASAKI = 'https://www.city.kawasaki.jp/500/page/0000018063.html'

export const metadata: Metadata = {
  title: '解体費用の目安と見積もりの見方（国の標準除却費・自治体の単価）',
  description: '家の解体費用について、国が補助金の計算に使う標準除却費（令和8年度：木造36,000円/㎡・非木造51,000円/㎡）、自治体が補助金の算定に使う1㎡あたりの単価の比較、費用が上がる条件、見積書・契約書で確かめる項目を、国・自治体の公式資料にもとづいてまとめています。',
}

const ext = { target: '_blank', rel: 'noopener noreferrer', className: 'underline' } as const

// 自治体が補助金の算定に使う1㎡あたりの単価（公式ページの記載どおり。いずれも市場価格ではない）
const unitRows: { city: string; unit: string; use: string; url: string }[] = [
  { city: '相模原市', unit: '木造36,000円・非木造51,000円', use: '床面積×標準除却費を、補助額を決める3つの額のうちの1つに使う', url: SAGAMIHARA },
  { city: '札幌市', unit: '標準除却費×8/10', use: '標準除却費×延べ面積×8/10を、補助額を決める3つの額のうちの1つに使う', url: SAPPORO },
  { city: '旭川市', unit: '木造14,400円', use: '標準除却費×8/10×1/2（木造14,400円/㎡）を、補助額を決める3つの額のうちの1つに使う', url: ASAHIKAWA },
  { city: '荒川区', unit: '26,000円（500㎡まで）', use: '区が不良住宅と判定した場合に、延べ面積×26,000円で算定できる', url: ARAKAWA },
  { city: '川口市', unit: '25,000円', use: '床面積×2万5千円と、工事費の5分の4の低い額（上限100万円）', url: KAWAGUCHI },
  { city: '堺市', unit: '39,900円 または 51,200円', use: '延床面積×単価×1/3を、補助額を決める額のうちの1つに使う', url: SAKAI },
  { city: '福岡市', unit: '39,900円', use: '延床面積×39,900円×23%以内（建替えの場合の上限）', url: FUKUOKA },
  { city: '横浜市', unit: '21,800円', use: '延床面積×21,800円×1/3を、補助額を決める3つの額のうちの1つに使う', url: YOKOHAMA },
  { city: '川崎市', unit: '20,000円', use: '延べ面積×20,000円と工事請負契約額の低い方に3分の2を掛ける（地区限定の制度）', url: KAWASAKI },
]

const faq: { q: string; a: string }[] = [
  { q: '解体費用の相場は、国や自治体が公表していますか。', a: '当サイトで国土交通省・総務省統計局・自治体の公表資料を確かめた範囲では、住宅の解体費用の平均や相場を公表している公的な資料は見つかりませんでした。国土交通省の令和6年空き家所有者実態調査にも、解体費用の金額を尋ねた集計はありません。費用は建物の構造・面積・立地・アスベストの有無などで変わるため、複数の業者から見積もりを取って比べる必要があります。' },
  { q: '国の標準除却費は、解体工事の値段の目安になりますか。', a: '標準除却費は、国が空き家対策の補助金の額を計算する際の基準として定めている単価です。補助の対象として数えられる工事費の上限として使われるもので、市場の平均価格を示すものではありません。' },
  { q: '見積書に石綿（アスベスト）の調査費用が入っていません。', a: '厚生労働省は、仮見積もりの段階で石綿調査費用が計上されていることを確認するよう案内しています。解体工事の前の事前調査は、建物の規模にかかわらず義務となっており、発注者はその費用を適正に負担することとされています。詳しくは「アスベストの事前調査」のページでご説明しています。' },
  { q: '解体費用を用意できない場合はどうすればよいですか。', a: '国土交通省の調査では、5年以内に取り壊す予定の世帯が除却費用を用意する方法として「補助金を利用して」が24.1％でした。お住まいの自治体の補助制度を、契約・着工の前に確かめてください。多くの制度は、交付決定の前に契約・着工すると対象外になります。' },
]

export default function Page() {
  return (
    <>
      <Breadcrumbs items={[{ href: '/guide/', label: '解体ガイド' }, { href: '/guide/hiyou/', label: '解体費用の目安' }]} />
      <h1>解体費用の目安と見積もりの見方</h1>

      <p className="mt-4">当サイトでは、家の解体費用について、国や自治体が公表している数字だけを使ってご説明しています。解体費用には公的な平均価格がないため、民間各社が独自に集計した相場や出典のない坪単価は掲載していません。代わりに、国が補助金の計算に使う単価と、各自治体が補助金の算定に使う単価を並べ、見積書で確かめる項目をまとめています。</p>

      <Lead title="解体費用について、公的な資料からわかること">
        <ol className="list-decimal pl-5 space-y-1">
          <li><strong>国や自治体が公表する解体費用の平均・相場はありません。</strong>実際の費用は見積もりで確かめます。</li>
          <li><strong>国の標準除却費（令和8年度）は、木造36,000円/㎡、非木造51,000円/㎡です。</strong>補助金の額を計算する際の上限の単価で、市場価格ではありません。令和7年度（木造33,000円・非木造47,000円）から引き上げられています。</li>
          <li><strong>見積書・契約書には、解体工事の費用と再資源化等の費用を分けて書くことが法律で決まっています</strong>（床面積80㎡以上の解体）。</li>
          <li><strong>アスベストの事前調査の費用は発注者が負担します。</strong>見積もりに調査費用が入っているかを確かめます。</li>
        </ol>
        <Cite links={[[SHIMANE, '国住備第768号（令和8年4月7日）島根県掲載'], [MLIT_R7, '国土交通省 令和7年度の標準建設費等'], [RECYCLE, '建設リサイクル法'], [ISHI_CUSTOMER, '厚生労働省 石綿総合情報ポータル']]} />
      </Lead>

      <ArticleToc>
      <h2>国の標準除却費（令和8年度）</h2>
      <p>国は、空き家の除却などに補助を行う際、補助金の額の算定の基準となる単価を毎年度定めています。令和8年度の通知（国土交通事務次官通知 国住備第768号、令和8年4月7日）では、不良住宅等の除却工事について、次の額を上限としています。</p>
      <div className="overflow-x-auto mt-3">
        <table className="w-full text-sm border border-neutral-200 bg-white">
          <thead className="bg-neutral-50"><tr>{['構造', '令和8年度', '令和7年度', '1坪（約3.3㎡）あたりに換算（令和8年度）'].map((h) => <th key={h} className="text-left p-3 font-medium border-b border-neutral-200">{h}</th>)}</tr></thead>
          <tbody>
            <tr className="border-t border-neutral-200"><td className="p-3 font-bold">木造</td><td className="p-3">36,000円/㎡</td><td className="p-3">33,000円/㎡</td><td className="p-3">約11.9万円</td></tr>
            <tr className="border-t border-neutral-200"><td className="p-3 font-bold">非木造</td><td className="p-3">51,000円/㎡</td><td className="p-3">47,000円/㎡</td><td className="p-3">約16.9万円</td></tr>
          </tbody>
        </table>
      </div>
      <Cite links={[[SHIMANE, '国住備第768号 第9 不良住宅等除却費(2)（島根県のページに掲載）'], [MLIT_R7, '国土交通省 令和7年度の通知']]} note="坪あたりの換算は当サイトで1坪＝3.30578㎡として計算" />
      <p className="mt-3">この単価は、国の補助金の額を計算するための「上限」です。工事費がこの単価×面積を超える場合は、超えた部分は補助の計算に入りません。東京都の区市町村向けの補助要綱も、標準除却費を「除却工事費」の上限として使い、「標準除却費を超える場合は標準除却費」と定めています。<strong>実際の解体工事がこの単価で行われることを示すものではありません。</strong></p>
      <Cite links={[[TOKYO_YOKO, '東京都 空き家利活用等区市町村支援事業補助金交付要綱']]} note="当サイトが確認した要綱の最終改正は令和5年3月27日" />

      <h2>自治体が補助金の算定に使う1㎡あたりの単価</h2>
      <p>市区町村の解体補助金では、「工事費×補助率」のほかに、「延べ面積×1㎡あたりの単価」を計算し、低いほうを補助額とする制度が多くあります。当サイトで、主な都市の公式ページに書かれている単価を同じ項目で並べました。同じ延べ面積の建物でも、自治体によって補助の計算に使う単価が2万円台から5万円台まで異なることがわかります。</p>
      <div className="overflow-x-auto mt-3">
        <table className="min-w-[680px] w-full text-sm border border-neutral-200 bg-white">
          <thead className="bg-neutral-50"><tr>{['自治体', '1㎡あたりの単価', '補助額の計算での使い方', '出典'].map((h) => <th key={h} className="text-left p-3 font-medium border-b border-neutral-200">{h}</th>)}</tr></thead>
          <tbody>
            {unitRows.map((r) => (
              <tr key={r.city} className="border-t border-neutral-200 align-top">
                <td className="p-3 font-bold whitespace-nowrap">{r.city}</td>
                <td className="p-3">{r.unit}</td>
                <td className="p-3">{r.use}</td>
                <td className="p-3 text-xs"><a href={r.url} {...ext}>公式ページ</a></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Cite links={[[SAGAMIHARA, '相模原市'], [SAPPORO, '札幌市'], [ASAHIKAWA, '旭川市'], [ARAKAWA, '荒川区'], [KAWAGUCHI, '川口市'], [SAKAI, '堺市'], [FUKUOKA, '福岡市'], [YOKOHAMA, '横浜市'], [KAWASAKI, '川崎市']]} note="旭川市の14,400円は、国の標準除却費36,000円×8/10×1/2と一致" />
      <p className="mt-3">これらの単価は、補助金の額を計算するための数字であり、各自治体の解体工事の相場を示すものではありません。各制度の上限額・条件・受付期間は「<Link href="/hojokin/" className="underline">空き家解体の補助金（自治体別一覧）</Link>」に掲載しています。</p>

      <h2>費用が変わる条件</h2>
      <p>公的な資料には、解体費用が通常より高くなる条件として、次のような記載があります。</p>
      <ul className="list-disc pl-5 space-y-2 mt-2">
        <li><strong>敷地の条件</strong>：東京都の区市町村向け補助要綱は、標準除却費とは別の扱いを認める場合として、「崖地や狭小敷地、無接道敷地等に立地し、通常とは異なる工法により除却する場合や、離島等に立地し、廃材等の処分場が近くにない場合」を挙げています。重機が入れない敷地や、道路に接していない敷地では、工法や運搬の手間が変わるためです。</li>
        <li><strong>アスベスト（石綿）</strong>：解体前の事前調査は規模にかかわらず必要で、厚生労働省は、発注者が事前調査の費用と、石綿が使われていることが明らかになった場合の除去等工事に必要な費用を適正に負担するよう案内しています。</li>
        <li><strong>分別と再資源化</strong>：床面積80㎡以上の建物の解体では、建設リサイクル法により分別解体と再資源化が義務付けられており、契約書には再資源化等に要する費用を記載します。</li>
      </ul>
      <Cite links={[[TOKYO_YOKO, '東京都 補助要綱'], [ISHI_CUSTOMER, '厚生労働省「発注者・施主」'], [RECYCLE, '建設リサイクル法 第9条・第13条']]} />
      <p className="mt-2">家財（残置物）の処分や、重機が使えるかどうかが費用に与える影響について、公的機関が数字を示した資料は見つかりませんでした。見積もりの際に、残置物の処分が見積額に含まれるかを業者に確かめてください。</p>

      <h2>見積書・契約書で確かめる項目</h2>
      <p>床面積80㎡以上の建物の解体工事（建設リサイクル法の対象建設工事）では、契約書に次の4項目を書くことが法律で定められています（建設リサイクル法第13条、同法施行規則第7条）。見積書の段階から、これらが分けて書かれているかを確かめると、契約の内容と比べやすくなります。</p>
      <ol className="list-decimal pl-5 space-y-1 mt-2">
        <li>分別解体等の方法</li>
        <li>解体工事に要する費用</li>
        <li>再資源化等をするための施設の名称及び所在地</li>
        <li>再資源化等に要する費用</li>
      </ol>
      <Cite links={[[RECYCLE, '建設リサイクル法 第13条'], [RECYCLE_RULE, '特定建設資材に係る分別解体等に関する省令 第7条']]} />
      <p className="mt-3">あわせて、次の点も確かめます。</p>
      <ul className="list-disc pl-5 space-y-1 mt-2">
        <li><strong>石綿（アスベスト）の調査費用</strong>：厚生労働省は、仮見積もりの段階で石綿調査費用が計上されていることを確認するよう案内しています。調査の費用には、書面調査、現地調査、裏面確認調査、分析調査、総合調査報告書、諸経費などがあります。</li>
        <li><strong>元請業者からの書面による説明</strong>：元請業者は、契約の前に、解体する建物の構造や工程、分別解体等の計画などを書面で発注者に説明する義務があります（建設リサイクル法第12条）。</li>
        <li><strong>業者の登録・許可</strong>：解体工事業の登録または建設業の許可があるかを、公的な名簿で確かめます（<Link href="/guide/gyosha-erabikata/" className="underline">解体工事業者の選び方</Link>）。</li>
      </ul>
      <Cite links={[[ISHI_REFORM, '厚生労働省「解体・改修工事の発注者のみなさまへ」'], [ISHI_CUSTOMER, '厚生労働省「発注者・施主」'], [RECYCLE, '建設リサイクル法 第12条']]} />

      <EstimateCta />

      <h2>費用の用意について（国の調査）</h2>
      <p>国土交通省の令和6年空き家所有者実態調査では、空き家を取り壊さずにいる理由として「解体費用をかけたくない」が47.3％、「取り壊すと固定資産税が高くなる」が28.2％でした。5年以内に取り壊す予定の世帯が除却費用を用意する方法は、「貯蓄から」56.0％、「未定」38.3％、「補助金を利用して」24.1％です（複数回答）。</p>
      <Cite links={[[MLIT_SURVEY, '国土交通省 令和6年空き家所有者実態調査 報告書（図表3-45・図表4-126）']]} />
      <p className="mt-3">補助金は、多くの自治体で契約・着工の前の申請が条件です。解体を決める前に、「<Link href="/hojokin/" className="underline">空き家解体の補助金</Link>」で制度の有無を確かめてください。解体後の土地の税金は「<Link href="/guide/kotei-shisanzei/" className="underline">解体後の固定資産税</Link>」でご説明しています。</p>

      <h2>よくある質問</h2>
      <Faq items={faq} />
      <Cite links={[[MLIT_SURVEY, '国土交通省 令和6年空き家所有者実態調査'], [SHIMANE, '国住備第768号'], [ISHI_REFORM, '厚生労働省 石綿総合情報ポータル']]} />

      <div className="mt-8 rounded-lg bg-[#fdf6f1] p-4 text-sm">
        <p className="font-bold">掲載内容について</p>
        <p className="mt-1">このページの単価・割合は、2026年12月4日に国・自治体の公式資料で確かめた内容です。標準除却費は年度ごとに改定され、自治体の補助制度の内容も年度ごとに変わります。ご利用前に、各公式サイトにて最新情報をご確認ください。</p>
      </div>

      <SourceBlock checked={CHECKED} sources={[
        { title: '国土交通事務次官通知 国住備第768号（令和8年4月7日）「標準建設費等について」（島根県のページに掲載）', url: SHIMANE },
        { title: '国土交通省 令和7年度の標準建設費等の通知', url: MLIT_R7 },
        { title: '東京都 空き家利活用等区市町村支援事業補助金交付要綱', url: TOKYO_YOKO },
        { title: '国土交通省 令和6年空き家所有者実態調査 報告書', url: MLIT_SURVEY },
        { title: 'e-Gov法令検索「建設工事に係る資材の再資源化等に関する法律」', url: RECYCLE },
        { title: 'e-Gov法令検索「特定建設資材に係る分別解体等に関する省令」', url: RECYCLE_RULE },
        { title: '厚生労働省 石綿総合情報ポータルサイト「発注者・施主」', url: ISHI_CUSTOMER },
        { title: '厚生労働省 石綿総合情報ポータルサイト「解体・改修工事の発注者のみなさまへ」', url: ISHI_REFORM },
        { title: '相模原市「危険な老朽空き家等除却費補助金」', url: SAGAMIHARA },
        { title: '札幌市「札幌市危険空家等除却補助制度」', url: SAPPORO },
        { title: '旭川市「令和8年度旭川市不良空き家住宅等除却費補助金」', url: ASAHIKAWA },
        { title: '荒川区「危険な古い空き家の解体費助成」', url: ARAKAWA },
        { title: '川口市「川口市空家除却補助金」', url: KAWAGUCHI },
        { title: '堺市「耐震性能不足木造住宅除却補助」', url: SAKAI },
        { title: '福岡市「木造戸建住宅耐震建替費等補助事業」', url: FUKUOKA },
        { title: '横浜市「住宅除却補助制度」', url: YOKOHAMA },
        { title: '川崎市「住宅等不燃化推進事業」', url: KAWASAKI },
      ]} />
      </ArticleToc>
    </>
  )
}
