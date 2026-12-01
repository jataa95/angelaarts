import { themes } from "@/content/site";

export function Marquee() {
  const row = [...themes, ...themes];
  return (
    <div className="marquee" aria-label={`Themes: ${themes.join(", ")}`}>
      <div className="marquee__track" aria-hidden="true">
        {row.map((t, i) => (
          <span key={i}>
            <em className="serif">{t}</em>
            <b>✺</b>
          </span>
        ))}
      </div>
    </div>
  );
}
