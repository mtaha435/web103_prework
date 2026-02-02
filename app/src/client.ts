import { createClient } from '@supabase/supabase-js'
const URL = 'https://daqrocuxktfgolfnvrxk.supabase.co'
const API_KEY = 'sb_publishable_wkAi0Yn28xZnA0EMPBwkSA_b4NCD1gJ'
export const supabase = createClient(URL,API_KEY)