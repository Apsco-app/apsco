import 'react-native-url-polyfill/auto';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

const missingConfig = [];
if (!supabaseUrl) missingConfig.push('EXPO_PUBLIC_SUPABASE_URL');
if (!supabaseAnonKey) missingConfig.push('EXPO_PUBLIC_SUPABASE_ANON_KEY');

export const isSupabaseConfigured = missingConfig.length === 0;
export const supabaseConfigErrorMessage = isSupabaseConfigured
  ? ''
  : `Missing Supabase env vars: ${missingConfig.join(', ')}`;

if (!isSupabaseConfigured) {
  console.warn(`[Supabase] ${supabaseConfigErrorMessage}`);
}

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
      storage: AsyncStorage,
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: false,
    },
  })
  : {
    auth: {
      onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => {} } } }),
      signInWithOtp: async () => ({ data: null, error: new Error(supabaseConfigErrorMessage) }),
      signInWithPassword: async () => ({ data: null, error: new Error(supabaseConfigErrorMessage) }),
      signUp: async () => ({ data: null, error: new Error(supabaseConfigErrorMessage) }),
      signInWithIdToken: async () => ({ data: null, error: new Error(supabaseConfigErrorMessage) }),
      verifyOtp: async () => ({ data: null, error: new Error(supabaseConfigErrorMessage) }),
      getUser: async () => ({ data: { user: null }, error: new Error(supabaseConfigErrorMessage) }),
      signOut: async () => ({ error: new Error(supabaseConfigErrorMessage) }),
    },
    from: () => {
      throw new Error(supabaseConfigErrorMessage);
    },
  };
