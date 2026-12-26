"use client";
import { FormEvent, useState } from "react";
import { Send } from "lucide-react";
import { EMAIL } from "@/data/site";
import { usePrefs } from "./Preferences";
export default function ContactForm() {
  const { t } = usePrefs(),
    [sent, setSent] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(
      t("Portfolio enquiry from ", "পোর্টফোলিও নিয়ে যোগাযোগ — ") +
        data.get("name"),
    );
    const body = encodeURIComponent(
      `${t("Name", "নাম")}: ${data.get("name")}\n${t("Email", "ইমেইল")}: ${data.get("email")}\n\n${data.get("message")}`,
    );
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setSent(true);
  }
  return (
    <form onSubmit={submit}>
      <label>
        {t("Name", "নাম")}
        <input required name="name" autoComplete="name" />
      </label>
      <label>
        {t("Email", "ইমেইল")}
        <input required name="email" type="email" autoComplete="email" />
      </label>
      <label>
        {t("Message", "বার্তা")}
        <textarea
          required
          name="message"
          rows={4}
          placeholder={t("Tell me about your idea…", "আপনার ভাবনা লিখুন…")}
        />
      </label>
      <button className="btn primary">
        <Send />
        {t("Open email draft", "ইমেইলের খসড়া খুলুন")}
      </button>
      <small role="status">
        {sent
          ? t(
              "If your email app didn't open, use the email address on this page.",
              "ইমেইল অ্যাপ না খুললে এই পৃষ্ঠার ইমেইল ঠিকানা ব্যবহার করুন।",
            )
          : t(
              "Review and send the draft in your email app.",
              "ইমেইল অ্যাপে খসড়াটি দেখে পাঠিয়ে দিন।",
            )}
      </small>
    </form>
  );
}
