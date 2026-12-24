import type { Metadata } from 'next'
import './globals.css'
import PrBar from '@/components/PrBar'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import SiteMotion from '@/components/SiteMotion'
import { site } from './site'

// 2026-12-24 施主 mi26rock の公開 Yes により、公開前の meta robots（noindex, nofollow）を外して index に切り替えた。
// public/_headers は置いていない（X-Robots-Tag は使わない）。404 ページだけ not-found.tsx で noindex。
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}｜家の解体の費用・補助金・手続きを公式資料で確かめる`, template: `%s｜${site.name}` },
  description: site.tagline,
  alternates: { canonical: './' },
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
