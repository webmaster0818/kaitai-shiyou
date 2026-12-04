import type { Metadata } from 'next'
import Link from 'next/link'
import Breadcrumbs from '@/components/Breadcrumbs'
import { guides } from '@/data/guides'

export const metadata: Metadata = {
  title: '解体ガイド（記事一覧）',
  description: '家の解体の費用の目安、空き家解体の補助金、建設リサイクル法の届出や建物滅失登記などの手続き、解体工事業者の登録・許可の確かめ方を、公的な資料にもとづいて解説する記事の一覧です。',
}

const groups = ['費用と補助金', '手続き', '業者選び'] as const

export default function Page() {
  return (
    <>
      <Breadcrumbs items={[{ href: '/guide/', label: '解体ガイド' }]} />
      <h1>解体ガイド（記事一覧）</h1>
      <p className="mt-4">当サイトの記事は、法令の条文と、国・自治体・法務局などの公式資料で確かめた内容にもとづいています。各記事の段落・表ごとに出典と確認日を記載しています。</p>
      {groups.map((g) => (
        <section key={g}>
          <h2>{g}</h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {guides.filter((x) => x.group === g).map((x) => (
              <li key={x.href}>
                <Link href={x.href} className="mz-card block !text-left h-full">
                  <span className="font-bold" style={{ color: 'var(--accent)' }}>{x.title}</span>
                  <span className="block mt-1 text-sm text-neutral-600">{x.summary}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  )
}
