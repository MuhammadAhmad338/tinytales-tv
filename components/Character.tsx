import type { CharacterKind } from "@/lib/stories";

/**
 * Colors come from the `--body` and `--accent` CSS variables set by an
 * ancestor (see `themeVars`), so every fill is a Tailwind utility.
 */
type Props = {
  kind: CharacterKind;
  className?: string;
  /** Adds a gentle bobbing animation */
  animate?: boolean;
};

const body = "fill-(--body)";
const accent = "fill-(--accent)";
const ink = "fill-ink";

function Eyes({ y = 92, gap = 26, r = 9 }: { y?: number; gap?: number; r?: number }) {
  return (
    <g className="origin-center transform-fill motion-safe:animate-blink">
      <circle cx={100 - gap} cy={y} r={r} className={ink} />
      <circle cx={100 + gap} cy={y} r={r} className={ink} />
      <circle cx={100 - gap + 3} cy={y - 3} r={r / 3} className="fill-white" />
      <circle cx={100 + gap + 3} cy={y - 3} r={r / 3} className="fill-white" />
    </g>
  );
}

function Cheeks({ y = 112, gap = 42 }: { y?: number; gap?: number }) {
  return (
    <g className="fill-blush opacity-55">
      <ellipse cx={100 - gap} cy={y} rx={10} ry={6} />
      <ellipse cx={100 + gap} cy={y} rx={10} ry={6} />
    </g>
  );
}

function Smile({ y = 112 }: { y?: number }) {
  return <path d={`M88 ${y} q12 12 24 0`} className="fill-none stroke-ink stroke-4 [stroke-linecap:round]" />;
}

const flapL = "origin-right transform-fill motion-safe:animate-flap-l";
const flapR = "origin-left transform-fill motion-safe:animate-flap-r";

export default function Character({ kind, className, animate = true }: Props) {
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label={`${kind} character`}>
      <g className={animate ? "motion-safe:animate-bob" : undefined}>
        {kind === "owl" && (
          <>
            <path d="M52 62 L62 26 L84 54 Z" className={body} />
            <path d="M148 62 L138 26 L116 54 Z" className={body} />
            <ellipse cx={100} cy={112} rx={62} ry={70} className={body} />
            <ellipse cx={42} cy={120} rx={14} ry={34} className={`${accent} opacity-85 ${flapL}`} />
            <ellipse cx={158} cy={120} rx={14} ry={34} className={`${accent} opacity-85 ${flapR}`} />
            <ellipse cx={100} cy={140} rx={36} ry={36} className="fill-white opacity-35" />
            <circle cx={74} cy={90} r={20} className="fill-white" />
            <circle cx={126} cy={90} r={20} className="fill-white" />
            <Eyes y={90} gap={26} r={10} />
            <path d="M92 106 L108 106 L100 120 Z" className={accent} />
          </>
        )}

        {kind === "turtle" && (
          <>
            <ellipse cx={58} cy={160} rx={14} ry={10} className={body} />
            <ellipse cx={142} cy={160} rx={14} ry={10} className={body} />
            <path d="M30 150 Q100 40 170 150 Z" className={accent} />
            <g className={`${body} opacity-60`}>
              <circle cx={100} cy={112} r={16} />
              <circle cx={68} cy={132} r={11} />
              <circle cx={132} cy={132} r={11} />
              <circle cx={84} cy={88} r={8} />
              <circle cx={116} cy={88} r={8} />
            </g>
            <rect x={26} y={146} width={148} height={12} rx={6} className={body} />
            <circle cx={172} cy={118} r={30} className={body} />
            <g transform="translate(72 26)">
              <Eyes y={88} gap={10} r={5} />
            </g>
            <path d="M166 128 q8 7 16 0" className="fill-none stroke-ink stroke-3 [stroke-linecap:round]" />
          </>
        )}

        {kind === "fox" && (
          <>
            <g className="origin-bottom-left transform-fill motion-safe:animate-wag">
              <path d="M150 150 Q200 120 178 70 Q168 110 140 128 Z" className={body} />
              <path d="M178 70 Q186 84 182 96 Q170 88 172 76 Z" className={accent} />
            </g>
            <path d="M48 70 L58 20 L90 58 Z" className={body} />
            <path d="M152 70 L142 20 L110 58 Z" className={body} />
            <path d="M58 58 L62 34 L78 54 Z" className="fill-white opacity-70" />
            <path d="M142 58 L138 34 L122 54 Z" className="fill-white opacity-70" />
            <ellipse cx={100} cy={110} rx={60} ry={62} className={body} />
            <path d="M54 112 Q100 190 146 112 Q100 140 54 112 Z" className="fill-white" />
            <Eyes y={96} gap={24} r={8} />
            <ellipse cx={100} cy={122} rx={8} ry={6} className={ink} />
            <Cheeks y={118} gap={40} />
          </>
        )}

        {kind === "whale" && (
          <>
            <g className={`${accent} motion-safe:animate-twinkle`}>
              <circle cx={96} cy={30} r={7} />
              <circle cx={82} cy={22} r={5} />
              <circle cx={110} cy={20} r={5} />
            </g>
            <path d="M160 120 Q196 90 192 70 Q180 100 160 100 Q184 80 176 60 Q160 96 150 104 Z" className={body} />
            <ellipse cx={96} cy={118} rx={76} ry={56} className={body} />
            <path d="M28 128 Q96 186 166 128 Q96 150 28 128 Z" className={`${accent} opacity-75`} />
            <Eyes y={106} gap={26} r={8} />
            <Smile y={124} />
            <Cheeks y={122} gap={44} />
          </>
        )}

        {kind === "bunny" && (
          <>
            <g className="origin-bottom transform-fill motion-safe:animate-wiggle">
              <ellipse cx={76} cy={44} rx={16} ry={42} className={body} />
              <ellipse cx={124} cy={44} rx={16} ry={42} className={body} />
              <ellipse cx={76} cy={48} rx={7} ry={30} className="fill-pink-300" />
              <ellipse cx={124} cy={48} rx={7} ry={30} className="fill-pink-300" />
            </g>
            <ellipse cx={100} cy={124} rx={62} ry={58} className={body} />
            <Eyes y={112} gap={24} r={8} />
            <ellipse cx={100} cy={128} rx={7} ry={5} className="fill-blush" />
            <path
              d="M100 133 v8 M100 141 q-8 6 -14 0 M100 141 q8 6 14 0"
              className="fill-none stroke-ink stroke-3 [stroke-linecap:round]"
            />
            <Cheeks y={132} gap={42} />
            <g transform="translate(150 150) rotate(30)">
              <path d="M0 -26 L10 20 L-10 20 Z" className={accent} />
              <path
                d="M0 -26 l-8 -12 M0 -26 l0 -14 M0 -26 l8 -12"
                className="fill-none stroke-green-500 stroke-4 [stroke-linecap:round]"
              />
            </g>
          </>
        )}

        {kind === "dragon" && (
          <>
            <path d="M44 100 Q10 70 24 50 Q40 76 60 84 Z" className={`${accent} ${flapL}`} />
            <path d="M156 100 Q190 70 176 50 Q160 76 140 84 Z" className={`${accent} ${flapR}`} />
            <path d="M74 52 L70 24 L88 46 Z" className={accent} />
            <path d="M126 52 L130 24 L112 46 Z" className={accent} />
            <ellipse cx={100} cy={114} rx={60} ry={64} className={body} />
            <ellipse cx={100} cy={140} rx={34} ry={30} className="fill-white opacity-40" />
            <Eyes y={98} gap={24} r={9} />
            <g className={ink}>
              <circle cx={93} cy={120} r={2.5} />
              <circle cx={107} cy={120} r={2.5} />
            </g>
            <Smile y={126} />
            <Cheeks y={122} gap={40} />
            <g className={`${accent} motion-safe:animate-twinkle`}>
              <path d="M150 130 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z" />
              <path d="M170 112 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z" />
              <path d="M174 146 l2 4 4 2 -4 2 -2 4 -2 -4 -4 -2 4 -2z" />
            </g>
          </>
        )}
      </g>
    </svg>
  );
}
