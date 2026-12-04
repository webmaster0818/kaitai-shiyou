import Link from 'next/link'
import { site } from '@/app/site'

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-neutral-200 bg-white text-sm">
      <div className="mx-auto max-w-5xl px-4 py-8 space-y-3">
        <p className="font-bold">{site.name}</p>
        <p className="text-neutral-600">{site.tagline}です。掲載している制度・金額・手続きは、国や自治体の公式サイトで確かめた日付とあわせて載せています。制度は年度ごとに変わるため、申請や契約の前に、必ず公式サイトで最新の内容をご確認ください。</p>
        <nav className="flex flex-wrap gap-4">
          {site.nav.map((n) => (
            <Link key={n.href} href={n.href} className="hover:underline">{n.label}</Link>
          ))}
        </nav>
        <nav className="flex flex-wrap gap-4 text-neutral-600">
          <Link href="/about/" className="hover:underline">運営者情報・編集方針</Link>
          <Link href="/terms/" className="hover:underline">利用規約</Link>
          <Link href="/privacy/" className="hover:underline">プライバシーポリシー</Link>
        </nav>
        <p className="text-neutral-500">© {site.name}（運営：株式会社MediaX）</p>
      </div>
    </footer>
  )
}
