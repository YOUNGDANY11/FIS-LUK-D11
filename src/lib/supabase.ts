import { createClient, SupabaseClient } from '@supabase/supabase-js';

let supabaseInstance: SupabaseClient | null = null;
let supabaseServerInstance: SupabaseClient | null = null;

const getSupabaseUrl = (): string => {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  // Must be a valid HTTPS URL for build compatibility
  if (!url) {
    return 'https://xxxxxxxxxxxxxxxxxxxx.supabase.co';
  }
  return url;
};

const getSupabaseKey = (): string => {
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!key) {
    return 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IiIsInJvbGUiOiJhbm9uIiwiaWF0IjoxNjAwMDAwMDAwLCJleHAiOjE2MzAwMDAwMDB9.placeholder';
  }
  return key;
};

const getSupabaseServiceRoleKey = (): string => {
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!key) {
    return 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IiIsInJvbGUiOiJzZXJ2aWNlX3JvbGUiLCJpYXQiOjE2MDAwMDAwMDAsImV4cCI6MTYzMDAwMDAwMH0.placeholder';
  }
  return key;
};

try {
  supabaseInstance = createClient(getSupabaseUrl(), getSupabaseKey());
  supabaseServerInstance = createClient(getSupabaseUrl(), getSupabaseServiceRoleKey(), {
    auth: {
      persistSession: false,
    },
  });
} catch (error) {
  console.warn('Supabase initialization warning (expected during build):', error);
}

export const supabase = supabaseInstance || ({} as any);
export const supabaseServer = supabaseServerInstance || ({} as any);
