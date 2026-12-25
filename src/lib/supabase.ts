import { createClient } from '@supabase/supabase-js';
import type { Database } from '../types/database';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Check if Supabase credentials are configured
const isSupabaseConfigured = supabaseUrl && supabaseAnonKey &&
  supabaseUrl !== 'your_supabase_url' &&
  supabaseAnonKey !== 'your_supabase_anon_key';

// Create Supabase client with fallback - won't crash if env vars not set
export const supabase = isSupabaseConfigured
  ? createClient<Database>(supabaseUrl, supabaseAnonKey)
  : null;

// Helper to check if Supabase is available
export const isSupabaseAvailable = (): boolean => {
  return supabase !== null;
};

// Safe wrapper for Supabase operations - returns null instead of throwing
export const safeSupabaseCall = async <T>(
  fn: (client: any) => Promise<{ data: T | null; error: any }>
): Promise<T | null> => {
  if (!supabase) {
    console.warn('[Supabase] Client not initialized. Check VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env');
    return null;
  }
  try {
    const result = await fn(supabase);
    if (result.error) {
      console.error('[Supabase] Operation failed:', result.error);
      return null;
    }
    return result.data;
  } catch (error) {
    console.error('[Supabase] Operation failed:', error);
    return null;
  }
};

// Auth helpers - using proper return types
type AuthResponse<T> = { data: T | null; error: any };

export const auth = {
  getSession: async (): Promise<AuthResponse<{ session: any }>> => {
    const data = await safeSupabaseCall<{ session: any }>(client => client.auth.getSession());
    return { data, error: data ? null : 'Failed to get session' };
  },
  getUser: async (): Promise<AuthResponse<{ user: any }>> => {
    const data = await safeSupabaseCall<{ user: any }>(client => client.auth.getUser());
    return { data, error: data ? null : 'Failed to get user' };
  },
  signIn: async (email: string, password: string): Promise<AuthResponse<{ user: any; session: any }>> => {
    const data = await safeSupabaseCall<{ user: any; session: any }>(client => client.auth.signInWithPassword({ email, password }));
    return { data, error: data ? null : 'Failed to sign in' };
  },
  signUp: async (email: string, password: string, metadata?: Record<string, unknown>): Promise<AuthResponse<{ user: any; session: any }>> => {
    const data = await safeSupabaseCall<{ user: any; session: any }>(client => client.auth.signUp({ email, password, options: { data: metadata } }));
    return { data, error: data ? null : 'Failed to sign up' };
  },
  signOut: async (): Promise<AuthResponse<any>> => {
    const data = await safeSupabaseCall<any>(client => client.auth.signOut());
    return { data, error: data ? null : 'Failed to sign out' };
  },
  onAuthStateChange: (callback: (event: string, session: any) => void) => {
    if (!supabase) return { data: { subscription: { unsubscribe: () => {} } } };
    return supabase.auth.onAuthStateChange(callback);
  },
};

// Profile helpers
export const profile = {
  get: (userId: string) =>
    safeSupabaseCall<Database['public']['Tables']['profiles']['Row']>(client =>
      client.from('profiles').select('*').eq('id', userId).single()
    ),
  getAll: () =>
    safeSupabaseCall<Database['public']['Tables']['profiles']['Row'][]>(client =>
      client.from('profiles').select('*').order('created_at', { ascending: false })
    ),
  create: (data: Database['public']['Tables']['profiles']['Insert']) =>
    safeSupabaseCall<Database['public']['Tables']['profiles']['Row']>(client =>
      client.from('profiles').insert(data).select().single()
    ),
  update: (userId: string, data: Database['public']['Tables']['profiles']['Update']) =>
    safeSupabaseCall<Database['public']['Tables']['profiles']['Row']>(client =>
      client.from('profiles').update(data).eq('id', userId).select().single()
    ),
  delete: (userId: string) =>
    safeSupabaseCall<any>(client =>
      client.from('profiles').delete().eq('id', userId)
    ),
};

// Product helpers
export const product = {
  getAll: () =>
    safeSupabaseCall<Database['public']['Tables']['products']['Row'][]>(client =>
      client.from('products').select('*').eq('is_active', true).order('created_at', { ascending: false })
    ),
  getBySlug: (slug: string) =>
    safeSupabaseCall<Database['public']['Tables']['products']['Row']>(client =>
      client.from('products').select('*').eq('slug', slug).eq('is_active', true).single()
    ),
  getByCategory: (category: string) =>
    safeSupabaseCall<Database['public']['Tables']['products']['Row'][]>(client =>
      client.from('products').select('*').eq('category', category).eq('is_active', true)
    ),
  create: (data: Database['public']['Tables']['products']['Insert']) =>
    safeSupabaseCall<Database['public']['Tables']['products']['Row']>(client =>
      client.from('products').insert(data).select().single()
    ),
  update: (id: string, data: Database['public']['Tables']['products']['Update']) =>
    safeSupabaseCall<Database['public']['Tables']['products']['Row']>(client =>
      client.from('products').update(data).eq('id', id).select().single()
    ),
  delete: (id: string) =>
    safeSupabaseCall<any>(client =>
      client.from('products').delete().eq('id', id)
    ),
  updateStatus: (id: string, is_active: boolean) =>
    safeSupabaseCall<Database['public']['Tables']['products']['Row']>(client =>
      client.from('products').update({ is_active }).eq('id', id).select().single()
    ),
};

// Order helpers
export const order = {
  create: async (data: Database['public']['Tables']['orders']['Insert']) => {
    if (!supabase) {
      return { data: null as any, error: new Error('Supabase not configured') };
    }
    try {
      const { data: created, error } = await (supabase as any)
        .from('orders')
        .insert(data)
        .select()
        .single();
      if (error) {
        console.error('[Supabase] order.create failed:', error);
        return { data: null, error: error instanceof Error ? error : new Error(String(error)) };
      }
      return { data: created, error: null };
    } catch (error) {
      console.error('[Supabase] order.create failed:', error);
      return { data: null, error: error instanceof Error ? error : new Error(String(error)) };
    }
  },
  getByUser: (userId: string) =>
    safeSupabaseCall<Database['public']['Tables']['orders']['Row'][]>(client =>
      client.from('orders').select('*').eq('user_id', userId).order('created_at', { ascending: false })
    ),
  getAll: () =>
    safeSupabaseCall<(Database['public']['Tables']['orders']['Row'] & { profiles: Database['public']['Tables']['profiles']['Row'] })[]>(client =>
      client.from('orders').select('*, profiles(*)').order('created_at', { ascending: false })
    ),
  update: (id: string, data: Database['public']['Tables']['orders']['Update']) =>
    safeSupabaseCall<Database['public']['Tables']['orders']['Row']>(client =>
      client.from('orders').update(data).eq('id', id).select().single()
    ),
  updateStatus: (id: string, status: Database['public']['Tables']['orders']['Row']['status']) =>
    safeSupabaseCall<Database['public']['Tables']['orders']['Row']>(client =>
      client.from('orders').update({ status }).eq('id', id).select().single()
    ),
  delete: (id: string) =>
    safeSupabaseCall<any>(client =>
      client.from('orders').delete().eq('id', id)
    ),
};
