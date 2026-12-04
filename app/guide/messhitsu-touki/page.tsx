import type { Metadata } from 'next'
import Link from 'next/link'
import Breadcrumbs from '@/components/Breadcrumbs'
import ArticleToc from '@/components/ArticleToc'
import { SourceBlock } from '@/components/SourceBlock'
import Cite from '@/components/Cite'
import Lead from '@/components/Lead'
import Faq from '@/components/Faq'

// 建物滅失登記。不動産登記法・登録免許税法（e-Gov）、法務局の申請書様式・記載例、東京都主税局・秋田市で 2026-12-04 確認。
// 土地家屋調査士の報酬の相場は公的資料で確かめていないため書かない。
// 登録免許税：法務局のページに明記はない。登録免許税法第2条・別表第一に滅失の登記が掲げられていないことを条文で確認して書く。
const CHECKED = '2026-12-04'
const FUDOSAN = 'https://laws.e-gov.go.jp/law/416AC0000000123'
const TOROKU = 'https://laws.e-gov.go.jp/law/342AC0000000035'
const MOJ_FORM = 'https://houmukyoku.moj.go.jp/homu/minji79.html'
const MOJ_EX = 'https://houmukyoku.moj.go.jp/homu/content/001189459.pdf'
const MOJ_5 = 'https://houmukyoku.moj.go.jp/homu/fudousan5.html'
const TOKYO_TAX = 'https://www.tax.metro.tokyo.lg.jp/kazei/real_estate/kotei_tosi'
const AKITA = 'https://www.city.akita.lg.jp/faq/zeikein/1003661/1002870.html'

export const metadata: Metadata = {
  title: '建物滅失登記の手続き｜期限・必要書類・未登記の場合',
  description: '家を取り壊した後の建物滅失登記について、申請する人と期限（滅失の日から1か月以内）、過料、法務局の申請書様式と必要書類（取り壊した業者の証明書など）、登録免許税の扱い、未登記の家屋の届出を、不動産登記法と法務局の公式資料にもとづいて解説します。',
}

const docs: [string, string, string][] = [
  ['登記申請書', '法務局の様式（「4 建物の滅失」）と記載例を使って作成', '法務局ホームページ'],
  ['建物滅失証明書（取り壊した工事請負人の証明書）', '解体工事の請負人が作成', '解体業者'],
  ['工事請負人が法人の場合：代表者の資格を証する書面（登記事項証明書など）と代表者の印鑑証明書', '申請書に会社法人等番号を記載すれば省略できる', '解体業者（法務局）'],
  ['工事請負人が個人の場合：個人の印鑑証明書', '—', '解体業者'],
  ['住民票の写しなど', '登記記録上の住所と現在の住所が異なる場合', '市区町村'],
]

const faq: { q: string; a: string }[] = [
  { q: '滅失登記をしないとどうなりますか。', a: '不動産登記法第57条は、建物が滅失したときは、表題部所有者または所有権の登記名義人が、滅失の日から1か月以内に滅失の登記を申請しなければならないと定めています。申請を怠ったときは、10万円以下の過料の対象になります（第164条第1項）。' },
  { q: '滅失登記に登録免許税はかかりますか。', a: '登録免許税は、登録免許税法の別表第一に掲げる登記などについて課されます（同法第2条）。当サイトで別表第一の不動産の登記の項を確かめたところ、建物の滅失の登記は掲げられていませんでした。' },
  { q: '取り壊した業者から証明書をもらえなかった場合はどうすればよいですか。', a: '法務局の記載例は、添付情報として建物を取り壊した工事請負人の証明書（建物滅失証明書）を示しています。証明書が用意できない場合の扱いは、申請する建物を管轄する法務局にご相談ください。解体工事の契約の際に、滅失証明書と、法人の場合は会社法人等番号を受け取れるかを業者に確かめておくと手続きが円滑です。' },
  { q: '登記されていない古い家を取り壊しました。', a: '未登記の家屋には滅失登記の申請はありませんが、固定資産税の課税をやめるための届出が必要です。東京都主税局は、未登記家屋を滅失した場合は区の都税事務所の資産評価班に家屋異動届書を、秋田市は資産税課に家屋滅失届を提出するよう案内しています。' },
]

export default function Page() {
  return (
    <>
      <Breadcrumbs items={[{ href: '/guide/', label: '解体ガイド' }, { href: '/guide/messhitsu-touki/', label: '建物滅失登記の手続き' }]} />
      <h1>建物滅失登記の手続き｜期限・必要書類・未登記の場合</h1>

      <p className="mt-4">当サイトでは、家を取り壊した後に必要な建物滅失登記について、不動産登記法の条文と法務局の申請書様式・記載例にもとづいてご説明しています。滅失登記は、建物がなくなったことを登記記録に反映させる手続きで、建物の所有者に申請の義務があります。</p>

      <Lead title="建物滅失登記の要点">
        <ol className="list-decimal pl-5 space-y-1">
          <li><strong>申請する人</strong>：建物の表題部所有者または所有権の登記名義人</li>
          <li><strong>期限</strong>：滅失の日から1か月以内（怠ると10万円以下の過料の対象）</li>
          <li><strong>申請先</strong>：建物の所在地を管轄する法務局</li>
          <li><strong>主な添付書類</strong>：取り壊した業者の建物滅失証明書と、業者の資格証明・印鑑証明書（会社法人等番号の記載で省略可）</li>
          <li><strong>登録免許税</strong>：登録免許税法の別表第一に掲げられていません</li>
        </ol>
        <Cite links={[[FUDOSAN, '不動産登記法 第57条・第164条'], [MOJ_EX, '法務局 建物滅失登記の申請書記載例'], [TOROKU, '登録免許税法 第2条・別表第一']]} />
      </Lead>

      <ArticleToc>
      <h2>申請する人と期限</h2>
      <p>不動産登記法第57条は「建物が滅失したときは、表題部所有者又は所有権の登記名義人…は、その滅失の日から一月以内に、当該建物の滅失の登記を申請しなければならない」と定めています。申請を怠ったときは、10万円以下の過料の対象になります（第164条第1項）。刑事罰の罰金ではなく、過料と定められています。</p>
      <Cite links={[[FUDOSAN, 'e-Gov 不動産登記法 第57条・第164条']]} />

      <h2>必要書類</h2>
      <p>法務局が公開している建物滅失登記の申請書の記載例（令和6年3月29日更新）にもとづき、必要書類を整理しました。</p>
      <div className="overflow-x-auto mt-3">
        <table className="min-w-[640px] w-full text-sm border border-neutral-200 bg-white">
          <thead className="bg-neutral-50"><tr>{['書類', '内容・注意点', '用意する先'].map((h) => <th key={h} className="text-left p-3 font-medium border-b border-neutral-200">{h}</th>)}</tr></thead>
          <tbody>{docs.map((r) => <tr key={r[0]} className="border-t border-neutral-200 align-top">{r.map((c, i) => <td key={i} className={`p-3${i === 0 ? ' font-bold' : ''}`}>{c}</td>)}</tr>)}</tbody>
        </table>
      </div>
      <Cite links={[[MOJ_EX, '法務局 建物滅失登記の申請書記載例（PDF）'], [MOJ_FORM, '法務局「不動産登記の申請書様式について」']]} />
      <p className="mt-3">申請書の様式と記載例は、法務局の「<a href={MOJ_FORM} target="_blank" rel="noopener noreferrer" className="underline">不動産登記の申請書様式について</a>」の「4 建物の滅失」からダウンロードできます。法務局は、建物を取り壊した場合に滅失登記が必要であることを「<a href={MOJ_5} target="_blank" rel="noopener noreferrer" className="underline">建物を取り壊した／建物を新築した</a>」でも案内しています。</p>

      <h2>手続きの流れ</h2>
      <ol className="list-decimal pl-5 space-y-1">
        <li>解体工事の完了後、業者から建物滅失証明書（と、必要に応じて資格証明書・印鑑証明書、または会社法人等番号）を受け取る</li>
        <li>法務局の様式で登記申請書を作成する</li>
        <li>建物の所在地を管轄する法務局に申請する</li>
      </ol>
      <p className="mt-2 text-sm">申請の方法（窓口・郵送・オンライン）や、申請書の書き方の詳細は、管轄の法務局にご確認ください。</p>
      <Cite links={[[MOJ_EX, '法務局 申請書記載例'], [FUDOSAN, '不動産登記法 第57条']]} />

      <h2>登録免許税の扱い</h2>
      <p>登録免許税法第2条は、登録免許税を「別表第一に掲げる登記…について課する」と定めています。当サイトで別表第一の不動産の登記の項を確かめたところ、建物の滅失の登記は掲げられていませんでした。このため、滅失登記の申請に登録免許税はかかりません。なお、法務局のページにはこの点の明記は見当たりませんでした。</p>
      <Cite links={[[TOROKU, 'e-Gov 登録免許税法 第2条・別表第一']]} />

      <h2>未登記の家屋を取り壊した場合</h2>
      <p>登記されていない家屋には滅失登記の申請はありませんが、固定資産税の課税台帳から外すための届出が必要です。</p>
      <ul className="list-disc pl-5 space-y-1 mt-2">
        <li>東京都主税局（23区）：「未登記家屋を滅失した場合又は諸事情により滅失登記が遅れる場合は、速やかに当該家屋が所在した区の都税事務所の資産評価班に家屋異動届書をご提出ください」</li>
        <li>秋田市：「未登記の家屋の場合は資産税課に『家屋滅失届』を提出してください」</li>
      </ul>
      <p className="mt-2">登記されている建物は、滅失登記をすると法務局から都税事務所（市町村）に通知されます（東京都主税局）。</p>
      <Cite links={[[TOKYO_TAX, '東京都主税局「固定資産税・都市計画税（土地・家屋）」'], [AKITA, '秋田市 よくある質問']]} />

      <h2>固定資産税との関係</h2>
      <p>家屋がなくなると、その翌年度から家屋には固定資産税が課税されなくなります。一方で、住宅が建っていた土地は住宅用地の特例が適用されなくなり、翌年度の土地の固定資産税・都市計画税が上昇することがあります（東京都主税局）。詳しくは「<Link href="/guide/kotei-shisanzei/" className="underline">解体後の固定資産税</Link>」でご説明しています。</p>
      <Cite links={[[TOKYO_TAX, '東京都主税局']]} />

      <h2>よくある質問</h2>
      <Faq items={faq} />
      <Cite links={[[FUDOSAN, '不動産登記法'], [TOROKU, '登録免許税法'], [MOJ_EX, '法務局'], [TOKYO_TAX, '東京都主税局'], [AKITA, '秋田市']]} />

      <p className="mt-6 text-sm">解体前後の手続き全体は「<Link href="/guide/nagare/" className="underline">解体の流れと手続き</Link>」でご説明しています。</p>

      <SourceBlock checked={CHECKED} sources={[
        { title: 'e-Gov法令検索「不動産登記法」', url: FUDOSAN },
        { title: 'e-Gov法令検索「登録免許税法」', url: TOROKU },
        { title: '法務局「不動産登記の申請書様式について」', url: MOJ_FORM },
        { title: '法務局 建物滅失登記の申請書記載例（PDF）', url: MOJ_EX },
        { title: '法務局「建物を取り壊した／建物を新築した」', url: MOJ_5 },
        { title: '東京都主税局「固定資産税・都市計画税（土地・家屋）」', url: TOKYO_TAX },
        { title: '秋田市 よくある質問（家屋を取り壊したとき）', url: AKITA },
      ]} />
      </ArticleToc>
    </>
  )
}
