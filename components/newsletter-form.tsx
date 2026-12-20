"use client";

import { FormEvent, useState } from "react";
import { ArrowRight, CheckCircle2, LoaderCircle } from "lucide-react";
import { isAxiosError } from "axios";
import { publicApi } from "@/lib/public-api";
import { cn } from "@/lib/utils";

export function NewsletterForm({ inverse = false }: { inverse?: boolean }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setMessage("");
    try {
      await publicApi.subscribe(email.trim());
      setStatus("success");
      setMessage("You’re on the list. Watch your inbox for our next briefing.");
      setEmail("");
    } catch (error) {
      setStatus("error");
      setMessage(
        isAxiosError<{ message?: string }>(error) && error.response?.data?.message
          ? error.response.data.message
          : "We couldn’t complete your subscription. Please try again.",
      );
    }
  }

  return (
    <div className="w-full">
      <form onSubmit={submit} className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor={inverse ? "footer-email" : "newsletter-email"} className="sr-only">Email address</label>
        <input
          id={inverse ? "footer-email" : "newsletter-email"}
          type="email"
          required
          maxLength={320}
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Your email address"
          className={cn(
            "h-12 min-w-0 flex-1 rounded-full border px-5 text-sm outline-none transition focus:ring-2 focus:ring-accent/40",
            inverse
              ? "border-white/30 bg-white/15 text-white placeholder:text-white/50 focus:border-white/60 focus:ring-white/30"
              : "border-primary/20 bg-white text-primary placeholder:text-muted-foreground focus:border-accent",
          )}
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className={cn(
            "inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full px-6 text-xs font-extrabold uppercase tracking-[0.12em] transition disabled:cursor-wait disabled:opacity-70",
            inverse
              ? "bg-white text-accent hover:bg-accent/10 focus:ring-2 focus-ring-white/30"
              : "bg-accent text-white hover:bg-accent/90",
          )}
        >
          {status === "loading" ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <ArrowRight className="h-4 w-4" />}
          Subscribe
        </button>
      </form>
      <div aria-live="polite">
        {message && (
          <p className={cn("mt-3 flex items-start gap-2 text-xs leading-5", status === "error" ? "text-red-400" : inverse ? "text-white" : "text-emerald-700")}>
            {status === "success" && <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />}
            {message}
          </p>
        )}
      </div>
    </div>
  );
}
