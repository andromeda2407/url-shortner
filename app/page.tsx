import { supabase } from "@/lib/supabase";
import type { Link } from "@/lib/supabase";
import { ShortenForm } from "./shorten-form";

// Always fetch fresh data (links change on every submit).
export const dynamic = "force-dynamic";

export default async function Home() {
  const { data, error } = await supabase
    .from("links")
    .select("*")
    .order("created_at", { ascending: false });

  const links = (data ?? []) as Link[];

  return (
    <div className="font-sans min-h-screen p-8 sm:p-20 flex flex-col items-center gap-10">
      <header className="text-center">
        <h1 className="text-2xl font-semibold">URL Shortener</h1>
        <p className="text-sm text-black/60 dark:text-white/60">
          Paste a long link and get a short one.
        </p>
      </header>

      <ShortenForm />

      <section className="w-full max-w-xl">
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-black/50 dark:text-white/50">
          All links
        </h2>

        {error && (
          <p className="text-sm text-red-600">
            Could not load links. Have you run the schema SQL in Supabase?
          </p>
        )}

        {!error && links.length === 0 && (
          <p className="text-sm text-black/50 dark:text-white/50">
            No links yet. Shorten one above.
          </p>
        )}

        <ul className="flex flex-col gap-2">
          {links.map((link) => (
            <li
              key={link.id}
              className="flex items-center justify-between gap-4 rounded-md border border-black/10 dark:border-white/15 px-3 py-2 text-sm"
            >
              <a
                href={`/${link.short_code}`}
                className="font-mono font-semibold shrink-0 underline underline-offset-4"
              >
                /{link.short_code}
              </a>
              <span className="truncate text-black/60 dark:text-white/60">
                {link.long_url}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
