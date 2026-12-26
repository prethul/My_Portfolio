import { usePrefs } from "./Preferences";
import s from "./HeroVisualization.module.css";

const shield =
  "M0 -147 Q55 -107 133 -103 C134 17 118 98 0 162 C-118 98 -134 17 -133 -103 Q-55 -107 0 -147Z";
const directions = [-0.54, 2.86, 0.57];
export default function SecurityScene() {
  const { t } = usePrefs();
  return (
    <>
      <svg viewBox="0 0 620 560" className={s.art} fill="none">
        <defs>
          <linearGradient id="armor" x1="0" y1="0" x2=".78" y2=".94">
            <stop stopColor="#abffe5" />
            <stop offset=".34" stopColor="#23cfa0" />
            <stop offset=".74" stopColor="#078463" />
            <stop offset="1" stopColor="#033e34" />
          </linearGradient>
          <radialGradient id="aura">
            <stop stopColor="#09df9f" stopOpacity=".36" />
            <stop offset="1" stopColor="#10b98a" stopOpacity="0" />
          </radialGradient>
        </defs>
        <g transform="translate(310 277)">
          <circle r="266" fill="url(#aura)" />
          <g transform="rotate(16)" stroke="var(--mint)" strokeOpacity=".3">
            <circle r="221" />
            {[-3, -2, -1, 0, 1, 2, 3].map((i) => (
              <ellipse
                key={i}
                cy={i * 54}
                rx={Math.sqrt(221 ** 2 - (i * 54) ** 2)}
                ry="28"
              />
            ))}
            {Array.from({ length: 7 }, (_, i) => (
              <ellipse key={i} data-meridian="" rx={i * 31} ry="221" />
            ))}
          </g>
          <g data-orbits="" stroke="var(--green)" strokeOpacity=".52">
            <ellipse rx="264" ry="127" transform="rotate(-26)" />
            <ellipse rx="263" ry="154" transform="rotate(52)" />
            {Array.from({ length: 42 }, (_, i) => {
              const a = i * 2.4,
                r = 212 + 38 * Math.sin(i * 12.4);
              return (
                <circle
                  key={i}
                  cx={Math.cos(a) * r}
                  cy={Math.sin(a) * r}
                  r={i % 9 === 0 ? 5 : 1.7}
                  fill="var(--mint)"
                />
              );
            })}
          </g>
          <g data-shield="">
            <path
              d={shield}
              stroke="var(--mint)"
              strokeWidth="3"
              data-pulse=""
            />
            <path
              d={shield}
              transform="translate(0 9)"
              fill="#065845"
              stroke="#22bc92"
              strokeWidth="2"
            />
            <path
              d={shield}
              fill="url(#armor)"
              stroke="#8bffde"
              strokeWidth="2"
            />
            <path
              d="M0 -144 Q55 -105 130 -101 C128 10 116 94 0 159Z"
              fill="#004334"
              opacity=".16"
            />
            <path
              d={shield}
              transform="scale(.84)"
              stroke="#b2ffe1"
              strokeWidth="2"
              opacity=".76"
            />
            <path
              data-shackle=""
              d="M-30 0V-29a30 30 0 0 1 60 0V0"
              stroke="#f4fffa"
              strokeWidth="14"
              strokeLinecap="round"
            />
            <rect
              x="-48"
              y="-9"
              width="96"
              height="73"
              rx="15"
              fill="#f4fffa"
            />
            <path
              d="M0 26V42"
              stroke="#066a54"
              strokeWidth="10"
              strokeLinecap="round"
            />
            <circle cy="20" r="12" fill="#066a54" />
            <g data-verified="" transform="translate(81 78)">
              <circle r="29" fill="#063d33" stroke="#8effd6" strokeWidth="3" />
              <path
                d="M-12 0l8 9 17-19"
                stroke="#8effd6"
                strokeWidth="6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          </g>
          {directions.map((a) => (
            <g key={a} data-alert="">
              <path d="M-16 0L14 -12L9 0L14 12Z" fill="#ff805c" />
              <path
                d="M19 0H50"
                stroke="#ff9167"
                strokeWidth="3"
                opacity=".5"
              />
            </g>
          ))}
        </g>
      </svg>
      <span className={s.label} style={{ right: "8%", top: "8%" }}>
        {t("Check input", "ইনপুট যাচাই")}
      </span>
      <span className={s.label} style={{ left: "1%", top: "48%" }}>
        {t("Verify access", "অনুমতি যাচাই")}
      </span>
      <span className={s.label} style={{ right: "10%", top: "81%" }}>
        {t("Protect data", "তথ্য সুরক্ষা")}
      </span>
    </>
  );
}
const clamp = (v: number) => Math.max(0, Math.min(1, v));
export function createShield(root: HTMLElement) {
  const get = (name: string) =>
    root.querySelector<SVGElement>("[data-" + name + "]")!;
  const meridians = root.querySelectorAll("ellipse[data-meridian]"),
    alerts = root.querySelectorAll<SVGElement>("[data-alert]");
  const armor = get("shield"),
    lock = get("shackle"),
    pulse = get("pulse"),
    check = get("verified"),
    orbits = get("orbits");
  return (time: number, x: number, y: number) => {
    const t = time / 1000;
    orbits.setAttribute("transform", `rotate(${t * 7})`);
    meridians.forEach((el, i) =>
      el.setAttribute(
        "rx",
        String(Math.abs(Math.cos((i * Math.PI) / 7 + t * 0.25)) * 221),
      ),
    );
    let impact = 0;
    alerts.forEach((g, i) => {
      const u = clamp((t - 1.1 - i * 1.07) / 1.8),
        a = directions[i];
      const deflect = clamp((u - 0.65) / 0.35);
      const r = 277 - 128 * Math.min(1, u / 0.65) + 126 * deflect;
      g.style.opacity = String(Math.min(1, u * 8) * (1 - deflect));
      g.setAttribute(
        "transform",
        `translate(${r * Math.cos(a)} ${r * Math.sin(a) - 94 * deflect}) rotate(${(a * 180) / Math.PI + deflect * 135})`,
      );
      impact = Math.max(impact, Math.sin(deflect * Math.PI));
    });
    lock.setAttribute(
      "transform",
      `translate(0 ${-31 * (1 - clamp((t - 0.5) / 0.55))})`,
    );
    armor.setAttribute(
      "transform",
      `translate(${x * 11} ${Math.sin(t * 1.8) * 5 + y * 8}) scale(${0.84 + 0.16 * clamp(t / 0.6) + 0.025 * impact})`,
    );
    pulse.setAttribute("transform", `scale(${1.03 + impact * 0.22})`);
    pulse.style.opacity = String(impact * 0.8);
    check.style.opacity = String(clamp((t - 4.95) / 0.4));
  };
}
