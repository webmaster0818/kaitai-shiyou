import type { Metadata } from 'next'
import Link from 'next/link'
import EstimateCta from '@/components/EstimateCta'
import AreaFinder from '@/components/AreaFinder'
import EstimateSlot from '@/components/EstimateSlot'
import HouseIllust from '@/components/HouseIllust'
import CountUp from '@/components/CountUp'
import SplitText from '@/components/SplitText'
import Cite from '@/components/Cite'
import Faq from '@/components/Faq'
import { SourceBlock, fmtDate } from '@/components/SourceBlock'
import { prefectures, regions, regionSlug } from '@/data/prefectures'
import { hojokin, PREFS, HOJOKIN_CHECKED } from '@/data/hojokin'
import { meibo, MEIBO_CHECKED } from '@/data/kaitai-meibo'
import { hokkaidoRegs, HOKKAIDO_ASOF } from '@/data/hokkaido-kaitai'
import { HYOJUN } from '@/data/hyojun'

// トップ（2026-12-22 作り替え：施主 12/15 依頼「解体業者とのマッチングサービス風」）。
// 構成：FV（イラスト＋条件フォーム）→ 地図から探す（都道府県別の掲載情報）→ 条件で探す → ご依頼の流れ → 費用の目安 → FAQ。
// 掲載するのは当サイトで確かめた既存のデータだけ（補助金 data/hojokin.ts・登録名簿 data/kaitai-meibo.ts・北海道の登録業者・国の標準除却費）。
// 業者の創作・口コミ・★・独自の点数は載せない。見積もりの導線は既存の「準備中」枠（EstimateCta）のまま。個人情報を受け付けるフォームは置かない。
export const metadata: Metadata = {
  title: { absolute: '解体しよう｜家の解体の費用・補助金・手続きを公式資料で確かめる' },
  description: '家の解体を考えたときに調べる、費用の目安（国の標準の単価）、空き家解体の補助金（自治体別）、建設リサイクル法の届出・建物滅失登記などの手続き、解体工事業者の登録・許可の確かめ方を、法令と国・自治体の公式資料にもとづいてまとめています。',
}

const RECYCLE = 'https://laws.e-gov.go.jp/law/412AC0000000104'
const TAIBO = 'https://laws.e-gov.go.jp/law/343AC0000000097'
const ISHI_CUSTOMER = 'https://www.ishiwata.mhlw.go.jp/customer/'
const FUDOSAN = 'https://laws.e-gov.go.jp/law/416AC0000000123'
const ETSURAN = 'https://etsuran2.mlit.go.jp/TAKKEN/'
const HOKKAIDO_MEIBO = 'https://www.pref.hokkaido.lg.jp/kn/ksk/kenjohp/sinsa/kaitai.html'

const covered = PREFS as readonly string[]
const isCovered = (name: string) => covered.includes(name)
const slugOf = (name: string) => prefectures.find((p) => p.name === name)!.slug
const finderPrefs = prefectures
  .slice()
  .sort((a, b) => a.code - b.code)
  .map((p) => ({ name: p.name, slug: p.slug, covered: isCovered(p.name), region: p.region }))
const nAkiya = hojokin.filter((h) => h.type === '空き家').length
const yen = (n: number) => n.toLocaleString('ja-JP')
const man = (n: number) => (n / 10000).toLocaleString('ja-JP', { maximumFractionDigits: 1 })

const conditions: { href: string; title: string; body: string }[] = [
  { href: '/hojokin/', title: '補助金が使える制度を探す', body: `${PREFS.length}都道府県・${hojokin.length}制度の上限額、条件、施工業者の条件、受付期間を一覧で確かめられます。` },
  { href: '/hojokin/', title: '空き家を解体したい', body: `空き家・老朽家屋の除却を対象とする制度（一覧のうち${nAkiya}制度）と、共通する条件をご説明しています。` },
  { href: '/guide/asbestos/', title: 'アスベストの事前調査', body: '解体前の事前調査は建物の規模にかかわらず必要です。発注者が負担する費用と、業者から受け取る書類をまとめています。' },
  { href: '/guide/kaitai-touroku/', title: '登録・許可のある業者を確かめる', body: '都道府県の解体工事業者登録名簿と、国土交通省の許可業者検索の使い方をご説明しています。' },
  { href: '/guide/gyosha-erabikata/', title: '業者の選び方・契約前の確認', body: '契約前の書面説明、契約書に記載する4項目、廃棄物の処理責任など、法律で決まっている確認項目です。' },
  { href: '/guide/kotei-shisanzei/', title: '解体後の固定資産税', body: '住宅用地の特例が外れる時期と、税額が変わる仕組みをご説明しています。' },
]

const flow: { n: string; title: string; body: string; href: string; link: string }[] = [
  { n: '01', title: '見積もり', body: '複数の業者から見積もりを取り、内訳を比べます。補助金を使う場合は、多くの制度で契約の前に申請が必要です。', href: '/guide/hiyou/', link: '見積書で確かめる項目' },
  { n: '02', title: '現地調査', body: '業者が建物と敷地を確認します。解体前のアスベストの事前調査は規模にかかわらず必要で、建築物は2023年10月から有資格者が行います。', href: '/guide/asbestos/', link: 'アスベストの事前調査' },
  { n: '03', title: '契約', body: '床面積80㎡以上の解体では、契約前に書面での説明を受け、契約書に解体工事の費用と再資源化等の費用などを分けて記載します。発注者は着手の7日前までに届け出ます。', href: '/guide/gyosha-erabikata/', link: '契約前の確認項目' },
  { n: '04', title: '工事', body: '電気・ガス・水道などの停止や撤去を事前に依頼します。床面積80㎡以上の解体では、再資源化等の完了を業者が書面で報告します。', href: '/guide/nagare/', link: '解体の流れと手続き' },
  { n: '05', title: '滅失登記', body: '建物の所有者は、取り壊しから1か月以内に法務局へ建物滅失登記を申請します。怠ると10万円以下の過料の対象になります。', href: '/guide/messhitsu-touki/', link: '建物滅失登記の手続き' },
]

const faq: { q: string; a: string }[] = [
  { q: '当サイトから解体業者に見積もりを依頼できますか。', a: '当サイトでは、お名前や連絡先などの個人情報をお預かりするフォームは設けていません。一括見積もりサービスのご案内は準備中です。業者に直接見積もりを依頼する前に、都道府県の登録名簿や国土交通省の検索システムで、解体工事業登録または建設業許可があるかを確かめてください。' },
  { q: '費用の目安は、どのように計算していますか。', a: `延べ床面積に、国が補助金の算定に使う標準除却費（${HYOJUN.year}：木造${yen(HYOJUN.wood)}円/㎡、非木造${yen(HYOJUN.nonwood)}円/㎡）を掛けて計算しています。標準除却費は補助の対象として数える工事費の上限の単価で、市場の解体工事の価格ではありません。国や自治体が公表する解体費用の平均・相場は、当サイトで確かめた範囲では見つかりませんでした。` },
  { q: '掲載している都道府県はどこですか。', a: `補助金と登録名簿の情報は、${covered.join('・')}の${PREFS.length}都道府県を掲載しています。ほかの道府県は現在掲載しておりません。登録名簿は各都道府県の公式ページで、補助金はお住まいの市区町村の窓口でご確認ください。` },
  { q: '北海道の業者一覧は、おすすめの業者ですか。', a: `北海道が公表している解体工事業者登録一覧表（${fmtDate(HOKKAIDO_ASOF)}現在）から、法人の商号・登録番号・所在の市町村・有効期間を転記したものです。登録の有無を確かめるための一覧で、順位付けやおすすめは行っていません。` },
  { q: '補助金は、業者と契約した後でも申請できますか。', a: '当サイトで確かめた制度の多くは、交付決定の前に契約・着工すると補助の対象外になります。業者と契約する前に、自治体の窓口に相談してください。' },
]

export default function Page() {
  return (
    <>
      {/* 1. ファーストビュー */}
      <section className="kz-hero" aria-labelledby="kz-h1" data-no-motion>
        <div className="kz-hero-inner">
          <div className="kz-hero-text">
            <p className="kz-eyebrow">解体業者さがし・補助金・費用の目安</p>
            <h1 id="kz-h1" className="kz-h1"><SplitText text={'家の解体の費用・補助金・\n手続きを、公式資料で確かめる'} step={28} /></h1>
            <p className="mt-3 text-[15px] text-neutral-700">都道府県・建物の種類・延べ床面積を選ぶと、その地域の補助金、解体工事業者の登録名簿、国の標準除却費による費用の目安をまとめて確認できます。<span className="hidden sm:inline">掲載している情報には、すべて出典と確認日を記載しています。</span></p>
          </div>
          <figure className="kz-hero-fig">
            <div className="mz-hero-img"><HouseIllust className="block h-full w-full" /></div>
            <figcaption className="kz-cap">イラスト（イメージ）</figcaption>
          </figure>
          <div className="kz-hero-form">
            <AreaFinder prefs={finderPrefs} />
          </div>
        </div>
      </section>

      {/* 掲載データの規模（数字はすべて出典つき） */}
      <section className="mt-8 grid gap-3 sm:grid-cols-3" aria-label="掲載している情報">
        <div className="kz-stat">
          <p className="kz-stat-num"><CountUp value={hojokin.length} /><span className="kz-stat-unit">制度</span></p>
          <p className="kz-stat-label">{PREFS.length}都道府県の解体の補助金</p>
          <p className="kz-stat-note">各自治体の公式ページで{fmtDate(HOJOKIN_CHECKED)}確認</p>
        </div>
        <div className="kz-stat">
          <p className="kz-stat-num"><CountUp value={hokkaidoRegs.length} /><span className="kz-stat-unit">社</span></p>
          <p className="kz-stat-label">北海道の登録解体工事業者（法人）</p>
          <p className="kz-stat-note">北海道の登録一覧表（{fmtDate(HOKKAIDO_ASOF)}現在）から転記</p>
        </div>
        <div className="kz-stat">
          <p className="kz-stat-num"><CountUp value={HYOJUN.wood} /><span className="kz-stat-unit">円/㎡</span></p>
          <p className="kz-stat-label">国の標準除却費（木造・{HYOJUN.year}）</p>
          <p className="kz-stat-note">補助金の算定に使う上限の単価。{fmtDate(HYOJUN.checked)}確認</p>
        </div>
      </section>
      <Cite links={[['/hojokin/', '空き家解体の補助金（当サイト）'], [HOKKAIDO_MEIBO, '北海道 解体工事業者登録'], [HYOJUN.source, HYOJUN.sourceTitle]]} date={HOJOKIN_CHECKED} note={`北海道の名簿・標準除却費は${fmtDate(MEIBO_CHECKED)}確認`} />

      {/* 2. 地図から探す */}
      <h2 id="map">地図から解体の情報を探す</h2>
      <p>都道府県を選ぶと、その地域の補助金、解体工事業者の登録名簿、費用の目安を確認できます。色の濃い{PREFS.length}都道府県は、当サイトで補助金と登録名簿を確かめて掲載している地域です。</p>
      <div className="kz-map mt-4" role="list" aria-label="都道府県から探す">
        {prefectures.map((p) => {
          const on = isCovered(p.name)
          return (
            <a key={p.code} role="listitem" href={on ? `#area-${p.slug}` : '#area-other'} className={on ? 'is-on' : ''} style={{ gridColumn: p.col + 1, gridRow: p.row + 1 }} title={on ? `${p.name}の掲載情報` : `${p.name}（現在掲載しておりません）`}>
              {p.short}
            </a>
          )
        })}
      </div>
      <p className="mt-2 text-xs text-neutral-600"><span className="kz-legend is-on" />掲載あり　<span className="kz-legend" />現在掲載しておりません（確かめ方をご案内します）</p>
      <nav className="mt-3 text-sm" aria-label="地方別の都道府県">
        {regions.map((r) => (
          <p key={r} id={`region-${regionSlug[r]}`} className="mt-1"><span className="font-bold">{r}：</span>
            {prefectures.filter((p) => p.region === r).sort((a, b) => a.code - b.code).map((p, i) => (
              <span key={p.slug}>{i > 0 && '・'}<a href={isCovered(p.name) ? `#area-${p.slug}` : '#area-other'} className={isCovered(p.name) ? 'underline font-bold' : 'underline text-neutral-600'}>{p.short}</a></span>
            ))}
          </p>
        ))}
      </nav>

      <section id="area" className="mt-6 grid gap-4 md:grid-cols-2 scroll-mt-4" aria-label="都道府県別の掲載情報">
        {PREFS.map((pref) => {
          const rows = hojokin.filter((h) => h.pref === pref)
          const m = meibo.find((x) => x.pref === pref)
          const slug = slugOf(pref)
          return (
            <article key={pref} id={`area-${slug}`} className="kz-area scroll-mt-4">
              <h3 className="text-lg font-bold">{pref}</h3>
              <EstimateSlot pref={pref} />
              <p className="kz-area-h">補助金（当サイトで確かめた制度：{rows.length}件）</p>
              <ul className="mt-1 space-y-2 text-sm">
                {rows.map((h) => (
                  <li key={h.city + h.name}>
                    <span className="font-bold">{h.city}</span>　{h.name}
                    <span className="block text-xs text-neutral-600">上限・補助率：{h.amount}</span>
                    <span className="block text-xs text-neutral-600">受付：{h.period}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-1 text-xs"><Link href={`/hojokin/#hj-${slug}`} className="underline">{pref}の補助金の条件・施工業者の条件を見る ›</Link></p>
              <p className="kz-area-h">解体工事業者の登録名簿</p>
              {m && (
                <p className="mt-1 text-sm">
                  {m.format === '確認できず' ? '確認日に県の名簿ページを表示できず、内容を確かめられませんでした。' : `${m.format}・${m.asof}・${m.count}`}
                  （<a href={m.url} target="_blank" rel="noopener noreferrer" className="underline">公式の名簿</a>）
                </p>
              )}
              {pref === '北海道' && <p className="mt-1 text-sm"><Link href="/gyosha/hokkaido/" className="underline font-bold">北海道の登録解体工事業者（法人{hokkaidoRegs.length}社）の一覧を見る ›</Link></p>}
              <p className="mt-2 text-[11px] text-neutral-500">補助金は{fmtDate(HOJOKIN_CHECKED)}、登録名簿は{fmtDate(MEIBO_CHECKED)}に公式ページで確認</p>
            </article>
          )
        })}
        <article id="area-other" className="kz-area scroll-mt-4 md:col-span-2">
          <h3 className="text-lg font-bold">上記以外の道府県</h3>
          <EstimateSlot other covered={[...covered]} />
          <p className="mt-2 text-sm">上記以外の道府県の補助金・登録名簿は、現在掲載しておりません。次の方法でご確認いただけます。</p>
          <ul className="mt-2 list-disc pl-5 text-sm space-y-1">
            <li>解体の補助金：お住まいの市区町村の窓口・公式サイトでご確認ください。国の空き家対策総合支援事業は、市区町村の補助を国が支援する仕組みのため、申請先は市区町村です（<Link href="/hojokin/" className="underline">補助金の仕組み</Link>）。</li>
            <li>解体工事業者の登録：都道府県の建設リサイクル法の担当ページで、登録名簿が公開されています（<Link href="/guide/kaitai-touroku/" className="underline">名簿の調べ方</Link>）。</li>
            <li>建設業許可：国土交通省の<a href={ETSURAN} target="_blank" rel="noopener noreferrer" className="underline">建設業者・宅建業者等企業情報検索システム</a>で、許可の有無を検索できます。</li>
          </ul>
        </article>
      </section>

      {/* 3. 条件で探す */}
      <h2>条件で探す</h2>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {conditions.map((c) => (
          <li key={c.title}>
            <Link href={c.href} className="mz-card block !text-left h-full">
              <span className="font-bold" style={{ color: 'var(--accent)' }}>{c.title} ›</span>
              <span className="block mt-1 text-sm text-neutral-600">{c.body}</span>
            </Link>
          </li>
        ))}
      </ul>

      {/* 4. ご依頼の流れ */}
      <h2>解体工事のご依頼の流れ</h2>
      <p>見積もりから建物滅失登記まで、発注者（施主）が関わる手続きを5つの段階でご説明します。</p>
      <ol className="kz-flow mt-3">
        {flow.map((f) => (
          <li key={f.n} className="kz-flow-item">
            <span className="kz-flow-n">{f.n}</span>
            <p className="font-bold">{f.title}</p>
            <p className="mt-1 text-sm text-neutral-700">{f.body}</p>
            <p className="mt-1 text-sm"><Link href={f.href} className="underline">{f.link} ›</Link></p>
          </li>
        ))}
      </ol>
      <Cite links={[[RECYCLE, '建設リサイクル法 第10条・第12条・第13条・第18条'], [TAIBO, '大気汚染防止法'], [ISHI_CUSTOMER, '厚生労働省 石綿総合情報ポータルサイト'], [FUDOSAN, '不動産登記法 第57条・第164条']]} />

      <EstimateCta />

      {/* 5. 費用の目安 */}
      <h2>解体費用の目安（国の標準除却費）</h2>
      <p>国や自治体が公表する解体費用の平均・相場はないため、当サイトでは、国が補助金の算定に使う標準除却費と延べ床面積を掛けた額を「目安」としてご紹介しています。計算式は「延べ床面積（㎡）× 標準除却費（円/㎡）」です。</p>
      <div className="overflow-x-auto mt-3">
        <table className="w-full min-w-[520px] text-sm border border-neutral-200 bg-white">
          <thead className="bg-neutral-50"><tr>{['構造', `標準除却費（${HYOJUN.year}）`, '延べ床面積 80㎡', '100㎡', '120㎡'].map((h) => <th key={h} className="text-left p-3 font-medium border-b border-neutral-200">{h}</th>)}</tr></thead>
          <tbody>
            {([['木造', HYOJUN.wood], ['非木造（鉄骨造・RC造）', HYOJUN.nonwood]] as const).map(([k, u]) => (
              <tr key={k} className="border-t border-neutral-200">
                <td className="p-3 font-bold">{k}</td><td className="p-3">{yen(u)}円/㎡</td>
                {[80, 100, 120].map((a) => <td key={a} className="p-3">目安 {man(a * u)}万円</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Cite links={[[HYOJUN.source, HYOJUN.sourceTitle]]} date={HYOJUN.checked} note="面積ごとの額は当サイトで「延べ床面積×標準除却費」として計算" />
      <p className="mt-3 text-sm">標準除却費は、補助の対象として数える工事費の<strong>上限の単価</strong>で、実際の解体工事の価格を示すものではありません。家財の処分、アスベストの除去、重機が入れない敷地などの条件で、実際の費用は変わります。自治体が補助金の算定に使う単価の比較と、見積書で確かめる項目は「<Link href="/guide/hiyou/" className="underline">解体費用の目安と見積もりの見方</Link>」でご説明しています。</p>

      <h2>よくある質問</h2>
      <Faq items={faq} />

      <h2>当サイトの掲載方針</h2>
      <p>解体費用には、国や自治体が公表する平均価格がありません。当サイトでは、独自に作った相場や出典のない坪単価は掲載せず、国が補助金の計算に使う単価など公的な資料に書かれている数字だけを、その数字が何を表すかとあわせて掲載しています。業者の口コミの創作や独自の点数付け、順位付けも行っていません。詳しくは「<Link href="/about/" className="underline">運営者情報・編集方針</Link>」をご覧ください。</p>

      <SourceBlock sources={[
        { title: '各自治体の解体（除却）補助制度の公式ページ（一覧は「空き家解体の補助金」に掲載）', url: 'https://kaitai-shiyou.com/hojokin/' },
        ...meibo.map((m) => ({ title: `${m.pref} 解体工事業者の登録名簿のページ`, url: m.url })),
        { title: HYOJUN.sourceTitle, url: HYOJUN.source },
        { title: 'e-Gov法令検索「建設工事に係る資材の再資源化等に関する法律」', url: RECYCLE },
        { title: 'e-Gov法令検索「大気汚染防止法」', url: TAIBO },
        { title: '厚生労働省 石綿総合情報ポータルサイト（発注者・施主）', url: ISHI_CUSTOMER },
        { title: 'e-Gov法令検索「不動産登記法」', url: FUDOSAN },
        { title: '国土交通省 建設業者・宅建業者等企業情報検索システム', url: ETSURAN },
      ]} />
    </>
  )
}
