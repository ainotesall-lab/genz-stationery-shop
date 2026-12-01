// ===== EDIT ONLY THESE 4 VALUES (keep the quotes) =====
window.CFG = {
  // Supabase > Project Settings > API > "Project URL"  (looks like https://abcdxyz.supabase.co)
  SUPABASE_URL: "https://bcqclwtkqixgmxodracl.supabase.co/rest/v1/",
  // Supabase > Project Settings > API Keys > "Publishable key" (starts with sb_publishable_)
  SUPABASE_KEY: "sb_publishable_j2BHdRZoaJ1xYHuOOE7osQ_AfjrVQBI",
  UPI_ID: "yourupiid@bank",
  INSTA: "https://instagram.com/YOUR_INSTAGRAM_USERNAME",
  // ===== do not change below =====
  WA: "919177337774",
  SHOP: "Gen Z Stationery & Gift World",
  CATS: ["Pens","Notebooks","School Bags","Art Supplies","Gift Articles","Office Supplies"]
};
window.esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

(function () {
  // clean accidental spaces, quotes and trailing slash
  const url = String(CFG.SUPABASE_URL).trim().replace(/\/+$/, "");
  const key = String(CFG.SUPABASE_KEY).trim();
  let problem = "";
  if (!/^https:\/\/[a-z0-9-]+\.supabase\.co$/i.test(url)) problem = "Project URL is wrong. It must look like https://xxxx.supabase.co (no /rest/v1 at the end).";
  else if (key.startsWith("sb_secret_")) problem = "You pasted the SECRET key. Never use it on a website. Use the Publishable key (sb_publishable_...).";
  else if (!key.startsWith("sb_publishable_")) problem = "API key must be the Publishable key starting with sb_publishable_.";
  window.CFG_ERROR = problem;
  if (problem) { console.error("Config error:", problem); return; }
  window.sb = supabase.createClient(url, key);
})();
