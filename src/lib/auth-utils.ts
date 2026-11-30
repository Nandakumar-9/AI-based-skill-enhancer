import { createClient } from '@supabase/supabase-js';
import { cookies } from 'next/headers';

// Initialize Supabase client
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase URL or Anon Key environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

/**
 * Get the current user ID for logged-in users
 * Returns a consistent user ID without complex authentication checks
 */
export async function getCurrentUserId(): Promise<string | null> {
  try {
    const cookieStore = await cookies();
    
    // First, try to get the persistent user ID from our custom cookie
    const persistentUserId = cookieStore.get('user-id')?.value;
    if (persistentUserId) {
      console.log(`✅ [AUTH] Using persistent user ID: ${persistentUserId}`);
      return persistentUserId;
    }
    
    // Fallback: Try to get access token first, then refresh token
    const accessToken = cookieStore.get('sb-access-token')?.value;
    const refreshToken = cookieStore.get('sb-refresh-token')?.value;
    const token = accessToken || refreshToken;
    
    if (!token) {
      console.log('🔍 [AUTH] No authentication token found');
      return null;
    }

    // Get user from token
    const { data: { user }, error } = await supabase.auth.getUser(token);
    
    if (error) {
      console.log(`❌ [AUTH] Error getting user: ${error.message}`);
      return null;
    }
    
    if (!user) {
      console.log('❌ [AUTH] No user found in token');
      return null;
    }

    console.log(`✅ [AUTH] User authenticated: ${user.id} (${user.email})`);
    return user.id;
    
  } catch (error) {
    console.error('❌ [AUTH] Error in getCurrentUserId:', error);
    return null;
  }
}

/**
 * Get current user's access token from auth cookies.
 * Required for server-side RLS-safe database operations when service role key is not used.
 */
export async function getCurrentAccessToken(): Promise<string | null> {
  try {
    const cookieStore = await cookies();

    // Direct token cookie pattern
    const directAccessToken = cookieStore.get('sb-access-token')?.value;
    if (directAccessToken) {
      return directAccessToken;
    }

    // Auth helpers project-scoped cookie pattern: sb-<project-ref>-auth-token
    const projectRef = supabaseUrl.replace('https://', '').split('.')[0];
    const authCookie = cookieStore.get(`sb-${projectRef}-auth-token`)?.value;
    if (!authCookie) {
      return null;
    }

    try {
      const parsed = JSON.parse(authCookie);

      if (parsed && typeof parsed === 'object' && typeof parsed.access_token === 'string') {
        return parsed.access_token;
      }

      if (Array.isArray(parsed) && typeof parsed[0] === 'string') {
        return parsed[0];
      }
    } catch {
      // Ignore parse error and continue to no-token return
    }

    return null;
  } catch (error) {
    console.error('❌ [AUTH] Error in getCurrentAccessToken:', error);
    return null;
  }
}

/**
 * Get user ID with fallback to a default user ID for development
 * This ensures we always have a user ID to work with
 */
export async function getUserIdWithFallback(): Promise<string> {
  const userId = await getCurrentUserId();
  
  if (userId) {
    return userId;
  }
  
  // For unauthenticated users, return null instead of a fake UUID
  // This will allow the calling code to handle the unauthenticated state properly
  console.log(`⚠️ [AUTH] No authenticated user found`);
  throw new Error('User not authenticated');
}

/**
 * Check if user is authenticated
 */
export async function isUserAuthenticated(): Promise<boolean> {
  const userId = await getCurrentUserId();
  return userId !== null;
}
