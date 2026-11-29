"use client";

import { useState } from "react";
import { ArrowRight, Mail } from "lucide-react";

/**
 * Newsletter signup used in the footer. No backend is wired yet, so it
 * acknowledges the submission locally instead of posting nowhere.
 */
export function NewsletterForm() {
  const [subscribed, setSubscribed] = useState(false);

  return (
    <form
      className="mt-4 max-w-[360px]"
      onSubmit={(event) => {
        event.preventDefault();
        setSubscribed(true);
      }}
    >
      <div className="flex items-center gap-2 rounded-md bg-white p-1 pl-3">
        <Mail className="h-4 w-4 shrink-0 text-zinc-400" aria-hidden="true" />
        <input
          type="email"
          required
          aria-label="Email address"
          placeholder="Enter your email address"
          className="min-w-0 flex-1 bg-transparent py-2 text-[13px] text-zinc-800 outline-none placeholder:text-zinc-400"
        />
        <button
          type="submit"
          aria-label="Subscribe"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-lime text-forest transition-colors hover:bg-[#d3f79a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
        >
          <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
        </button>
      </div>
      {subscribed && (
        <p role="status" className="mt-2 text-[12px] text-lime">
          Thanks! You&apos;re subscribed.
        </p>
      )}
    </form>
  );
}
