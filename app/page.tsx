import type { Metadata } from 'next'
import Link from 'next/link'
import { guides } from '@/data/guides'
import EstimateCta from '@/components/EstimateCta'

export const metadata: Metadata = {
  title: { absolute: '解体しよう｜家の解体の費用・補助金・手続きを公式資料で確かめる' },
  description: '家の解体を考えたときに調べる、費用の目安（国の標準の単価）、空き家解体の補助金（自治体別）、建設リサイクル法の届出・建物滅失登記などの手続き、解体工事業者の登録・許可の確かめ方を、法令と国・自治体の公式資料にもとづいてまとめています。',
}

const steps: [string, string, string][] = [
  ['1', '補助金を確かめる', '多くの自治体の補助金は、契約・着工の前に申請が必要です。最初に確かめます。'],
  ['2', '業者を確かめて見積もりを取る', '解体工事業登録または建設業許可があるかを、公的な名簿で確かめます。'],
  ['3', '届出・ライフラインの停止', '床面積80㎡以上の解体は、発注者が着手の7日前までに届け出ます。'],
  ['4', '解体後の登記と税', '取り壊しから1か月以内に建物滅失登記を申請します。翌年度の固定資産税も変わります。'],
]

export default function Page() {
  return (
    <>
      <section className="mz-rise text-center py-6">
        <p className="mz-eyebrow">KAITAI SHIYOU</p>
        <h1 className="mt-3 !text-2xl sm:!text-3xl">家の解体の費用・補助金・手続きを、<br className="hidden sm:inline" />公式資料で確かめる</h1>
        <p className="mt-4 text-neutral-700 max-w-2xl mx-auto">当サイトでは、家の解体を考えている方が契約の前に確かめておくべき費用の考え方、補助金、届出と登記、業者の登録・許可の確かめ方を、法令と国・自治体の公式資料にもとづいてご説明しています。各ページに出典と確認日を記載しています。</p>
      </section>

      <section className="grid gap-4 sm:grid-cols-3 mt-4">
        <Link href="/hojokin/" className="mz-card block">
          <span className="block font-bold text-lg" style={{ color: 'var(--accent)' }}>補助金を探す</span>
          <span className="block mt-1 text-sm text-neutral-600">主要都市の空き家解体の補助金を、上限額・条件・受付期間で比べられます</span>
        </Link>
        <Link href="/guide/hiyou/" className="mz-card block">
          <span className="block font-bold text-lg" style={{ color: 'var(--accent)' }}>費用の目安を知る</span>
          <span className="block mt-1 text-sm text-neutral-600">国が補助金の計算に使う標準の単価と、見積書で確かめる項目</span>
        </Link>
        <Link href="/guide/kaitai-touroku/" className="mz-card block">
          <span className="block font-bold text-lg" style={{ color: 'var(--accent)' }}>業者を調べる</span>
          <span className="block mt-1 text-sm text-neutral-600">都道府県の解体工事業者登録名簿と、国の許可業者の検索方法</span>
        </Link>
      </section>

      <h2>解体の進め方（4つの段階）</h2>
      <ol className="grid gap-3 sm:grid-cols-2">
        {steps.map(([n, t, d]) => (
          <li key={n} className="rounded-lg border border-neutral-200 bg-white p-4">
            <p className="font-bold"><span style={{ color: 'var(--accent)' }}>{n}.</span> {t}</p>
            <p className="mt-1 text-sm text-neutral-700">{d}</p>
          </li>
        ))}
      </ol>
      <p className="mt-2 text-sm">詳しい手順は「<Link href="/guide/nagare/" className="underline">解体の流れと手続き</Link>」でご説明しています。</p>

      <h2>解体ガイド</h2>
      <ul className="grid gap-3 sm:grid-cols-2">
        {guides.map((g) => (
          <li key={g.href}>
            <Link href={g.href} className="mz-card block !text-left h-full">
              <span className="font-bold" style={{ color: 'var(--accent)' }}>{g.title}</span>
              <span className="block mt-1 text-sm text-neutral-600">{g.summary}</span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-sm"><Link href="/guide/" className="underline">解体ガイドの一覧 ›</Link></p>

      <EstimateCta />

      <h2>当サイトの掲載方針</h2>
      <p>解体費用には、国や自治体が公表する平均価格がありません。当サイトでは、独自に作った相場や出典のない坪単価は掲載せず、国が補助金の計算に使う単価など公的な資料に書かれている数字だけを、その数字が何を表すかとあわせて掲載しています。口コミの創作や独自の点数付けも行っていません。詳しくは「<Link href="/about/" className="underline">運営者情報・編集方針</Link>」をご覧ください。</p>
    </>
  )
}
