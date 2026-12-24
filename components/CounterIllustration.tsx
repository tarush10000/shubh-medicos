/** The pharmacy counter: shelves of medicines, the shop sign, and the pharmacist. Decorative. */
export default function CounterIllustration() {
  const shelf = "#D9CBB0";
  const C = { slate: "#2E4A5F", leaf: "#4FAE6A", blush: "#EFC2B0", sand: "#E6D9BD", mist: "#CFE7D6", white: "#FFFFFF" };
  // [x, width, height, colour] — boxes stand on a shelf line
  const rows: [number, [number, number, number, string, number?][]][] = [
    [160, [[52, 22, 34, C.leaf], [78, 18, 26, C.slate], [100, 26, 38, C.blush], [130, 16, 28, C.sand], [150, 24, 36, C.mist], [178, 20, 30, C.leaf], [202, 14, 22, C.slate]]],
    [210, [[52, 16, 30, C.slate, 5], [72, 16, 30, C.slate, 5], [96, 30, 24, C.blush], [130, 22, 38, C.leaf], [156, 26, 28, C.sand], [186, 24, 34, C.mist]]],
    [260, [[52, 28, 30, C.mist], [84, 20, 38, C.blush], [108, 24, 26, C.slate], [136, 18, 34, C.leaf, 5], [158, 30, 22, C.sand], [192, 18, 30, C.blush]]],
  ];
  return (
    <svg viewBox="0 0 520 420" role="presentation" aria-hidden="true" focusable="false">
      <defs>
        <clipPath id="card"><rect width="520" height="420" rx="22" /></clipPath>
      </defs>
      <g clipPath="url(#card)">
        <rect width="520" height="420" fill="#FBF6EA" />
        <rect y="300" width="520" height="120" fill="#F0E5CC" />

        {/* shop sign with the real logo */}
        <rect x="150" y="26" width="220" height="62" rx="10" fill={C.white} stroke="#E6DAC0" strokeWidth="2" />
        <image href="/logo.png" x="168" y="32" width="184" height="50" preserveAspectRatio="xMidYMid meet" />

        {/* shelves */}
        <rect x="36" y="110" width="194" height="196" rx="8" fill={C.white} stroke="#E6DAC0" strokeWidth="2" />
        {rows.map(([base, boxes]) => (
          <g key={base}>
            {boxes.map(([x, w, h, fill, r = 2]) => (
              <rect key={x} x={x} y={base - h} width={w} height={h} rx={r} fill={fill} />
            ))}
            <rect x="44" y={base} width="178" height="6" rx="2" fill={shelf} />
          </g>
        ))}
        <rect x="48" y="272" width="82" height="26" rx="4" fill="#F4EEDF" />
        <rect x="136" y="272" width="82" height="26" rx="4" fill="#F4EEDF" />
        <rect x="80" y="283" width="18" height="4" rx="2" fill={shelf} />
        <rect x="168" y="283" width="18" height="4" rx="2" fill={shelf} />

        {/* pharmacist */}
        <rect x="371" y="186" width="18" height="22" fill="#B97E5E" />
        <path d="M326 262 Q328 210 380 204 Q432 210 434 262 Z" fill={C.white} stroke="#E6DAC0" strokeWidth="2" />
        <path d="M368 205 L380 236 L392 205" fill="none" stroke={C.mist} strokeWidth="5" strokeLinejoin="round" />
        <rect x="404" y="222" width="14" height="4" rx="1" fill={C.leaf} />
        <rect x="409" y="217" width="4" height="14" rx="1" fill={C.leaf} />
        <circle cx="380" cy="168" r="27" fill="#C98F6E" />
        <path d="M353 166 Q353 136 380 136 Q407 136 407 166 Q398 150 380 152 Q362 150 353 166 Z" fill="#22303B" />

        {/* counter */}
        <rect x="262" y="252" width="232" height="72" rx="6" fill={C.slate} />
        <rect x="254" y="244" width="248" height="13" rx="5" fill={C.leaf} />
        <rect x="364" y="278" width="24" height="8" rx="2" fill={C.white} opacity=".9" />
        <rect x="372" y="270" width="8" height="24" rx="2" fill={C.white} opacity=".9" />

        {/* on the counter: a plant (the logo's leaves) and a bottle */}
        <path d="M276 244 L302 244 L298 222 L280 222 Z" fill={C.blush} />
        <path d="M289 222 C276 214 270 198 276 186 C288 192 292 206 289 222 Z" fill={C.leaf} />
        <path d="M289 222 C298 210 310 204 320 206 C316 218 302 224 289 222 Z" fill="#3E9259" />
        <rect x="456" y="218" width="20" height="26" rx="4" fill={C.mist} />
        <rect x="458" y="210" width="16" height="9" rx="2" fill={C.slate} />
      </g>
    </svg>
  );
}
