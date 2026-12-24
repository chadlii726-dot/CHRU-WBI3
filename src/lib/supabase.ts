import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://rjeicurxvzsshrxklplw.supabase.co';

const supabasePublishableKey =
  'sb_publishable_sJc6IT_NhiXEm4Y3YanPgQ_nZPTsBvG';

export const supabase = createClient(
  supabaseUrl,
  supabasePublishableKey
);
