import { createClient } from "@supabase/supabase-js";

export function createAdminClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  console.log("========== ADMIN CLIENT ==========");
  console.log("URL Loaded:", !!supabaseUrl);
  console.log("Service Role Exists:", !!serviceRoleKey);
  console.log("Service Role Length:", serviceRoleKey?.length);
  console.log(
    "Service Role Prefix:",
    serviceRoleKey?.substring(0, 15)
  );
  console.log("==================================");

  if (!supabaseUrl || !serviceRoleKey) {
    throw new Error(
      "Missing SUPABASE_SERVICE_ROLE_KEY or NEXT_PUBLIC_SUPABASE_URL"
    );
  }

  return createClient(supabaseUrl, serviceRoleKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}