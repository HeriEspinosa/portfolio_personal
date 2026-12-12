"use client";

import { useState } from "react";

type Props = { email: string; labels: { copy: string; copied: string; copyError: string } };

export function CopyEmail({ email, labels }: Props) {
  const [state, setState] = useState<"idle" | "copied" | "error">("idle");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setState("copied");
    } catch {
      setState("error");
    }
    window.setTimeout(() => setState("idle"), 2200);
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="min-h-11 rounded-full border border-line px-5 text-sm text-bone transition hover:border-ember hover:text-ember"
      aria-live="polite"
    >
      {state === "copied" ? labels.copied : state === "error" ? labels.copyError : labels.copy}
    </button>
  );
}
