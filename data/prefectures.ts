// 都道府県（タイル地図の位置つき）。水まわりくらべ（同じ運営者）の data/prefectures.ts を流用し、URLの断片用に slug を追加。
//col/row は 13列のタイル地図の位置で、実際の地形を簡略化したもの
export type Region = '北海道・東北' | '関東' | '中部' | '近畿' | '中国・四国' | '九州・沖縄'
export type Pref = { code: number; slug: string; name: string; short: string; region: Region; col: number; row: number }

const P = (code: number, slug: string, name: string, region: Region, col: number, row: number): Pref => ({ code, slug, name, short: name.replace(/[都府県]$/, '').replace('北海道', '北海道'), region, col, row })

export const prefectures: Pref[] = [
  P(1, 'hokkaido', '北海道', '北海道・東北', 12, 0),
  P(2, 'aomori', '青森県', '北海道・東北', 11, 1),
  P(5, 'akita', '秋田県', '北海道・東北', 10, 2), P(3, 'iwate', '岩手県', '北海道・東北', 11, 2),
  P(6, 'yamagata', '山形県', '北海道・東北', 10, 3), P(4, 'miyagi', '宮城県', '北海道・東北', 11, 3),
  P(17, 'ishikawa', '石川県', '中部', 7, 4), P(16, 'toyama', '富山県', '中部', 8, 4), P(15, 'niigata', '新潟県', '中部', 9, 4), P(7, 'fukushima', '福島県', '北海道・東北', 10, 4),
  P(32, 'shimane', '島根県', '中国・四国', 2, 5), P(31, 'tottori', '鳥取県', '中国・四国', 3, 5), P(28, 'hyogo', '兵庫県', '近畿', 4, 5), P(26, 'kyoto', '京都府', '近畿', 5, 5),
  P(18, 'fukui', '福井県', '中部', 6, 5), P(21, 'gifu', '岐阜県', '中部', 7, 5), P(20, 'nagano', '長野県', '中部', 8, 5), P(10, 'gunma', '群馬県', '関東', 9, 5), P(9, 'tochigi', '栃木県', '関東', 10, 5), P(8, 'ibaraki', '茨城県', '関東', 11, 5),
  P(35, 'yamaguchi', '山口県', '中国・四国', 1, 6), P(34, 'hiroshima', '広島県', '中国・四国', 2, 6), P(33, 'okayama', '岡山県', '中国・四国', 3, 6), P(27, 'osaka', '大阪府', '近畿', 4, 6), P(29, 'nara', '奈良県', '近畿', 5, 6),
  P(25, 'shiga', '滋賀県', '近畿', 6, 6), P(23, 'aichi', '愛知県', '中部', 7, 6), P(19, 'yamanashi', '山梨県', '中部', 8, 6), P(11, 'saitama', '埼玉県', '関東', 9, 6), P(13, 'tokyo', '東京都', '関東', 10, 6), P(12, 'chiba', '千葉県', '関東', 11, 6),
  P(41, 'saga', '佐賀県', '九州・沖縄', 0, 7), P(40, 'fukuoka', '福岡県', '九州・沖縄', 1, 7), P(38, 'ehime', '愛媛県', '中国・四国', 2, 7), P(37, 'kagawa', '香川県', '中国・四国', 3, 7), P(30, 'wakayama', '和歌山県', '近畿', 4, 7),
  P(24, 'mie', '三重県', '近畿', 5, 7), P(22, 'shizuoka', '静岡県', '中部', 7, 7), P(14, 'kanagawa', '神奈川県', '関東', 9, 7),
  P(42, 'nagasaki', '長崎県', '九州・沖縄', 0, 8), P(43, 'kumamoto', '熊本県', '九州・沖縄', 1, 8), P(44, 'oita', '大分県', '九州・沖縄', 2, 8), P(39, 'kochi', '高知県', '中国・四国', 3, 8), P(36, 'tokushima', '徳島県', '中国・四国', 4, 8),
  P(46, 'kagoshima', '鹿児島県', '九州・沖縄', 0, 9), P(45, 'miyazaki', '宮崎県', '九州・沖縄', 1, 9),
  P(47, 'okinawa', '沖縄県', '九州・沖縄', 0, 10),
]
export const regions: Region[] = ['北海道・東北', '関東', '中部', '近畿', '中国・四国', '九州・沖縄']
export const regionSlug: Record<Region, string> = { '北海道・東北': 'hokkaido-tohoku', 関東: 'kanto', 中部: 'chubu', 近畿: 'kinki', '中国・四国': 'chugoku-shikoku', '九州・沖縄': 'kyushu-okinawa' }
export const prefByName = (name: string) => prefectures.find((p) => p.name === name || p.short === name)

export const prefBySlug = (slug: string) => prefectures.find((p) => p.slug === slug)
