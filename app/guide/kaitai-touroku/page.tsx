import type { Metadata } from 'next'
import Link from 'next/link'
import Breadcrumbs from '@/components/Breadcrumbs'
import ArticleToc from '@/components/ArticleToc'
import { SourceBlock } from '@/components/SourceBlock'
import Cite from '@/components/Cite'
import Lead from '@/components/Lead'
import Faq from '@/components/Faq'

// 解体工事業者の登録名簿の調べ方。10都道府県の名簿の公開形式・時点・件数と、転載の可否（各県の名簿ページ・サイトポリシーの記載）を 2026-12-04 に確認。
// 件数は当サイトでダウンロードしたファイルの行数を数えた値（見出し行を除く）。愛知県のサイトはアクセスを遮断されたため確認していない（回避しない）。
// 業者名を転載するのは、転載を認める条件を確認できた北海道（CC BY）だけ → /gyosha/hokkaido/
const CHECKED = '2026-12-04'
const RECYCLE = 'https://laws.e-gov.go.jp/law/412AC0000000104'
const ETSURAN = 'https://etsuran2.mlit.go.jp/TAKKEN/'
const ETSURAN_MANUAL = 'https://etsuran2.mlit.go.jp/TAKKEN/manual/manual.pdf'
const NEGA = 'https://www.mlit.go.jp/nega-inf/'
const MLIT_KYOKA = 'https://www.mlit.go.jp/totikensangyo/const/1_6_bt_000080.html'
const MLIT_PRESS = 'https://www.mlit.go.jp/report/press/content/002000769.pdf'

export const metadata: Metadata = {
  title: '解体工事業者の登録名簿の調べ方（都道府県別）｜登録と許可の違い',
  description: '解体工事業者の登録・許可を公的な名簿で確かめる方法を解説します。10都道府県の解体工事業者登録名簿の公開形式・時点・件数・転載の条件、建設業許可（500万円以上）との違い、国土交通省の許可業者検索とネガティブ情報等検索サイトの使い方を、2026年12月4日に公式サイトで確かめてまとめています。',
}

type Reg = { pref: string; format: string; asof: string; count: string; url: string; reuse: string }
const regs: Reg[] = [
  { pref: '北海道', format: 'PDF（振興局別）', asof: '令和8年10月31日現在', count: '542件', url: 'https://www.pref.hokkaido.lg.jp/kn/ksk/kenjohp/sinsa/kaitai.html', reuse: 'CC BY（北海道のサイトポリシー・名簿ページにCC-BYの表示）' },
  { pref: '東京都', format: 'PDF', asof: '令和8年10月末時点', count: '2,344件', url: 'https://www.toshiseibi.metro.tokyo.lg.jp/ryokuchi_keikan/shoshigen/recy/6', reuse: '著作権法上認められた場合を除き無断の複製・転用は不可（サイトポリシー）' },
  { pref: '神奈川県', format: 'Excel・PDF', asof: '令和8年11月末現在', count: '約1,580件', url: 'https://www.pref.kanagawa.jp/docs/u2h/cnt/f531856/p449157.html', reuse: '「引用」等の著作権法上認められている範囲で利用可（サイトポリシー）' },
  { pref: '埼玉県', format: 'Excel（県内・県外）', asof: '2026年10月分（ファイル名の表記）', count: '1,755件（県内1,018・県外737）', url: 'https://www.pref.saitama.lg.jp/a1002/shigoto/kensetsugyo/kensetsu/kaitai/index.html', reuse: '転載は各担当課の承認が必要（サイトポリシー）' },
  { pref: '千葉県', format: 'Excel・PDF', asof: '令和8年11月20日現在', count: '約1,414件', url: 'https://www.pref.chiba.lg.jp/gikan/jigyousha/recycle/recycle/touroku.html', reuse: '著作権法上認められた場合を除き無断の複製・転用は不可（サイトポリシー）' },
  { pref: '大阪府', format: 'Excel・PDF', asof: '令和8年3月31日現在', count: '約813件', url: 'https://www.pref.osaka.lg.jp/o130200/kenshin/kaitai/index.html', reuse: '名簿ページに商用利用・二次配布を許可しない旨の記載' },
  { pref: '愛知県', format: '確認できず', asof: '確認できず', count: '確認できず', url: 'https://www.pref.aichi.jp/site/kensetsugyo-fudosangyo/dl-page-kaitaimeibo.html', reuse: '確認日にページを表示できず未確認' },
  { pref: '福岡県', format: 'PDF', asof: '令和8年3月末現在', count: '476件', url: 'https://www.pref.fukuoka.lg.jp/contents/kaitai1.html', reuse: '著作権の帰属の記載のみで、転載を認める記載なし' },
  { pref: '兵庫県', format: 'PDF', asof: '令和8年10月末現在', count: '579件', url: 'https://web.pref.hyogo.lg.jp/ks02/kaitai.html', reuse: '名簿ページに加工・変更したものの二次配布を許可しない旨の記載' },
  { pref: '静岡県', format: 'PDF（登録番号順・市町順）', asof: '令和8年11月30日時点', count: '478件', url: 'https://www.pref.shizuoka.jp/machizukuri/kokyokoji/kensetsu/1003486/1028870.html', reuse: '著作権法上認められた場合を除き無断の複製・転用は不可（サイトポリシー）' },
]

const faq: { q: string; a: string }[] = [
  { q: '業者が名簿に載っていません。無登録の業者でしょうか。', a: '建設業許可（土木工事業・建築工事業・解体工事業）を受けている業者は、解体工事業の登録を受けなくても解体工事を請け負えます（建設リサイクル法第21条第1項）。登録名簿に載っていない場合は、国土交通省の建設業者・宅建業者等企業情報検索システムで許可を確かめてください。名簿は月1回や半年ごと、年1回などの頻度で更新されるため、新しく登録した業者が載っていないこともあります。業者に登録通知書や許可通知書の写しを見せてもらう方法もあります。' },
  { q: '他の都道府県の登録業者に頼めますか。', a: '解体工事業の登録は、業を行おうとする区域を管轄する都道府県知事から受けるものです（建設リサイクル法第21条第1項）。工事をする場所の都道府県の登録（または建設業許可）があるかを確かめてください。埼玉県のように、県外に所在する登録業者の名簿を別に公開している県もあります。' },
  { q: '登録の有効期間はどのくらいですか。', a: '解体工事業の登録は、5年ごとに更新を受けなければ効力を失います（建設リサイクル法第21条第2項）。千葉県や北海道の名簿には有効期間の満了日が載っています。東京都の名簿には満了日の欄がないため、登録日から5年で計算するか、業者に登録通知書を確かめます。' },
]

export default function Page() {
  return (
    <>
      <Breadcrumbs items={[{ href: '/guide/', label: '解体ガイド' }, { href: '/guide/kaitai-touroku/', label: '解体工事業者の登録名簿の調べ方' }]} />
      <h1>解体工事業者の登録名簿の調べ方（都道府県別）</h1>

      <p className="mt-4">当サイトでは、解体工事業者が登録や許可を受けているかを、公的な名簿で確かめる方法をご説明しています。解体工事業の登録名簿は都道府県ごとに公開されており、建設業許可は国土交通省の検索システムで調べられます。10都道府県の名簿について、公開の形式・時点・件数を当サイトで確かめ、一覧にしました。</p>

      <Lead title="登録・許可の調べ方">
        <ol className="list-decimal pl-5 space-y-1">
          <li><strong>建設業許可（解体工事業など）</strong>：国土交通省の<a href={ETSURAN} target="_blank" rel="noopener noreferrer" className="underline">建設業者・宅建業者等企業情報検索システム</a>で、業種「解体」と都道府県で検索します。</li>
          <li><strong>解体工事業の登録</strong>：工事をする場所の都道府県が公開している登録名簿で確かめます（下の一覧）。</li>
          <li><strong>行政処分の有無</strong>：国土交通省の<a href={NEGA} target="_blank" rel="noopener noreferrer" className="underline">ネガティブ情報等検索サイト</a>で、建設業者に対する最近5年分の処分を確かめます。</li>
        </ol>
        <Cite links={[[ETSURAN_MANUAL, '国土交通省 検索システム操作マニュアル'], [NEGA, '国土交通省 ネガティブ情報等検索サイト'], [RECYCLE, '建設リサイクル法 第26条']]} />
      </Lead>

      <ArticleToc>
      <h2>登録と許可の違い</h2>
      <p>解体工事を請け負うには、請負代金の額によって、建設業許可か解体工事業の登録のどちらかが必要です。</p>
      <div className="overflow-x-auto mt-3">
        <table className="min-w-[680px] w-full text-sm border border-neutral-200 bg-white">
          <thead className="bg-neutral-50"><tr>{['', '建設業許可', '解体工事業の登録'].map((h, i) => <th key={i} className="text-left p-3 font-medium border-b border-neutral-200">{h}</th>)}</tr></thead>
          <tbody>
            <tr className="border-t border-neutral-200 align-top"><td className="p-3 font-bold">請け負える工事</td><td className="p-3">金額の制限なし</td><td className="p-3">1件の請負代金が500万円未満（消費税を含む）の工事</td></tr>
            <tr className="border-t border-neutral-200 align-top"><td className="p-3 font-bold">許可・登録をする者</td><td className="p-3">国土交通大臣または都道府県知事</td><td className="p-3">業を行おうとする区域を管轄する都道府県知事</td></tr>
            <tr className="border-t border-neutral-200 align-top"><td className="p-3 font-bold">解体工事ができる業種</td><td className="p-3">土木工事業・建築工事業・解体工事業（この許可があれば登録は不要）</td><td className="p-3">—</td></tr>
            <tr className="border-t border-neutral-200 align-top"><td className="p-3 font-bold">有効期間</td><td className="p-3">—</td><td className="p-3">5年ごとに更新</td></tr>
            <tr className="border-t border-neutral-200 align-top"><td className="p-3 font-bold">調べる場所</td><td className="p-3">国土交通省の検索システム</td><td className="p-3">都道府県の登録名簿（知事は登録簿を一般の閲覧に供する）</td></tr>
          </tbody>
        </table>
      </div>
      <Cite links={[[MLIT_KYOKA, '国土交通省「建設業の許可とは」'], [RECYCLE, '建設リサイクル法 第21条・第26条']]} />
      <p className="mt-3">500万円の判定は、契約を分けた場合は合計額で行い（建設業法施行令第1条の2第2項）、国土交通省は、この金額に消費税を含むとしています。解体工事業は、平成28年6月1日に建設業の許可の業種に新設されました。解体工事業の許可業者は、令和8年3月末時点で72,204業者で、前年から2,255業者（3.2％）増え、業種別の増加数で最も多くなっています。</p>
      <Cite links={[[MLIT_KYOKA, '国土交通省「建設業の許可とは」'], [MLIT_PRESS, '国土交通省「建設業許可業者の現況（令和8年3月末現在）」']]} />

      <h2>10都道府県の登録名簿</h2>
      <p>当サイトで、各都道府県の名簿ページを確かめ、ダウンロードしたファイルの行数を数えました（見出し行を除く。「約」は表題行などを除いた概数）。</p>
      <div className="overflow-x-auto mt-3">
        <table className="min-w-[860px] w-full text-sm border border-neutral-200 bg-white">
          <thead className="bg-neutral-50"><tr>{['都道府県', '形式', '名簿の時点', '件数', '転載の条件（公式の記載）', '名簿'].map((h) => <th key={h} className="text-left p-2 font-medium border-b border-neutral-200">{h}</th>)}</tr></thead>
          <tbody>{regs.map((r) => (
            <tr key={r.pref} className="border-t border-neutral-200 align-top">
              <td className="p-2 font-bold whitespace-nowrap">{r.pref}</td><td className="p-2">{r.format}</td><td className="p-2">{r.asof}</td><td className="p-2">{r.count}</td><td className="p-2 text-xs">{r.reuse}</td>
              <td className="p-2 text-xs">{r.pref === '北海道' ? <><Link href="/gyosha/hokkaido/" className="underline">当サイトの一覧（法人）</Link><br /></> : null}<a href={r.url} target="_blank" rel="noopener noreferrer" className="underline">公式の名簿</a></td>
            </tr>
          ))}</tbody>
        </table>
      </div>
      <Cite links={regs.map((r) => [r.url, r.pref] as [string, string])} note="愛知県のページは確認日にアクセスが遮断され、内容を確かめられませんでした" />
      <p className="mt-3">当サイトでは、転載を認める条件を確認できた北海道の名簿についてだけ、法人の登録業者を「<Link href="/gyosha/hokkaido/" className="underline">北海道の解体工事業者登録一覧</Link>」に掲載しています。ほかの都府県は、公式の名簿で直接ご確認ください。</p>

      <h2>名簿で確かめる項目</h2>
      <ul className="list-disc pl-5 space-y-1">
        <li><strong>商号と登録番号</strong>：見積書や、現場・営業所に掲げられた標識の登録番号と一致するか。解体工事業者は、商号・登録番号・代表者の氏名・登録年月日・技術管理者の氏名を記載した標識を掲げる義務があります（建設リサイクル法第33条、解体工事業に係る登録等に関する省令第8条）。</li>
        <li><strong>有効期間</strong>：登録は5年ごとの更新です（第21条第2項）。満了日が過ぎていないか。</li>
        <li><strong>技術管理者</strong>：登録業者は、解体工事の施工の技術上の管理をつかさどる技術管理者を選任しなければなりません（第31条）。</li>
        <li><strong>名簿の時点</strong>：大阪府（令和8年3月31日現在）や福岡県（令和8年3月末現在）のように、更新が半年・1年ごとの名簿もあります。</li>
      </ul>
      <Cite links={[[RECYCLE, '建設リサイクル法 第21条・第31条・第33条']]} />

      <h2>建設業許可の調べ方</h2>
      <ol className="list-decimal pl-5 space-y-1">
        <li><a href={ETSURAN} target="_blank" rel="noopener noreferrer" className="underline">建設業者・宅建業者等企業情報検索システム</a>を開き、「建設業者」を選びます。</li>
        <li>商号（カナ・漢字）、許可番号、都道府県、業種などで検索します。業種は「解」（解体工事業）を指定できます。</li>
        <li>検索結果から業者を選ぶと、業者の概要が表示されます。</li>
      </ol>
      <p className="mt-2">このシステムは、国土交通大臣と都道府県知事が許可した建設業者の情報を検索できます。掲載情報は月2回更新され、更新のタイミングによっては実際の情報と差が生じることがあると案内されています。解体工事業の登録（都道府県知事の登録）は、このシステムの検索の対象に含まれていません。</p>
      <Cite links={[[ETSURAN, '国土交通省 建設業者・宅建業者等企業情報検索システム'], [ETSURAN_MANUAL, '同 操作マニュアル']]} />

      <h2>行政処分の調べ方</h2>
      <p>国土交通省の<a href={NEGA} target="_blank" rel="noopener noreferrer" className="underline">ネガティブ情報等検索サイト</a>では、国土交通大臣・地方整備局長や地方公共団体が建設業者に対して行った行政処分等のうち、最近5年分を公開しています。情報はおおむね1か月に1度更新されています。処分を行った者、処分の年月、商号、所在地などで検索できます。</p>
      <Cite links={[[NEGA, '国土交通省 ネガティブ情報等検索サイト']]} />

      <h2>よくある質問</h2>
      <Faq items={faq} />
      <Cite links={[[RECYCLE, '建設リサイクル法 第21条'], [regs[3].url, '埼玉県の名簿ページ'], [regs[4].url, '千葉県の名簿ページ'], [regs[1].url, '東京都の名簿ページ']]} />

      <p className="mt-6 text-sm">業者を選ぶときに確かめたい項目は「<Link href="/guide/gyosha-erabikata/" className="underline">解体工事業者の選び方</Link>」、補助金ごとの業者の条件は「<Link href="/hojokin/" className="underline">空き家解体の補助金</Link>」でご説明しています。</p>

      <SourceBlock checked={CHECKED} sources={[
        { title: 'e-Gov法令検索「建設工事に係る資材の再資源化等に関する法律」', url: RECYCLE },
        { title: '国土交通省「建設業の許可とは」', url: MLIT_KYOKA },
        { title: '国土交通省「建設業許可業者の現況（令和8年3月末現在）」', url: MLIT_PRESS },
        { title: '国土交通省 建設業者・宅建業者等企業情報検索システム', url: ETSURAN },
        { title: '国土交通省 建設業者・宅建業者等企業情報検索システム 操作マニュアル', url: ETSURAN_MANUAL },
        { title: '国土交通省 ネガティブ情報等検索サイト', url: NEGA },
        ...regs.map((r) => ({ title: `${r.pref} 解体工事業者の登録名簿のページ`, url: r.url })),
      ]} />
      </ArticleToc>
    </>
  )
}
