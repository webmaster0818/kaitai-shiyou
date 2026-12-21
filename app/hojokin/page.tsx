import type { Metadata } from 'next'
import Link from 'next/link'
import Breadcrumbs from '@/components/Breadcrumbs'
import ArticleToc from '@/components/ArticleToc'
import { SourceBlock, fmtDate } from '@/components/SourceBlock'
import Cite from '@/components/Cite'
import Lead from '@/components/Lead'
import Faq from '@/components/Faq'
import EstimateCta from '@/components/EstimateCta'
import { prefectures } from '@/data/prefectures'
import { hojokin, PREFS, noDedicated, prefNotes, HOJOKIN_CHECKED, HOJOKIN_FIRST_CHECKED, HOJOKIN_CHANGES } from '@/data/hojokin'

// 空き家解体の補助金。国の仕組みは国交省、各制度は自治体の公式ページで 2026-12-04 に確認し、2026-12-21 に全20制度を再確認（data/hojokin.ts）。
// 「受付中」とは書かない（受付状況は日々変わる）。公式に書かれている受付期間・終了の表示をそのまま載せる。
const MLIT_KKR = 'https://www.kkr.mlit.go.jp/kensei/jutaku/ol9a8v0000035gqj-att/r7_2_2.pdf'
const MLIT_PRESS = 'https://www.mlit.go.jp/report/press/house03_hh_000257.html'
const MLIT_PRESS_PDF = 'https://www.mlit.go.jp/report/press/content/001975214.pdf'
const STAT = 'https://www.stat.go.jp/data/jyutaku/2023/pdf/kihon_gaiyou.pdf'
const MLIT_SURVEY = 'https://www.mlit.go.jp/statistics/details/content/001907485.pdf'
const KITAKYUSHU_GUIDE = 'https://www.city.kitakyushu.lg.jp/files/001142171.pdf'
const HABIKINO = 'https://www.city.habikino.lg.jp/material/files/group/48/akiyacp.pdf'
const SHIMANE = 'https://www1.pref.shimane.lg.jp/kenchikujuutaku/yoko_yoryo.data/hyoujunkensetsuhiR8.pdf'

const typeLabel: Record<string, string> = { '空き家': '空き家・老朽家屋', '耐震': '耐震除却', '地区限定': '地区限定', '都の事業': '都の事業' }

// 当サイトの集計（表の制度について）
const total = hojokin.length
const nAkiya = hojokin.filter((h) => h.type === '空き家').length
const nTaishin = hojokin.filter((h) => h.type === '耐震').length
const nContractor = hojokin.filter((h) => h.contractor !== '記載なし').length
const nLocal = hojokin.filter((h) => /市内|区内/.test(h.contractor)).length

export const metadata: Metadata = {
  title: '空き家解体の補助金｜主要都市の制度一覧（上限額・条件・受付期間）',
  description: `空き家・古い家の解体に使える補助金について、国の支援の仕組み（国2/5・自治体2/5・所有者1/5）と、10都道府県の主要都市など${total}制度の上限額・主な条件・施工業者の条件・令和8年度の受付期間を、各自治体の公式ページで${fmtDate(HOJOKIN_CHECKED)}に確かめて一覧にしています。`,
}

const ext = { target: '_blank', rel: 'noopener noreferrer', className: 'underline' } as const

const faq: { q: string; a: string }[] = [
  { q: '解体工事を契約した後に、補助金を申請できますか。', a: '多くの制度では、交付決定の前に契約・着工すると補助の対象外になります。羽曳野市は「除却工事を先に着手（契約）されますと補助対象にはなりません」と案内しています。解体を決めたら、業者と契約する前に、自治体の窓口に相談してください。' },
  { q: '国の補助金を直接申請できますか。', a: '国の空き家対策総合支援事業は、市区町村が行う補助に対して国が支援する仕組みです。所有者が除却する場合の負担割合は国2/5・地方公共団体2/5・所有者1/5とされています。所有者は、お住まいの市区町村の制度に申請します。市区町村に制度がない場合は、この仕組みを利用できません。' },
  { q: 'どの業者に頼んでも補助金は使えますか。', a: '制度によって施工業者の条件が異なります。当サイトで確かめた範囲では、建設業許可または解体工事業登録のある業者に限る制度、市内に本社・営業所がある業者に限る制度があります。業者に見積もりを頼む前に、制度の要件を確かめてください。登録・許可の確かめ方は「解体工事業者の登録名簿の調べ方」でご説明しています。' },
  { q: '補助金の受付はいつ始まりますか。', a: '当サイトで確かめた制度では、4月から5月に受付を始め、予算に達した時点で終了するものが多くありました。令和8年度は、12月21日時点で受付を終了している制度も多くあります。翌年度の受付時期は、各自治体の公式ページや広報でご確認ください。' },
]

export default function Page() {
  return (
    <>
      <Breadcrumbs items={[{ href: '/hojokin/', label: '空き家解体の補助金' }]} />
      <h1>空き家解体の補助金｜主要都市の制度一覧</h1>

      <p className="mt-4">当サイトでは、空き家や古い家の解体に使える自治体の補助金を、各自治体の公式ページで確かめて一覧にしています。補助金は市区町村ごとに制度の有無・上限額・条件が大きく異なり、多くは契約・着工の前に申請が必要です。まず国の仕組みと共通する注意点をご説明し、そのあとに10都道府県の主要都市などの制度を掲載しています。</p>

      <Lead title="空き家解体の補助金のポイント">
        <ol className="list-decimal pl-5 space-y-1">
          <li><strong>申請先は市区町村です。</strong>国は市区町村の補助を支援する仕組みで、所有者が除却する場合の負担割合は国2/5・自治体2/5・所有者1/5です。</li>
          <li><strong>多くの制度は、交付決定の前に契約・着工すると対象外です。</strong></li>
          <li><strong>上限額は制度によって異なります。</strong>当サイトの一覧では10万円から150万円まで幅があります。</li>
          <li><strong>施工業者に条件がある制度があります。</strong>一覧の{total}制度のうち{nContractor}制度が、公式ページや要領で業者の条件を定めています。</li>
        </ol>
        <Cite links={[[MLIT_KKR, '国土交通省 空き家対策総合支援事業（令和8年2月27日資料）']]} note="上限額・業者の条件の件数は当サイトの一覧から集計" />
      </Lead>

      <ArticleToc>
      <h2>国の支援の仕組み</h2>
      <p>国土交通省の空き家対策総合支援事業は、市区町村が行う空き家の除却などを支援する事業です。令和8年度当初予算案は59億円、事業期間は令和8年度から令和12年度までとされています。所有者が除却する場合の負担割合は次のとおりです。</p>
      <div className="overflow-x-auto mt-3">
        <table className="w-full text-sm border border-neutral-200 bg-white">
          <thead className="bg-neutral-50"><tr>{['除却する人', '国', '地方公共団体', '所有者'].map((h) => <th key={h} className="text-left p-3 font-medium border-b border-neutral-200">{h}</th>)}</tr></thead>
          <tbody>
            <tr className="border-t border-neutral-200"><td className="p-3 font-bold">所有者が除却する場合</td><td className="p-3">2/5</td><td className="p-3">2/5</td><td className="p-3">1/5</td></tr>
            <tr className="border-t border-neutral-200"><td className="p-3 font-bold">市区町村が除却する場合</td><td className="p-3">2/5</td><td className="p-3">3/5</td><td className="p-3">—</td></tr>
          </tbody>
        </table>
      </div>
      <Cite links={[[MLIT_KKR, '国土交通省 近畿地方整備局掲載資料「空き家対策総合支援事業」']]} />
      <p className="mt-3">補助の対象として数える工事費には、国の標準除却費（令和8年度：木造36,000円/㎡、非木造51,000円/㎡）が上限として使われます。各自治体の計算方法は「<Link href="/guide/hiyou/" className="underline">解体費用の目安</Link>」で比べています。</p>
      <Cite links={[[SHIMANE, '国住備第768号（島根県掲載）']]} />
      <p className="mt-3">空家等対策計画を策定している市区町村は、令和7年3月31日時点で1,741のうち1,541（88%）です。全国の空き家は900万2千戸（令和5年住宅・土地統計調査）で、このうち賃貸・売却用と二次的住宅を除く空き家は385万6千戸です。国土交通省の調査では、5年以内に取り壊す予定の世帯の24.1％が、除却費用に補助金を利用するとしています。</p>
      <Cite links={[[MLIT_PRESS, '国土交通省 報道発表'], [MLIT_PRESS_PDF, '同 資料'], [STAT, '総務省統計局 令和5年住宅・土地統計調査 確報集計'], [MLIT_SURVEY, '国土交通省 令和6年空き家所有者実態調査（図表4-126）']]} />

      <h2>補助金に共通する注意点</h2>
      <ul className="list-disc pl-5 space-y-2">
        <li><strong>契約・着工の前に申請する</strong>：北九州市の案内は、解体工事に着手する前に「判定依頼申出書」の提出が必要で、「補助金交付決定通知書」を受領した後に解体工事に着手できるとしています。羽曳野市は「除却工事を先に着手（契約）されますと補助対象にはなりません」としています。</li>
        <li><strong>予算に達すると受付が終わる</strong>：一覧の制度の多くが「予算に達し次第終了」「先着順」と定めています。札幌市は、予定数に達した日に届いた申請を抽選としています。</li>
        <li><strong>年度内に工事を終える</strong>：北九州市は2月10日・3月10日など、年度内の期限を定めています。</li>
        <li><strong>建物と所有者の条件</strong>：建築年（昭和56年5月31日以前など）、空き家の期間（1年以上など）、自治体による危険度の判定、税の滞納がないこと、個人に限ることなどが、多くの制度に共通する条件です。</li>
      </ul>
      <Cite links={[[KITAKYUSHU_GUIDE, '北九州市 老朽空き家等除却促進事業の案内（令和8年4月）'], [HABIKINO, '羽曳野市 空き家除却補助の案内'], ['https://www.city.sapporo.jp/s105/102150.html', '札幌市']]} />

      <h2>主要都市の制度一覧</h2>
      <p>10都道府県（東京都・神奈川県・埼玉県・千葉県・北海道・大阪府・愛知県・福岡県・兵庫県・静岡県）の主要都市を中心に、{total}制度を各自治体の公式ページで確かめました。内訳は、空き家・老朽家屋の除却を対象とする制度が{nAkiya}、耐震性が不足する住宅の除却（空き家に限らない）が{nTaishin}、その他（地区限定・都の事業）が{total - nAkiya - nTaishin}です。施工業者を市内・区内の業者に限る制度は{nLocal}制度でした。</p>
      <p className="mt-2 text-sm text-neutral-600">「受付期間」は公式ページに書かれている内容です。受付状況は日々変わるため、申請の前に各自治体にご確認ください。「記載なし」は、公式ページに記載が見当たらなかった項目です。</p>
      {PREFS.map((pref) => {
        const rows = hojokin.filter((h) => h.pref === pref)
        const pn = prefNotes.find((p) => p.pref === pref)
        return (
          <section key={pref} id={`hj-${prefectures.find((p) => p.name === pref)?.slug}`} className="scroll-mt-4">
            <h3 className="font-bold mt-6 text-lg">{pref}</h3>
            {pn && <p className="mt-1 text-sm">{pn.note}（<a href={pn.url} {...ext}>公式ページ</a>）</p>}
            <div className="overflow-x-auto mt-2">
              <table className="min-w-[900px] w-full text-sm border border-neutral-200 bg-white">
                <thead className="bg-neutral-50"><tr>{['自治体・制度名', '上限額・補助率', '主な条件', '施工業者の条件', '受付期間（令和8年度）', '公式URL'].map((h) => <th key={h} className="text-left p-2 font-medium border-b border-neutral-200">{h}</th>)}</tr></thead>
                <tbody>
                  {rows.map((h) => (
                    <tr key={h.city + h.name} className="border-t border-neutral-200 align-top">
                      <td className="p-2 w-48"><span className="font-bold">{h.city}</span><br /><span className="text-xs">{h.name}</span><br /><span className="text-[11px] text-neutral-500">［{typeLabel[h.type]}］</span></td>
                      <td className="p-2">{h.amount}</td>
                      <td className="p-2"><ul className="list-disc pl-4 space-y-0.5">{h.conditions.map((c) => <li key={c}>{c}</li>)}</ul></td>
                      <td className="p-2">{h.contractor}</td>
                      <td className="p-2">{h.period}</td>
                      <td className="p-2 text-xs">
                        <a href={h.url} {...ext}>公式ページ</a>
                        {h.pdf && <><br /><a href={h.pdf.url} {...ext}>{h.pdf.title}</a></>}
                        <br /><span className="text-neutral-500">{h.updated ? `ページ更新：${fmtDate(h.updated)}` : 'ページ更新日の表示なし'}<br />確認日：{fmtDate(HOJOKIN_CHECKED)}</span>
                      </td>
                    </tr>
                  ))}
                  {rows.length === 0 && <tr><td colSpan={6} className="p-2">記載なし</td></tr>}
                </tbody>
              </table>
            </div>
          </section>
        )
      })}
      <p className="text-xs text-neutral-500 mt-2">（出典：表中の各自治体の公式ページ・公式PDF。{fmtDate(HOJOKIN_CHECKED)}確認。愛知県の県の制度は確かめていません。{fmtDate(HOJOKIN_FIRST_CHECKED)}は県のサイトにアクセスできず、{fmtDate(HOJOKIN_CHECKED)}の再確認は表の制度だけを対象としたためです）</p>

      <h3 className="font-bold mt-6 text-lg">{fmtDate(HOJOKIN_CHECKED)}の再確認で更新した項目</h3>
      <p className="mt-1 text-sm">表の{total}制度は{fmtDate(HOJOKIN_FIRST_CHECKED)}に初めて確認し、{fmtDate(HOJOKIN_CHECKED)}にすべての公式ページを開いて再確認しました。内容を更新した制度は次の{HOJOKIN_CHANGES.length}件です。ほかの制度は、前回から変更がないことを確認しています。</p>
      <div className="overflow-x-auto mt-2">
        <table className="min-w-[640px] w-full text-sm border border-neutral-200 bg-white">
          <thead className="bg-neutral-50"><tr>{['自治体', '前回の掲載内容', '更新後'].map((h) => <th key={h} className="text-left p-2 font-medium border-b border-neutral-200">{h}</th>)}</tr></thead>
          <tbody>{HOJOKIN_CHANGES.map((c) => <tr key={c.city} className="border-t border-neutral-200 align-top"><td className="p-2 font-bold whitespace-nowrap">{c.city}</td><td className="p-2">{c.before}</td><td className="p-2">{c.after}</td></tr>)}</tbody>
        </table>
      </div>

      <h3 className="font-bold mt-6 text-lg">空き家の除却に特化した補助が確認できなかった主な都市</h3>
      <ul className="list-disc pl-5 space-y-2 mt-2 text-sm">
        {noDedicated.map((n) => <li key={n.city}><strong>{n.city}</strong>：{n.note}（<a href={n.url} {...ext}>出典</a>）</li>)}
      </ul>
      <p className="text-xs text-neutral-500 mt-2">（{fmtDate(HOJOKIN_CHECKED)}確認。ほかの区・市町村の制度は順次追加します）</p>

      <h2>施工業者の条件を確かめる</h2>
      <p>一覧の{total}制度のうち{nContractor}制度は、建設業許可（解体工事業など）または建設リサイクル法の解体工事業登録のある業者に限る、市内に本社・営業所がある業者に限る、などの条件を定めています。見積もりを頼む業者が条件に合うかは、都道府県の登録名簿や国土交通省の検索システムで確かめられます。調べ方は「<Link href="/guide/kaitai-touroku/" className="underline">解体工事業者の登録名簿の調べ方</Link>」でご説明しています。北海道の登録業者（法人）は「<Link href="/gyosha/hokkaido/" className="underline">北海道の解体工事業者登録一覧</Link>」に掲載しています。</p>

      <EstimateCta note="補助金を使う場合も、業者の見積書は申請書類として必要になることが多くあります。補助の条件に合う業者から、複数の見積もりを取って比べることをおすすめします。" />

      <h2>申請の流れ（一般的な例）</h2>
      <ol className="list-decimal pl-5 space-y-1">
        <li>自治体の窓口に相談し、制度の対象になるかを確かめる（危険度の判定や事前調査を申し込む制度もあります）</li>
        <li>条件に合う業者から見積もりを取る</li>
        <li>交付申請をする</li>
        <li>交付決定の通知を受けてから、業者と契約し、工事に着手する</li>
        <li>工事が終わったら完了報告をし、補助金を請求する</li>
      </ol>
      <p className="mt-2 text-sm">手順と必要書類は自治体ごとに異なります。上の一覧の公式ページでご確認ください。</p>
      <Cite links={[[KITAKYUSHU_GUIDE, '北九州市の案内'], [HABIKINO, '羽曳野市の案内']]} />

      <h2>よくある質問</h2>
      <Faq items={faq} />
      <Cite links={[[HABIKINO, '羽曳野市'], [MLIT_KKR, '国土交通省']]} />

      <p className="mt-6 text-sm">解体の手続き全体は「<Link href="/guide/nagare/" className="underline">解体の流れと手続き</Link>」、解体後の税金は「<Link href="/guide/kotei-shisanzei/" className="underline">解体後の固定資産税</Link>」でご説明しています。</p>

      <SourceBlock checked={HOJOKIN_CHECKED} sources={[
        { title: '国土交通省 空き家対策総合支援事業（近畿地方整備局掲載資料・令和8年2月27日）', url: MLIT_KKR },
        { title: '国土交通省 報道発表（空家等対策計画の策定状況等）', url: MLIT_PRESS },
        { title: '国土交通省 報道発表資料', url: MLIT_PRESS_PDF },
        { title: '総務省統計局 令和5年住宅・土地統計調査 確報集計 結果の概要', url: STAT },
        { title: '国土交通省 令和6年空き家所有者実態調査 報告書', url: MLIT_SURVEY },
        { title: '国住備第768号（令和8年4月7日）島根県掲載', url: SHIMANE },
        { title: '北九州市 老朽空き家等除却促進事業の案内（令和8年4月）', url: KITAKYUSHU_GUIDE },
        { title: '羽曳野市 空き家除却補助の案内', url: HABIKINO },
        ...hojokin.map((h) => ({ title: `${h.city}「${h.name}」`, url: h.url })),
        ...noDedicated.map((n) => ({ title: `${n.city}（空き家の除却補助の確認に使った資料）`, url: n.url })),
        ...prefNotes.map((p) => ({ title: `${p.pref}（空き家対策の公式ページ）`, url: p.url })),
      ]} />
      </ArticleToc>
    </>
  )
}
