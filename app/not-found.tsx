import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = { title: 'ページが見つかりません', robots: { index: false, follow: false } }

export default function NotFound() {
  return (
    <>
      <h1>ページが見つかりません</h1>
      <p className="mt-4">お探しのページは、移動または削除された可能性があります。</p>
      <p className="mt-4"><Link href="/" className="underline">トップページへ戻る</Link>・<Link href="/guide/" className="underline">解体ガイドの一覧</Link></p>
    </>
  )
}
