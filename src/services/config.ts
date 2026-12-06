/** Public runtime config from EXPO_PUBLIC_* env vars (see .env.example). */
export const config = {
  supabaseUrl: process.env.EXPO_PUBLIC_SUPABASE_URL ?? '',
  supabaseAnonKey: process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY ?? '',
  posthogKey: process.env.EXPO_PUBLIC_POSTHOG_KEY ?? '',
};

export const isSupabaseConfigured = () => Boolean(config.supabaseUrl && config.supabaseAnonKey);
