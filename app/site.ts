// サイト共通の設定（ヘッダー・フッター・メタデータが参照する）
export const site = {
  name: "解体しよう",
  domain: "kaitai-shiyou.com",
  url: "https://kaitai-shiyou.com",
  tagline: "家の解体にかかる費用の目安・補助金・手続き・業者の調べ方を、国や自治体の公式資料で確かめてまとめる情報サイト",
  nav: [
    { href: "/guide/hiyou/", label: "費用の目安" },
    { href: "/hojokin/", label: "補助金" },
    { href: "/guide/nagare/", label: "流れと手続き" },
    { href: "/guide/gyosha-erabikata/", label: "業者の選び方" },
    { href: "/guide/", label: "解体ガイド" },
  ] as { href: string; label: string }[],
}
