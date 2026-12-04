import { Fragment, cloneElement, createElement, isValidElement, type ReactElement, type ReactNode } from 'react'

// 記事ページ共通の目次（2026-11-30 施主「タイトル→画像→リード→サマリ→目次→本文」）。
// 本文（children）の H2 を拾って id を付け、本文の前に目次を出す。既に id がある H2 はその id を使う。
// 部品の中（SourceBlock など）の H2 は対象外。スクロール出現アニメの対象からは外す（data-no-motion）。

type Item = { id: string; label: string }
type Props = { id?: string; children?: ReactNode }

function textOf(node: ReactNode): string {
  if (node == null || typeof node === 'boolean') return ''
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  if (Array.isArray(node)) return node.map(textOf).join('')
  if (isValidElement(node)) return textOf((node as ReactElement<Props>).props.children)
  return ''
}

export default function ArticleToc({ children }: { children: ReactNode }) {
  const items: Item[] = []
  let n = 0
  const walk = (node: ReactNode): ReactNode => {
    if (Array.isArray(node)) return node.map(walk)
    if (!isValidElement(node)) return node
    const el = node as ReactElement<Props>
    if (el.type === 'h2') {
      const id = el.props.id ?? `sec-${++n}`
      items.push({ id, label: textOf(el.props.children) })
      return el.props.id ? el : cloneElement(el, { id })
    }
    if (el.type === Fragment || typeof el.type === 'string') {
      const c = el.props.children
      if (c === undefined) return el
      return Array.isArray(c) ? cloneElement(el, undefined, ...c.map(walk)) : cloneElement(el, undefined, walk(c))
    }
    return el
  }
  const body = Array.isArray(children) ? children.map(walk) : [walk(children)]
  return createElement(
    Fragment,
    null,
    items.length > 0 && (
      <nav key="toc" aria-label="目次" data-no-motion className="mt-6 rounded-lg border border-neutral-200 bg-white p-4">
        <p className="font-bold text-sm">目次</p>
        <ol className="mt-2 list-decimal pl-5 space-y-1 text-sm">
          {items.map((i) => <li key={i.id}><a href={`#${i.id}`} className="underline underline-offset-2">{i.label}</a></li>)}
        </ol>
      </nav>
    ),
    ...body,
  )
}
