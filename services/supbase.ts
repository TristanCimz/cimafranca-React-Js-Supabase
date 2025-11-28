import { createClient } from "@supabase/supabase-js";
// you're project url link and anon key, can be found in the project settings in supabase

const supabase_PROJECT_URL = "https://mvjjknseiucblyhlsyvx.supabase.co";
const supabase_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im12amprbnNlaXVjYmx5aGxzeXZ4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM2NDkwMDIsImV4cCI6MjA3OTIyNTAwMn0.n2yIQR2yXdWBBlnAqBRf3cjVIBla7hA4SYWFfLTrPQQ";

export const supabase = createClient( supabase_PROJECT_URL, supabase_ANON_KEY);