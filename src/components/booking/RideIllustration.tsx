/**
 * Rider with a phone leaning on an Olakz car, a map pin and a city behind.
 * Original flat illustration in Olakz colours (decorative).
 */
export function RideIllustration({ className }: { className?: string }) {
  const skin = "#8D5524";
  const skinShade = "#734418";
  const jeans = "#34495E";
  const outline = "#CBD5E1";

  return (
    <svg viewBox="0 0 560 400" className={className} role="img" aria-label="A rider with a phone leaning on an Olakz car, next to a map pin">
      {/* skyline */}
      <g fill="#E3EAF3">
        <rect x="30" y="170" width="46" height="130" rx="4" />
        <rect x="86" y="130" width="38" height="170" rx="4" />
        <rect x="132" y="190" width="52" height="110" rx="4" />
        <rect x="370" y="150" width="44" height="150" rx="4" />
        <rect x="422" y="104" width="56" height="196" rx="4" />
        <rect x="486" y="176" width="40" height="124" rx="4" />
      </g>
      <g fill="#F3F6FA">
        {[0, 1, 2, 3, 4, 5].map((r) =>
          [0, 1].map((c) => <rect key={`w${r}-${c}`} x={430 + c * 22} y={120 + r * 26} width="12" height="14" rx="2" />),
        )}
        {[0, 1, 2, 3].map((r) => <rect key={`v${r}`} x="97" y={146 + r * 30} width="16" height="16" rx="2" />)}
      </g>
      {/* clouds */}
      <g fill="#E9EEF5">
        <ellipse cx="110" cy="70" rx="56" ry="16" />
        <ellipse cx="140" cy="58" rx="30" ry="18" />
        <ellipse cx="460" cy="52" rx="50" ry="14" />
        <ellipse cx="482" cy="42" rx="26" ry="14" />
      </g>

      {/* route from the car to the pin */}
      <path d="M128 252 C 150 190, 200 168, 246 128" fill="none" stroke="#0879ff" strokeWidth="4" strokeDasharray="2 12" strokeLinecap="round" />

      {/* map pin */}
      <g transform="translate(262 22)">
        <ellipse cx="0" cy="96" rx="18" ry="5" fill="#001B3B" opacity="0.12" />
        <path d="M0 92 C -10 72, -40 50, -40 28 A 40 40 0 0 1 40 28 C 40 50, 10 72, 0 92 Z" fill="#FFD60A" />
        <path d="M0 92 C 10 72, 40 50, 40 28 A 40 40 0 0 0 20 -6 C 30 20, 20 60, 0 92 Z" fill="#F2C200" />
        <circle cx="0" cy="28" r="16" fill="#001B3B" />
        <circle cx="0" cy="28" r="7" fill="#FFD60A" />
      </g>

      {/* road */}
      <rect x="10" y="340" width="540" height="6" rx="3" fill="#D5DEEA" />
      <g fill="#FFFFFF">
        {[50, 140, 230, 320, 410, 490].map((x) => <rect key={x} x={x} y="342" width="44" height="2" rx="1" />)}
      </g>
      <ellipse cx="305" cy="340" rx="210" ry="8" fill="#001B3B" opacity="0.08" />

      {/* car */}
      <g>
        <path d="M100 300 Q 98 262 130 254 L 186 246 L 236 200 Q 248 190 266 190 L 370 190 Q 390 190 402 204 L 436 246 L 474 254 Q 500 260 500 284 L 500 300 Q 500 312 488 312 L 112 312 Q 100 312 100 300 Z" fill="#0879ff" />
        <path d="M222 246 L 258 208 Q 264 202 274 202 L 316 202 L 316 246 Z" fill="#CFE5FF" />
        <path d="M328 246 L 328 202 L 368 202 Q 380 202 388 212 L 414 246 Z" fill="#CFE5FF" />
        <path d="M232 240 L 262 210 L 272 210 L 242 240 Z" fill="#FFFFFF" opacity="0.7" />
        <rect x="320" y="200" width="6" height="48" fill="#0667D6" />
        <rect x="110" y="270" width="390" height="8" fill="#0667D6" opacity="0.5" />
        <path d="M478 262 L 498 266 L 498 280 L 480 278 Z" fill="#FFD60A" />
        <rect x="102" y="268" width="14" height="10" rx="3" fill="#FF6B6B" />
        <rect x="290" y="258" width="22" height="4" rx="2" fill="#001B3B" opacity="0.5" />
        <text x="214" y="298" fontFamily="Nunito, sans-serif" fontWeight="800" fontSize="18" fill="#FFFFFF" letterSpacing="1">OLAKZ</text>
        {[174, 420].map((cx) => (
          <g key={cx}>
            <circle cx={cx} cy="312" r="30" fill="#001B3B" />
            <circle cx={cx} cy="312" r="14" fill="#C9D3E0" />
            <circle cx={cx} cy="312" r="5" fill="#001B3B" />
          </g>
        ))}
      </g>

      {/* rider leaning on the car, looking at the phone */}
      <g transform="translate(372 142)">
        {/* legs, one crossed over the other */}
        <path d="M-26 102 L -2 102 L -6 190 L -22 190 Z" fill={jeans} />
        <path d="M-4 102 L 22 102 L 8 150 L -12 190 L -26 186 L -8 146 Z" fill="#2C3E50" />
        {/* shoes */}
        <rect x="-30" y="186" width="28" height="11" rx="5" fill="#001B3B" />
        <rect x="-38" y="182" width="24" height="11" rx="5" fill="#001B3B" transform="rotate(-8 -26 188)" />
        <rect x="-30" y="194" width="28" height="3" rx="1.5" fill="#FFFFFF" />

        {/* back arm resting on the car */}
        <polyline points="18,38 36,82 46,96" fill="none" stroke={outline} strokeWidth="17" strokeLinecap="round" strokeLinejoin="round" />
        <polyline points="18,38 36,82 46,96" fill="none" stroke="#EEF2F7" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="48" cy="100" r="7" fill={skinShade} />

        {/* hoodie */}
        <path d="M-24 30 Q 0 20 24 30 Q 32 68 28 104 Q 0 110 -28 104 Q -32 68 -24 30 Z" fill="#FFFFFF" stroke={outline} strokeWidth="2" />
        <path d="M-16 22 Q 0 34 16 22 L 14 32 Q 0 40 -14 32 Z" fill="#E2E8F0" />
        <path d="M-6 34 L -6 62 M6 34 L 6 58" stroke={outline} strokeWidth="2" strokeLinecap="round" />
        <path d="M-16 80 Q 0 86 16 80" stroke={outline} strokeWidth="2" fill="none" strokeLinecap="round" />

        {/* neck and head, tilted down toward the phone */}
        <rect x="-6" y="14" width="12" height="14" rx="4" fill={skinShade} />
        <g transform="rotate(-16)">
          <circle cx="0" cy="0" r="20" fill={skin} />
          <path d="M-19 0 Q -25 5 -19 9 Z" fill={skin} />
          <circle cx="12" cy="4" r="4" fill={skinShade} />
          {/* eye looking down at the screen, small smile */}
          <path d="M-14 3 Q -10.5 6 -7 3" stroke="#1F130A" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <path d="M-14 -3 L -7 -4" stroke="#3B2412" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M-14 12 Q -10 15 -6 12" stroke="#3B2412" strokeWidth="2" fill="none" strokeLinecap="round" />
          {/* beanie */}
          <path d="M-21 -2 A 21 21 0 0 1 21 -2 Z" fill="#FFD60A" />
          <rect x="-22" y="-6" width="44" height="8" rx="4" fill="#F2C200" />
          <circle cx="0" cy="-22" r="5" fill="#FFD60A" />
        </g>

        {/* front arm raising the phone to his face */}
        <polyline points="-20,38 -34,72 -28,58" fill="none" stroke={outline} strokeWidth="17" strokeLinecap="round" strokeLinejoin="round" />
        <polyline points="-20,38 -34,72 -28,58" fill="none" stroke="#FFFFFF" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />

        {/* phone showing the booking screen */}
        <g transform="translate(-30 40) rotate(-14)">
          <rect x="-11" y="-20" width="22" height="38" rx="4" fill="#001B3B" />
          <rect x="-9" y="-17" width="18" height="30" rx="2" fill="#EAF3FF" />
          <path d="M-6 8 Q -2 -2 4 -8" stroke="#0879ff" strokeWidth="1.5" strokeDasharray="1 2.5" fill="none" strokeLinecap="round" />
          <circle cx="4" cy="-10" r="3" fill="#FFD60A" />
          <circle cx="-6" cy="8" r="2" fill="#0879ff" />
          <rect x="-7" y="5" width="14" height="5" rx="2.5" fill="#0879ff" transform="translate(0 4)" />
        </g>
        <circle cx="-28" cy="56" r="7" fill={skin} />
      </g>

      {/* what he sees: the ride is booked */}
      <g transform="translate(392 50)">
        <rect x="3" y="5" width="164" height="58" rx="14" fill="#001B3B" opacity="0.08" />
        <rect x="0" y="0" width="164" height="58" rx="14" fill="#FFFFFF" />
        <path d="M18 58 L 10 74 L 32 58 Z" fill="#FFFFFF" />
        <circle cx="26" cy="29" r="15" fill="#0879ff" />
        <path d="M17 32 L 19 25 Q 20 22 23 22 L 29 22 Q 32 22 33 25 L 35 32 Z" fill="#FFFFFF" />
        <rect x="16" y="31" width="20" height="5" rx="2" fill="#FFFFFF" />
        <circle cx="20" cy="37" r="2.2" fill="#001B3B" />
        <circle cx="32" cy="37" r="2.2" fill="#001B3B" />
        <text x="48" y="25" fontFamily="Nunito, sans-serif" fontWeight="800" fontSize="12" fill="#001B3B">Ride booked</text>
        <text x="48" y="42" fontFamily="Nunito, sans-serif" fontSize="10" fill="#64748B">Driver in 3 min</text>
        <circle cx="148" cy="29" r="9" fill="#22C55E" />
        <path d="M143.5 29 L 147 32.5 L 153 26" stroke="#FFFFFF" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}
