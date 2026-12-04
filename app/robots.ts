import type { MetadataRoute } from 'next'
import { site } from './site'

export const dynamic = 'force-static'

// 公開前は各ページの meta robots を noindex にしている（クロールは止めない）
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', allow: '/' }, sitemap: site.url + '/sitemap.xml' }
}
