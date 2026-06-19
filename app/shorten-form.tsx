"use client";

import { useActionState } from "react";
import { shortenUrl, type ShortenResult } from "./actions";

export function ShortenForm() {
  const [state, formAction, pending] = useActionState<
    ShortenResult | null,
    FormData
  >(shortenUrl, null);

  return (
    <div className="w-full max-w-xl">
      <form action={formAction} className="flex gap-2">
        <input
          type="url"
          name="url"
          required
          placeholder="https://example.com/very/long/link"
          className="flex-1 rounded-md border border-black/15 dark:border-white/20 bg-transparent px-3 py-2 text-sm outline-none focus:border-foreground"
        />
        <button
          type="submit"
          disabled={pending}
          className="rounded-md bg-foreground text-background px-4 py-2 text-sm font-medium disabled:opacity-50"
        >
          {pending ? "Shortening…" : "Shorten"}
        </button>
      </form>

      {state?.ok === false && (
        <p className="mt-2 text-sm text-red-600">{state.error}</p>
      )}

      {state?.ok === true && (
        <p className="mt-3 text-sm">
          Short link:{" "}
          <a
            href={`/${state.shortCode}`}
            className="font-mono font-semibold underline underline-offset-4"
          >
            /{state.shortCode}
          </a>
        </p>
      )}
    </div>
  );
}
