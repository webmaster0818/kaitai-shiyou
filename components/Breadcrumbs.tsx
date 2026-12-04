import Link from 'next/link'
import { site } from '@/app/site'

export type Crumb = { href: string; label: string }

// 先頭の「トップ」は自動で付ける。最後の項目は現在のページ
export default function Breadcrumbs({ items }: { items: Crumb[] }) {
  const all = [{ href: '/', label: 'トップ' }, ...items]
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: all.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.label, item: site.url + c.href })),
  }
  return (
    <nav aria-label="パンくずリスト" className="text-xs text-neutral-600 mb-4">
      <ol className="flex flex-wrap gap-1">
        {all.map((c, i) => (
          <li key={c.href} className="flex gap-1">
            {i < all.length - 1 ? <><Link href={c.href} className="hover:underline">{c.label}</Link><span>›</span></> : <span aria-current="page">{c.label}</span>}
          </li>
        ))}
      </ol>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </nav>
  )
}
