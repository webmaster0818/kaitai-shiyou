import { fmtDate } from './SourceBlock'

// 段落・表のすぐ下に置く出典表記。links は [URL, 表示名] の組
export default function Cite({ links, date = '2026-12-04', note }: { links: [string, string][]; date?: string; note?: string }) {
  return (
    <p className="text-xs text-neutral-500 mt-1">
      （出典：{links.map(([u, l], i) => <span key={u + i}>{i > 0 && '・'}<a href={u} target="_blank" rel="noopener noreferrer" className="underline">{l}</a></span>)}。{fmtDate(date)}確認{note ? `。${note}` : ''}）
    </p>
  )
}
