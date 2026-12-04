import type { MetadataRoute } from 'next'
import { site } from './site'
import { guides } from '@/data/guides'

export const dynamic = 'force-static'

// 記事は data/guides.ts から自動で入る。それ以外のページを足したら、ここにも足す
const fixed = ['/', '/guide/', '/gyosha/hokkaido/', '/about/', '/terms/', '/privacy/']

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...fixed, ...guides.map((g) => g.href)].filter((p, i, a) => a.indexOf(p) === i)
  return paths.map((p) => ({ url: site.url + p }))
}
