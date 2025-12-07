import { createClient } from '@supabase/supabase-js';
import type { Database } from './types.ts';

const SUPABASE_URL = "https://qbuhfsgqyjjbfqbaxxmb.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFidWhmc2dxeWpqYmZxYmF4eG1iIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjMyMDMwMTksImV4cCI6MjA3ODc3OTAxOX0.7mhzY1K8s2ncvNB3K3tUD3nJbaWbpezm3yC2XtepL00";


export const supabase = createClient<Database>(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
    auth: {
        storage: localStorage,
        persistSession: true,
        autoRefreshToken: true,
    }, 
});