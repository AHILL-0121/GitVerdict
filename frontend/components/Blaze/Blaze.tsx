import type { BlazeState } from '@/types';

// Flat fills only: no SVG gradients, so no id collisions or invisible shapes.
const outline = { stroke: '#0b101d', strokeWidth: 4, strokeLinejoin: 'round', strokeLinecap: 'round' } as const;

const Line = ({ d, w = 6 }: { d: string; w?: number }) => (
  <path d={d} fill="none" stroke="#0b101d" strokeWidth={w} strokeLinecap="round" />
);

const Eyes = ({ r }: { r: number }) => (
  <g className="blink">
    {[132, 188].map((x) => (
      <g key={x}>
        <circle cx={x} cy={176} r={r + 5} fill="#fff" {...outline} />
        <circle cx={x} cy={178} r={r - 2} fill="#0b101d" />
      </g>
    ))}
  </g>
);

const Mouth = ({ d }: { d: string }) => <path d={d} fill="#7d1f1a" {...outline} />;

const FACES: Record<BlazeState, React.ReactNode> = {
  angry: (<><Line d="M112 150 L146 166" /><Line d="M208 150 L174 166" /><Eyes r={8} /><Mouth d="M140 200 Q160 184 180 200 Q160 224 140 200Z" /></>),
  furious: (<><Line d="M108 142 L148 168" w={9} /><Line d="M212 142 L172 168" w={9} /><Eyes r={7} /><Mouth d="M132 196 Q160 184 188 196 Q180 232 160 232 Q140 232 132 196Z" /></>),
  reading: (<><Line d="M116 160 H146" /><Line d="M174 154 L204 150" /><Eyes r={7} /><Line d="M146 204 H174" w={5} /></>),
  happy: (<><Line d="M116 152 Q130 144 146 152" /><Line d="M174 152 Q190 144 204 152" /><Line d="M120 174 Q132 162 144 174" /><Line d="M176 174 Q188 162 200 174" /><Line d="M136 196 Q160 220 184 196" /></>),
  smug: (<><Line d="M116 156 H146" /><Line d="M174 144 Q190 136 204 148" /><Eyes r={7} /><Line d="M144 204 Q166 212 182 194" w={5} /></>),
  confused: (<><Line d="M116 146 L146 142" /><Line d="M174 160 L204 164" /><Eyes r={9} /><Line d="M142 206 Q151 196 160 204 T178 202" w={5} /></>),
  shocked: (<><Line d="M116 138 Q132 128 146 140" /><Line d="M174 140 Q188 128 204 138" /><Eyes r={11} /><Mouth d="M148 210 a12 14 0 1 0 24 0 a12 14 0 1 0 -24 0Z" /></>),
  sleepy: (<><Line d="M116 158 L146 160" /><Line d="M174 160 L204 158" /><Line d="M120 174 H144" /><Line d="M176 174 H200" /><Mouth d="M152 206 a8 10 0 1 0 16 0 a8 10 0 1 0 -16 0Z" /></>),
};

const WIG = [[84,150,18],[80,180,18],[86,210,17],[236,150,18],[240,180,18],[234,210,17],[98,122,19],[124,106,19],[160,100,20],[196,106,19],[222,122,19]];

const Steam = ({ x, flip }: { x: number; flip?: boolean }) => (
  <g transform={`translate(${x} 72) scale(${flip ? -1 : 1} 1)`}>
    <g className="steam">
      <path d="M0 20 c-14 2 -18 -16 -6 -18 c-2 -14 18 -16 18 -3 c12 -2 14 14 2 15Z" fill="#f4f1ea" {...outline} />
      <path d="M6 32 L14 24" stroke="#f4f1ea" strokeWidth={4} strokeLinecap="round" />
    </g>
  </g>
);

export default function Blaze({ state = 'angry', bench = false, slam = false }: { state?: BlazeState; bench?: boolean; slam?: boolean }) {
  const hot = state === 'angry' || state === 'furious';
  return (
    <svg viewBox={`0 0 320 ${bench ? 360 : 300}`} role="img" aria-label={`Judge Blaze, ${state}`}>
      <g opacity={state === 'sleepy' ? 0.55 : 1}>
        <g className="flame">
          <path d="M96 132 C70 90 100 66 108 40 C120 62 130 66 136 62 C130 36 150 18 168 2 C166 30 186 40 192 56 C204 50 206 38 204 26 C236 52 250 92 224 132Z" fill="#ff5a4e" {...outline} />
          <path d="M112 128 C98 98 118 80 126 66 C134 84 144 84 150 80 C148 58 158 42 170 32 C170 58 192 66 194 86 C204 82 208 74 208 68 C222 92 222 110 208 128Z" fill="#ff8f6b" />
          <path d="M134 124 C128 102 144 92 152 76 C160 92 168 94 174 90 C190 104 192 116 184 124Z" fill="#ffd3a8" />
        </g>
      </g>
      {hot && (<><Steam x={52} /><Steam x={268} flip /></>)}
      <path d="M62 300 C66 250 96 226 128 222 H192 C224 226 254 250 258 300Z" fill="#0f1526" {...outline} />
      {/* robe folds */}
      <path d="M96 298 Q100 262 122 240 M224 298 Q220 262 198 240" fill="none" stroke="#34426a" strokeWidth={5} strokeLinecap="round" />
      <circle cx={160} cy={172} r={70} fill="#ff8f6b" {...outline} />
      {/* cel shading and highlight */}
      <path d="M226 190 A68 68 0 0 1 132 234 A84 84 0 0 0 226 190Z" fill="#e2664a" />
      <ellipse cx={122} cy={144} rx={14} ry={7} fill="#ffd3a8" opacity={0.7} transform="rotate(-35 122 144)" />
      {FACES[state]}
      {WIG.map(([x, y, r]) => (
        <g key={`${x}-${y}`}>
          <circle cx={x} cy={y} r={r} fill="#f4f1ea" {...outline} />
          <path d={`M${x - r / 2} ${y} a${r / 2} ${r / 2} 0 1 1 ${r / 2} ${r / 2}`} fill="none" stroke="#9aa0b5" strokeWidth={3} />
        </g>
      ))}
      <path d="M142 238 H178 L186 288 L170 280 L160 292 L150 280 L134 288Z" fill="#fff" {...outline} />
      {bench && (
        <>
          <rect x={20} y={294} width={280} height={18} fill="#34426a" {...outline} />
          <rect x={34} y={312} width={252} height={46} fill="#222d49" {...outline} />
          <path d="M58 316 V354 M82 316 V354 M238 316 V354 M262 316 V354" stroke="#0b101d" strokeWidth={2} />
          <rect x={102} y={318} width={116} height={34} rx={3} fill="#f4f1ea" {...outline} />
          <text x={160} y={335} textAnchor="middle" fontFamily="Fraunces,Georgia" fontSize={17} fontWeight={900} fill="#0b101d">BLAZE</text>
          <text x={160} y={347} textAnchor="middle" fontFamily="Fraunces,Georgia" fontSize={8} fill="#0b101d">CHIEF COMMIT JUDGE</text>
          {/* The arm pivots at the hand: the outer group positions, the inner one swings. */}
          <g transform="translate(104 262)">
            <g className={slam ? 'swing' : undefined}>
              <g transform="rotate(35) translate(-42 0)">
                <rect x={-5} y={-5} width={60} height={10} rx={4} fill="#b9b3a4" {...outline} />
                <rect x={-28} y={-24} width={30} height={48} rx={6} fill="#d9d4c7" {...outline} />
                <path d="M-28 -12 H2 M-28 12 H2" stroke="#ff5a4e" strokeWidth={5} />
              </g>
            </g>
            <circle r={15} fill="#ff8f6b" {...outline} />
          </g>
          {slam && <path className="spark" d="M44 290 l-18 -10 M52 280 l-8 -18 M38 296 l-22 2" stroke="#ffd3a8" strokeWidth={5} strokeLinecap="round" />}
        </>
      )}
    </svg>
  );
}
