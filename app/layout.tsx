import type { Metadata } from 'next'
import './globals.css'
import PrBar from '@/components/PrBar'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import SiteMotion from '@/components/SiteMotion'
import { site } from './site'

// 公開前は検索に出さない（公開日に下の robots の1行を削除して index に切り替える）。
// noindex はこの meta robots だけで行っている。public/_headers は置いていない（X-Robots-Tag は使わない）。
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}｜家の解体の費用・補助金・手続きを公式資料で確かめる`, template: `%s｜${site.name}` },
  description: site.tagline,
  alternates: { canonical: './' },
  robots: { index: false, follow: false },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body>
        <PrBar />
        <Header />
        <main className="mx-auto max-w-5xl px-4 py-8">{children}</main>
        <Footer />
        <SiteMotion />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'WebSite', name: site.name, url: site.url + '/' }) }} />
      </body>
    </html>
  )
}
