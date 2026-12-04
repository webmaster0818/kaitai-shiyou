import type { Metadata } from 'next'
import Link from 'next/link'
import Breadcrumbs from '@/components/Breadcrumbs'
import ArticleToc from '@/components/ArticleToc'
import { SourceBlock } from '@/components/SourceBlock'
import Cite from '@/components/Cite'
import Lead from '@/components/Lead'
import Faq from '@/components/Faq'

// 解体前のアスベスト（石綿）事前調査。大気汚染防止法・石綿障害予防規則（e-Gov）、環境省・厚生労働省・東京都・福岡市・広島市の公式ページで 2026-12-04 確認。
// 施主（発注者）の目線で書く。調査費用の相場は公的資料にないため書かない（費用の項目だけ）。
// 国の調査費補助（25万円/棟）は吹付けアスベスト等が対象で、福岡市は解体予定の建物を対象外としている → 解体で使えるとは書かない。
const CHECKED = '2026-12-04'
const TAIBO = 'https://laws.e-gov.go.jp/law/343AC0000000097'
const SEKIMEN = 'https://laws.e-gov.go.jp/law/417M60000100021'
const ENV = 'https://www.env.go.jp/air/asbestos/index6.html'
const ENV87 = 'https://www.env.go.jp/air/asbestos/post_87.html'
const WRECKER = 'https://www.ishiwata.mhlw.go.jp/business/house-wrecker/'
const CUSTOMER = 'https://www.ishiwata.mhlw.go.jp/customer/'
const REFORM = 'https://www.ishiwata.mhlw.go.jp/business/reform-customer/'
const SYSTEM = 'https://www.ishiwata.mhlw.go.jp/result-reporting-system/'
const SUBSIDY = 'https://www.ishiwata.mhlw.go.jp/subsidy-system/'
const TOKYO_LV = 'https://www.kankyo.metro.tokyo.lg.jp/documents/d/kankyo/2024-10-15-095844-259'
const FUKUOKA = 'https://www.city.fukuoka.lg.jp/jutaku-toshi/machinami/asubesuto/1.html'
const HIROSHIMA = 'https://www.city.hiroshima.lg.jp/business/kenchiku/1006011/1021558/1021586/1018445.html'

export const metadata: Metadata = {
  title: '解体前のアスベスト事前調査｜発注者（施主）がすること',
  description: '家を解体する前のアスベスト（石綿）事前調査について、元請業者の調査・説明・報告の義務、発注者が負担する費用と協力の内容、レベル1〜3の違い、業者から受け取る書類、調査費の補助の対象を、大気汚染防止法・石綿障害予防規則と環境省・厚生労働省の公式資料にもとづいてまとめています。',
}

const duties: { who: string; what: string; basis: string }[] = [
  { who: '元請業者', what: '解体する建物に石綿含有建材が使われているかを調査し、結果を書面で発注者に説明する', basis: '大気汚染防止法 第18条の15第1項' },
  { who: '元請業者', what: '調査の記録を作成し、書面の写しとともに保存する（石綿障害予防規則は3年間の保存を定める）', basis: '大気汚染防止法 第18条の15第3項・石綿障害予防規則 第3条第7項' },
  { who: '元請業者', what: '調査結果を現場の公衆に見やすい場所に掲示する', basis: '大気汚染防止法 第18条の15第5項' },
  { who: '元請業者', what: '床面積80㎡以上の解体は、調査結果を都道府県知事（大気汚染防止法）と労働基準監督署（石綿障害予防規則）に報告する。原則として石綿事前調査結果報告システムから電子申請', basis: '大気汚染防止法 第18条の15第6項・石綿障害予防規則 第4条の2' },
  { who: '発注者（施主）', what: '調査に要する費用を適正に負担するなどして、調査に協力する', basis: '大気汚染防止法 第18条の15第2項' },
  { who: '発注者（施主）', what: '作業基準の遵守を妨げるおそれのある条件（費用・工期など）を付けないよう配慮する', basis: '大気汚染防止法 第18条の16第1項・石綿障害予防規則 第9条' },
  { who: '発注者（施主）', what: '吹付け石綿・断熱材等（レベル1・2）の除去等作業がある場合、作業開始の14日前までに都道府県知事等に届け出る', basis: '大気汚染防止法 第18条の17' },
  { who: '発注者（施主）', what: '石綿等の使用状況などを施工する業者に通知するよう努める', basis: '石綿障害予防規則 第8条第1項' },
]

const timeline: [string, string][] = [
  ['2022年4月', '一定規模以上の工事（建築物の解体は床面積80㎡以上）で、調査結果を電子システムで報告する義務が始まりました。'],
  ['2023年10月', '建築物の解体・改修工事の事前調査は、有資格者（建築物石綿含有建材調査者等）が行うことが義務になりました。'],
]

const faq: { q: string; a: string }[] = [
  { q: '小さな建物や物置の解体でも、事前調査は必要ですか。', a: '厚生労働省は、解体・改修工事では、その規模の大小にかかわらず全ての材料について事前調査を行う必要があるとしています。床面積80㎡以上などの基準は、調査結果を電子システムで報告する義務の対象を決めるもので、調査そのものの要否の基準ではありません。' },
  { q: '事前調査の費用は誰が払いますか。', a: '大気汚染防止法第18条の15第2項は、解体等工事の発注者が、調査に要する費用を適正に負担することなどにより、調査に協力しなければならないと定めています。厚生労働省も、事前調査の費用と、石綿の使用が明らかになった場合の除去等工事の費用を、発注者が適正に負担するよう案内しています。' },
  { q: '石綿の調査費用の補助は、解体工事でも使えますか。', a: '国の補助制度（限度額は原則25万円/棟）は、吹付けアスベストとアスベスト含有吹付けロックウールの分析調査を対象としています。福岡市は解体を予定している建築物を補助の対象外としています。制度の有無と対象は自治体ごとに異なるため、お住まいの自治体の窓口でご確認ください。また、荒川区の老朽空家除却助成のように、解体の補助金で石綿含有分析調査費を対象から除いている例もあります。' },
  { q: '業者から何を受け取ればよいですか。', a: '厚生労働省は、発注者に対し、石綿事前調査結果報告書の提出と、作業の実施状況の記録（写真を含む）の提出を求めるよう案内しています。元請業者には、調査結果を書面で発注者に説明する義務があります。' },
]

export default function Page() {
  return (
    <>
      <Breadcrumbs items={[{ href: '/guide/', label: '解体ガイド' }, { href: '/guide/asbestos/', label: 'アスベストの事前調査' }]} />
      <h1>解体前のアスベスト事前調査｜発注者（施主）がすること</h1>

      <p className="mt-4">当サイトでは、家を解体する前に必要なアスベスト（石綿）の事前調査について、工事を発注する方（施主）の目線で、法律で決まっていることと、厚生労働省・環境省が発注者に案内していることをまとめています。調査や除去の作業は元請業者が行いますが、費用の負担や書類の確認は発注者が関わる事項です。</p>

      <Lead title="発注者が押さえておく4つのこと">
        <ol className="list-decimal pl-5 space-y-1">
          <li><strong>解体工事の前には、規模にかかわらず石綿の事前調査が必要です。</strong>調査は元請業者の義務で、建築物は有資格者が行います（2023年10月から）。</li>
          <li><strong>調査の費用は発注者が適正に負担します</strong>（大気汚染防止法第18条の15第2項）。仮見積もりの段階で調査費用が入っているかを確かめます。</li>
          <li><strong>元請業者は調査結果を書面で説明し、現場に掲示します。</strong>床面積80㎡以上の解体は、調査結果を行政に報告します。</li>
          <li><strong>吹付け石綿などが見つかった場合</strong>は、除去等作業の開始の14日前までに、発注者が届け出ます。</li>
        </ol>
        <Cite links={[[TAIBO, '大気汚染防止法'], [WRECKER, '厚生労働省 石綿総合情報ポータルサイト（解体業者）'], [CUSTOMER, '同（発注者・施主）'], [ENV, '環境省']]} />
      </Lead>

      <ArticleToc>
      <h2>事前調査の義務化の経緯</h2>
      <div className="overflow-x-auto mt-3">
        <table className="w-full text-sm border border-neutral-200 bg-white">
          <thead className="bg-neutral-50"><tr>{['時期', '内容'].map((h) => <th key={h} className="text-left p-3 font-medium border-b border-neutral-200">{h}</th>)}</tr></thead>
          <tbody>{timeline.map(([d, c]) => <tr key={d} className="border-t border-neutral-200 align-top"><td className="p-3 font-bold whitespace-nowrap">{d}</td><td className="p-3">{c}</td></tr>)}</tbody>
        </table>
      </div>
      <Cite links={[[WRECKER, '厚生労働省 石綿総合情報ポータルサイト（解体業者）'], [ENV, '環境省「建物を壊すときにはどうしたら良いの？」'], [SEKIMEN, '石綿障害予防規則 第3条・第4条の2']]} />

      <h2>元請業者の義務と、発注者の義務</h2>
      <p>当サイトで、大気汚染防止法と石綿障害予防規則の条文から、解体工事の元請業者と発注者（施主）それぞれの義務を1つの表にまとめました。</p>
      <div className="overflow-x-auto mt-3">
        <table className="min-w-[680px] w-full text-sm border border-neutral-200 bg-white">
          <thead className="bg-neutral-50"><tr>{['誰が', '何をするか', '根拠'].map((h) => <th key={h} className="text-left p-3 font-medium border-b border-neutral-200">{h}</th>)}</tr></thead>
          <tbody>{duties.map((d, i) => <tr key={i} className="border-t border-neutral-200 align-top"><td className="p-3 font-bold whitespace-nowrap">{d.who}</td><td className="p-3">{d.what}</td><td className="p-3 text-xs">{d.basis}</td></tr>)}</tbody>
        </table>
      </div>
      <Cite links={[[TAIBO, 'e-Gov 大気汚染防止法'], [SEKIMEN, 'e-Gov 石綿障害予防規則'], [ENV, '環境省'], [SYSTEM, '厚生労働省 石綿事前調査結果報告システム']]} />
      <p className="mt-3">大気汚染防止法は、調査結果を報告しなかった場合や虚偽の報告をした場合に30万円以下の罰金（第35条第4号）、隔離などの作業基準に違反して除去した場合や、発注者が14日前の届出をしなかった場合に3月以下の拘禁刑または30万円以下の罰金（第34条）を定めています。</p>
      <Cite links={[[TAIBO, 'e-Gov 大気汚染防止法 第34条・第35条']]} />

      <h2>報告の対象になる工事</h2>
      <p>事前調査そのものは規模にかかわらず必要ですが、調査結果の報告が必要になるのは、次の工事です（石綿障害予防規則第4条の2、環境省）。</p>
      <ul className="list-disc pl-5 space-y-1 mt-2">
        <li>建築物の解体工事：解体する部分の床面積の合計が<strong>80㎡以上</strong></li>
        <li>建築物の改修工事：請負代金の合計額が<strong>100万円以上</strong>（環境省は、この金額に事前調査の費用は含まず、消費税は含むとしています）</li>
      </ul>
      <p className="mt-2">報告は原則として「石綿事前調査結果報告システム」から電子申請で行います（GビズIDが必要）。環境省は紙の様式による報告も可能としています。報告は元請業者が行います。</p>
      <Cite links={[[SEKIMEN, '石綿障害予防規則 第4条の2'], [ENV87, '環境省「石綿事前調査結果の報告について」'], [SYSTEM, '厚生労働省 石綿事前調査結果報告システム']]} />

      <h2>調査の流れと、レベル1〜3の違い</h2>
      <p>石綿障害予防規則第3条は、事前調査を、設計図書などの文書を確認する方法と、目視により確認する方法で行うと定めています。厚生労働省は、発注者に、設計図書や建築確認申請の副本など石綿の有無を確かめるうえで有用な情報を業者に提供すること、写真の撮影を許可することなどの配慮を求めています。</p>
      <Cite links={[[SEKIMEN, '石綿障害予防規則 第3条'], [CUSTOMER, '厚生労働省「発注者・施主」']]} />
      <p className="mt-3">石綿含有建材は、発じん性（粉じんの出やすさ）によって、一般にレベル1〜3に分けて説明されます。東京都環境局の資料では次のとおりです。</p>
      <div className="overflow-x-auto mt-3">
        <table className="w-full text-sm border border-neutral-200 bg-white">
          <thead className="bg-neutral-50"><tr>{['区分', '主な建材', '発じん性', '14日前の届出'].map((h) => <th key={h} className="text-left p-3 font-medium border-b border-neutral-200">{h}</th>)}</tr></thead>
          <tbody>
            <tr className="border-t border-neutral-200"><td className="p-3 font-bold">レベル1</td><td className="p-3">吹付け石綿</td><td className="p-3">高い</td><td className="p-3">必要</td></tr>
            <tr className="border-t border-neutral-200"><td className="p-3 font-bold">レベル2</td><td className="p-3">保温材・耐火被覆材・断熱材等</td><td className="p-3">↓</td><td className="p-3">必要</td></tr>
            <tr className="border-t border-neutral-200"><td className="p-3 font-bold">レベル3</td><td className="p-3">成形板・仕上塗材・下地調整塗材等</td><td className="p-3">低い</td><td className="p-3">不要</td></tr>
          </tbody>
        </table>
      </div>
      <Cite links={[[TOKYO_LV, '東京都環境局 掲示の手引き'], [TAIBO, '大気汚染防止法 第18条の17']]} />

      <h2>費用について</h2>
      <p>石綿の事前調査や除去の費用について、公的機関が相場を公表した資料は見つかりませんでした。厚生労働省は、事前調査の費用の項目として、書面調査、現地調査、裏面確認調査、分析調査、総合調査報告書、諸経費（交通費他）を示しています。また、仮見積もりの段階で、石綿調査費用が計上されていることを確認するよう案内しています。</p>
      <Cite links={[[CUSTOMER, '厚生労働省「発注者・施主」'], [REFORM, '厚生労働省「解体・改修工事の発注者のみなさまへ」']]} />
      <p className="mt-3">解体費用全体の考え方は「<Link href="/guide/hiyou/" className="underline">解体費用の目安と見積もりの見方</Link>」でご説明しています。</p>

      <h2>調査費・除去費の補助</h2>
      <p>国は、地方公共団体を通じて、石綿の分析調査と除去等の費用を補助しています。ただし、対象は吹付けアスベストとアスベスト含有吹付けロックウールで、補助制度がない地方公共団体もあります。</p>
      <div className="overflow-x-auto mt-3">
        <table className="min-w-[640px] w-full text-sm border border-neutral-200 bg-white">
          <thead className="bg-neutral-50"><tr>{['', '分析調査', '除去等工事', '解体予定の建物', '出典'].map((h, i) => <th key={i} className="text-left p-3 font-medium border-b border-neutral-200">{h}</th>)}</tr></thead>
          <tbody>
            <tr className="border-t border-neutral-200 align-top"><td className="p-3 font-bold">国</td><td className="p-3">限度額は原則25万円/棟</td><td className="p-3">地方公共団体の補助額の1/2以内（かつ全体の1/3以内）</td><td className="p-3">記載なし</td><td className="p-3 text-xs"><a href={SUBSIDY} target="_blank" rel="noopener noreferrer" className="underline">厚生労働省</a></td></tr>
            <tr className="border-t border-neutral-200 align-top"><td className="p-3 font-bold">福岡市</td><td className="p-3">上限25万円まで全額</td><td className="p-3">費用の3分の2（上限300万円）</td><td className="p-3">対象外</td><td className="p-3 text-xs"><a href={FUKUOKA} target="_blank" rel="noopener noreferrer" className="underline">福岡市</a></td></tr>
            <tr className="border-t border-neutral-200 align-top"><td className="p-3 font-bold">広島市</td><td className="p-3">全額（限度額25万円）</td><td className="p-3">2分の1（限度額100万円）</td><td className="p-3">記載なし</td><td className="p-3 text-xs"><a href={HIROSHIMA} target="_blank" rel="noopener noreferrer" className="underline">広島市</a></td></tr>
          </tbody>
        </table>
      </div>
      <Cite links={[[SUBSIDY, '厚生労働省「補助金制度」'], [FUKUOKA, '福岡市'], [HIROSHIMA, '広島市（令和8年度）']]} />
      <p className="mt-3">福岡市・広島市とも、交付決定（申込み）の前に分析調査や工事の契約をすると補助の対象外になります。解体工事の補助金の中には、荒川区のように石綿含有分析調査費を補助の対象から除いている制度もあります（<Link href="/hojokin/" className="underline">空き家解体の補助金</Link>）。</p>

      <h2>業者から受け取る書類</h2>
      <ul className="list-disc pl-5 space-y-1">
        <li>事前調査の結果を説明する書面（大気汚染防止法第18条の15第1項で元請業者に交付の義務）</li>
        <li>石綿事前調査結果報告書（厚生労働省が、発注者から提出を求めるよう案内）</li>
        <li>作業の実施状況の記録（写真を含む。厚生労働省が、発注者から提出を求めるよう案内）</li>
      </ul>
      <Cite links={[[TAIBO, '大気汚染防止法 第18条の15'], [CUSTOMER, '厚生労働省「発注者・施主」']]} />
      <p className="mt-3">解体工事全体の手続きは「<Link href="/guide/nagare/" className="underline">解体の流れと手続き</Link>」でご説明しています。</p>

      <h2>よくある質問</h2>
      <Faq items={faq} />
      <Cite links={[[WRECKER, '厚生労働省（解体業者）'], [CUSTOMER, '厚生労働省（発注者・施主）'], [SUBSIDY, '厚生労働省（補助金制度）'], [FUKUOKA, '福岡市'], [TAIBO, '大気汚染防止法']]} />

      <SourceBlock checked={CHECKED} sources={[
        { title: 'e-Gov法令検索「大気汚染防止法」', url: TAIBO },
        { title: 'e-Gov法令検索「石綿障害予防規則」', url: SEKIMEN },
        { title: '環境省「建物を壊すときにはどうしたら良いの？」', url: ENV },
        { title: '環境省「石綿事前調査結果の報告について」', url: ENV87 },
        { title: '厚生労働省 石綿総合情報ポータルサイト「解体業者」', url: WRECKER },
        { title: '厚生労働省 石綿総合情報ポータルサイト「発注者・施主」', url: CUSTOMER },
        { title: '厚生労働省 石綿総合情報ポータルサイト「解体・改修工事の発注者のみなさまへ」', url: REFORM },
        { title: '厚生労働省「石綿事前調査結果報告システムについて」', url: SYSTEM },
        { title: '厚生労働省 石綿総合情報ポータルサイト「補助金制度」', url: SUBSIDY },
        { title: '東京都環境局 石綿含有建材の掲示に関する資料', url: TOKYO_LV },
        { title: '福岡市「福岡市民間建築物吹付けアスベスト除去等対策事業のご案内」', url: FUKUOKA },
        { title: '広島市「令和8年度 広島市民間建築物吹付けアスベスト除去等補助制度のご案内」', url: HIROSHIMA },
      ]} />
      </ArticleToc>
    </>
  )
}
