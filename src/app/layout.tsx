import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "@fontsource/hind-siliguri/bengali-400.css";
import "@fontsource/hind-siliguri/bengali-700.css";
import "./globals.css";
import "./obsidian.css";
import Companion from "@/components/Companion";
import Navbar, { Footer } from "@/components/Navbar";
import { Preferences } from "@/components/Preferences";
const title = "Dipto Howlader Prethul — AI/ML Engineer";
const description =
  "AI/ML Engineer and Generative AI Developer building machine learning, LLM applications and automation.";
export const metadata: Metadata = {
  metadataBase: new URL("https://diptoprethul.netlify.app"),
  title: { default: title, template: "%s | " + title },
  description,
  openGraph: { title, description, images: ["/profile.png"] },
};
const init = `try{const root=document.documentElement;const theme=localStorage.getItem("theme");root.dataset.theme=["light","dark","nova"].includes(theme)?theme:"obsidian";root.lang=localStorage.getItem("lang")==="bn"?"bn":"en"}catch{}`;
function Background() {
  return (
    <div className="terrain" aria-hidden>
      <svg viewBox="0 0 1440 950" preserveAspectRatio="xMidYMid slice">
        {[
          [1150, 190, 12],
          [210, 850, 9],
          [70, -90, 6],
        ].map(([x, y, count]) => (
          <g key={x} transform={`translate(${x} ${y}) rotate(-32)`}>
            {Array.from({ length: count }, (_, i) => (
              <path
                key={i}
                transform={`scale(${0.28 + i * 0.145} ${0.26 + i * 0.135}) rotate(${i * 2})`}
                d="M-370 0C-388 -98 -235 -65 -230 -170S-92 -352 16 -266S179 -295 265 -225S258 -105 366 -55S456 148 297 160S206 330 69 277S-50 139 -161 201S-366 115 -370 0Z"
              />
            ))}
          </g>
        ))}
      </svg>
    </div>
  );
}
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-theme="obsidian" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: init }} />
      </head>
      <body id="top">
        <Background />
        <Preferences>
          <Navbar />
          <Companion />
          {children}
          <Footer />
        </Preferences>
      </body>
    </html>
  );
}
