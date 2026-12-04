import Link from 'next/link'
import { site } from '@/app/site'

export default function Header() {
  return (
    <header className="border-b border-neutral-200 bg-white">
      <div className="mx-auto max-w-5xl px-4 py-3 flex flex-wrap items-center justify-between gap-2">
        <Link href="/" className="font-bold text-lg" style={{ color: 'var(--accent)' }}>{site.name}</Link>
        <nav className="flex flex-wrap gap-4 text-sm">
          {site.nav.map((n) => (
            <Link key={n.href} href={n.href} className="hover:underline">{n.label}</Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
