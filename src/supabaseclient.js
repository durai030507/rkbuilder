import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://ucdwuyorlwmnvawapfwr.supabase.co";
const SUPABASE_KEY = "sb_publishable_JO338-Kk2sRTSKruUe6KkQ_IUskgS26";

export const OWNER_WHATSAPP = "919940307080";
export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);