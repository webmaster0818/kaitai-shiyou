import type { Metadata } from 'next'
import Link from 'next/link'
import Breadcrumbs from '@/components/Breadcrumbs'
import ArticleToc from '@/components/ArticleToc'
import { SourceBlock } from '@/components/SourceBlock'
import Cite from '@/components/Cite'
import Lead from '@/components/Lead'
import Faq from '@/components/Faq'
import EstimateCta from '@/components/EstimateCta'

// 解体の流れと手続き。建設リサイクル法・騒音規制法・振動規制法・大気汚染防止法・不動産登記法・道路交通法（e-Gov）、
// 国交省ほか4省の発注者向け資料、東京都都市整備局、東京電力パワーグリッド、東京ガスネットワーク、東京都水道局・川崎市上下水道局、NTT東日本で 2026-12-04 確認。
// ライフラインは東京エリアの事業者の例として書く（他の地域は各事業者に確認するよう案内）。
const CHECKED = '2026-12-04'
const RECYCLE = 'https://laws.e-gov.go.jp/law/412AC0000000104'
const RECYCLE_REI = 'https://laws.e-gov.go.jp/law/412CO0000000495'
const MLIT_FIG = 'https://www.mlit.go.jp/sogoseisaku/region/recycle/d03project/d0305/irasutokaitaitetuduki.pdf'
const TOKYO_MANUAL = 'https://www.toshiseibi.metro.tokyo.lg.jp/documents/d/toshiseibi/pdf_seisaku_recy_pdf_recy_manual_private_r6'
const TOKYO_QA = 'https://www.toshiseibi.metro.tokyo.lg.jp/ryokuchi_keikan/shoshigen/recy/4'
const TAIBO = 'https://laws.e-gov.go.jp/law/343AC0000000097'
const SOUON = 'https://laws.e-gov.go.jp/law/343AC0000000098'
const SHINDO = 'https://laws.e-gov.go.jp/law/351AC0000000064'
const ENV_SOUON = 'https://www.env.go.jp/info/one-stop/27/008.html'
const ENV_SHINDO = 'https://www.env.go.jp/info/one-stop/28/009.html'
const DOKOHO = 'https://laws.e-gov.go.jp/law/335AC0000000105'
const FUDOSAN = 'https://laws.e-gov.go.jp/law/416AC0000000123'
const TEPCO = 'https://www.tepco.co.jp/pg/electricity-supply/operation/distribution/removal.html'
const TOKYOGAS = 'https://www.tokyo-gas.co.jp/network/engi/removal/index.html'
const TOKYOGAS_FAQ = 'https://support.tokyo-gas.co.jp/faq/show/2166?site_domain=nw'
const TW = 'https://www.waterworks.metro.tokyo.lg.jp/tetsuduki/shiyou'
const KAWASAKI_W = 'https://www.city.kawasaki.jp/800/category/226-21-0-0-0-0-0-0-0-0.html'
const NTT = 'https://www.ntt-east.co.jp/ibaraki/information/detail/20220601_1.html'
const TOKYO_TAX = 'https://www.tax.metro.tokyo.lg.jp/kazei/real_estate/kotei_tosi'

export const metadata: Metadata = {
  title: '解体の流れと手続き｜届出・ライフライン停止・滅失登記まで',
  description: '家の解体の流れを、見積もり・契約から、建設リサイクル法の届出（床面積80㎡以上・着手の7日前まで）、アスベスト事前調査、電気・ガス・水道の停止と撤去、工事、完了報告、建物滅失登記（1か月以内）まで、誰が・どこへ・いつまでに行うかの一覧表とあわせて、法令と公式資料にもとづいて解説します。',
}

type Row = { what: string; who: string; where: string; when: string; basis: string }
const procedures: Row[] = [
  { what: '石綿（アスベスト）の事前調査と結果の書面説明', who: '元請業者（発注者は費用負担・協力）', where: '発注者へ（床面積80㎡以上は行政へ報告）', when: '工事の前', basis: '大気汚染防止法 第18条の15' },
  { what: '分別解体等の計画などの書面説明', who: '元請業者', where: '発注者へ', when: '契約の前', basis: '建設リサイクル法 第12条' },
  { what: '契約書面への分別解体等の方法・解体費用・再資源化等の施設と費用の記載', who: '発注者と元請業者', where: '相互に交付', when: '契約時', basis: '建設リサイクル法 第13条' },
  { what: '対象建設工事の届出（床面積80㎡以上の解体）', who: '発注者（施主）', where: '都道府県知事（建築主事を置く市区町村ではその長）', when: '工事に着手する日の7日前まで', basis: '建設リサイクル法 第10条・施行令第9条' },
  { what: '特定粉じん排出等作業の届出（吹付け石綿などがある場合）', who: '発注者（施主）', where: '都道府県知事等', when: '作業開始の14日前まで', basis: '大気汚染防止法 第18条の17' },
  { what: '特定建設作業の届出（指定地域内でブレーカー等を使い、2日以上にわたる場合）', who: '施工者', where: '市町村長', when: '作業開始の7日前まで', basis: '騒音規制法・振動規制法 第14条' },
  { what: '道路使用許可（道路で作業をする場合）', who: '工事をする者またはその請負人', where: '所轄警察署長', when: '作業の前', basis: '道路交通法 第77条' },
  { what: '再資源化等の完了の書面報告', who: '元請業者', where: '発注者へ', when: '再資源化等の完了後', basis: '建設リサイクル法 第18条' },
  { what: '建物滅失登記の申請', who: '建物の表題部所有者または所有権の登記名義人', where: '法務局', when: '滅失の日から1か月以内', basis: '不動産登記法 第57条' },
]

const faq: { q: string; a: string }[] = [
  { q: '建設リサイクル法の届出は、業者が代わりに出してくれますか。', a: '届出の義務を負うのは発注者（施主）です（建設リサイクル法第10条）。届出をしない、または虚偽の届出をした者には20万円以下の罰金が定められています（第51条第1号）。業者に書類の作成を頼む場合も、届出が提出されたことを控えで確かめてください。' },
  { q: '床面積が80㎡未満の家でも届出は必要ですか。', a: '建設リサイクル法の届出が必要になるのは、解体する部分の床面積の合計が80㎡以上の建築物の解体工事です（施行令第2条）。契約を分けた場合も、1つの契約とみなして判定します。80㎡未満でも、アスベストの事前調査は規模にかかわらず必要です。' },
  { q: '電気やガスは、いつまでに止めればよいですか。', a: '東京電力パワーグリッドは、引込線やメーターの撤去を遅くとも撤去希望日の1週間前までに申し込むよう案内しています（場合によっては準備に6か月以上を要する事例もあるとしています）。東京ガスネットワークは、ガス管の撤去を希望工事日の2週間前を目安に申し込むよう案内しています。地域によって事業者と手続きが異なるため、契約している事業者にご確認ください。' },
  { q: '家の中の家具や家電は、業者がまとめて処分してくれますか。', a: '国土交通省などが作成した発注者向けの資料は、家具・家電などの残置物は、工事着手前に所有者が適正に処理するよう案内しています。業者に処分を頼む場合は、見積もりに含まれるかと、処分の方法を確かめてください。' },
]

export default function Page() {
  return (
    <>
      <Breadcrumbs items={[{ href: '/guide/', label: '解体ガイド' }, { href: '/guide/nagare/', label: '解体の流れと手続き' }]} />
      <h1>解体の流れと手続き｜届出・ライフライン停止・滅失登記まで</h1>

      <p className="mt-4">当サイトでは、家の解体を業者に依頼してから、解体後の登記を終えるまでの流れを、法令の条文と、国土交通省などの公式資料にもとづいてご説明しています。解体工事には、業者が行う手続きと、発注者（施主）が自ら行う手続きがあります。特に、建設リサイクル法の届出と建物滅失登記は発注者・所有者の義務です。</p>

      <Lead title="発注者（施主）が自分で行う主な手続き">
        <ol className="list-decimal pl-5 space-y-1">
          <li><strong>補助金の申請</strong>（使う場合）：多くの自治体で契約・着工の前に申請します。</li>
          <li><strong>家具・家電などの残置物の処理</strong>：工事着手前に所有者が適正に処理します。</li>
          <li><strong>電気・ガス・水道などの停止と撤去の申込み</strong>：東京電力パワーグリッドは1週間前まで、東京ガスネットワークは2週間前が目安としています。</li>
          <li><strong>建設リサイクル法の届出</strong>：床面積80㎡以上の解体は、着手の7日前までに届け出ます。</li>
          <li><strong>建物滅失登記</strong>：取り壊しから1か月以内に法務局へ申請します。</li>
        </ol>
        <Cite links={[[MLIT_FIG, '国土交通省ほか「建物の解体工事に必要な主な手続き」'], [RECYCLE, '建設リサイクル法'], [FUDOSAN, '不動産登記法'], [TEPCO, '東京電力パワーグリッド'], [TOKYOGAS, '東京ガスネットワーク']]} />
      </Lead>

      <ArticleToc>
      <h2>手続きの一覧（誰が・どこへ・いつまでに）</h2>
      <p>当サイトで、解体工事に関係する主な手続きを、法令の条文から1つの表に整理しました。</p>
      <div className="overflow-x-auto mt-3">
        <table className="min-w-[860px] w-full text-sm border border-neutral-200 bg-white">
          <thead className="bg-neutral-50"><tr>{['手続き', '誰が', 'どこへ', 'いつまでに', '根拠'].map((h) => <th key={h} className="text-left p-2 font-medium border-b border-neutral-200">{h}</th>)}</tr></thead>
          <tbody>{procedures.map((r) => <tr key={r.what} className="border-t border-neutral-200 align-top"><td className="p-2 font-bold">{r.what}</td><td className="p-2">{r.who}</td><td className="p-2">{r.where}</td><td className="p-2">{r.when}</td><td className="p-2 text-xs">{r.basis}</td></tr>)}</tbody>
        </table>
      </div>
      <Cite links={[[RECYCLE, '建設リサイクル法'], [RECYCLE_REI, '同法施行令'], [TAIBO, '大気汚染防止法'], [SOUON, '騒音規制法'], [SHINDO, '振動規制法'], [DOKOHO, '道路交通法'], [FUDOSAN, '不動産登記法']]} />

      <h2>1. 見積もりと契約</h2>
      <p>解体を決めたら、補助金を使う場合は先に自治体に相談します（<Link href="/hojokin/" className="underline">空き家解体の補助金</Link>）。業者には、解体工事業の登録または建設業の許可があるかを確かめてから見積もりを頼みます（<Link href="/guide/gyosha-erabikata/" className="underline">解体工事業者の選び方</Link>）。</p>
      <p className="mt-2">床面積80㎡以上の解体では、元請業者は契約の前に、建物の構造、工事着手の時期と工程の概要、分別解体等の計画などを書面で発注者に説明する義務があります（建設リサイクル法第12条）。契約書面には、分別解体等の方法、解体工事に要する費用、再資源化等をするための施設の名称と所在地、再資源化等に要する費用を書き、署名または記名押印して相互に交付します（第13条）。</p>
      <Cite links={[[RECYCLE, '建設リサイクル法 第12条・第13条']]} />
      <p className="mt-2">あわせて、元請業者は石綿（アスベスト）の事前調査を行い、結果を書面で発注者に説明します。詳しくは「<Link href="/guide/asbestos/" className="underline">アスベストの事前調査</Link>」でご説明しています。</p>

      <EstimateCta />

      <h2>2. 建設リサイクル法の届出（発注者の義務）</h2>
      <p>解体する部分の床面積の合計が80㎡以上の建築物の解体工事は、建設リサイクル法の「対象建設工事」です（施行令第2条第1項第1号）。契約を分けても、1つの契約とみなして判定します（同条第2項）。対象建設工事の発注者は、工事に着手する日の7日前までに、建物の構造、工程の概要、分別解体等の計画などを都道府県知事に届け出なければなりません（法第10条）。</p>
      <ul className="list-disc pl-5 space-y-1 mt-2">
        <li><strong>提出先</strong>：建築主事を置く市区町村の区域では、届出の受理はその市区町村長が行います（施行令第9条）。東京都の手引は、工事の場所を所管する特定行政庁である各区が窓口としています。</li>
        <li><strong>「着手」の意味</strong>：東京都は、実際に工事現場で作業を始めるとき（準備工や仮設等を含む）の7日前までに提出するよう案内しています。</li>
        <li><strong>添付書類</strong>：設計図または現状が分かる写真を添付します（分別解体等省令第2条第3項）。</li>
        <li><strong>罰則</strong>：届出をしない、または虚偽の届出をした者は20万円以下の罰金です（法第51条第1号）。</li>
      </ul>
      <Cite links={[[RECYCLE, '建設リサイクル法 第10条・第51条'], [RECYCLE_REI, '同法施行令 第2条・第9条'], [TOKYO_MANUAL, '東京都都市整備局 建設リサイクル法の手引（民間工事等）'], [TOKYO_QA, '東京都都市整備局 Q&A（A8）']]} />

      <h2>3. 残置物の処理とライフラインの停止</h2>
      <p>国土交通省・環境省・厚生労働省・経済産業省が作成した発注者向けの資料は、家具・家電などの残置物は、工事着手前に所有者が適正に処理するよう案内しています。</p>
      <Cite links={[[MLIT_FIG, '国土交通省ほか「建物の解体工事に必要な主な手続き」']]} />
      <p className="mt-3">電気・ガス・水道・電話は、解体の前に停止と設備の撤去を申し込みます。東京エリアの事業者の案内は次のとおりです。ほかの地域は、契約している事業者にご確認ください。</p>
      <div className="overflow-x-auto mt-3">
        <table className="min-w-[760px] w-full text-sm border border-neutral-200 bg-white">
          <thead className="bg-neutral-50"><tr>{['設備', '事業者の案内', '申込みの時期', '出典'].map((h) => <th key={h} className="text-left p-2 font-medium border-b border-neutral-200">{h}</th>)}</tr></thead>
          <tbody>
            <tr className="border-t border-neutral-200 align-top"><td className="p-2 font-bold">電気</td><td className="p-2">引込線・メーターの撤去を申し込む。電気設備がある状態での解体工事は感電のおそれがあり危険。電気の契約が残っている場合は、契約者から小売電気事業者へ連絡</td><td className="p-2">遅くとも撤去希望日の1週間前まで（準備に6か月以上を要する事例もあり）</td><td className="p-2 text-xs"><a href={TEPCO} target="_blank" rel="noopener noreferrer" className="underline">東京電力パワーグリッド</a></td></tr>
            <tr className="border-t border-neutral-200 align-top"><td className="p-2 font-bold">ガス</td><td className="p-2">解体や建替えに伴い、敷地境界でガス管を切り離す（全部撤去）。撤去には立会いが必要</td><td className="p-2">希望工事日の2週間前が目安</td><td className="p-2 text-xs"><a href={TOKYOGAS} target="_blank" rel="noopener noreferrer" className="underline">東京ガスネットワーク</a>・<a href={TOKYOGAS_FAQ} target="_blank" rel="noopener noreferrer" className="underline">FAQ</a></td></tr>
            <tr className="border-t border-neutral-200 align-top"><td className="p-2 font-bold">水道</td><td className="p-2">使用中止の手続きをする（届出がないと、使用していなくても基本料金がかかる）。給水管の撤去などは、委任を受けた指定給水装置工事事業者が行う（川崎市）。水道メーターは水道事業者の所有物</td><td className="p-2">3〜4日前までに（東京都水道局の使用中止）</td><td className="p-2 text-xs"><a href={TW} target="_blank" rel="noopener noreferrer" className="underline">東京都水道局</a>・<a href={KAWASAKI_W} target="_blank" rel="noopener noreferrer" className="underline">川崎市上下水道局</a></td></tr>
            <tr className="border-t border-neutral-200 align-top"><td className="p-2 font-bold">電話</td><td className="p-2">解体前に電話線等の撤去を連絡する（NTT東日本の案内）</td><td className="p-2">記載なし</td><td className="p-2 text-xs"><a href={NTT} target="_blank" rel="noopener noreferrer" className="underline">NTT東日本（茨城）</a></td></tr>
          </tbody>
        </table>
      </div>
      <Cite links={[[TEPCO, '東京電力パワーグリッド'], [TOKYOGAS, '東京ガスネットワーク'], [TW, '東京都水道局'], [KAWASAKI_W, '川崎市上下水道局'], [NTT, 'NTT東日本']]} />
      <p className="mt-2 text-sm">水道を止める時期は、工事で水を使うかどうかも含めて、業者と相談して決めてください。</p>

      <h2>4. 近隣への配慮と、工事中の届出</h2>
      <p>騒音規制法・振動規制法の指定地域内で、ブレーカー（手持式を除く）やさく岩機、一定以上の出力のバックホウなどを使う作業（特定建設作業）を行う場合、施工者は作業開始の7日前までに市町村長に届け出ます（両法第14条）。作業がその日のうちに終わるものは除かれます。道路で作業をする場合は、所轄警察署長の道路使用許可が必要です（道路交通法第77条）。</p>
      <Cite links={[[SOUON, '騒音規制法'], [SHINDO, '振動規制法'], [ENV_SOUON, '環境省 特定建設作業実施届出（騒音）'], [ENV_SHINDO, '同（振動）'], [DOKOHO, '道路交通法 第77条']]} />
      <p className="mt-2">解体工事業者は、営業所と工事現場ごとに、商号、登録番号、技術管理者の氏名などを記載した標識を掲げる義務があります（建設リサイクル法第33条）。国土交通省などの資料は、内装材や屋根ふき材は原則として手壊しで取り外し、その後に上部の構造、基礎の順に解体する流れを示しています。</p>
      <Cite links={[[RECYCLE, '建設リサイクル法 第33条'], [MLIT_FIG, '国土交通省ほか「建物の解体工事に必要な主な手続き」']]} />

      <h2>5. 工事の完了と、解体後の手続き</h2>
      <ul className="list-disc pl-5 space-y-2">
        <li><strong>完了報告</strong>：元請業者は、再資源化等が完了したときは、その旨を発注者に書面で報告します（建設リサイクル法第18条）。</li>
        <li><strong>建物滅失登記</strong>：建物の所有者は、滅失の日から1か月以内に滅失の登記を申請します（不動産登記法第57条）。手続きは「<Link href="/guide/messhitsu-touki/" className="underline">建物滅失登記の手続き</Link>」でご説明しています。</li>
        <li><strong>未登記の家屋</strong>：東京都主税局は、未登記家屋を滅失した場合は都税事務所に家屋異動届書を提出するよう案内しています。</li>
        <li><strong>固定資産税</strong>：1月1日に住宅がない土地は、その年度から住宅用地の特例が適用されません（<Link href="/guide/kotei-shisanzei/" className="underline">解体後の固定資産税</Link>）。</li>
      </ul>
      <Cite links={[[RECYCLE, '建設リサイクル法 第18条'], [FUDOSAN, '不動産登記法 第57条'], [TOKYO_TAX, '東京都主税局']]} />

      <h2>よくある質問</h2>
      <Faq items={faq} />
      <Cite links={[[RECYCLE, '建設リサイクル法'], [RECYCLE_REI, '同法施行令'], [TEPCO, '東京電力パワーグリッド'], [TOKYOGAS, '東京ガスネットワーク'], [MLIT_FIG, '国土交通省ほか']]} />

      <div className="mt-8 rounded-lg bg-[#fdf6f1] p-4 text-sm">
        <p className="font-bold">掲載内容について</p>
        <p className="mt-1">国土交通省ほか4省の発注者向け資料は2018年2月の作成で、その後の石綿の規制の改正は反映されていません。このページでは、石綿の手続きを現行の大気汚染防止法の条文で確かめて掲載しています。ライフラインの手続きは東京エリアの事業者の例です。ご利用前に、各公式サイトにて最新情報をご確認ください。</p>
      </div>

      <SourceBlock checked={CHECKED} sources={[
        { title: 'e-Gov法令検索「建設工事に係る資材の再資源化等に関する法律」', url: RECYCLE },
        { title: 'e-Gov法令検索「建設工事に係る資材の再資源化等に関する法律施行令」', url: RECYCLE_REI },
        { title: '国土交通省・環境省・厚生労働省・経済産業省「建物の解体工事に必要な主な手続き」', url: MLIT_FIG },
        { title: '東京都都市整備局 建設リサイクル法の手引（民間工事等）', url: TOKYO_MANUAL },
        { title: '東京都都市整備局 建設リサイクル法 Q&A', url: TOKYO_QA },
        { title: 'e-Gov法令検索「大気汚染防止法」', url: TAIBO },
        { title: 'e-Gov法令検索「騒音規制法」', url: SOUON },
        { title: 'e-Gov法令検索「振動規制法」', url: SHINDO },
        { title: '環境省 特定建設作業実施届出（騒音規制法）', url: ENV_SOUON },
        { title: '環境省 特定建設作業実施届出（振動規制法）', url: ENV_SHINDO },
        { title: 'e-Gov法令検索「道路交通法」', url: DOKOHO },
        { title: 'e-Gov法令検索「不動産登記法」', url: FUDOSAN },
        { title: '東京電力パワーグリッド「建物解体に伴う引込線等撤去のお手続き」', url: TEPCO },
        { title: '東京ガスネットワーク「敷地内での解体・増改築に伴うガス管撤去工事のお申し込み」', url: TOKYOGAS },
        { title: '東京ガスネットワーク よくある質問', url: TOKYOGAS_FAQ },
        { title: '東京都水道局「手続きに際して」', url: TW },
        { title: '川崎市上下水道局「解体工事の実施について上下水道局からのお願い」', url: KAWASAKI_W },
        { title: 'NTT東日本 茨城事業部のお知らせ', url: NTT },
        { title: '東京都主税局「固定資産税・都市計画税（土地・家屋）」', url: TOKYO_TAX },
      ]} />
      </ArticleToc>
    </>
  )
}
