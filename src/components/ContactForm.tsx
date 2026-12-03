"use client";
import { FormEvent, useState } from "react";
import { ArrowUpRight, Send } from "lucide-react";
import { EMAIL } from "@/data/site";

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.get("name")}`);
    const body = encodeURIComponent(`Name: ${form.get("name")}\nEmail: ${form.get("email")}\n\n${form.get("message")}`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setSent(true);
  };
  return <form onSubmit={submit} className="card grid gap-4 p-5 sm:p-7">
    <div className="grid gap-4 sm:grid-cols-2">
      <label className="grid gap-2 text-xs font-medium text-mute">Name<input required name="name" className="field" placeholder="Your name" /></label>
      <label className="grid gap-2 text-xs font-medium text-mute">Email<input required type="email" name="email" className="field" placeholder="you@example.com" /></label>
    </div>
    <label className="grid gap-2 text-xs font-medium text-mute">Message<textarea required name="message" rows={5} className="field resize-none" placeholder="Tell me about your idea..." /></label>
    <div className="flex flex-wrap items-center gap-4">
      <button type="submit" className="btn btn-primary"><Send size={15} />Open email draft <ArrowUpRight size={14} /></button>
      {sent && <span className="text-xs text-accent">Your email app should open now.</span>}
    </div>
  </form>;
}
