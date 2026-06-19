import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ code: string }> },
) {
  const { code } = await params;

  const { data, error } = await supabase
    .from("links")
    .select("long_url")
    .eq("short_code", code)
    .maybeSingle();

  if (error || !data) {
    return new NextResponse("Short link not found.", { status: 404 });
  }

  return NextResponse.redirect(data.long_url, { status: 307 });
}
