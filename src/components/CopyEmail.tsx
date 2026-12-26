"use client";
import { useState } from "react";
import { Copy, Check } from "lucide-react";
import { EMAIL } from "@/data/site";
import { usePrefs } from "./Preferences";
export default function CopyEmail() {
  const { t } = usePrefs(),
    [status, setStatus] = useState("");
  return (
    <button
      className="btn"
      aria-live="polite"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(EMAIL);
          setStatus("ok");
        } catch {
          setStatus("failed");
        }
        setTimeout(() => setStatus(""), 2500);
      }}
    >
      {status === "ok" ? <Check /> : <Copy />}
      {status === "ok"
        ? t("Copied", "কপি হয়েছে")
        : status
          ? t("Select email to copy", "ঠিকানা নির্বাচন করুন")
          : t("Copy email", "ইমেইল কপি")}
    </button>
  );
}
