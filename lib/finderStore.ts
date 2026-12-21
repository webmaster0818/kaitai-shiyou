// トップの「条件から探す」の入力値を、フォームと都道府県別の欄で共有する小さな入れ物（ブラウザ内だけ・送信しない）
import { useSyncExternalStore } from 'react'
import type { Structure } from '@/data/hyojun'

export type FinderState = { pref: string; structure: Structure; area: number } | null
let state: FinderState = null
const subs = new Set<() => void>()
export const setFinder = (s: FinderState) => { state = s; subs.forEach((f) => f()) }
const subscribe = (f: () => void) => { subs.add(f); return () => { subs.delete(f) } }
export const useFinder = () => useSyncExternalStore(subscribe, () => state, () => null)
