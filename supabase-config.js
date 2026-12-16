const SUPABASE_URL = "https://utdpvsohnwuqnneijdhj.supabase.co";

const SUPABASE_ANON_KEY = "sb_publishable_VWtHVURlNHgZ6HrUPXp5zw_iVZlISG0";

window.supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY
);
