// ファーストビューのイラスト：解体を検討している古い木造2階建ての家（当サイトで作成したSVG。写真ではない）
export default function HouseIllust({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 480 360" preserveAspectRatio="xMidYMid slice" className={className} role="img" aria-label="解体前の古い木造2階建ての家のイラスト">
      <defs>
        <linearGradient id="kz-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fde7d6" /><stop offset="1" stopColor="#fbfaf7" /></linearGradient>
        <linearGradient id="kz-roof" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4b5563" /><stop offset="1" stopColor="#374151" /></linearGradient>
      </defs>
      <rect width="480" height="360" rx="24" fill="url(#kz-sky)" />
      <circle cx="392" cy="74" r="30" fill="#fdba74" opacity=".55" />
      {/* 地面 */}
      <rect x="0" y="292" width="480" height="68" fill="#e7e1d6" />
      {/* 2階 */}
      <rect x="150" y="118" width="170" height="78" fill="#a16207" opacity=".85" />
      <path d="M130 124 L235 72 L340 124 Z" fill="url(#kz-roof)" />
      <path d="M130 124 L340 124" stroke="#1f2937" strokeWidth="4" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M${150 + i * 25} 112 L${150 + i * 25} 124`} stroke="#6b7280" strokeWidth="2" opacity=".5" />)}
      <rect x="170" y="140" width="46" height="38" fill="#fef3c7" stroke="#78350f" strokeWidth="3" />
      <path d="M193 140 V178 M170 159 H216" stroke="#78350f" strokeWidth="2" />
      <rect x="250" y="140" width="46" height="38" fill="#d6d3d1" stroke="#78350f" strokeWidth="3" />
      <path d="M262 146 L284 172" stroke="#78350f" strokeWidth="2" opacity=".6" />
      {/* 1階 */}
      <path d="M96 204 L160 182 L310 182 L374 204 Z" fill="url(#kz-roof)" />
      <rect x="110" y="204" width="250" height="90" fill="#b45309" opacity=".8" />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => <path key={i} d={`M${118 + i * 25} 206 V292`} stroke="#78350f" strokeWidth="1.5" opacity=".35" />)}
      <rect x="132" y="226" width="70" height="44" fill="#fef3c7" stroke="#78350f" strokeWidth="3" />
      <path d="M167 226 V270" stroke="#78350f" strokeWidth="2" />
      <rect x="236" y="222" width="44" height="72" fill="#57534e" stroke="#292524" strokeWidth="3" />
      <rect x="300" y="226" width="42" height="40" fill="#d6d3d1" stroke="#78350f" strokeWidth="3" />
      {/* 傷み（はがれ・つる草） */}
      <path d="M320 214 q8 10 0 20 q-8 10 0 20" stroke="#4d7c0f" strokeWidth="3" fill="none" />
      <path d="M352 210 q-6 14 2 26 q6 12 -2 30" stroke="#4d7c0f" strokeWidth="3" fill="none" />
      <circle cx="322" cy="226" r="4" fill="#65a30d" /><circle cx="350" cy="248" r="4" fill="#65a30d" /><circle cx="318" cy="252" r="3.5" fill="#65a30d" />
      <path d="M206 120 l14 6 -6 8" stroke="#1f2937" strokeWidth="2" fill="none" opacity=".5" />
      {/* 塀と雑草 */}
      <rect x="40" y="262" width="60" height="32" fill="#d6d3d1" stroke="#a8a29e" strokeWidth="2" />
      <rect x="370" y="262" width="70" height="32" fill="#d6d3d1" stroke="#a8a29e" strokeWidth="2" />
      {[60, 84, 120, 210, 300, 392, 420].map((x, i) => <path key={i} d={`M${x} 296 l-6 -16 M${x} 296 l0 -20 M${x} 296 l7 -15`} stroke="#4d7c0f" strokeWidth="2.5" />)}
      {/* 「解体予定」の札 */}
      <g transform="translate(392 214)">
        <rect x="-2" y="20" width="4" height="58" fill="#78350f" />
        <rect x="-34" y="-6" width="68" height="30" rx="4" fill="#fff" stroke="#c2410c" strokeWidth="2.5" />
        <text x="0" y="14" textAnchor="middle" fontSize="13" fontWeight="700" fill="#c2410c">解体予定</text>
      </g>
    </svg>
  )
}
