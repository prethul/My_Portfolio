"use client";
import Link from "next/link";
import { usePrefs } from "@/components/Preferences";
export default function NotFound() {
  const { t } = usePrefs();
  return (
    <div className="wrap standalone">
      <h1>404</h1>
      <p>{t("Page not found", "পাতাটি পাওয়া যায়নি")}</p>
      <Link className="btn primary" href="/">
        {t("Back home", "হোমে ফিরুন")}
      </Link>
    </div>
  );
}
