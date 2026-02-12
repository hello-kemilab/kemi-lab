import { NextResponse } from "next/server";

// Supabase OAuth callback handler
// TODO: Implement when Supabase Auth (Google) is configured.

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");

  if (!code) {
    return NextResponse.redirect(`${origin}/login?error=missing_code`);
  }

  // TODO: Exchange code for session
  // const supabase = createServerClient(...)
  // await supabase.auth.exchangeCodeForSession(code)

  return NextResponse.redirect(origin);
}
