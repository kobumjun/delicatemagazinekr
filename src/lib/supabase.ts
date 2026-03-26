import { createClient } from "@supabase/supabase-js";
import { assertServerEnv, env } from "@/lib/env";

export const createPublicSupabase = () => {
  if (!env.supabaseUrl || !env.supabaseAnonKey) {
    return null;
  }
  return createClient(env.supabaseUrl, env.supabaseAnonKey);
};

export const createServiceSupabase = () => {
  const { supabaseUrl, supabaseServiceRole } = assertServerEnv();
  return createClient(supabaseUrl, supabaseServiceRole, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
};
