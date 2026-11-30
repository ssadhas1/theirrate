// TheirRate — Supabase configuration
// Only these two values need to be set:
const SUPABASE_URL      = 'https://uwspkvctmplxtsrjmhwd.supabase.co';  // base domain only, no trailing slash
const SUPABASE_ANON_KEY = 'sb_publishable_vaka0CWCUwZDMvc6PRq77w_Iwu0s4ah';

// Derived endpoints — do not edit below this line
const API_REPORTS  = SUPABASE_URL + '/rest/v1/reports';
const API_STATS    = SUPABASE_URL + '/rest/v1/rpc/get_stats';
const API_STORAGE  = SUPABASE_URL + '/storage/v1/object/evidence';
