'use client'
import { useFinder } from '@/lib/finderStore'
import { HYOJUN, STRUCTURES, unitOf } from '@/data/hyojun'

// 都道府県別の欄に、トップのフォームで入力した条件での「費用の目安」を出す。
// 計算に使うのは国の標準除却費（補助金の算定に使う上限の単価）だけ。市場の相場ではないことを必ず併記する。
export default function EstimateSlot({ pref, other = false, covered = [] }: { pref?: string; other?: boolean; covered?: string[] }) {
  const s = useFinder()
  if (!s) return null
  if (other ? covered.includes(s.pref) : s.pref !== pref) return null
  const st = STRUCTURES.find((x) => x.v === s.structure)!
  const unit = unitOf(s.structure)
  const total = Math.round(s.area * unit)
  return (
    <div className="kz-estimate" aria-live="polite">
      <p className="text-xs font-bold" style={{ color: 'var(--accent)' }}>入力した条件での費用の目安{other ? `（${s.pref}）` : ''}</p>
      <p className="mt-1 text-sm">{st.label}・延べ床面積{s.area.toLocaleString('ja-JP')}㎡</p>
      <p className="mt-1 text-sm">計算式：{s.area.toLocaleString('ja-JP')}㎡ × {unit.toLocaleString('ja-JP')}円/㎡（{HYOJUN.year}の国の標準除却費・{st.kind}）</p>
      <p className="mt-1 text-2xl font-extrabold">目安 約{(total / 10000).toLocaleString('ja-JP', { maximumFractionDigits: 1 })}万円</p>
      <p className="mt-1 text-xs text-neutral-600">国の標準除却費は、補助金の額を計算するときに工事費の上限として使う単価で、実際の解体工事の価格を示すものではありません。標準除却費は木造・非木造の2区分のため、鉄骨造と鉄筋コンクリート造はどちらも非木造の単価で計算しています。家財の処分、アスベストの除去、敷地の条件などで実際の費用は変わります。実際の金額は、業者の見積もりでご確認ください。</p>
    </div>
  )
}
