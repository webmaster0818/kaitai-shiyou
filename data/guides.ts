// 解体ガイドの記事一覧（トップ・ガイド一覧・sitemap が参照する）。記事を足したらここに足す
export type Guide = { href: string; title: string; summary: string; group: '費用と補助金' | '手続き' | '業者選び' }
export const guides: Guide[] = [
  { href: '/guide/hiyou/', title: '解体費用の目安と見積もりの見方', summary: '国が補助金の計算に使う標準の単価、費用が変わる要因、見積書で確かめる項目', group: '費用と補助金' },
  { href: '/hojokin/', title: '空き家解体の補助金（自治体別一覧）', summary: '国の支援の仕組み、補助金に共通する条件、主要都市の制度の上限額・受付期間', group: '費用と補助金' },
  { href: '/guide/kotei-shisanzei/', title: '解体後の固定資産税', summary: '住宅用地の特例が外れる時期と、税額が変わる仕組み', group: '費用と補助金' },
  { href: '/guide/nagare/', title: '解体の流れと手続き', summary: '見積もりから滅失登記まで。建設リサイクル法の届出、ライフラインの停止', group: '手続き' },
  { href: '/guide/messhitsu-touki/', title: '建物滅失登記の手続き', summary: '取り壊しから1か月以内の申請、必要書類、未登記の建物の届出', group: '手続き' },
  { href: '/guide/asbestos/', title: 'アスベストの事前調査', summary: '解体前の調査・報告の義務、発注者がすること、調査費用の補助', group: '手続き' },
  { href: '/guide/gyosha-erabikata/', title: '解体工事業者の選び方', summary: '解体工事業登録と建設業許可の違い、名簿での確かめ方、契約前の確認項目', group: '業者選び' },
  { href: '/guide/kaitai-touroku/', title: '解体工事業者の登録名簿の調べ方（都道府県別）', summary: '10都道府県の登録名簿の公開形式・時点・件数と、国の許可業者の検索方法', group: '業者選び' },
]
