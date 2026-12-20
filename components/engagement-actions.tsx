"use client";

import { useEffect, useState } from "react";
import { Check, Heart, LoaderCircle, Share2 } from "lucide-react";
import type { ContentKind } from "@/types";
import { publicApi } from "@/lib/public-api";

interface EngagementActionsProps {
  kind: ContentKind;
  id: string;
  title: string;
}

export function EngagementActions({ kind, id, title }: EngagementActionsProps) {
  const storageKey = `liked:${kind}:${id}`;
  const [liked, setLiked] = useState(false);
  const [pending, setPending] = useState(false);
  const [shared, setShared] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setLiked(window.localStorage.getItem(storageKey) === "true");
  }, [storageKey]);

  async function like() {
    if (liked || pending) return;
    setPending(true);
    setError("");
    try {
      await publicApi.engage(kind, id, "like");
      window.localStorage.setItem(storageKey, "true");
      setLiked(true);
    } catch {
      setError("This action is unavailable right now.");
    } finally {
      setPending(false);
    }
  }

  async function share() {
    setError("");
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title, url });
      } else {
        await navigator.clipboard.writeText(url);
      }
      setShared(true);
      window.setTimeout(() => setShared(false), 2500);
      void publicApi.engage(kind, id, "share").catch(() => undefined);
    } catch (shareError) {
      if (shareError instanceof DOMException && shareError.name === "AbortError") return;
      setError("Copy the page URL from your browser to share this story.");
    }
  }

  return (
    <div className="border-y border-border py-5">
      <div className="flex flex-wrap items-center gap-3">
        <span className="mr-2 text-[11px] font-bold uppercase tracking-[0.16em] text-muted-foreground">Enjoying this story?</span>
        <button
          type="button"
          onClick={like}
          disabled={liked || pending}
          className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition hover:border-accent hover:text-accent disabled:cursor-default disabled:border-accent/40 disabled:text-accent"
        >
          {pending ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Heart className={`h-4 w-4 ${liked ? "fill-accent" : ""}`} />}
          {liked ? "Appreciated" : "Like"}
        </button>
        <button
          type="button"
          onClick={share}
          className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition hover:border-accent hover:text-accent"
        >
          {shared ? <Check className="h-4 w-4 text-emerald-600" /> : <Share2 className="h-4 w-4" />}
          {shared ? "Link ready" : "Share"}
        </button>
      </div>
      {error && <p className="mt-3 text-xs text-red-600" role="status">{error}</p>}
    </div>
  );
}
