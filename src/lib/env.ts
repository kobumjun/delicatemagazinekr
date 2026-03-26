const required = (value: string | undefined, key: string) => {
  if (!value) {
    throw new Error(`${key} is missing`);
  }
  return value;
};

export const env = {
  supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL,
  supabaseAnonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  supabaseServiceRole: process.env.SUPABASE_SERVICE_ROLE_KEY,
  resendApiKey: process.env.RESEND_API_KEY,
  resendFromEmail: process.env.RESEND_FROM_EMAIL,
  appUrl: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  pgProvider: process.env.PG_PROVIDER ?? "mock",
  pgSecretKey: process.env.PG_SECRET_KEY,
};

export const assertServerEnv = () => ({
  supabaseUrl: required(env.supabaseUrl, "NEXT_PUBLIC_SUPABASE_URL"),
  supabaseServiceRole: required(
    env.supabaseServiceRole,
    "SUPABASE_SERVICE_ROLE_KEY",
  ),
});
