/* ══════════════════════════════════════════════════════════
   SUPABASE CLIENT — Dakar 2026 Fan Zone
   URL  : https://imnqstgoxfjpncyqbxnb.supabase.co
══════════════════════════════════════════════════════════ */

const SUPA_URL = 'https://imnqstgoxfjpncyqbxnb.supabase.co';
const SUPA_KEY = 'sb_publishable_YYdu5-HvV4s7_jrEF_CRZw_rR2kE32-';

// Initialise le client (supabase-js CDN expose window.supabase)
let _db = null;
if (typeof supabase !== 'undefined') {
  _db = supabase.createClient(SUPA_URL, SUPA_KEY);
}

/* ── Adaptateur Supabase → format attendu par C.postCard() ── */
function _adaptPost(p) {
  const now = new Date();
  const created = new Date(p.created_at);
  const diffMin = Math.floor((now - created) / 60000);
  let time;
  if (diffMin < 1)       time = 'À l\'instant';
  else if (diffMin < 60) time = `Il y a ${diffMin} min`;
  else if (diffMin < 1440) time = `Il y a ${Math.floor(diffMin/60)}h`;
  else                   time = `Il y a ${Math.floor(diffMin/1440)}j`;

  return {
    id:        p.id,
    user:      p.user_name,
    avatar:    p.avatar || `https://api.dicebear.com/7.x/thumbs/svg?seed=${encodeURIComponent(p.user_name)}`,
    text:      p.content,
    image:     p.image || null,
    likes:     p.likes  || 0,
    comments:  p.comments || 0,
    sport:     p.sport     || '',
    sportIcon: p.sport_icon || '🏅',
    time,
  };
}
