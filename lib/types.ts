// 事実はすべて「値・出典・確認日」をセットで持つ。値が確かめられないときは value を null にする（推測で埋めない）
export type Source = { title: string; url: string }
export type Fact<T = number | string> = {
  value: T | null
  source?: Source
  checked?: string // YYYY-MM-DD（公式で確かめた日）
  note?: string
}
