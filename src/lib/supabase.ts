import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://tzisywfbwxkjqpqljjqq.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_tfP4FAVC09s223w9TTpCHA_gskqR1NT';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
