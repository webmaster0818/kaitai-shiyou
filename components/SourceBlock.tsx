import type { Source } from '@/lib/types'

// ページ末尾の「出典と確認日」欄。同じURLは1行にまとめる
export function SourceBlock({ sources, checked }: { sources: Source[]; checked?: string }) {
  const uniq = sources.filter((s, i) => sources.findIndex((t) => t.url === s.url) === i)
  if (uniq.length === 0) return null
  return (
    <section className="mt-10 rounded border border-neutral-200 bg-white p-4 text-sm">
      <h2 className="font-bold mb-2">出典と確認日</h2>
      {checked && <p className="mb-2 text-neutral-600">このページの内容は {fmtDate(checked)} に公式サイトで確かめました。</p>}
      <ol className="list-decimal pl-5 space-y-1">
        {uniq.map((s) => (
          <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="underline break-all">{s.title}</a></li>
        ))}
      </ol>
    </section>
  )
}

export function CheckedAt({ date }: { date?: string }) {
  if (!date) return <span className="text-neutral-500">未確認</span>
  return <span className="text-neutral-500 text-xs">（{fmtDate(date)}確認）</span>
}

export function fmtDate(d: string) {
  const [y, m, day] = d.split('-').map(Number)
  return `${y}年${m}月${day}日`
}
