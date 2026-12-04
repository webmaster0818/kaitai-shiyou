import type { Metadata } from 'next'
import Link from 'next/link'
import Breadcrumbs from '@/components/Breadcrumbs'
import ArticleToc from '@/components/ArticleToc'
import { SourceBlock } from '@/components/SourceBlock'
import Cite from '@/components/Cite'
import Lead from '@/components/Lead'
import Faq from '@/components/Faq'
import EstimateCta from '@/components/EstimateCta'

// 解体工事業者の選び方。建設業法・建設リサイクル法・廃棄物処理法・大気汚染防止法（e-Gov）、国交省、国民生活センター、柏原市・三重県の資料で 2026-12-04 確認。
// 「おすすめ業者」「ランキング」は作らない。確かめ方（名簿・書面・契約）だけを書く。
const CHECKED = '2026-12-04'
const KENSETSU = 'https://laws.e-gov.go.jp/law/324AC0000000100'
const RECYCLE = 'https://laws.e-gov.go.jp/law/412AC0000000104'
const HAIKIBUTSU = 'https://laws.e-gov.go.jp/law/345AC0000000137'
const TAIBO = 'https://laws.e-gov.go.jp/law/343AC0000000097'
const MLIT_KYOKA = 'https://www.mlit.go.jp/totikensangyo/const/1_6_bt_000080.html'
const ETSURAN = 'https://etsuran2.mlit.go.jp/TAKKEN/'
const NEGA = 'https://www.mlit.go.jp/nega-inf/'
const KOKUSEN = 'https://www.kokusen.go.jp/news/data/n-20220616_1.html'
const KOKUSEN_PDF = 'https://www.kokusen.go.jp/pdf/n-20220616_1.pdf'
const KASHIWARA = 'https://www.city.kashiwara.lg.jp/docs/2025080400036/file_contents/kaitaikouji_guide.pdf'
const MIE = 'https://www.pref.mie.lg.jp/common/content/000999561.pdf'
const ISHI_REFORM = 'https://www.ishiwata.mhlw.go.jp/business/reform-customer/'

export const metadata: Metadata = {
  title: '解体工事業者の選び方｜登録・許可の確かめ方と契約前の確認項目',
  description: '解体工事業者を選ぶときに確かめる、解体工事業登録と建設業許可（500万円の線引き）、名簿・行政処分の調べ方、契約前の書面説明と契約書の記載事項、廃棄物の処理責任とマニフェスト、訪問勧誘の注意点を、建設業法・建設リサイクル法などの条文と国・自治体の公式資料にもとづいてまとめています。',
}

const checks: { item: string; how: string; basis: string }[] = [
  { item: '解体工事業の登録または建設業許可がある', how: '都道府県の登録名簿／国土交通省の検索システム。500万円以上の工事は許可が必要', basis: '建設業法 第3条・建設リサイクル法 第21条' },
  { item: '行政処分を受けていない', how: '国土交通省のネガティブ情報等検索サイト（最近5年分）', basis: '国土交通省' },
  { item: '標識を掲げている', how: '営業所・工事現場の標識に、商号・登録番号・技術管理者の氏名などがあるか', basis: '建設リサイクル法 第33条' },
  { item: '契約前に書面で説明がある（床面積80㎡以上）', how: '建物の構造、工程の概要、分別解体等の計画などを記載した書面', basis: '建設リサイクル法 第12条' },
  { item: '契約書に4項目が書かれている（床面積80㎡以上）', how: '分別解体等の方法、解体工事の費用、再資源化等の施設の名称・所在地、再資源化等の費用', basis: '建設リサイクル法 第13条' },
  { item: '石綿の事前調査を行い、結果を書面で説明する', how: '見積もりに調査費用が計上されているか', basis: '大気汚染防止法 第18条の15・厚生労働省' },
  { item: '廃棄物を適正に処理する', how: 'マニフェスト（産業廃棄物管理票）の写しを受け取れるかを尋ねる（柏原市の案内）', basis: '廃棄物処理法 第21条の3・第12条の3' },
  { item: '完了後に書面で報告する', how: '再資源化等の完了の書面報告（床面積80㎡以上）', basis: '建設リサイクル法 第18条' },
]

const faq: { q: string; a: string }[] = [
  { q: '解体工事業の登録がない業者に頼んでもよいですか。', a: '解体工事業を営むには、建設業許可（土木工事業・建築工事業・解体工事業）か、都道府県知事の解体工事業の登録が必要です（建設リサイクル法第21条第1項）。どちらもない業者が解体工事業を営むことは禁止されており、罰則（1年以下の拘禁刑または50万円以下の罰金、第48条）もあります。登録名簿と許可の検索システムで確かめてください。' },
  { q: '解体で出た廃材の処理は誰の責任ですか。', a: '建設工事に伴って生じる廃棄物は、注文者から直接工事を請け負った元請業者が排出事業者になります（廃棄物処理法第21条の3第1項）。元請業者は、運搬・処分を委託するときに産業廃棄物管理票（マニフェスト）を交付する義務があります（第12条の3）。大阪府柏原市の解体工事ガイドは、業者を選ぶときに、最終処分場で処理されたことを証明するマニフェストE票の写しをもらえるか尋ねるよう案内しています。' },
  { q: '突然訪問してきた業者から、家の解体をすすめられました。', a: '国民生活センターは、「今度大きな地震が来ると倒壊する可能性がある」と不安をあおられて解体工事を契約し、工事完了後に見積金額より50万円高い約140万円を請求された事例を紹介しています。その場では契約せず、複数の事業者で比較検討すること、訪問販売や電話勧誘販売で契約した場合はクーリング・オフができることを案内しています。困ったときは消費者ホットライン188に相談できます。' },
  { q: '見積もりは何社から取ればよいですか。', a: '公的な資料に社数の目安はありませんが、国民生活センターは複数の事業者で比較検討するよう案内しています。比べる際は、総額だけでなく、契約書に書く4項目（分別解体等の方法、解体工事の費用、再資源化等の施設、再資源化等の費用）と石綿の調査費用が分けて書かれているかを確かめると、内容の違いがわかりやすくなります。' },
]

export default function Page() {
  return (
    <>
      <Breadcrumbs items={[{ href: '/guide/', label: '解体ガイド' }, { href: '/guide/gyosha-erabikata/', label: '解体工事業者の選び方' }]} />
      <h1>解体工事業者の選び方｜登録・許可の確かめ方と契約前の確認項目</h1>

      <p className="mt-4">当サイトでは、解体工事業者を選ぶときに、法律で業者に義務付けられていることと、それを発注者が確かめる方法をご説明しています。特定の業者のおすすめや順位付けは行っていません。登録・許可・書面・契約書といった、公的な名簿や条文で確かめられる項目を中心にまとめています。</p>

      <Lead title="業者を選ぶ前に確かめる3つのこと">
        <ol className="list-decimal pl-5 space-y-1">
          <li><strong>登録か許可があるか</strong>：500万円未満（税込）の工事は解体工事業の登録、500万円以上は建設業許可（土木・建築・解体工事業）が必要です。</li>
          <li><strong>行政処分を受けていないか</strong>：国土交通省のネガティブ情報等検索サイトで最近5年分を確かめられます。</li>
          <li><strong>書面で説明し、契約書に必要な項目を書くか</strong>：床面積80㎡以上の解体では、契約前の書面説明と、契約書への4項目の記載が法律で義務付けられています。</li>
        </ol>
        <Cite links={[[MLIT_KYOKA, '国土交通省「建設業の許可とは」'], [RECYCLE, '建設リサイクル法'], [NEGA, '国土交通省 ネガティブ情報等検索サイト']]} />
      </Lead>

      <ArticleToc>
      <h2>解体工事に必要な登録と許可</h2>
      <p>建設業を営む者は、1件の請負代金の額が500万円未満の軽微な建設工事のみを請け負う場合を除き、建設業の許可を受けなければなりません（建設業法第3条第1項、施行令第1条の2）。国土交通省は、この金額に消費税を含むとしています。契約を分けた場合は合計額で判定します。</p>
      <p className="mt-2">一方、建設業許可（土木工事業・建築工事業・解体工事業）を持たずに解体工事業を営む者は、業を行おうとする区域を管轄する都道府県知事の登録を受けなければなりません（建設リサイクル法第21条第1項）。登録は5年ごとの更新です（同条第2項）。</p>
      <div className="overflow-x-auto mt-3">
        <table className="w-full text-sm border border-neutral-200 bg-white">
          <thead className="bg-neutral-50"><tr>{['請負代金（税込）', '必要なもの', '確かめる場所'].map((h) => <th key={h} className="text-left p-3 font-medium border-b border-neutral-200">{h}</th>)}</tr></thead>
          <tbody>
            <tr className="border-t border-neutral-200 align-top"><td className="p-3 font-bold">500万円未満</td><td className="p-3">解体工事業の登録、または建設業許可（土木・建築・解体工事業）</td><td className="p-3">都道府県の登録名簿・国土交通省の検索システム</td></tr>
            <tr className="border-t border-neutral-200 align-top"><td className="p-3 font-bold">500万円以上</td><td className="p-3">建設業許可（土木・建築・解体工事業）</td><td className="p-3"><a href={ETSURAN} target="_blank" rel="noopener noreferrer" className="underline">国土交通省の検索システム</a></td></tr>
          </tbody>
        </table>
      </div>
      <Cite links={[[KENSETSU, '建設業法 第3条'], [MLIT_KYOKA, '国土交通省「建設業の許可とは」'], [RECYCLE, '建設リサイクル法 第21条']]} />
      <p className="mt-3">名簿の具体的な調べ方と、10都道府県の名簿の一覧は「<Link href="/guide/kaitai-touroku/" className="underline">解体工事業者の登録名簿の調べ方</Link>」でご説明しています。補助金を使う場合は、制度ごとに業者の条件（許可・登録の有無、市内業者に限るなど）があるため、「<Link href="/hojokin/" className="underline">空き家解体の補助金</Link>」で確かめてください。</p>

      <h2>業者を確かめる項目の一覧</h2>
      <p>当サイトで、法令が業者に義務付けている事項と公的機関の案内から、発注者が確かめられる項目を1つの表にまとめました。</p>
      <div className="overflow-x-auto mt-3">
        <table className="min-w-[760px] w-full text-sm border border-neutral-200 bg-white">
          <thead className="bg-neutral-50"><tr>{['確かめること', '確かめ方', '根拠'].map((h) => <th key={h} className="text-left p-3 font-medium border-b border-neutral-200">{h}</th>)}</tr></thead>
          <tbody>{checks.map((c) => <tr key={c.item} className="border-t border-neutral-200 align-top"><td className="p-3 font-bold">{c.item}</td><td className="p-3">{c.how}</td><td className="p-3 text-xs">{c.basis}</td></tr>)}</tbody>
        </table>
      </div>
      <Cite links={[[KENSETSU, '建設業法'], [RECYCLE, '建設リサイクル法'], [TAIBO, '大気汚染防止法'], [HAIKIBUTSU, '廃棄物処理法'], [NEGA, '国土交通省'], [ISHI_REFORM, '厚生労働省'], [KASHIWARA, '柏原市「失敗しない解体工事ガイド」']]} />

      <h2>契約前の書面説明と契約書</h2>
      <p>床面積80㎡以上の建物の解体工事では、元請業者は契約の前に、解体する建物の構造、工事着手の時期と工程の概要、分別解体等の計画などを記載した書面を交付して、発注者に説明しなければなりません（建設リサイクル法第12条）。契約書面には、建設業法で定める事項に加えて、次の4項目を記載し、署名または記名押印して相互に交付します（第13条、分別解体等省令第7条）。</p>
      <ol className="list-decimal pl-5 space-y-1 mt-2">
        <li>分別解体等の方法</li>
        <li>解体工事に要する費用</li>
        <li>再資源化等をするための施設の名称及び所在地</li>
        <li>再資源化等に要する費用</li>
      </ol>
      <Cite links={[[RECYCLE, '建設リサイクル法 第12条・第13条']]} />
      <p className="mt-3">建設リサイクル法の届出（着手の7日前まで）は発注者の義務です。手続き全体は「<Link href="/guide/nagare/" className="underline">解体の流れと手続き</Link>」でご説明しています。</p>

      <EstimateCta />

      <h2>廃棄物の処理とマニフェスト</h2>
      <p>建設工事に伴って生じる廃棄物は、注文者から直接工事を請け負った元請業者が排出事業者になります（廃棄物処理法第21条の3第1項）。元請業者は、産業廃棄物の運搬・処分を他人に委託する場合、引渡しと同時に産業廃棄物管理票（マニフェスト）を交付しなければなりません（第12条の3第1項）。</p>
      <p className="mt-2">発注者がマニフェストの写しを受け取ることは、国の法律では定められていませんが、大阪府柏原市の「失敗しない解体工事ガイド」は、業者を選ぶときにマニフェストE票（最終処分場で処理されたことを証明する書類）の写しをもらえるか尋ねるよう案内しています。三重県は、県の条例にもとづき、工事後に発注者へ説明する項目に産業廃棄物管理票の写し（E票）を挙げています。</p>
      <Cite links={[[HAIKIBUTSU, '廃棄物処理法 第12条の3・第21条の3'], [KASHIWARA, '柏原市「失敗しない解体工事ガイド」'], [MIE, '三重県の資料']]} />

      <h2>訪問勧誘への注意</h2>
      <p>国民生活センターは、2022年6月16日の注意喚起で、「今度大きな地震が来ると倒壊する可能性がある」と不安をあおられて解体工事を契約し、工事完了後に見積金額より50万円高い約140万円を請求された事例を紹介しています。同センターは、その場では契約せず、複数の事業者で比較検討すること、訪問販売や電話勧誘販売で契約した場合はクーリング・オフができることを案内しています。困ったときは、消費者ホットライン188に相談できます。</p>
      <Cite links={[[KOKUSEN, '国民生活センター 注意喚起（2022年6月16日）'], [KOKUSEN_PDF, '同 報告書PDF']]} />

      <h2>よくある質問</h2>
      <Faq items={faq} />
      <Cite links={[[RECYCLE, '建設リサイクル法 第21条・第48条'], [HAIKIBUTSU, '廃棄物処理法'], [KASHIWARA, '柏原市'], [KOKUSEN, '国民生活センター']]} />

      <SourceBlock checked={CHECKED} sources={[
        { title: 'e-Gov法令検索「建設業法」', url: KENSETSU },
        { title: 'e-Gov法令検索「建設工事に係る資材の再資源化等に関する法律」', url: RECYCLE },
        { title: 'e-Gov法令検索「廃棄物の処理及び清掃に関する法律」', url: HAIKIBUTSU },
        { title: 'e-Gov法令検索「大気汚染防止法」', url: TAIBO },
        { title: '国土交通省「建設業の許可とは」', url: MLIT_KYOKA },
        { title: '国土交通省 建設業者・宅建業者等企業情報検索システム', url: ETSURAN },
        { title: '国土交通省 ネガティブ情報等検索サイト', url: NEGA },
        { title: '厚生労働省 石綿総合情報ポータルサイト「解体・改修工事の発注者のみなさまへ」', url: ISHI_REFORM },
        { title: '国民生活センター 注意喚起（2022年6月16日）', url: KOKUSEN },
        { title: '国民生活センター 報告書（PDF）', url: KOKUSEN_PDF },
        { title: '柏原市「失敗しない解体工事ガイド」', url: KASHIWARA },
        { title: '三重県 産業廃棄物の適正処理に関する資料', url: MIE },
      ]} />
      </ArticleToc>
    </>
  )
}
