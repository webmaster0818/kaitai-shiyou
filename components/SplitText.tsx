// 見出しを1字ずつ下から出す（動きの名前「スプリットテキスト」）。HTMLには全文がそのまま入る（検索エンジン・読み上げはそのまま読める）
export default function SplitText({ text, delay = 0, step = 45 }: { text: string; delay?: number; step?: number }) {
  let i = 0
  return (
    <span aria-label={text}>
      {text.split('\n').map((line, li) => (
        <span key={li} className="block" aria-hidden="true">
          {[...line].map((ch) => {
            const d = delay + step * i++
            return <span key={i} className="mz-char" style={{ animationDelay: `${d}ms` }}>{ch === ' ' ? ' ' : ch}</span>
          })}
        </span>
      ))}
    </span>
  )
}
