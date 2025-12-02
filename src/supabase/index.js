import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://qvshusgwhukvezkdvlsd.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InF2c2h1c2d3aHVrdmV6a2R2bHNkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTkyMjgwNjMsImV4cCI6MjA3NDgwNDA2M30.gETXH_QNGyOknAf-kyVBfntELeEs-dFA9N4Tm7PglXQ";


export const supabase = createClient(supabaseUrl, supabaseKey);
