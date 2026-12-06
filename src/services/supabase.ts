import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';

import { config, isSupabaseConfigured } from './config';

let client: SupabaseClient | undefined;

/**
 * Supabase client, or undefined until the project keys are set in .env.local.
 * The app works offline with the local generator until then.
 */
export function getSupabase(): SupabaseClient | undefined {
  if (!isSupabaseConfigured()) return undefined;
  client ??= createClient(config.supabaseUrl, config.supabaseAnonKey, {
    auth: {
      storage: AsyncStorage,
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: false,
    },
  });
  return client;
}
