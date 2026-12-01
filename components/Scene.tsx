import { themeVars, type Story } from "@/lib/stories";
import Character from "./Character";

const stars = [
  { x: 40, y: 40, delay: "[animation-delay:0s]" },
  { x: 90, y: 80, delay: "[animation-delay:0.3s]" },
  { x: 150, y: 30, delay: "[animation-delay:0.6s]" },
  { x: 220, y: 60, delay: "[animation-delay:0.9s]" },
  { x: 270, y: 24, delay: "[animation-delay:1.2s]" },
  { x: 360, y: 110, delay: "[animation-delay:1.5s]" },
  { x: 120, y: 120, delay: "[animation-delay:1.8s]" },
  { x: 200, y: 110, delay: "[animation-delay:2.1s]" },
];

const bubbles = [
  { x: 60, r: 5, delay: "[animation-delay:0s]" },
  { x: 140, r: 8, delay: "[animation-delay:0.9s]" },
  { x: 250, r: 5, delay: "[animation-delay:1.8s]" },
  { x: 330, r: 8, delay: "[animation-delay:2.7s]" },
];

/** A small animated illustration: sky, rolling ground, twinkles, and the story's hero. */
export default function Scene({ story, className = "" }: { story: Story; className?: string }) {
  const night = story.character.kind === "owl";
  const underwater = story.character.kind === "whale";

  return (
    <div style={themeVars(story.theme)} className={`relative overflow-hidden bg-(--sky) ${className}`}>
      <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full" aria-hidden>
        {night ? (
          <>
            <circle cx={330} cy={50} r={24} className="fill-amber-50" />
            {stars.map((s, i) => (
              <circle key={i} cx={s.x} cy={s.y} r={2.5} className={`fill-white motion-safe:animate-twinkle ${s.delay}`} />
            ))}
          </>
        ) : underwater ? (
          bubbles.map((b, i) => (
            <circle key={i} cx={b.x} cy={220} r={b.r} className={`fill-white/50 motion-safe:animate-rise ${b.delay}`} />
          ))
        ) : (
          <>
            <circle cx={340} cy={50} r={26} className="origin-center transform-fill fill-yellow-300 motion-safe:animate-glow" />
            <g className="fill-white/90 motion-safe:animate-drift">
              <ellipse cx={80} cy={50} rx={34} ry={14} />
              <ellipse cx={104} cy={40} rx={22} ry={14} />
            </g>
            <g className="fill-white/75 motion-safe:animate-drift [animation-delay:-6s]">
              <ellipse cx={230} cy={80} rx={28} ry={11} />
              <ellipse cx={250} cy={72} rx={18} ry={11} />
            </g>
          </>
        )}
        <path d="M0 210 Q100 180 200 205 T400 200 V260 H0 Z" className="fill-(--ground)" />
        <path d="M0 230 Q120 210 240 232 T400 228 V260 H0 Z" className="fill-(--ground) brightness-90" />
      </svg>
      <Character
        kind={story.character.kind}
        className="absolute bottom-[6%] left-1/2 h-[68%] -translate-x-1/2 drop-shadow-lg"
      />
    </div>
  );
}
