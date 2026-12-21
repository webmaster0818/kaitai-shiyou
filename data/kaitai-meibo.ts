// 都道府県の解体工事業者登録名簿の公開状況（各県の名簿ページ・サイトポリシーで 2026-12-04 確認）。
// /guide/kaitai-touroku/ とトップの都道府県別の掲載情報が参照する。
export const MEIBO_CHECKED = '2026-12-04'

export type Reg = { pref: string; format: string; asof: string; count: string; url: string; reuse: string }
export const meibo: Reg[] = [
  { pref: '北海道', format: 'PDF（振興局別）', asof: '令和8年10月31日現在', count: '542件', url: 'https://www.pref.hokkaido.lg.jp/kn/ksk/kenjohp/sinsa/kaitai.html', reuse: 'CC BY（北海道のサイトポリシー・名簿ページにCC-BYの表示）' },
  { pref: '東京都', format: 'PDF', asof: '令和8年10月末時点', count: '2,344件', url: 'https://www.toshiseibi.metro.tokyo.lg.jp/ryokuchi_keikan/shoshigen/recy/6', reuse: '著作権法上認められた場合を除き無断の複製・転用は不可（サイトポリシー）' },
  { pref: '神奈川県', format: 'Excel・PDF', asof: '令和8年11月末現在', count: '約1,580件', url: 'https://www.pref.kanagawa.jp/docs/u2h/cnt/f531856/p449157.html', reuse: '「引用」等の著作権法上認められている範囲で利用可（サイトポリシー）' },
  { pref: '埼玉県', format: 'Excel（県内・県外）', asof: '2026年10月分（ファイル名の表記）', count: '1,755件（県内1,018・県外737）', url: 'https://www.pref.saitama.lg.jp/a1002/shigoto/kensetsugyo/kensetsu/kaitai/index.html', reuse: '転載は各担当課の承認が必要（サイトポリシー）' },
  { pref: '千葉県', format: 'Excel・PDF', asof: '令和8年11月20日現在', count: '約1,414件', url: 'https://www.pref.chiba.lg.jp/gikan/jigyousha/recycle/recycle/touroku.html', reuse: '著作権法上認められた場合を除き無断の複製・転用は不可（サイトポリシー）' },
  { pref: '大阪府', format: 'Excel・PDF', asof: '令和8年3月31日現在', count: '約813件', url: 'https://www.pref.osaka.lg.jp/o130200/kenshin/kaitai/index.html', reuse: '名簿ページに商用利用・二次配布を許可しない旨の記載' },
  { pref: '愛知県', format: '確認できず', asof: '確認できず', count: '確認できず', url: 'https://www.pref.aichi.jp/site/kensetsugyo-fudosangyo/dl-page-kaitaimeibo.html', reuse: '確認日にページを表示できず未確認' },
  { pref: '福岡県', format: 'PDF', asof: '令和8年3月末現在', count: '476件', url: 'https://www.pref.fukuoka.lg.jp/contents/kaitai1.html', reuse: '著作権の帰属の記載のみで、転載を認める記載なし' },
  { pref: '兵庫県', format: 'PDF', asof: '令和8年10月末現在', count: '579件', url: 'https://web.pref.hyogo.lg.jp/ks02/kaitai.html', reuse: '名簿ページに加工・変更したものの二次配布を許可しない旨の記載' },
  { pref: '静岡県', format: 'PDF（登録番号順・市町順）', asof: '令和8年11月30日時点', count: '478件', url: 'https://www.pref.shizuoka.jp/machizukuri/kokyokoji/kensetsu/1003486/1028870.html', reuse: '著作権法上認められた場合を除き無断の複製・転用は不可（サイトポリシー）' },
]
