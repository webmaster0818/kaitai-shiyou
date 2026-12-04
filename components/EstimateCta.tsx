// ⚠️ プレースホルダー（2026-12-04）：見積もりサービスへの導線。
// 施主から ASP の広告コードをまだ受け取っていないため、リンク・計測タグは入れていない。
// 広告コードを受け取ったら、この部品の中身だけを差し替える（各ページは <EstimateCta /> を置くだけ）。
// 差し替えるときは、広告である旨（PR表記）をこの部品の中にも残すこと。
export default function EstimateCta({ note }: { note?: string }) {
  return (
    <aside data-placeholder="estimate-cta" className="mt-8 rounded-lg border-2 border-dashed border-neutral-300 bg-white p-4 text-sm">
      <p className="font-bold">解体工事の見積もりを比べる</p>
      <p className="mt-1 text-neutral-600">{note ?? '解体工事は、同じ建物でも業者によって見積もりの内容と金額が異なります。複数の業者から見積もりを取り、内訳を比べることをおすすめします。'}</p>
      <p className="mt-2 text-xs text-neutral-500">一括見積もりサービスのご案内は準備中です。</p>
    </aside>
  )
}
