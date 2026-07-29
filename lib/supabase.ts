import { createClient as createBrowserClient } from "@/lib/supabase/client";

/**
 * @deprecated Use `createClient()` from `@/lib/supabase/client` (Browser) or `@/lib/supabase/server` (Server Component / Action)
 */
export const supabase = createBrowserClient();

export default supabase;