import type { Metadata } from 'next'
import Link from 'next/link'
import Breadcrumbs from '@/components/Breadcrumbs'
import ArticleToc from '@/components/ArticleToc'
import { SourceBlock, fmtDate } from '@/components/SourceBlock'
import { hokkaidoRegs, HOKKAIDO_KYOKU, HOKKAIDO_TOTAL, HOKKAIDO_ASOF } from '@/data/hokkaido-kaitai'

// 北海道の解体工事業者登録一覧（法人）。北海道の公表名簿（CC BY）から作成。名簿の取得と照合は 2026-12-04。
// 個人事業者の行・代表者名・番地・電話番号は載せない（data/hokkaido-kaitai.ts の注記を参照）。
const CHECKED = '2026-12-04'
const REG = 'https://www.pref.hokkaido.lg.jp/kn/ksk/kenjohp/sinsa/kaitai.html'
const POLICY = 'https://www.pref.hokkaido.lg.jp/site-info/sitepolicy.html'
const OPEN = 'https://www.pref.hokkaido.lg.jp/kz/dxs/opendata/opendata.html'
const ETSURAN = 'https://etsuran2.mlit.go.jp/TAKKEN/'

const total = Object.values(HOKKAIDO_TOTAL).reduce((a, b) => a + b, 0)
const corpCount = hokkaidoRegs.length
const byCity = Object.entries(hokkaidoRegs.reduce<Record<string, number>>((m, r) => { m[r.city] = (m[r.city] ?? 0) + 1; return m }, {})).sort((a, b) => b[1] - a[1])

export const metadata: Metadata = {
  title: '北海道の解体工事業者登録一覧（法人・振興局別）',
  description: `北海道知事の解体工事業登録を受けている業者のうち法人${corpCount}社を、振興局別に登録番号・所在の市町村・有効期間の満了日で一覧にしています。北海道が公開する登録一覧表（${fmtDate(HOKKAIDO_ASOF)}現在）から作成しました。`,
}

const ext = { target: '_blank', rel: 'noopener noreferrer', className: 'underline' } as const

export default function Page() {
  return (
    <>
      <Breadcrumbs items={[{ href: '/guide/kaitai-touroku/', label: '解体工事業者の登録名簿の調べ方' }, { href: '/gyosha/hokkaido/', label: '北海道の解体工事業者登録一覧' }]} />
      <h1>北海道の解体工事業者登録一覧（法人・振興局別）</h1>

      <p className="mt-4">当サイトでは、北海道が公開している「解体工事業者登録一覧表」（{fmtDate(HOKKAIDO_ASOF)}現在）をもとに、北海道知事の解体工事業登録を受けている法人を振興局別に掲載しています。業者が登録を受けているかどうかを確かめる際の手がかりとしてご利用ください。契約の前には、必ず北海道の最新の名簿と、業者が交付を受けた登録通知書でご確認ください。</p>

      <div className="mt-4 rounded-lg border-l-4 bg-white p-4" style={{ borderColor: 'var(--accent)' }}>
        <p className="font-bold text-sm" style={{ color: 'var(--accent)' }}>この一覧の内容</p>
        <ul className="mt-1 list-disc pl-5 space-y-1 text-sm">
          <li>北海道の登録一覧表の掲載件数は<strong>{total}件</strong>です（当サイトで行数を数えました）。このうち法人の<strong>{corpCount}社</strong>を掲載しています。</li>
          <li>個人事業者の{total - corpCount}件は、氏名などの個人情報を含むため掲載していません。北海道の<a href={REG} {...ext}>公式の名簿</a>でご確認ください。</li>
          <li>掲載項目は、登録番号・商号・所在の市町村・有効期間の満了日です。商号は名簿の表記のままです。</li>
          <li>建設業許可（土木工事業・建築工事業・解体工事業）を持つ業者は、解体工事業の登録をしなくても解体工事を請け負えるため、この一覧には含まれない場合があります。許可は国土交通省の<a href={ETSURAN} {...ext}>建設業者・宅建業者等企業情報検索システム</a>で確かめます。</li>
        </ul>
      </div>

      <ArticleToc>
      <h2>振興局別の登録件数</h2>
      <p>当サイトで北海道の登録一覧表の行数を振興局ごとに数えた結果です。</p>
      <div className="overflow-x-auto mt-3">
        <table className="w-full text-sm border border-neutral-200 bg-white">
          <thead className="bg-neutral-50"><tr>{['振興局', '登録件数', 'うち法人（掲載）'].map((h) => <th key={h} className="text-left p-3 font-medium border-b border-neutral-200">{h}</th>)}</tr></thead>
          <tbody>
            {HOKKAIDO_KYOKU.map((k) => (
              <tr key={k} className="border-t border-neutral-200">
                <td className="p-3"><a href={`#${k}`} className="underline">{k}</a></td>
                <td className="p-3">{HOKKAIDO_TOTAL[k]}件</td>
                <td className="p-3">{hokkaidoRegs.filter((r) => r.k === k).length}社</td>
              </tr>
            ))}
            <tr className="border-t border-neutral-200 font-bold"><td className="p-3">合計</td><td className="p-3">{total}件</td><td className="p-3">{corpCount}社</td></tr>
          </tbody>
        </table>
      </div>
      <p className="text-xs text-neutral-500 mt-2">（出典：<a href={REG} {...ext}>北海道「解体工事業の登録について」</a>の登録一覧表〔{fmtDate(HOKKAIDO_ASOF)}現在〕。{fmtDate(CHECKED)}取得・当サイトで集計）</p>

      <h2>所在の市町村別の法人数（上位）</h2>
      <p>掲載している法人を、名簿の所在地の市町村で数えました。解体工事業の登録は、業を行おうとする区域を管轄する都道府県知事から受けるもので（建設リサイクル法第21条第1項）、市町村ごとの登録ではありません。</p>
      <div className="overflow-x-auto mt-3">
        <table className="w-full text-sm border border-neutral-200 bg-white">
          <thead className="bg-neutral-50"><tr>{['市町村', '法人数'].map((h) => <th key={h} className="text-left p-3 font-medium border-b border-neutral-200">{h}</th>)}</tr></thead>
          <tbody>
            {byCity.slice(0, 10).map(([c, n]) => <tr key={c} className="border-t border-neutral-200"><td className="p-3">{c}</td><td className="p-3">{n}社</td></tr>)}
          </tbody>
        </table>
      </div>

      {HOKKAIDO_KYOKU.map((k) => {
        const rs = hokkaidoRegs.filter((r) => r.k === k)
        return (
          <section key={k}>
            <h2 id={k}>{k}（法人{rs.length}社）</h2>
            <div className="overflow-x-auto mt-3">
              <table className="min-w-[640px] w-full text-sm border border-neutral-200 bg-white">
                <thead className="bg-neutral-50"><tr>{['登録番号', '商号', '所在', '有効期間の満了日'].map((h) => <th key={h} className="text-left p-2 font-medium border-b border-neutral-200">{h}</th>)}</tr></thead>
                <tbody>
                  {rs.map((r) => (
                    <tr key={r.no} className="border-t border-neutral-200">
                      <td className="p-2 text-xs whitespace-nowrap">{r.no}</td>
                      <td className="p-2">{r.name}</td>
                      <td className="p-2">{r.city}</td>
                      <td className="p-2 whitespace-nowrap">{fmtDate(r.end)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )
      })}

      <h2>この一覧の作り方と利用条件</h2>
      <ul className="list-disc pl-5 space-y-1">
        <li>北海道の「解体工事業者登録」のページに掲載されている登録一覧表（PDF・{fmtDate(HOKKAIDO_ASOF)}現在）を{fmtDate(CHECKED)}に取得し、当サイトで行を読み取って作成しました。読み取った全{corpCount}社について、登録番号・商号・市町村が名簿の同じ行にあることを照合しています。</li>
        <li>北海道は、ホームページの各ページを原則として「Creative Commons 表示（CC-BY）」とし、オープンデータとしています（<a href={POLICY} {...ext}>サイトポリシー</a>・<a href={OPEN} {...ext}>オープンデータ</a>）。名簿のページにもCC-BYの表示があります。当サイトは名簿から法人の行と一部の項目だけを抜き出し、所在地を市町村までに短縮するなど、元の情報を加工して掲載しています。</li>
        <li>この情報は北海道のオープンデータを利用しています。CC-BY4.0 Hokkaido</li>
        <li>名簿は毎月更新されています。登録の取消し・廃業・新規登録は、次回の当サイトの更新まで反映されません。</li>
      </ul>

      <p className="mt-6">登録と許可の違い、他の都府県の名簿の調べ方は「<Link href="/guide/kaitai-touroku/" className="underline">解体工事業者の登録名簿の調べ方</Link>」、契約前に確かめたい項目は「<Link href="/guide/gyosha-erabikata/" className="underline">解体工事業者の選び方</Link>」でご説明しています。札幌市・旭川市の補助金は「<Link href="/hojokin/" className="underline">空き家解体の補助金</Link>」に掲載しています。</p>

      <SourceBlock checked={CHECKED} sources={[
        { title: '北海道「解体工事業の登録について」（登録一覧表）', url: REG },
        { title: '北海道「サイトポリシー」', url: POLICY },
        { title: '北海道「オープンデータ」', url: OPEN },
        { title: '国土交通省「建設業者・宅建業者等企業情報検索システム」', url: ETSURAN },
      ]} />
      </ArticleToc>
    </>
  )
}
