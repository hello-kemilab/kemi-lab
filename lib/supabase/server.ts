import "server-only";

import { createClient } from "@supabase/supabase-js";
import { requireSupabaseServiceRoleKey, requireSupabasePublicEnv } from "@/server/env";
import type { Database } from "./types";

export function createServiceClient() {
  const { NEXT_PUBLIC_SUPABASE_URL } = requireSupabasePublicEnv();
  const { SUPABASE_SERVICE_ROLE_KEY } = requireSupabaseServiceRoleKey();

  return createClient<Database>(NEXT_PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
    auth: { persistSession: false },
  });
}
