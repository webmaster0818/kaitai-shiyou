import type { Metadata } from 'next'
import Link from 'next/link'
import Breadcrumbs from '@/components/Breadcrumbs'

export const metadata: Metadata = {
  title: '運営者情報・編集方針',
  description: '解体しようの運営者情報と編集方針です。解体の費用・補助金・手続き・業者の登録制度は、法令と国・自治体の公式資料で確かめ、出典と確認日を記載しています。',
}

const policies: [string, string][] = [
  ['法令と国・自治体の公式資料で確かめた情報だけを掲載します', '手続き・義務・期限は e-Gov 法令検索の条文と、国土交通省・環境省・厚生労働省・法務局・総務省などの公式ページで確かめています。補助金は各自治体の公式ページで確かめています。他の比較サイトや個人のブログの情報は、出典として使いません。'],
  ['出典と確認日を記載します', '補助金の上限額や受付期間は年度ごとに変わります。各ページの段落・表ごとに出典のURLと確認日を記載し、定期的に確かめ直します。'],
  ['根拠のない相場は掲載しません', '解体費用には、国や自治体が公表する平均価格がありません。当サイトでは、国が補助金の計算に使う単価など、公的な資料に書かれている数字だけを、その数字が何を表すかとあわせて掲載します。独自に作った相場や、出典のない坪単価は載せません。'],
  ['業者の名簿は、公的な名簿の利用条件を確かめてから扱います', '解体工事業者の登録名簿・建設業許可の情報は、都道府県と国土交通省が公開しています。業者名を当サイトに転載するのは、転載を認める利用条件を確かめられた名簿だけとし、それ以外は公式の名簿へのリンクと調べ方を案内します。'],
  ['口コミの創作や独自の点数付けは行いません', '出典のない口コミ、★の評価、根拠のない順位、架空の監修者は載せません。'],
  ['確かめられない項目は掲載しません', '公式資料に記載がない項目は、推測で埋めずに、その旨と問い合わせ先を記載します。'],
  ['広告の掲載について', '当サイトはアフィリエイトプログラムに参加する予定です。報酬の有無によって掲載の内容を変えることはありません。広告・PRを含む旨は、全ページの上部に表示しています。'],
]

export default function Page() {
  return (
    <>
      <Breadcrumbs items={[{ href: '/about/', label: '運営者情報・編集方針' }]} />
      <h1>運営者情報・編集方針</h1>

      <h2>運営者情報</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm border border-neutral-200 bg-white">
          <tbody>
            {[['サイト名', '解体しよう'], ['URL', 'https://kaitai-shiyou.com/'], ['運営', '株式会社MediaX'], ['事業内容', '情報メディアの企画・運営']].map(([a, b]) => (
              <tr key={a} className="border-t border-neutral-200">
                <th className="text-left align-top p-3 w-32 bg-neutral-50 font-medium">{a}</th>
                <td className="p-3">{b}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>当サイトについて</h2>
      <p>当サイトは、家の解体を考えている方が、費用の考え方、使える補助金、必要な届出や登記、業者の登録・許可の確かめ方を、契約の前に調べられるようにするための情報サイトです。当サイトは解体工事の事業者ではなく、見積もりや工事の受付も行っていません。</p>

      <h2>編集方針</h2>
      <ol className="list-decimal pl-5 space-y-3">
        {policies.map(([t, d]) => (
          <li key={t}><strong>{t}</strong><br /><span className="text-sm">{d}</span></li>
        ))}
      </ol>

      <p className="mt-8 text-sm text-neutral-600"><Link href="/guide/" className="underline">解体ガイドの一覧</Link>・<Link href="/terms/" className="underline">利用規約</Link>・<Link href="/privacy/" className="underline">プライバシーポリシー</Link></p>
    </>
  )
}
