"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";

const inputClass =
  "w-full rounded-lg border border-[#e3ddcd] bg-[#fbfaf4] px-3.5 py-2.5 " +
  "text-[14px] text-[#08231b] outline-none transition placeholder:text-zinc-400 " +
  "focus:border-[#9fbf6f] focus:ring-2 focus:ring-lime/40";

/** Contact form. No backend is wired yet, so it acknowledges locally. */
export function ContactForm() {
  const [sent, setSent] = useState(false);

  return (
    <form
      className="space-y-4"
      onSubmit={(event) => {
        event.preventDefault();
        event.currentTarget.reset();
        setSent(true);
      }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-1.5 text-[13px] font-semibold text-[#08231b]">
          Name
          <input
            name="name"
            required
            autoComplete="name"
            placeholder="Your name"
            className={inputClass}
            onChange={() => setSent(false)}
          />
        </label>
        <label className="space-y-1.5 text-[13px] font-semibold text-[#08231b]">
          Email
          <input
            type="email"
            name="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            className={inputClass}
            onChange={() => setSent(false)}
          />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-1.5 text-[13px] font-semibold text-[#08231b]">
          Resort / property
          <input
            name="property"
            autoComplete="organization"
            placeholder="Your resort name"
            className={inputClass}
            onChange={() => setSent(false)}
          />
        </label>
        <label className="space-y-1.5 text-[13px] font-semibold text-[#08231b]">
          Phone
          <input
            type="tel"
            name="phone"
            autoComplete="tel"
            placeholder="+880 1XXX-XXXXXX"
            className={inputClass}
            onChange={() => setSent(false)}
          />
        </label>
      </div>
      <label className="block space-y-1.5 text-[13px] font-semibold text-[#08231b]">
        Message
        <textarea
          name="message"
          required
          rows={5}
          placeholder="Tell us about your resort and what you need."
          className={inputClass}
          onChange={() => setSent(false)}
        />
      </label>
      <Button
        type="submit"
        variant="brand"
        size="cta"
        className="w-full sm:w-auto"
      >
        Send message
        <Send className="h-4 w-4" />
      </Button>
      <p aria-live="polite" className="min-h-5">
        {sent && (
          <span className="text-[13px] font-medium text-[#2f6b1f]">
            Thanks! Your message has been received. We&apos;ll reply soon.
          </span>
        )}
      </p>
    </form>
  );
}
