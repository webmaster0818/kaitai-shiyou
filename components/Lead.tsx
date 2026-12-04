import type { ReactNode } from 'react'

// 記事冒頭の要点ボックス（検索意図に1画面目で答える）
export default function Lead({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mt-4 rounded-lg border-l-4 bg-white p-4" style={{ borderColor: 'var(--accent)' }}>
      <p className="font-bold text-sm" style={{ color: 'var(--accent)' }}>{title}</p>
      <div className="mt-1 text-[15px]">{children}</div>
    </div>
  )
}
