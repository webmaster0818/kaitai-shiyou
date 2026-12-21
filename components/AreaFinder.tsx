'use client'
import { useState, type FormEvent } from 'react'
import { STRUCTURES, type Structure } from '@/data/hyojun'
import { setFinder } from '@/lib/finderStore'

// トップのファーストビューの「条件から探す」。入力値はブラウザの中だけで使い、どこにも送信しない（個人情報は扱わない）。
// 送ると、選んだ都道府県の掲載情報（補助金・登録名簿・費用の目安）の欄へ移動する。
// JS が動かない環境では、フォームは /#area（都道府県別の掲載情報の一覧）へ移動するだけになる。
type P = { name: string; slug: string; covered: boolean; region: string }

export default function AreaFinder({ prefs }: { prefs: P[] }) {
  const [pref, setPref] = useState('')
  const [structure, setStructure] = useState<Structure>('wood')
  const [area, setArea] = useState('')
  const [err, setErr] = useState('')
  const regions = Array.from(new Set(prefs.map((p) => p.region)))

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const p = prefs.find((x) => x.name === pref)
    const a = Number(String(area).replace(/[^\d.]/g, ''))
    if (!p) return setErr('都道府県を選んでください。')
    if (!(a >= 1 && a <= 5000)) return setErr('延べ床面積は1〜5,000㎡の範囲で入力してください。')
    setErr('')
    setFinder({ pref: p.name, structure, area: a })
    const id = p.covered ? `area-${p.slug}` : 'area-other'
    history.replaceState(null, '', `#${id}`)
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
  }

  const field = 'mt-1 block w-full rounded-md border border-neutral-300 bg-white px-3 py-2.5 text-base text-neutral-900'
  return (
    <form action="/#area" onSubmit={onSubmit} className="kz-finder" aria-label="条件から探す" noValidate>
      <p className="font-bold text-neutral-900">条件を選んで、地域の情報を探す</p>
      <div className="mt-2 grid grid-cols-2 gap-x-3 gap-y-2 sm:grid-cols-3">
        <label className="col-span-2 sm:col-span-1 block text-sm text-neutral-700">都道府県
          <select name="pref" value={pref} onChange={(e) => setPref(e.target.value)} className={field} required>
            <option value="">選んでください</option>
            {regions.map((r) => (
              <optgroup key={r} label={r}>
                {prefs.filter((p) => p.region === r).map((p) => <option key={p.slug} value={p.name}>{p.name}{p.covered ? '（掲載あり）' : ''}</option>)}
              </optgroup>
            ))}
          </select>
        </label>
        <label className="block text-sm text-neutral-700">建物の種類
          <select name="structure" value={structure} onChange={(e) => setStructure(e.target.value as Structure)} className={field}>
            {STRUCTURES.map((s) => <option key={s.v} value={s.v}>{s.label}</option>)}
          </select>
        </label>
        <label className="block text-sm text-neutral-700">延べ床面積（㎡）
          <input name="area" inputMode="decimal" placeholder="例：100" value={area} onChange={(e) => setArea(e.target.value)} className={field} />
        </label>
      </div>
      {err && <p role="alert" className="mt-2 text-sm font-bold text-red-700">{err}</p>}
      <button type="submit" className="kz-btn mz-shine mt-4 w-full sm:w-auto">この条件で地域の情報を見る</button>
      <p className="mt-2 text-xs text-neutral-500">1坪はおよそ3.31㎡です。入力した内容は送信されず、このページの表示にだけ使います。</p>
    </form>
  )
}
