/** Angela's signature, abstracted: a single continuous swirl line in the brand gradient that draws itself. */
export function Swirl({ className = "", id = "swirl", variant = "hero" }: { className?: string; id?: string; variant?: "hero" | "rule" }) {
  const d =
    variant === "hero"
      ? "M-20 420 C 90 380 120 250 230 270 S 330 430 430 380 S 470 170 590 160 S 700 330 640 380 S 520 300 600 220 S 820 120 900 230 S 960 440 1080 400 S 1180 180 1300 220 S 1420 360 1480 300"
      : "M0 30 C 60 4 110 56 170 30 S 270 6 320 30 S 420 56 480 30 S 580 4 640 30 S 740 56 800 30 S 900 6 960 30 S 1060 56 1120 30 S 1220 4 1280 30";
  const vb = variant === "hero" ? "0 0 1460 560" : "0 0 1280 60";
  return (
    <svg className={`swirl swirl--${variant} ${className}`} viewBox={vb} preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${id}-g`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="var(--cobalt)" />
          <stop offset=".35" stopColor="var(--lilac)" />
          <stop offset=".6" stopColor="var(--blush)" />
          <stop offset=".8" stopColor="var(--ember)" />
          <stop offset="1" stopColor="var(--marigold)" />
        </linearGradient>
      </defs>
      <path d={d} pathLength={1} stroke={`url(#${id}-g)`} />
    </svg>
  );
}
