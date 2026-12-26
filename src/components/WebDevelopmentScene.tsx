import s from "./HeroVisualization.module.css";
import { usePrefs } from "./Preferences";

const cubes = [
  [64, 400, 22],
  [179, 59, 15],
  [546, 84, 23],
  [570, 475, 13],
  [150, 477, 12],
];
function Browser() {
  return (
    <g data-window="browser">
      <rect width="330" height="236" rx="20" className={s.window} />
      {["#ff8875", "#ffb762", "#57d8a3"].map((fill, i) => (
        <circle key={fill} cx={22 + i * 16} cy="22" r="5" fill={fill} />
      ))}
      <rect x="82" y="14" width="176" height="16" rx="8" className={s.track} />
      <path d="M1 43H329" className={s.rule} />
      <text x="20" y="83" fontSize="21" fontWeight="800" letterSpacing="-.9">
        Find a document.
      </text>
      <path d="M24 102H157M24 117H112" className={s.skeleton} />
      <g transform="translate(213 61)">
        <rect width="96" height="108" rx="13" fill="url(#webSky)" />
        <g clipPath="url(#webArt)">
          <circle cx="66" cy="32" r="15" fill="#fff3be" />
          <path d="M0 73L39 33L100 95V108H0" fill="#0b876d" opacity=".8" />
          <path d="M-5 100L66 54L112 83V115H-5" fill="#09564c" />
          <path d="M-5 81L36 64L110 109V115H-5" fill="#13ba91" />
          {Array.from({ length: 6 }, (_, i) => (
            <path
              key={i}
              d={`M-5 ${82 + i * 5}Q27 ${49 + i * 7} 108 ${110 + i * 5}`}
              fill="none"
              stroke="#c6ffe9"
              opacity=".5"
            />
          ))}
        </g>
      </g>
      <g transform="translate(79 152)">
        <g data-search="">
          <rect
            x="-59"
            y="-17"
            width="118"
            height="34"
            rx="17"
            fill="var(--green)"
          />
          <text
            data-button=""
            textAnchor="middle"
            y="6"
            fontSize="17"
            fontWeight="800"
            fill="#06291f"
          >
            Search
          </text>
        </g>
        <circle
          data-ripple=""
          cx="35"
          cy="8"
          r="1"
          fill="none"
          stroke="var(--mint)"
          strokeWidth="2"
          opacity="0"
        />
      </g>
      {[0, 1, 2].map((i) => (
        <g transform={`translate(${20 + i * 99} 187)`} key={i}>
          <rect width="91" height="31" rx="9" className={s.track} />
          <circle
            cx="15"
            cy="15"
            r="5"
            fill={i === 1 ? "var(--orange)" : "var(--green)"}
          />
          <path
            d="M30 12H75M30 20H59"
            className={s.rule}
            strokeWidth="4"
            strokeLinecap="round"
          />
        </g>
      ))}
      <path
        data-cursor=""
        d="M0 0L5 29L12 21L20 34L26 30L18 18L29 16Z"
        fill="white"
        stroke="#113e36"
        strokeWidth="2"
        strokeLinejoin="round"
        transform="translate(181 196)"
      />
    </g>
  );
}
function Api() {
  return (
    <g data-window="api">
      <rect width="246" height="205" rx="19" className={s.window} />
      <path d="M1 47H245" className={s.rule} />
      <path
        d="M35 16l8 7-8 7m12 0h11"
        stroke="var(--mint)"
        fill="none"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <text
        data-status=""
        x="226"
        y="30"
        textAnchor="end"
        fontSize="17"
        fontWeight="750"
      >
        Ready
      </text>
      {[
        "GET /docs",
        "check access",
        "find matches",
        "return data",
        "200 OK",
      ].map((line, i) => (
        <g key={line} transform={`translate(34 ${75 + i * 27})`}>
          <text fill="var(--muted)" fontSize="14" opacity=".65">
            {i + 1}
          </text>
          <text
            x="24"
            data-code=""
            fontSize="18"
            fontFamily="ui-monospace,Consolas,monospace"
            fontWeight="600"
            opacity=".32"
            fill={
              i === 0 || i === 4
                ? "var(--mint)"
                : i === 3
                  ? "var(--orange)"
                  : "currentColor"
            }
          >
            {line}
          </text>
        </g>
      ))}
    </g>
  );
}
function Records() {
  return (
    <g data-window="database">
      <rect width="273" height="132" rx="18" className={s.window} />
      <g
        stroke="var(--mint)"
        strokeWidth="2.4"
        fill="none"
        transform="translate(20 12)"
      >
        <ellipse cx="12" cy="5" rx="12" ry="5" />
        <path d="M0 5V21a12 5 0 0 0 24 0V5M0 13a12 5 0 0 0 24 0" />
      </g>
      <text x="56" y="32" fontSize="17" letterSpacing="1.5" fontWeight="800">
        DATABASE
      </text>
      <path
        data-found=""
        d="M229 25l6 6 13-14"
        fill="none"
        stroke="var(--mint)"
        strokeWidth="4"
        opacity="0"
      />
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(17 ${47 + i * 25})`}>
          <rect width="239" height="19" rx="6" className={s.track} />
          <rect
            data-record=""
            width="239"
            height="19"
            rx="6"
            fill="var(--green)"
            opacity="0"
          />
          <circle cx="13" cy="9.5" r="4" fill="var(--mint)" />
          <path
            d="M29 9.5H81M101 9.5H151M175 9.5H219"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="5"
            opacity=".36"
          />
        </g>
      ))}
    </g>
  );
}
export default function WebDevelopmentScene() {
  const { t } = usePrefs();
  return (
    <>
      <svg viewBox="0 0 620 560" className={s.art} fill="currentColor">
        <defs>
          <linearGradient id="webSky" x2=".8" y2="1">
            <stop stopColor="#13cba3" />
            <stop offset="1" stopColor="#ff9745" />
          </linearGradient>
          <clipPath id="webArt">
            <rect width="96" height="108" rx="13" />
          </clipPath>
        </defs>
        {cubes.map(([x, y, r], i) => (
          <g
            key={x}
            transform={`translate(${x} ${y})`}
            color={i === 1 || i === 3 ? "var(--orange)" : "var(--mint)"}
          >
            <g data-cube={r}>
              <path
                fill="none"
                stroke="currentColor"
                strokeOpacity=".64"
                strokeWidth="1.4"
              />
              <g>
                {[0.48, 0.76, 1].map((op) => (
                  <polygon key={op} fill="currentColor" opacity={op} />
                ))}
              </g>
            </g>
          </g>
        ))}
        <g className={s.routes}>
          <path d="M238 116C256 2 465 20 476 182" />
          <path d="M554 293C656 357 565 452 488 446" />
          <path
            d="M232 453C129 457 82 357 100 303"
            strokeDasharray="4 9"
            opacity=".46"
          />
        </g>
        <Api />
        <Records />
        <Browser />
        {[0, 1].map((i) => (
          <g key={i} data-packet="" opacity="0">
            <circle r="18" opacity=".1" />
            <circle r="10" opacity=".35" />
            <circle r="5" />
            <circle r="2" fill="white" />
          </g>
        ))}
      </svg>
      <span className={s.label} style={{ left: "6%", top: "8%" }}>
        {t("Screen", "স্ক্রিন")}
      </span>
      <span className={s.label} style={{ right: "6%", top: "21%" }}>
        API
      </span>
      <span className={s.label} style={{ left: "10%", top: "75%" }}>
        {t("Database", "ডেটাবেস")}
      </span>
    </>
  );
}

const unit = (value: number) => Math.min(1, Math.max(0, value));
const ease = (v: number) => v * v * (3 - 2 * v);

// Project the eight cube corners, then draw only the three front faces of the core.
function cubeRenderer(group: SVGGElement) {
  const radius = Number(group.dataset.cube);
  const outline = group.querySelector("path")!;
  const faces = group.querySelectorAll("polygon");
  const planes = [
    [0, 2, 6, 4],
    [0, 1, 5, 4],
    [0, 1, 3, 2],
  ];
  return (angle: number) => {
    const c = Math.cos(angle),
      d = Math.sin(angle),
      a = 0.5 + Math.sin(angle * 0.6) * 0.24;
    const points = Array.from({ length: 8 }, (_, i) => {
      const x = i & 1 ? 1 : -1,
        y = i & 2 ? 1 : -1,
        z = i & 4 ? 1 : -1;
      const depth = x * d + z * c;
      return [
        (x * c - z * d) * radius,
        (y * Math.cos(a) - depth * Math.sin(a)) * radius,
        y * Math.sin(a) + depth * Math.cos(a),
      ];
    });
    const xy = points.map(([x, y]) => x.toFixed(2) + "," + y.toFixed(2));
    let path = "";
    planes.forEach((plane, i) => {
      const bit = 1 << i;
      for (const j of plane) path += "M" + xy[j] + "L" + xy[j + bit];
      const side = points[bit][2] > points[0][2] ? bit : 0;
      faces[i].setAttribute("points", plane.map((j) => xy[j + side]).join(" "));
    });
    outline.setAttribute("d", path);
    group.lastElementChild!.setAttribute("transform", "scale(.52)");
  };
}

export function createWebFlow(root: HTMLElement) {
  const get = (name: string) =>
    root.querySelector<SVGElement>("[data-" + name + "]")!;
  const windows = root.querySelectorAll<SVGGElement>("[data-window]");
  const cursor = get("cursor"),
    button = get("button"),
    search = get("search"),
    ripple = get("ripple"),
    status = get("status"),
    found = get("found");
  const code = root.querySelectorAll<SVGElement>("[data-code]"),
    rows = root.querySelectorAll<SVGElement>("[data-record]");
  const cubes = Array.from(
    root.querySelectorAll<SVGGElement>("[data-cube]"),
    (g) => ({ g, draw: cubeRenderer(g) }),
  );
  const paths = root.querySelectorAll<SVGPathElement>("." + s.routes + " path");
  const packets = Array.from(
    root.querySelectorAll<SVGGElement>("[data-packet]"),
    (g, i) => {
      const path = paths[i],
        length = path.getTotalLength();
      return (phase: number, back: boolean) => {
        const visible = phase >= 0 && phase < 1;
        g.style.opacity = visible ? "1" : "0";
        if (!visible) return;
        const { x, y } = path.getPointAtLength(
          length * (back ? 1 - phase : phase),
        );
        g.setAttribute("transform", `translate(${x} ${y})`);
        g.style.fill = back ? "#59f5c2" : "#ffac56";
      };
    },
  );
  let lastStage = -1;
  return (time: number, x: number, y: number) => {
    const t = time / 1000;
    const stage = [
      1.3, 1.8, 2.15, 2.55, 2.8, 3.08, 3.33, 3.6, 3.8, 4.4, 4.8, 5.8,
    ].filter((start) => t >= start).length;
    if (stage !== lastStage) {
      lastStage = stage;
      button.textContent =
        t >= 5.8 ? "Done ✓" : t >= 1.3 ? "Searching" : "Search";
      status.textContent =
        t >= 4.8
          ? "200 OK"
          : t >= 2.8
            ? "Loading..."
            : t >= 1.8
              ? "Processing..."
              : "Ready";
      status.style.fill =
        t >= 4.8 ? "var(--mint)" : t >= 1.8 ? "var(--orange)" : "var(--muted)";
      code.forEach(
        (line, i) =>
          (line.style.opacity =
            t >= [1.8, 2.15, 2.55, 4.4, 4.8][i] ? "1" : ".34"),
      );
      rows.forEach(
        (row, i) =>
          (row.style.opacity = (
            t >= 3.6
              ? i === 1
              : t >= 2.8 && i === (t < 3.08 ? 0 : t < 3.33 ? 1 : 2)
          )
            ? ".84"
            : "0"),
      );
      found.style.opacity = t >= 3.8 ? "1" : "0";
    }
    windows.forEach((g, i) => {
      const [left, top, depth, angle] = [
        [337, 167, -6, -3],
        [230, 392, 3, -2],
        [22, 108, 9, 3],
      ][i];
      g.setAttribute(
        "transform",
        `translate(${left + depth * x} ${top + Math.sin(t * 1.7 + i * 2) * 5 + depth * y}) rotate(${angle + x * 1.5} 140 100)`,
      );
    });
    const approach = ease(unit((t - 0.1) / 1.2)),
      away = ease(unit((t - 1.55) / 0.85));
    cursor.setAttribute(
      "transform",
      `translate(${185 - 71 * approach + 42 * away} ${198 - 38 * approach - 20 * Math.sin(Math.PI * approach) + 19 * away})`,
    );
    const click = unit((t - 1.3) / 0.45),
      done = unit((t - 5.8) / 0.48);
    search.setAttribute(
      "transform",
      `scale(${1 - 0.09 * Math.sin(click * Math.PI) + 0.07 * Math.sin(done * Math.PI)})`,
    );
    ripple.setAttribute("r", String(2 + click * 36));
    ripple.style.opacity = click > 0 ? String(1 - click) : "0";
    packets[0](t >= 4.8 ? t - 4.8 : t - 1.8, t >= 4.8);
    packets[1](t >= 3.8 ? t - 3.8 : t - 2.8, t >= 3.8);
    cubes.forEach(({ g, draw }, i) => {
      const depth = i % 2 ? -10 : 12;
      g.setAttribute(
        "transform",
        `translate(${x * depth} ${Math.sin(t * 1.6 + i) * 8 + y * depth})`,
      );
      draw(t * (0.48 + i * 0.06) + i * 1.9);
    });
  };
}
