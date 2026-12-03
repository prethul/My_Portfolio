import type { Config } from "tailwindcss";
export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: { extend: { colors: { bg: "#050711", panel: "#0a1020", ink: "#f4f7ff", mute: "#8d99b5", accent: "#67e8f9", violet: "#8b5cf6", gold: "#c4b5fd" },
    fontFamily: { sans: ["Inter","ui-sans-serif","system-ui","sans-serif"], serif: ["Georgia","serif"] } } },
} satisfies Config;
