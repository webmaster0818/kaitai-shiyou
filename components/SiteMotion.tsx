'use client'
import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

// サイト全体のスクロール出現アニメ（2026-11-25 施主依頼）
// 事故防止: 本文はCSSの既定で常に表示。JSが動き、動きを許す設定のときだけ html に mz-anim を付けて隠す。
// 読み込み時に画面内にあるものはすぐ表示し、3秒たったら残りも全部表示する。
const TARGETS = [
  'main h2', 'main figure', 'main img', 'main table', 'main .overflow-x-auto',
  'main ul', 'main ol', 'main dl', 'main details', 'main .mz-card',
  'main [class*="rounded-lg"]', 'main [class*="rounded-xl"]', 'main [class*="rounded-2xl"]',
].join(',')

export default function SiteMotion() {
  const pathname = usePathname()
  useEffect(() => {
    const html = document.documentElement
    if (!('IntersectionObserver' in window)) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    // 入れ子の二重指定を避ける（外側だけ動かす）。ヒーロー（mz-rise）は読み込み時アニメのまま
    const all = Array.from(document.querySelectorAll<HTMLElement>(TARGETS))
    const set = new Set(all)
    const els = all.filter((el) => {
      if (el.closest('.mz-rise, .mz-hero-img, [data-no-motion]')) return false
      for (let p = el.parentElement; p && p.tagName !== 'MAIN'; p = p.parentElement) if (set.has(p)) return false
      return true
    })
    const vh = window.innerHeight
    els.forEach((el) => {
      el.classList.remove('is-in')
      el.classList.add('mz-rv')
      // 並んだカードは少しずつずらして出す
      const sibs = el.parentElement ? Array.from(el.parentElement.children).filter((c) => c.classList.contains('mz-rv')) : []
      const i = sibs.indexOf(el)
      el.style.transitionDelay = i > 0 ? `${Math.min(i, 5) * 70}ms` : ''
      const r = el.getBoundingClientRect()
      if (r.top < vh && r.bottom > 0) el.classList.add('is-in')
    })
    html.classList.add('mz-anim')

    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target) } })
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 })
    els.forEach((el) => { if (!el.classList.contains('is-in')) io.observe(el) })
    // 安全策: 3秒後、画面内と画面より上にあるのに出ていないものは強制的に表示（IOが動かない環境の保険）
    const reveal = () => els.forEach((el) => { if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add('is-in') })
    const safety = window.setInterval(reveal, 3000)
    return () => { io.disconnect(); window.clearInterval(safety); els.forEach((el) => el.classList.add('is-in')) }
  }, [pathname])
  return null
}
