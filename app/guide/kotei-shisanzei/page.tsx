import type { Metadata } from 'next'
import Link from 'next/link'
import Breadcrumbs from '@/components/Breadcrumbs'
import ArticleToc from '@/components/ArticleToc'
import { SourceBlock } from '@/components/SourceBlock'
import Cite from '@/components/Cite'
import Lead from '@/components/Lead'
import Faq from '@/components/Faq'

// 解体後の固定資産税。地方税法（e-Gov）、総務省、東京都主税局、浜松市・秋田市・神戸市・広島市・千葉市、国交省（空家法）で 2026-12-04 確認。
// 「6倍になる」「◯倍になる」と断定しない（負担調整措置などで実際の上がり方は土地ごとに違う。公的な倍率は神戸市の「一般的には3.5倍程度」の説明だけ）。
const CHECKED = '2026-12-04'
const CHIHOZEI = 'https://laws.e-gov.go.jp/law/325AC0000000226'
const SOUMU = 'https://www.soumu.go.jp/main_sosiki/jichi_zeisei/czaisei/czaisei_seido/150790_15.html'
const HAMAMATSU = 'https://www.city.hamamatsu.shizuoka.jp/shisanze/zei/shisanze/kotei_q-a_q303.html'
const AKITA1 = 'https://www.city.akita.lg.jp/faq/zeikein/1003661/1002863.html'
const AKITA2 = 'https://www.city.akita.lg.jp/faq/zeikein/1003661/1002870.html'
const KOBE = 'https://www.city.kobe.lg.jp/a03858/kurashi/tax/kotei/akiya.html'
const TOKYO_TATEKAE = 'https://www.tax.metro.tokyo.lg.jp/documents/d/tax/tatekae_annai_1_1'
const TOKYO_KOTEI = 'https://www.tax.metro.tokyo.lg.jp/kazei/real_estate/kotei_tosi'
const HIROSHIMA = 'https://www.city.hiroshima.lg.jp/living/zei/1006021/1025586/1019201.html'
const MLIT_AKIYA = 'https://www.mlit.go.jp/jutakukentiku/house/content/001621265.pdf'
const CHIBA_GENMEN = 'https://www.city.chiba.jp/toshi/toshi/anzen/akiya-genmen.html'
const MLIT_SURVEY = 'https://www.mlit.go.jp/statistics/details/content/001907485.pdf'

export const metadata: Metadata = {
  title: '解体後の固定資産税｜住宅用地の特例が外れる時期と仕組み',
  description: '家を解体すると、翌年度から土地の固定資産税・都市計画税の住宅用地の特例（200㎡以下は6分の1など）が受けられなくなる仕組みを、1月1日の賦課期日、建替え中の特例の継続、空家法の勧告、未登記家屋の届出とあわせて、地方税法と総務省・自治体の公式ページにもとづいて解説します。',
}

const rates: [string, string, string, string][] = [
  ['小規模住宅用地（住宅1戸につき200㎡以下の部分）', '価格の6分の1', '価格の3分の1', '第349条の3の2第2項・第702条の3'],
  ['一般住宅用地（200㎡を超える部分）', '価格の3分の1', '価格の3分の2', '第349条の3の2第1項・第702条の3'],
]

const timing: [string, string, string][] = [
  ['1月1日に家屋がある（その後、年の途中で取り壊した）', 'その年度は家屋にも課税され、土地は住宅用地の特例が適用されます', '秋田市は、3月に取り壊した場合でも今年度の固定資産税が課税されると案内しています'],
  ['1月1日に家屋がない（前年中に取り壊した）', 'その年度から家屋への課税はなくなり、土地は住宅用地の特例が適用されません', '浜松市は、家屋の税額の減少分より、特例を受けられなくなったことによる土地の税額の上昇分が上回った例を挙げています'],
]

const faq: { q: string; a: string }[] = [
  { q: '解体すると土地の固定資産税は6倍になりますか。', a: '住宅用地の特例では、200㎡以下の部分の課税標準が価格の6分の1になっています。特例が外れると課税標準の計算が変わりますが、実際の税額がどれだけ上がるかは、土地の評価額や負担調整の状況によって異なります。神戸市は、特例が解除されると土地の固定資産税は一般的には3.5倍程度になると説明しています。ご自身の土地の税額は、課税明細書をもとに市区町村の資産税の窓口でご確認ください。' },
  { q: '年の途中で解体した場合、その年の家屋の固定資産税は日割りになりますか。', a: '固定資産税の賦課期日は1月1日です（地方税法第359条）。秋田市は、今年3月に家屋を取り壊した場合でも、今年度の固定資産税が課税されると案内しています。' },
  { q: '建替えのために解体した場合も、特例は外れますか。', a: '東京都主税局（23区）は、住宅の建替え中の土地について、1月1日までに新しい住宅の工事に着手しているなどの要件をすべて満たす場合、申告により住宅用地の特例が継続して適用されるとしています。申告の期限は当該年度の1月31日までです。要件と申告の方法は市区町村ごとに定められているため、建替えの予定がある場合は、解体の前に資産税の窓口でご確認ください。' },
  { q: '登記をしていない家屋を取り壊しました。何か届出が必要ですか。', a: '登記されている建物は、建物滅失登記をすると法務局から市区町村（23区は都税事務所）に通知されます。未登記の家屋の場合、秋田市は資産税課に「家屋滅失届」を、東京都主税局は都税事務所に「家屋異動届書」を提出するよう案内しています。' },
  { q: '空き家のまま放置した場合も、特例が外れることがありますか。', a: '2023年12月13日に施行された改正空家法により、特定空家等に加えて管理不全空家等も、市区町村長から勧告を受けると、敷地の住宅用地特例が解除されます（地方税法第349条の3の2第1項）。' },
]

export default function Page() {
  return (
    <>
      <Breadcrumbs items={[{ href: '/guide/', label: '解体ガイド' }, { href: '/guide/kotei-shisanzei/', label: '解体後の固定資産税' }]} />
      <h1>解体後の固定資産税｜住宅用地の特例が外れる時期と仕組み</h1>

      <p className="mt-4">当サイトでは、家を解体した後の土地の固定資産税・都市計画税がどう変わるかを、地方税法の条文と、総務省・自治体の公式ページにもとづいてご説明しています。国土交通省の調査では、空き家を取り壊さずにいる理由として「取り壊すと固定資産税が高くなる」が28.2％を占めています。</p>
      <Cite links={[[MLIT_SURVEY, '国土交通省 令和6年空き家所有者実態調査（図表3-45）']]} />

      <Lead title="解体後の固定資産税のポイント">
        <ol className="list-decimal pl-5 space-y-1">
          <li><strong>住宅が建っている土地は「住宅用地の特例」で課税標準が下がっています</strong>（200㎡以下の部分は価格の6分の1、超える部分は3分の1）。</li>
          <li><strong>特例は1月1日の状況で判定されます。</strong>前年中に解体して1月1日に住宅がなければ、その年度から特例は適用されません。</li>
          <li><strong>家屋の税はなくなりますが、土地の税は上がることがあります。</strong>どれだけ上がるかは土地ごとに異なります。</li>
          <li><strong>建替えの場合は、要件を満たせば特例が続く制度があります</strong>（申告が必要）。</li>
        </ol>
        <Cite links={[[SOUMU, '総務省「固定資産税」'], [CHIHOZEI, '地方税法 第349条の3の2・第359条'], [AKITA1, '秋田市 よくある質問'], [TOKYO_TATEKAE, '東京都主税局']]} />
      </Lead>

      <ArticleToc>
      <h2>住宅用地の特例の仕組み</h2>
      <p>住宅が建っている土地（住宅用地）は、固定資産税と都市計画税の課税標準が次のように軽減されています。総務省は「200m²以下の住宅用地は、課税標準額が価格の6分の1に軽減されます。200m²を超える住宅用地は、超えた部分の課税標準額が価格の3分の1になります」と説明しています。</p>
      <div className="overflow-x-auto mt-3">
        <table className="min-w-[640px] w-full text-sm border border-neutral-200 bg-white">
          <thead className="bg-neutral-50"><tr>{['区分', '固定資産税の課税標準', '都市計画税の課税標準', '地方税法'].map((h) => <th key={h} className="text-left p-3 font-medium border-b border-neutral-200">{h}</th>)}</tr></thead>
          <tbody>{rates.map((r) => <tr key={r[0]} className="border-t border-neutral-200 align-top">{r.map((c, i) => <td key={i} className={`p-3${i === 0 ? ' font-bold' : ''}${i === 3 ? ' text-xs' : ''}`}>{c}</td>)}</tr>)}</tbody>
        </table>
      </div>
      <Cite links={[[SOUMU, '総務省「固定資産税」'], [CHIHOZEI, 'e-Gov 地方税法']]} />

      <h2>解体した時期と、税が変わる年度</h2>
      <p>固定資産税の賦課期日は、その年度の初日の属する年の1月1日です（地方税法第359条）。秋田市は「この特例を受けるためには、1月1日現在において土地を住宅の敷地として利用していなければなりません」と案内しています。当サイトで、各自治体の説明を、解体の時期ごとに整理しました。</p>
      <div className="overflow-x-auto mt-3">
        <table className="min-w-[680px] w-full text-sm border border-neutral-200 bg-white">
          <thead className="bg-neutral-50"><tr>{['1月1日の状況', 'その年度の課税', '自治体の説明'].map((h) => <th key={h} className="text-left p-3 font-medium border-b border-neutral-200">{h}</th>)}</tr></thead>
          <tbody>{timing.map((r) => <tr key={r[0]} className="border-t border-neutral-200 align-top">{r.map((c, i) => <td key={i} className={`p-3${i === 0 ? ' font-bold' : ''}`}>{c}</td>)}</tr>)}</tbody>
        </table>
      </div>
      <Cite links={[[CHIHOZEI, '地方税法 第359条'], [AKITA1, '秋田市 よくある質問（住宅用地の特例）'], [AKITA2, '秋田市 よくある質問（家屋を取り壊したとき）'], [HAMAMATSU, '浜松市 Q303']]} />
      <p className="mt-3">東京都主税局も、滅失した家屋が住宅の場合は住宅用地に対する特例措置が適用されなくなり、翌年度の土地に係る固定資産税・都市計画税が上昇することがあると案内しています。</p>
      <Cite links={[[TOKYO_KOTEI, '東京都主税局「固定資産税・都市計画税（土地・家屋）」']]} />

      <h2>税額はどれくらい変わるか</h2>
      <p>特例が外れると課税標準の計算が変わりますが、実際の税額の変わり方は、土地の評価額、面積、負担調整の状況などによって土地ごとに異なります。そのため当サイトでは一律の倍率は掲載していません。公的な説明としては、神戸市が「特例が解除されたら土地の固定資産税は、一般的には3.5倍程度になります」としています（空き家の住宅用地特例の解除についての説明です）。</p>
      <Cite links={[[KOBE, '神戸市「空き家の敷地にかかる固定資産税」']]} />
      <p className="mt-3">ご自身の土地の見込み額は、毎年送られる課税明細書の評価額をもとに、市区町村の資産税の窓口（23区は都税事務所）でご確認ください。</p>

      <h2>建替えの場合に特例が続く制度</h2>
      <p>東京都主税局（23区）は、住宅を建て替える場合、次の要件をすべて満たすときは、申告により住宅用地の特例が継続して適用されるとしています。</p>
      <ul className="list-disc pl-5 space-y-1 mt-2">
        <li>当該年度の1月1日に、新しい住宅の工事に着手している（または、1月1日までに建築確認の申請が受理され、3月末までに着工する）こと。着手とは根切りなど住宅の基礎工事に着手している状態で、地盤改良や地鎮祭などは含まれません</li>
        <li>建替え前と同じ敷地であること</li>
        <li>建替え前と同じ所有者であること</li>
        <li>申告の期限：当該年度の1月31日まで</li>
      </ul>
      <Cite links={[[TOKYO_TATEKAE, '東京都主税局 住宅建替え中の土地に係る住宅用地の認定の案内（PDF）']]} note="要件①〜④のうち当サイトで内容を確かめた項目を掲載" />
      <p className="mt-3">広島市にも同様の制度があり、原則として住宅を取り壊した年の翌々年の1月1日までに完成することを要件の1つとしています。要件は自治体ごとに異なるため、建替えの予定がある場合は解体の前に確かめてください。</p>
      <Cite links={[[HIROSHIMA, '広島市「住宅を建て替える土地における住宅用地に対する課税標準の特例措置」']]} />

      <h2>空き家のまま放置した場合（空家法の勧告）</h2>
      <p>空家等対策の推進に関する特別措置法の改正（2023年12月13日施行）により、特定空家等に加え、管理不全空家等も、市区町村長から勧告を受けると、その敷地の固定資産税等の住宅用地特例が解除されます。国土交通省は「勧告を受けたときは、当該空家の敷地に係る固定資産税等の住宅用地特例を解除」と説明しています。</p>
      <Cite links={[[MLIT_AKIYA, '国土交通省「空家等対策の推進に関する特別措置法の一部を改正する法律」概要'], [CHIHOZEI, '地方税法 第349条の3の2第1項']]} />

      <h2>解体後の税の減免を設けている自治体の例</h2>
      <p>千葉市は、空き家を除却した後の土地について、固定資産税等を1年度分減免する制度を設けています（令和8年8月1日施行）。このような制度は自治体ごとに異なり、多くの自治体にはありません。対象や申請の時期は、各自治体の公式ページでご確認ください。</p>
      <Cite links={[[CHIBA_GENMEN, '千葉市「空き家の除却に係る固定資産税等の減免制度のご案内」']]} />

      <h2>家屋がなくなったことの届出</h2>
      <p>登記されている建物を取り壊した場合は、建物滅失登記を申請します。東京都主税局は、滅失登記をすると都税事務所に通知されるとしています。未登記の家屋の場合は、秋田市は資産税課に「家屋滅失届」を、東京都主税局は都税事務所（資産評価班）に「家屋異動届書」を提出するよう案内しています。滅失登記の手続きは「<Link href="/guide/messhitsu-touki/" className="underline">建物滅失登記の手続き</Link>」でご説明しています。</p>
      <Cite links={[[TOKYO_KOTEI, '東京都主税局'], [AKITA2, '秋田市 よくある質問']]} />

      <h2>よくある質問</h2>
      <Faq items={faq} />
      <Cite links={[[CHIHOZEI, '地方税法'], [KOBE, '神戸市'], [AKITA2, '秋田市'], [TOKYO_TATEKAE, '東京都主税局'], [MLIT_AKIYA, '国土交通省']]} />

      <p className="mt-6 text-sm">解体の費用は「<Link href="/guide/hiyou/" className="underline">解体費用の目安</Link>」、補助金は「<Link href="/hojokin/" className="underline">空き家解体の補助金</Link>」でご説明しています。</p>

      <SourceBlock checked={CHECKED} sources={[
        { title: 'e-Gov法令検索「地方税法」', url: CHIHOZEI },
        { title: '総務省「固定資産税」', url: SOUMU },
        { title: '東京都主税局「固定資産税・都市計画税（土地・家屋）」', url: TOKYO_KOTEI },
        { title: '東京都主税局 住宅建替え中の土地に係る住宅用地の認定の案内（PDF）', url: TOKYO_TATEKAE },
        { title: '浜松市「固定資産税、都市計画税の『Q&A』303」', url: HAMAMATSU },
        { title: '秋田市 よくある質問（住宅用地の特例）', url: AKITA1 },
        { title: '秋田市 よくある質問（家屋を取り壊したとき）', url: AKITA2 },
        { title: '神戸市「空き家の敷地にかかる固定資産税」', url: KOBE },
        { title: '広島市「住宅を建て替える土地における住宅用地に対する課税標準の特例措置」', url: HIROSHIMA },
        { title: '国土交通省「空家等対策の推進に関する特別措置法の一部を改正する法律」概要', url: MLIT_AKIYA },
        { title: '千葉市「空き家の除却に係る固定資産税等の減免制度のご案内」', url: CHIBA_GENMEN },
        { title: '国土交通省 令和6年空き家所有者実態調査 報告書', url: MLIT_SURVEY },
      ]} />
      </ArticleToc>
    </>
  )
}
