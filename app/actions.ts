"use server";

import { revalidatePath } from "next/cache";
import { supabase } from "@/lib/supabase";
import { generateShortCode } from "@/lib/shortcode";

export type ShortenResult =
  | { ok: true; shortCode: string }
  | { ok: false; error: string };

function isValidHttpUrl(value: string): boolean {
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return false;
  }
  return url.protocol === "http:" || url.protocol === "https:";
}

export async function shortenUrl(
  _prevState: ShortenResult | null,
  formData: FormData,
): Promise<ShortenResult> {
  const rawUrl = String(formData.get("url") ?? "").trim();

  if (!rawUrl) {
    return { ok: false, error: "Please enter a URL." };
  }
  if (!isValidHttpUrl(rawUrl)) {
    return { ok: false, error: "Enter a valid http(s) URL." };
  }

  // Generate a code, retrying on the rare unique-constraint collision.
  const maxAttempts = 5;
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    const shortCode = generateShortCode();
    const { error } = await supabase
      .from("links")
      .insert({ short_code: shortCode, long_url: rawUrl });

    if (!error) {
      revalidatePath("/");
      return { ok: true, shortCode };
    }

    // 23505 = unique_violation -> code already taken, try a new one.
    if (error.code !== "23505") {
      return { ok: false, error: "Could not save the link. Try again." };
    }
  }

  return { ok: false, error: "Could not generate a unique code. Try again." };
}
