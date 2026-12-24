import type { MetadataRoute } from 'next'
import { site } from './site'

export const dynamic = 'force-static'

// 2026-12-24 公開。クロールはすべて許可
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', allow: '/' }, sitemap: site.url + '/sitemap.xml' }
}
