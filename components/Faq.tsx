export default function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <dl className="space-y-4">
      {items.map((f) => (
        <div key={f.q}>
          <dt className="font-bold">Q. {f.q}</dt>
          <dd className="mt-1">A. {f.a}</dd>
        </div>
      ))}
    </dl>
  )
}
