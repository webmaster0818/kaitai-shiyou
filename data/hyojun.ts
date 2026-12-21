// 国の標準除却費（令和8年度）。国土交通事務次官通知 国住備第768号（令和8年4月7日）第9 不良住宅等除却費(2)。
// /guide/hiyou/ と同じ値・同じ出典（島根県のページに掲載された通知）で、2026-12-04 確認。
// 補助金の額を計算するときの上限の単価で、市場の解体工事の価格ではない。
export const HYOJUN = {
  year: '令和8年度',
  wood: 36000, // 木造 円/㎡
  nonwood: 51000, // 非木造 円/㎡
  source: 'https://www1.pref.shimane.lg.jp/kenchikujuutaku/yoko_yoryo.data/hyoujunkensetsuhiR8.pdf',
  sourceTitle: '国住備第768号（令和8年4月7日）島根県掲載',
  checked: '2026-12-04',
} as const

export type Structure = 'wood' | 'steel' | 'rc'
export const STRUCTURES: { v: Structure; label: string; kind: '木造' | '非木造' }[] = [
  { v: 'wood', label: '木造', kind: '木造' },
  { v: 'steel', label: '鉄骨造', kind: '非木造' },
  { v: 'rc', label: 'RC造（鉄筋コンクリート造）', kind: '非木造' },
]
export const unitOf = (s: Structure) => (s === 'wood' ? HYOJUN.wood : HYOJUN.nonwood)
