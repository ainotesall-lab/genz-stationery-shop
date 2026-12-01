// ===== EDIT THESE 4 LINES ONLY =====
window.CFG = {
  SUPABASE_URL: "https://bscpshauncufeuztvvev.supabase.co/rest/v1",
  SUPABASE_KEY: "sb_publishable_j2BHdRZoaJ1xYHuOOE7osQ_AfjrVQBI",
  UPI_ID: "yourupiid@bank",
  INSTA: "https://instagram.com/YOUR_INSTAGRAM_USERNAME",
  // ===== no need to change below =====
  WA: "919177337774",
  SHOP: "Gen Z Stationery & Gift World",
  CATS: ["Pens","Notebooks","School Bags","Art Supplies","Gift Articles","Office Supplies"]
};
window.sb = supabase.createClient(CFG.SUPABASE_URL, CFG.SUPABASE_KEY);
window.esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
