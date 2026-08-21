import { createClient } from '@supabase/supabase-js';
const supabase = createClient('https://this-does-not-exist.supabase.co', 'dummy-key');
async function run() {
  try {
    console.log("Fetching RPC...");
    const { data, error } = await supabase.rpc('get_user_judgment_stats');
    console.log("Error object:", error);
  } catch (e) {
    console.log("THROWN EXCEPTION:", e.message);
  }
}
run();
