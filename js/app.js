/* ══════════════════════════════════════════════════════════
   DAKAR 2026 — App Router & Interactivity Engine
   ══════════════════════════════════════════════════════════ */

/* ── ROUTER ─────────────────────────────────────────────── */
function parseHash() {
  const raw = window.location.hash.replace(/^#/, '') || 'home';
  const [pathStr, queryStr] = raw.split('?');
  const parts = pathStr.split('/');
  const page  = parts[0] || 'home';
  const sub   = parts[1] || null;
  const params = {};
  if (queryStr) {
    queryStr.split('&').forEach(kv => {
      const [k, v] = kv.split('=');
      if (k) params[decodeURIComponent(k)] = decodeURIComponent(v || '');
    });
  }
  return { page, sub, params };
}

function buildHash(page, params = {}) {
  const q = Object.entries(params)
    .filter(([, v]) => v !== '' && v != null && v !== 'Tous')
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
    .join('&');
  return '#' + page + (q ? '?' + q : '');
}

function render(noScroll) {
  const { page, sub, params } = parseHash();
  const app = document.getElementById('app');
  if (!app) return;

  let html = '';
  try {
    switch (page) {
      case 'home':      html = PAGES.home();             break;
      case 'schedule':  html = PAGES.schedule(params);   break;
      case 'results':   html = PAGES.results(params);    break;
      case 'sports':    html = PAGES.sports(params);    break;
      case 'athletes':
        if (sub) html = PAGES.athleteProfile(sub);
        else     html = PAGES.athletes(params);
        break;
      case 'map':       html = PAGES.map(params);        break;
      case 'fanzone':   html = PAGES.fanzone(params);    break;
      case 'assistant': html = PAGES.assistant();        break;
      default:          html = PAGES.home();
    }
  } catch (e) {
    console.error('Render error:', e);
    html = `<div class="container" style="padding:32px;text-align:center;">
      <div style="font-size:48px;">⚠️</div>
      <h2>Erreur de chargement</h2>
      <a href="#home" style="color:var(--primary);font-weight:700;">Retour à l'accueil</a>
    </div>`;
  }

  app.innerHTML = html;
  if (!noScroll) { window.scrollTo(0, 0); }

  updateNav(page);
  afterRender(page, sub, params);
}

/* ── SOFT RE-RENDER ──────────────────────────────────────── */
function reRender(page, params) {
  history.replaceState(null, '', buildHash(page, params));
  render(true);
}

/* ── NAV ACTIVE STATE ───────────────────────────────────── */
function updateNav(activePage) {
  document.querySelectorAll('[data-page]').forEach(el => {
    el.classList.toggle('active', el.dataset.page === activePage);
  });
}

/* ── AFTER-RENDER HOOKS ─────────────────────────────────── */
function afterRender(page, sub, params) {
  initPageHeaders();
  if (page === 'home' || page === '') {
    const mascot = document.querySelector('.home-hero__mascot');
    if (mascot) setTimeout(() => mascot.classList.add('hero-ready'), 680);
  }
  if (page === 'schedule')           initSchedule(params);
  if (page === 'results')            initResults(params);
  if (page === 'sports')             initSports(params);
  if (page === 'athletes' && !sub)   initAthletes(params);
  if (page === 'map')                initMap(params);
  if (page === 'fanzone')            initFanzone(params);
  if (page === 'assistant')          initAssistant();
  initLikes();
  initShareButtons();
}

/* ══════════════════════════════════════════════════════════
   INTERNATIONALISATION — FR / EN / WO
   Toutes les chaînes UI de l'application
══════════════════════════════════════════════════════════ */
const _I18N = {

  /* ── FRANÇAIS (défaut) ──────────────────────────────── */
  FR: {
    // Navigation
    nav_home:'Accueil', nav_schedule:'Programme', nav_results:'Résultats',
    nav_athletes:'Athlètes', nav_map:'Carte', nav_fanzone:'Fan Zone',
    nav_assistant:'Assistant', nav_more:'Plus',
    // En-têtes de page
    ph_home_sub:'Jeux Olympiques de la Jeunesse',
    home_welcome:'Bienvenue aux JOJ Dakar 2026 🎉',
    ph_assistant_sub:'En ligne · FR EN WO',
    // Badges de statut
    status_live:'EN DIRECT', status_upcoming:'À VENIR', status_finished:'TERMINÉ',
    // Filtres
    f_sport:'Sport', f_loc:'Lieu', f_date:'Date',
    f_all:'Tous', f_all_dates:'Toutes les dates', f_reset:'✕ Réinitialiser les filtres',
    // Programme
    sch_title:'Programme',
    sch_comp:'compétition', sch_comp_pl:'compétitions',
    sch_evt:'épreuve', sch_evt_pl:'épreuves',
    sch_empty:'Aucune compétition trouvée', sch_empty_sub:'Essayez d\'autres filtres',
    sch_eng_title:'Activités d\'engagement',
    // Résultats
    res_title:'Résultats', res_sub:'Mis à jour en temps réel',
    res_live_title:'Compétitions en cours', res_sn_title:'Résultats Sénégal',
    res_recent:'Résultats récents',
    res_tab_live:'🔴 En direct', res_tab_medals:'🏅 Médailles',
    res_sn_rank:'4ème au classement général',
    res_medals_title:'🏅 Classement des médailles',
    // Sports
    spt_title:'Sports', spt_comp:'compétition', spt_eng:'engagement',
    spt_tab_comp:'Compétition', spt_tab_eng:'Engagement',
    spt_found:'sport trouvé', spt_found_pl:'sports trouvés',
    // Athlètes
    ath_title:'Athlètes',
    ath_search_ph:'Rechercher un athlète...',
    ath_sn_btn:'🇸🇳 Voir uniquement le Sénégal',
    ath_sn_active:'🇸🇳 Athlètes sénégalais uniquement',
    ath_found:'athlète trouvé', ath_found_pl:'athlètes trouvés',
    ath_none:'Aucun athlète trouvé',
    ath_stats:'📊 Statistiques', ath_bio:'👤 Biographie', ath_info:'ℹ️ Informations',
    ath_events:'Épreuves', ath_wins:'Victoires', ath_pb:'Record perso',
    ath_country:'Pays', ath_sport_lbl:'Sport', ath_age_lbl:'Âge', ath_medal_lbl:'Médaille',
    ath_related:'Autres en', ath_age_unit:'ans',
    medal_gold:'Or', medal_silver:'Argent', medal_bronze:'Bronze',
    // Carte
    map_title:'Sites Olympiques', map_sub:'sites · 3 zones',
    map_how:'🚌 Comment s\'y rendre', map_sites_at:'Sites à',
    map_site:'site', map_sites:'sites',
    venue_capacity:'places', venue_map_btn:'🗺️ Voir sur la carte',
    // Accueil
    home_live:'En Direct',
    home_sports:'🏅 Sports Olympiques',
    home_champions:'🇸🇳 Nos Champions',
    home_program:'📅 Programme du jour',
    home_see_all:'Tout voir →',
    home_ast_title:'Assistant Dakar 2026',
    home_ast_desc:'Posez vos questions sur les Jeux, les sites et le Sénégal. Disponible en FR, EN, WO.',
    home_fan_title:'Fan Zone',
    home_fan_desc:'Partagez vos moments, likez les photos et vivez l\'ambiance des Jeux.',
    home_map_title:'Carte des Sites',
    home_map_desc:'Trouvez les stades, transports, hôtels et restaurants proches des Jeux.',
    // Quick nav
    qn_schedule:'Programme', qn_results:'Résultats',
    qn_sports:'Sports', qn_map:'Carte', qn_assistant:'Assistant',
    // Fan Zone
    fan_title:'Fan Zone 📸',
    fan_trending:'🔥 Trending',
    fan_share_title:'Partager un moment 📸',
    fan_share_sub:'Partagez vos photos des Jeux avec la communauté Dakar 2026',
    fan_placeholder:'Décrivez votre moment olympique... #Dakar2026',
    fan_publish:'Publier 🚀', fan_cancel:'Annuler',
    fan_posts:'posts', fan_likes:'likes',
    // Assistant
    ast_title:'Assistant', ast_sub:'En ligne · FR EN WO',
    ast_greeting:'👋 Bonjour ! Je suis votre assistant Dakar 2026.\n\nJe peux vous aider avec les informations sur les Jeux, les sites, les transports et les activités à Dakar.\n\nChoisissez une question ou posez la vôtre ! 🇸🇳',
    ast_placeholder:'Posez votre question...',
    ast_suggestions:'Questions fréquentes',
    ast_no_answer:'Je n\'ai pas de réponse précise. Essayez : programme, résultats, athlètes, sites... 😊',
    // Recherche
    search_ph:'Athlètes, sports, épreuves…',
    search_hint:'Tapez pour rechercher athlètes, sports, sites...',
    search_no_result:'Aucun résultat pour',
    search_cat_athletes:'Athlètes', search_cat_events:'Événements',
    search_cat_sports:'Sports', search_cat_venues:'Sites olympiques',
    search_cat_medals:'Médailles', search_cat_faq:'FAQ',
    // Notifications
    notif_title:'🔔 Notifications',
    notif_live_prefix:'EN DIRECT —', notif_result_prefix:'Résultat —',
    notif_now:'maintenant', notif_today:'aujourd\'hui',
    notif_joj:'Les JOJ débutent le 31 juillet 2026',
    // Composants généraux
    live_watch:'Regarder en direct',
    ath_medalist:'Médaillé',
    fan_share_btn:'Partager',
    medal_total:'Total',
  },

  /* ── ENGLISH ─────────────────────────────────────────── */
  EN: {
    nav_home:'Home', nav_schedule:'Schedule', nav_results:'Results',
    nav_athletes:'Athletes', nav_map:'Map', nav_fanzone:'Fan Zone',
    nav_assistant:'Assistant', nav_more:'More',
    ph_home_sub:'Youth Olympic Games',
    home_welcome:'Welcome to YOG Dakar 2026 🎉',
    ph_assistant_sub:'Online · FR EN WO',
    status_live:'LIVE', status_upcoming:'UPCOMING', status_finished:'FINISHED',
    f_sport:'Sport', f_loc:'Location', f_date:'Date',
    f_all:'All', f_all_dates:'All dates', f_reset:'✕ Reset filters',
    sch_title:'Schedule',
    sch_comp:'competition', sch_comp_pl:'competitions',
    sch_evt:'event', sch_evt_pl:'events',
    sch_empty:'No competition found', sch_empty_sub:'Try different filters',
    sch_eng_title:'Engagement Activities',
    res_title:'Results', res_sub:'Updated in real time',
    res_live_title:'Ongoing competitions', res_sn_title:'Senegal Results',
    res_recent:'Recent results',
    res_tab_live:'🔴 Live', res_tab_medals:'🏅 Medals',
    res_sn_rank:'4th in the overall standings',
    res_medals_title:'🏅 Medal standings',
    spt_title:'Sports', spt_comp:'competition', spt_eng:'engagement',
    spt_tab_comp:'Competition', spt_tab_eng:'Engagement',
    spt_found:'sport found', spt_found_pl:'sports found',
    ath_title:'Athletes',
    ath_search_ph:'Search an athlete...',
    ath_sn_btn:'🇸🇳 Senegal athletes only',
    ath_sn_active:'🇸🇳 Showing Senegal athletes',
    ath_found:'athlete found', ath_found_pl:'athletes found',
    ath_none:'No athlete found',
    ath_stats:'📊 Statistics', ath_bio:'👤 Biography', ath_info:'ℹ️ Information',
    ath_events:'Events', ath_wins:'Wins', ath_pb:'Personal best',
    ath_country:'Country', ath_sport_lbl:'Sport', ath_age_lbl:'Age', ath_medal_lbl:'Medal',
    ath_related:'Others in', ath_age_unit:'yrs',
    medal_gold:'Gold', medal_silver:'Silver', medal_bronze:'Bronze',
    map_title:'Olympic Venues', map_sub:'venues · 3 zones',
    map_how:'🚌 How to get there', map_sites_at:'Venues in',
    map_site:'venue', map_sites:'venues',
    venue_capacity:'seats', venue_map_btn:'🗺️ View on map',
    home_live:'Live',
    home_sports:'🏅 Olympic Sports',
    home_champions:'🇸🇳 Our Champions',
    home_program:'📅 Today\'s Program',
    home_see_all:'See all →',
    home_ast_title:'Dakar 2026 Assistant',
    home_ast_desc:'Ask your questions about the Games, venues and Senegal. Available in FR, EN, WO.',
    home_fan_title:'Fan Zone',
    home_fan_desc:'Share your moments, like photos and feel the Games atmosphere.',
    home_map_title:'Venue Map',
    home_map_desc:'Find stadiums, transport, hotels and restaurants near the Games.',
    qn_schedule:'Schedule', qn_results:'Results',
    qn_sports:'Sports', qn_map:'Map', qn_assistant:'Assistant',
    fan_title:'Fan Zone 📸',
    fan_trending:'🔥 Trending',
    fan_share_title:'Share a moment 📸',
    fan_share_sub:'Share your Games photos with the Dakar 2026 community',
    fan_placeholder:'Describe your Olympic moment... #Dakar2026',
    fan_publish:'Publish 🚀', fan_cancel:'Cancel',
    fan_posts:'posts', fan_likes:'likes',
    ast_title:'Assistant', ast_sub:'Online · FR EN WO',
    ast_greeting:'👋 Hello! I am your Dakar 2026 assistant.\n\nI can help you with information about the Games, venues, transport and activities in Dakar.\n\nChoose a question or ask your own! 🇸🇳',
    ast_placeholder:'Ask your question...',
    ast_suggestions:'Frequently asked questions',
    ast_no_answer:'I don\'t have a precise answer. Try: schedule, results, athletes, venues... 😊',
    search_ph:'Athletes, sports, events…',
    search_hint:'Type to search athletes, sports, venues...',
    search_no_result:'No results for',
    search_cat_athletes:'Athletes', search_cat_events:'Events',
    search_cat_sports:'Sports', search_cat_venues:'Olympic venues',
    search_cat_medals:'Medals', search_cat_faq:'FAQ',
    notif_title:'🔔 Notifications',
    notif_live_prefix:'LIVE —', notif_result_prefix:'Result —',
    notif_now:'now', notif_today:'today',
    notif_joj:'YOG start July 31, 2026',
    // General components
    live_watch:'Watch live',
    ath_medalist:'Medalist',
    fan_share_btn:'Share',
    medal_total:'Total',
  },

  /* ── WOLOF ───────────────────────────────────────────── */
  WO: {
    nav_home:'Kër gi', nav_schedule:'Yëgël', nav_results:'Xam-xam',
    nav_athletes:'Lëkkël yi', nav_map:'Kàrt', nav_fanzone:'Fan Zone',
    nav_assistant:'Jëfandikoo', nav_more:'Yeneen',
    ph_home_sub:'Jëkkëru-yëng-yëng Dakar 2026',
    home_welcome:'Dalal ak JOJ Dakar 2026 🎉',
    ph_assistant_sub:'Ci biir · FR EN WO',
    status_live:'CI KANAM', status_upcoming:'BI AY', status_finished:'JEEX NA',
    f_sport:'Jëkkëru', f_loc:'Waar', f_date:'Bés',
    f_all:'Yépp', f_all_dates:'Bés yépp', f_reset:'✕ Seetliku',
    sch_title:'Yëgël',
    sch_comp:'jaambur', sch_comp_pl:'jaambur yi',
    sch_evt:'jaambur', sch_evt_pl:'jaambur yi',
    sch_empty:'Jaambur amul', sch_empty_sub:'Jëfë yeneen filtr',
    sch_eng_title:'Bokk-Dëkk Jëkkëru yi',
    res_title:'Xam-xam', res_sub:'Yëgëlal ci kanam',
    res_live_title:'Jaambur yi ci kanam', res_sn_title:'Senegaal Xam-xam',
    res_recent:'Xam-xam yu bees',
    res_tab_live:'🔴 Ci kanam', res_tab_medals:'🏅 Sargaale yi',
    res_sn_rank:'#4 ci classement bi',
    res_medals_title:'🏅 Sargaale classement',
    spt_title:'Jëkkëru yi', spt_comp:'jaambur', spt_eng:'bokk-dëkk',
    spt_tab_comp:'Jaambur', spt_tab_eng:'Bokk-Dëkk',
    spt_found:'jëkkëru gis', spt_found_pl:'jëkkëru yi gis',
    ath_title:'Lëkkël yi',
    ath_search_ph:'Wër lëkkël...',
    ath_sn_btn:'🇸🇳 Senegaal rekk',
    ath_sn_active:'🇸🇳 Lëkkël Senegaal yi',
    ath_found:'lëkkël gis', ath_found_pl:'lëkkël yi gis',
    ath_none:'Lëkkël amul',
    ath_stats:'📊 Statistik', ath_bio:'👤 Waxtaan', ath_info:'ℹ️ Xam-xam',
    ath_events:'Jaambur', ath_wins:'Jëm', ath_pb:'Ñu gëna',
    ath_country:'Réew', ath_sport_lbl:'Jëkkëru', ath_age_lbl:'At', ath_medal_lbl:'Sargaale',
    ath_related:'Yeneen ci', ath_age_unit:'at',
    medal_gold:'Or', medal_silver:'Argent', medal_bronze:'Bronze',
    map_title:'Waar Olimpik yi', map_sub:'waar yi · 3 seen',
    map_how:'🚌 Naka dem fi', map_sites_at:'Waar ci',
    map_site:'waar', map_sites:'waar yi',
    venue_capacity:'jëkëru', venue_map_btn:'🗺️ Gis ci kàrt',
    home_live:'Ci Kanam',
    home_sports:'🏅 Jëkkëru-yëng-yëng yi',
    home_champions:'🇸🇳 Sunu Jaaraf yi',
    home_program:'📅 Yëgël tey',
    home_see_all:'Gis yépp →',
    home_ast_title:'Jëfandikoo Dakar 2026',
    home_ast_desc:'Laaj ci Jëkkëru-yëng-yëng yi, waar yi ak Senegaal. FR, EN, WO.',
    home_fan_title:'Fan Zone',
    home_fan_desc:'Yeb saa yu baax yi, nël mbindaat yi ak bëgël biir Jëkkëru-yëng-yëng.',
    home_map_title:'Kàrt Waar yi',
    home_map_desc:'Wër stade yi, transport, hotel ak restaurant yi ci Jëkkëru-yëng-yëng.',
    qn_schedule:'Yëgël', qn_results:'Xam-xam',
    qn_sports:'Jëkkëru', qn_map:'Kàrt', qn_assistant:'Jëfandikoo',
    fan_title:'Fan Zone 📸',
    fan_trending:'🔥 Ci kanam',
    fan_share_title:'Wax saa yu baax 📸',
    fan_share_sub:'Yeb mbindaat yi ci Dakar 2026 community bi',
    fan_placeholder:'Wax saa olimpik... #Dakar2026',
    fan_publish:'Yeb 🚀', fan_cancel:'Dagg',
    fan_posts:'mbindaat', fan_likes:'nël',
    ast_title:'Jëfandikoo', ast_sub:'Ci biir · FR EN WO',
    ast_greeting:'👋 Mangi fi! Maa ngi jëfandikoo Dakar 2026.\n\nMa ngi mën jëfë ci xam-xam bi ci Jëkkëru-yëng-yëng yi, waar yi ak Dakar.\n\nTann laaj bi ngir xam! 🇸🇳',
    ast_placeholder:'Laaj sa laaj...',
    ast_suggestions:'Laaj yu dëkk',
    ast_no_answer:'Dafa bëgg xam. Jëfë: yëgël, xam-xam, lëkkël, waar... 😊',
    search_ph:'Lëkkël, jëkkëru, waar…',
    search_hint:'Bind ngir wër lëkkël, jëkkëru...',
    search_no_result:'Dafa amul ci',
    search_cat_athletes:'Lëkkël yi', search_cat_events:'Jaambur yi',
    search_cat_sports:'Jëkkëru yi', search_cat_venues:'Waar yi',
    search_cat_medals:'Sargaale yi', search_cat_faq:'FAQ',
    notif_title:'🔔 Xiibaar yi',
    notif_live_prefix:'CI KANAM —', notif_result_prefix:'Xam-xam —',
    notif_now:'léegi', notif_today:'tey',
    notif_joj:'JOJ dëkk ci 31 Juillet 2026',
    // Composante yi
    live_watch:'Xool ci kanam',
    ath_medalist:'Sargaale am',
    fan_share_btn:'Yeb',
    medal_total:'Total',
  },
};

/* ── Lang active + helper ───────────────────────────────── */
let _lang = localStorage.getItem('dk26_lang') || 'FR';

function _T(key) {
  return (_I18N[_lang] || _I18N.FR)[key] || _I18N.FR[key] || key;
}

/* ── Traduction des noms de sports ──────────────────────── */
const _SPORTS = {
  'Athlétisme':     { EN:'Athletics',      WO:'Jaambur' },
  'Natation':       { EN:'Swimming',       WO:'Jëkkëru Ndox' },
  'Judo':           { EN:'Judo',           WO:'Judo' },
  'Basketball 3x3': { EN:'Basketball 3x3', WO:'Basketball 3x3' },
  'Cyclisme':       { EN:'Cycling',        WO:'Vélo' },
  'Lutte':          { EN:'Wrestling',      WO:'Lamb' },
  'Tennis de table':{ EN:'Table Tennis',   WO:'Tennis de table' },
  'Taekwondo':      { EN:'Taekwondo',      WO:'Taekwondo' },
};
const _CATS = {
  'Athlétisme': { EN:'Athletics',  WO:'Jaambur' },
  'Aquatique':  { EN:'Aquatic',    WO:'Ndox' },
  'Combat':     { EN:'Combat',     WO:'Fëkk' },
  'Collectif':  { EN:'Team',       WO:'Mbokk' },
  'Cyclisme':   { EN:'Cycling',    WO:'Vélo' },
  'Raquette':   { EN:'Racket',     WO:'Raquette' },
  'Individuel': { EN:'Individual', WO:'Yëkëtoon' },
  'Nautique':   { EN:'Nautical',   WO:'Ndox-Jëkkëru' },
  'Gym':        { EN:'Gymnastics', WO:'Gym' },
  'Force':      { EN:'Strength',   WO:'Doole' },
  'Précision':  { EN:'Precision',  WO:'Téleb' },
  'Urbain':     { EN:'Urban',      WO:'Dëkk-Gu Réy' },
  'Endurance':  { EN:'Endurance',  WO:'Sonn-Bul-Feebar' },
  'Culture':    { EN:'Culture',    WO:'Cosaan' },
  'Danse':      { EN:'Dance',      WO:'Wóotal' },
  'Digital':    { EN:'Digital',    WO:'Dijital' },
};
function _tSport(name) {
  if (!name) return name;
  if (_lang === 'FR') return name;
  return (_SPORTS[name] || {})[_lang] || name;
}
function _tCat(cat) {
  if (!cat) return cat;
  if (_lang === 'FR') return cat;
  return (_CATS[cat] || {})[_lang] || cat;
}
/* Retourne obj[fieldEN] ou obj[fieldWO] selon _lang, sinon obj[field] */
function _D(obj, field) {
  if (!obj) return '';
  if (_lang === 'FR') return obj[field] || '';
  return obj[field + _lang] != null ? obj[field + _lang] : (obj[field] || '');
}

/* ══════════════════════════════════════════════════════════
   PAGE HEADER — 3 boutons (lang, search, notif)
══════════════════════════════════════════════════════════ */
function initPageHeaders() {
  document.querySelectorAll('[data-action="lang"]').forEach(btn => {
    btn.addEventListener('click', e => { e.stopPropagation(); openLangPicker(btn); });
  });
  document.querySelectorAll('[data-action="search"]').forEach(btn => {
    btn.addEventListener('click', openSearch);
  });
  document.querySelectorAll('[data-action="notif"]').forEach(btn => {
    btn.addEventListener('click', openNotifications);
  });
}

/* ══════════════════════════════════════════════════════════
   LANG PICKER
══════════════════════════════════════════════════════════ */
function openLangPicker(triggerBtn) {
  const picker = document.getElementById('langPicker');
  if (!picker) return;
  const rect = triggerBtn.getBoundingClientRect();
  picker.style.top   = (rect.bottom + 8) + 'px';
  picker.style.right = (window.innerWidth - rect.right) + 'px';
  picker.style.left  = 'auto';
  picker.querySelectorAll('[data-hlang]').forEach(b => {
    b.classList.toggle('active', b.dataset.hlang === _lang);
  });
  picker.classList.add('open');
  setTimeout(() => {
    document.addEventListener('click', closeLangPickerOutside, { once: true });
  }, 0);
}

function closeLangPickerOutside() {
  document.getElementById('langPicker')?.classList.remove('open');
}

function setLang(newLang) {
  _lang = newLang;
  localStorage.setItem('dk26_lang', _lang);
  // Mettre à jour tous les affichages du code langue
  document.querySelectorAll('.ph-lang-code').forEach(el => el.textContent = _lang);
  document.querySelectorAll('[data-lang]').forEach(b => b.classList.toggle('active', b.dataset.lang === _lang));
  // Mettre à jour l'UI statique (nav, overlays)
  applyLang();
  // Re-rendre la page courante avec la nouvelle langue
  const { page, sub, params } = parseHash();
  render(true);
  // Toast confirmation
  const labels = { FR:'🇫🇷 Français activé', EN:'🇬🇧 English activated', WO:'🦁 Wolof dëkk na' };
  toast(labels[_lang] || _lang);
}

function initLangPicker() {
  document.getElementById('langPicker')?.querySelectorAll('[data-hlang]').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      document.getElementById('langPicker')?.classList.remove('open');
      if (btn.dataset.hlang !== _lang) setLang(btn.dataset.hlang);
    });
  });
}

function applyLang() {
  // data-i18n elements (nav static)
  const t = _I18N[_lang] || _I18N.FR;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    if (t[el.dataset.i18n]) el.textContent = t[el.dataset.i18n];
  });

  // Bottom nav labels
  const navMap = {
    home: _T('nav_home'), schedule: _T('nav_schedule'),
    results: _T('nav_results'), athletes: _T('nav_athletes'),
  };
  document.querySelectorAll('.bottom-nav__item[data-page]').forEach(el => {
    const lbl = el.querySelector('.bottom-nav__label');
    if (lbl && navMap[el.dataset.page]) lbl.textContent = navMap[el.dataset.page];
  });
  const moreLabel = document.querySelector('#moreBtn .bottom-nav__label');
  if (moreLabel) moreLabel.textContent = _T('nav_more');

  // Top nav links
  const topNavMap = {
    home: '🏠 ' + _T('nav_home'),
    schedule: '📅 ' + _T('nav_schedule'),
    results: '🏆 ' + _T('nav_results'),
    athletes: '👤 ' + _T('nav_athletes'),
    map: '🗺️ ' + _T('nav_map'),
    fanzone: '📸 ' + _T('nav_fanzone'),
    assistant: '💬 ' + _T('nav_assistant'),
  };
  document.querySelectorAll('.top-nav__link[data-page]').forEach(el => {
    if (topNavMap[el.dataset.page]) el.textContent = topNavMap[el.dataset.page];
  });

  // More sheet labels
  const moreMap = { map:_T('nav_map'), fanzone:_T('nav_fanzone'), assistant:_T('nav_assistant') };
  document.querySelectorAll('.more-sheet__item[data-page]').forEach(el => {
    const spans = el.querySelectorAll('span');
    if (spans[1] && moreMap[el.dataset.page]) spans[1].textContent = moreMap[el.dataset.page];
  });

  // Search placeholder
  const si = document.getElementById('searchInput');
  if (si) si.placeholder = _T('search_ph');

  // Notif panel title
  const nt = document.querySelector('.notif-panel__title');
  if (nt) nt.textContent = _T('notif_title');
}

function initLangSwitcher() {
  document.querySelectorAll('[data-lang]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === _lang);
    btn.addEventListener('click', () => {
      if (btn.dataset.lang !== _lang) setLang(btn.dataset.lang);
    });
  });
  applyLang();
}

/* ══════════════════════════════════════════════════════════
   SEARCH OVERLAY — couvre athlètes, sports, événements,
   sites olympiques, FAQ, médailles
══════════════════════════════════════════════════════════ */
function openSearch() {
  const overlay = document.getElementById('searchOverlay');
  if (!overlay) return;
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
  document.getElementById('searchResults').innerHTML =
    `<div class="search-empty">${_T('search_hint')}</div>`;
  const inp = document.getElementById('searchInput');
  if (inp) { inp.value = ''; inp.placeholder = _T('search_ph'); }
  setTimeout(() => inp?.focus(), 120);
}

function closeSearch() {
  document.getElementById('searchOverlay')?.classList.remove('open');
  document.body.style.overflow = '';
}

function norm(s) {
  return (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

function initSearch() {
  const overlay  = document.getElementById('searchOverlay');
  const closeBtn = document.getElementById('searchClose');
  const input    = document.getElementById('searchInput');
  const results  = document.getElementById('searchResults');
  if (!overlay) return;

  overlay.addEventListener('click', e => { if (e.target === overlay) closeSearch(); });
  closeBtn?.addEventListener('click', closeSearch);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeSearch(); });

  input?.addEventListener('input', () => {
    const raw = (input.value || '').trim();
    const q   = norm(raw);
    if (!q) {
      results.innerHTML = `<div class="search-empty">${_T('search_hint')}</div>`;
      return;
    }

    const sections = [];

    // ── Athlètes ───────────────────────────────────────
    const aths = DATA.athletes.filter(a =>
      norm(a.name).includes(q) || norm(a.country).includes(q) || norm(a.sport).includes(q)
    ).slice(0, 4);
    if (aths.length) {
      sections.push(`<div class="search-divider">${_T('search_cat_athletes')}</div>`);
      sections.push(...aths.map(a =>
        `<a href="#athletes/${a.id}" class="search-result" onclick="closeSearch()">
          <div class="search-result__icon">${a.sportIcon}</div>
          <div class="search-result__text">
            <div class="search-result__title">${a.name}</div>
            <div class="search-result__sub">${a.flag} ${a.country} · ${_tSport(a.sport)}${a.medal ? ' · ' + ({gold:'🥇',silver:'🥈',bronze:'🥉'}[a.medal] || '') : ''}</div>
          </div>
          <span class="search-result__arrow">›</span>
        </a>`));
    }

    // ── Événements ─────────────────────────────────────
    const evts = DATA.events.filter(e =>
      norm(e.title).includes(q) || norm(e.sportName).includes(q) || norm(e.location).includes(q)
    ).slice(0, 3);
    if (evts.length) {
      sections.push(`<div class="search-divider">${_T('search_cat_events')}</div>`);
      const statusLabel = (e) => ({
        live:     `🔴 ${_T('status_live')}`,
        finished: `✅ ${_T('status_finished')}`,
        upcoming: `📅 ${e.time}`,
      }[e.status] || e.time);
      sections.push(...evts.map(e =>
        `<a href="#schedule" class="search-result" onclick="closeSearch()">
          <div class="search-result__icon">${e.sportIcon}</div>
          <div class="search-result__text">
            <div class="search-result__title">${e.title}</div>
            <div class="search-result__sub">${_tSport(e.sportName)} · ${statusLabel(e)}</div>
          </div>
          <span class="search-result__arrow">›</span>
        </a>`));
    }

    // ── Sports ─────────────────────────────────────────
    const sports = DATA.sports.filter(s => norm(s.name).includes(q)).slice(0, 3);
    if (sports.length) {
      sections.push(`<div class="search-divider">${_T('search_cat_sports')}</div>`);
      sections.push(...sports.map(s =>
        `<a href="#schedule?sport=${encodeURIComponent(s.name)}" class="search-result" onclick="closeSearch()">
          <div class="search-result__icon" style="background:${s.bg};">${s.icon}</div>
          <div class="search-result__text">
            <div class="search-result__title">${_tSport(s.name)}</div>
            <div class="search-result__sub">${_tCat(s.category)} · ${s.venue}</div>
          </div>
          <span class="search-result__arrow">›</span>
        </a>`));
    }

    // ── Sites olympiques ───────────────────────────────
    const venues = DATA.venues.filter(v =>
      norm(v.name).includes(q) || norm(v.location).includes(q) ||
      v.sports.some(sp => norm(sp).includes(q))
    ).slice(0, 3);
    if (venues.length) {
      sections.push(`<div class="search-divider">${_T('search_cat_venues')}</div>`);
      sections.push(...venues.map(v =>
        `<a href="#map?loc=${encodeURIComponent(v.location)}" class="search-result" onclick="closeSearch()">
          <div class="search-result__icon">🏟️</div>
          <div class="search-result__text">
            <div class="search-result__title">${v.name}</div>
            <div class="search-result__sub">${v.location} · ${v.capacity.toLocaleString('fr-FR')} ${_T('venue_capacity')}</div>
          </div>
          <span class="search-result__arrow">›</span>
        </a>`));
    }

    // ── Médailles / Pays ───────────────────────────────
    const medals = DATA.medals.filter(m =>
      norm(m.country).includes(q) || m.flag.includes(q)
    ).slice(0, 2);
    if (medals.length) {
      sections.push(`<div class="search-divider">${_T('search_cat_medals')}</div>`);
      sections.push(...medals.map(m =>
        `<a href="#results?tab=medals" class="search-result" onclick="closeSearch()">
          <div class="search-result__icon">${m.flag}</div>
          <div class="search-result__text">
            <div class="search-result__title">${m.country}</div>
            <div class="search-result__sub">#${m.rank} · ${m.gold}🥇 ${m.silver}🥈 ${m.bronze}🥉 · Total: ${m.total}</div>
          </div>
          <span class="search-result__arrow">›</span>
        </a>`));
    }

    // ── FAQ / Assistant ────────────────────────────────
    const faqs = DATA.qa.filter(qa =>
      norm(qa.q).includes(q) || norm(qa.a).includes(q)
    ).slice(0, 2);
    if (faqs.length) {
      sections.push(`<div class="search-divider">${_T('search_cat_faq')}</div>`);
      sections.push(...faqs.map(qa =>
        `<a href="#assistant" class="search-result" onclick="closeSearch()">
          <div class="search-result__icon">${qa.icon}</div>
          <div class="search-result__text">
            <div class="search-result__title">${qa.q}</div>
            <div class="search-result__sub">Assistant Dakar 2026</div>
          </div>
          <span class="search-result__arrow">›</span>
        </a>`));
    }

    if (sections.length === 0) {
      results.innerHTML = `<div class="search-empty">${_T('search_no_result')} "<strong>${raw}</strong>"</div>`;
    } else {
      results.innerHTML = sections.join('');
    }
  });
}

/* ══════════════════════════════════════════════════════════
   NOTIFICATIONS PANEL
══════════════════════════════════════════════════════════ */
function openNotifications() {
  const panel   = document.getElementById('notifPanel');
  const overlay = document.getElementById('notifOverlay');
  if (!panel) return;

  const list = document.getElementById('notifList');
  if (list) {
    const notifs = [];
    DATA.events.filter(e => e.status === 'live').forEach(e => {
      notifs.push({
        icon:'🔴', iconCls:'notif-item__icon--live',
        title:`${_T('notif_live_prefix')} ${e.sportName}`,
        sub: e.title, href:'#results', time: _T('notif_now'), priority: 3
      });
    });
    DATA.events.filter(e => e.status === 'finished').forEach(e => {
      notifs.push({
        icon:'🏆', iconCls:'notif-item__icon--result',
        title:`${_T('notif_result_prefix')} ${e.sportName}`,
        sub: e.result || e.title, href:'#results', time: _T('notif_today'), priority: 2
      });
    });
    DATA.events.filter(e => e.status === 'upcoming').slice(0, 3).forEach(e => {
      notifs.push({
        icon:'📅', iconCls:'notif-item__icon--upcoming',
        title: e.sportName,
        sub:`${e.title} · ${e.time}`, href:'#schedule', time: e.time, priority: 1
      });
    });
    notifs.push({
      icon:'🇸🇳', iconCls:'',
      title:'Dakar 2026', sub: _T('notif_joj'),
      href:'#home', time:'—', priority: 0
    });

    list.innerHTML = notifs.sort((a, b) => b.priority - a.priority).map(n => `
      <a href="${n.href}" class="notif-item" onclick="closeNotifications()">
        <div class="notif-item__icon ${n.iconCls}">${n.icon}</div>
        <div class="notif-item__content">
          <div class="notif-item__title">${n.title}</div>
          <div class="notif-item__sub">${n.sub}</div>
          <div class="notif-item__time">${n.time}</div>
        </div>
      </a>`).join('');
  }

  // Update panel title in current lang
  const titleEl = panel.querySelector('.notif-panel__title');
  if (titleEl) titleEl.textContent = _T('notif_title');

  overlay?.classList.add('open');
  panel.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeNotifications() {
  document.getElementById('notifPanel')?.classList.remove('open');
  document.getElementById('notifOverlay')?.classList.remove('open');
  document.body.style.overflow = '';
}

function initNotifications() {
  document.getElementById('notifClose')?.addEventListener('click', closeNotifications);
  document.getElementById('notifOverlay')?.addEventListener('click', closeNotifications);
}

/* ══════════════════════════════════════════════════════════
   SCHEDULE
══════════════════════════════════════════════════════════ */
function initSchedule(params) {
  document.querySelectorAll('[data-loc]').forEach(btn => {
    btn.addEventListener('click', () => {
      reRender('schedule', Object.assign({}, params, { loc: btn.dataset.loc }));
    });
  });
  const sportSel = document.getElementById('filterSport');
  if (sportSel) {
    sportSel.addEventListener('change', () => {
      reRender('schedule', Object.assign({}, params, { sport: sportSel.value }));
    });
  }
  const dateSel = document.getElementById('filterDate');
  if (dateSel) {
    dateSel.addEventListener('change', () => {
      reRender('schedule', Object.assign({}, params, { date: dateSel.value }));
    });
  }
  const resetBtn = document.getElementById('resetFilters');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      history.replaceState(null, '', '#schedule'); render(true);
    });
  }
}

/* ══════════════════════════════════════════════════════════
   RESULTS
══════════════════════════════════════════════════════════ */
function initResults(params) {
  document.querySelectorAll('[data-tab]').forEach(btn => {
    btn.addEventListener('click', () => {
      reRender('results', Object.assign({}, params, { tab: btn.dataset.tab }));
    });
  });
}

/* ══════════════════════════════════════════════════════════
   SPORTS
══════════════════════════════════════════════════════════ */
function initSports(params) {
  // Tab switcher: competition / engagement
  document.querySelectorAll('[data-spt-tab]').forEach(btn => {
    btn.addEventListener('click', () => {
      reRender('sports', Object.assign({}, params, { tab: btn.dataset.sptTab, cat: 'Tous' }));
    });
  });
  // Category filter chips
  document.querySelectorAll('[data-cat]').forEach(btn => {
    btn.addEventListener('click', () => {
      reRender('sports', Object.assign({}, params, { cat: btn.dataset.cat }));
    });
  });
}

/* ══════════════════════════════════════════════════════════
   ATHLETES
══════════════════════════════════════════════════════════ */
function initAthletes(params) {
  let currentParams = Object.assign({ q: '', sport: 'Tous', sn: 'false' }, params);

  const applyFilters = () => {
    const q      = (document.getElementById('athleteSearch')?.value || '').trim();
    const sport  = document.getElementById('athleteSport')?.value || 'Tous';
    const snOnly = currentParams.sn === 'true';
    reRender('athletes', { q, sport, sn: String(snOnly) });
  };

  const search = document.getElementById('athleteSearch');
  if (search) {
    let timer = null;
    search.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(applyFilters, 300); });
  }
  document.getElementById('athleteSport')?.addEventListener('change', applyFilters);

  const snBtn = document.getElementById('snToggle');
  if (snBtn) {
    snBtn.addEventListener('click', () => {
      currentParams.sn = currentParams.sn === 'true' ? 'false' : 'true';
      reRender('athletes', {
        q:     document.getElementById('athleteSearch')?.value || '',
        sport: document.getElementById('athleteSport')?.value  || 'Tous',
        sn:    currentParams.sn,
      });
    });
  }
}

/* ══════════════════════════════════════════════════════════
   MAP
══════════════════════════════════════════════════════════ */
function initMap() {
  // Scroll to zone anchor if navigated via route map
  const m = window.location.hash.match(/zone=(\w+)/);
  if (m) {
    const el = document.getElementById('zone-' + m[1]);
    if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
  }
}

/* ══════════════════════════════════════════════════════════
   FAN ZONE  — connecté à Supabase
══════════════════════════════════════════════════════════ */
function initFanzone(params) {

  /* ── Filtres par sport ────────────────────────────────── */
  document.querySelectorAll('[data-fanfilter]').forEach(btn => {
    btn.addEventListener('click', () => {
      const sport = btn.dataset.fanfilter;
      reRender('fanzone', sport !== 'Tous' ? { sport } : {});
    });
  });

  /* ── Modal post ───────────────────────────────────────── */
  const fab      = document.getElementById('shareFab');
  const modal    = document.getElementById('shareModal');
  const okBtn    = document.getElementById('modalSubmit');
  const cancel   = document.getElementById('modalCancel');
  const textarea = modal?.querySelector('textarea');

  if (fab && modal) fab.addEventListener('click', () => {
    modal.classList.add('open'); document.body.style.overflow = 'hidden';
  });
  const closeModal = () => { modal?.classList.remove('open'); document.body.style.overflow = ''; };
  cancel?.addEventListener('click', closeModal);
  modal?.addEventListener('click', e => { if (e.target === modal) closeModal(); });

  /* ── Envoi d'un post → Supabase insert ────────────────── */
  if (okBtn && textarea) {
    okBtn.addEventListener('click', async () => {
      const text = textarea.value.trim();
      if (!text) return;
      okBtn.disabled = true; okBtn.textContent = '⏳';

      if (_db) {
        const { error } = await _db.from('posts').insert({
          user_name:  'Fan Dakar 2026',
          avatar:     'https://api.dicebear.com/7.x/thumbs/svg?seed=fan' + Date.now(),
          content:    text,
          sport:      DATA.sports[0].name,
          sport_icon: DATA.sports[0].icon,
          likes:      0,
          comments:   0,
        });
        if (error) { showToast('❌ Erreur : ' + error.message); okBtn.disabled = false; okBtn.textContent = _T('fan_share_btn'); return; }
        showToast('✅ Post publié !');
      }
      closeModal();
      await _loadFanPosts(params?.sport || null);
      okBtn.disabled = false; okBtn.textContent = _T('fan_share_btn');
    });
  }

  /* ── Chargement initial depuis Supabase ───────────────── */
  _loadFanPosts(params?.sport || null);
}

/* Charge et affiche les posts depuis Supabase */
async function _loadFanPosts(sportFilter) {
  const container = document.getElementById('fanPosts');
  if (!container) return;

  /* Fallback si Supabase non dispo */
  if (!_db) {
    const posts = sportFilter && sportFilter !== 'Tous'
      ? DATA.posts.filter(p => p.sport === sportFilter)
      : DATA.posts;
    container.innerHTML = posts.map(p => C.postCard(p)).join('') || '<div class="empty-state"><div class="empty-state__icon">📷</div><div class="empty-state__title">Aucun post</div></div>';
    initLikes(); return;
  }

  /* Requête Supabase */
  let query = _db.from('posts').select('*').order('created_at', { ascending: false }).limit(30);
  if (sportFilter && sportFilter !== 'Tous') query = query.eq('sport', sportFilter);

  const { data, error } = await query;

  if (error) {
    container.innerHTML = '<div class="empty-state"><div class="empty-state__icon">⚠️</div><div class="empty-state__title">Erreur de chargement</div></div>';
    return;
  }

  if (!data || data.length === 0) {
    container.innerHTML = '<div class="empty-state"><div class="empty-state__icon">📷</div><div class="empty-state__title">Aucun post pour l\'instant</div><div class="empty-state__desc">Soyez le premier à partager !</div></div>';
    return;
  }

  container.innerHTML = data.map(p => C.postCard(_adaptPost(p))).join('');
  initLikes(); // ré-attacher les listeners de like

  /* ── Synchro like → Supabase ────────────────────────── */
  container.querySelectorAll('.like-btn').forEach(btn => {
    btn.addEventListener('click', async () => {
      const postId = btn.dataset.postId;
      const liked  = btn.classList.contains('liked');
      const delta  = liked ? -1 : 1;
      await _db.rpc('increment_likes', { post_id: postId, delta });
    });
  });
}

/* ══════════════════════════════════════════════════════════
   ASSISTANT — réponses multilingues FR / EN / WO
══════════════════════════════════════════════════════════ */
function initAssistant() {
  const messagesEl = document.getElementById('chatMessages');
  const inputEl    = document.getElementById('chatInput');
  const sendBtn    = document.getElementById('chatSend');
  if (!messagesEl || !inputEl || !sendBtn) return;

  inputEl.addEventListener('input', () => { sendBtn.disabled = !inputEl.value.trim(); });

  const doSend = () => {
    const text = inputEl.value.trim();
    if (!text) return;
    inputEl.value = ''; sendBtn.disabled = true;
    appendMsg({ type:'user', content: text });
    showTyping();
    setTimeout(() => {
      removeTyping();
      appendMsg({ type:'bot', content: findAnswer(text) });
    }, 700 + Math.random() * 500);
  };

  sendBtn.addEventListener('click', doSend);
  inputEl.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); doSend(); }
  });

  document.querySelectorAll('[data-qa]').forEach(btn => {
    btn.addEventListener('click', () => {
      const frKey = decodeURIComponent(btn.dataset.qa);
      // Show localized label in chat, but use FR key for answer matching
      const qa = DATA.qa.find(q => q.q === frKey);
      const display = qa ? (_lang==='EN'?(qa.qEN||frKey):_lang==='WO'?(qa.qWO||frKey):frKey) : frKey;
      inputEl.value = display;
      sendBtn.disabled = false;
      // Override findAnswer to use the FR key for this chip press
      appendMsg({ type:'user', content: display });
      inputEl.value = '';
      setTimeout(() => appendMsg({ type:'bot', content: findAnswer(frKey) }), 700 + Math.random() * 500);
    });
  });

  document.querySelectorAll('[data-chatlang]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-chatlang]').forEach(b => {
        b.style.background = b.dataset.chatlang === btn.dataset.chatlang ? 'var(--primary)' : 'transparent';
        b.style.color      = b.dataset.chatlang === btn.dataset.chatlang ? 'white' : 'var(--text-muted)';
      });
      // Switch du site vers la langue choisie
      if (btn.dataset.chatlang !== _lang) setLang(btn.dataset.chatlang);
    });
  });

  // Text-to-speech
  let _ttsActiveBtn = null;
  messagesEl.addEventListener('click', e => {
    const btn = e.target.closest('.chat-tts-btn');
    if (!btn) return;
    if (speechSynthesis.speaking) {
      speechSynthesis.cancel();
      if (_ttsActiveBtn) { _ttsActiveBtn.classList.remove('chat-tts-btn--active'); _ttsActiveBtn = null; }
      if (btn === _ttsActiveBtn) return; // tapped same button → just stop
    }
    const utter = new SpeechSynthesisUtterance(btn.dataset.tts);
    utter.lang = _lang === 'EN' ? 'en-US' : 'fr-FR';
    utter.rate = 0.92;
    btn.classList.add('chat-tts-btn--active');
    _ttsActiveBtn = btn;
    utter.onend = utter.onerror = () => {
      btn.classList.remove('chat-tts-btn--active');
      _ttsActiveBtn = null;
    };
    speechSynthesis.speak(utter);
  });

  function appendMsg(msg) {
    const div = document.createElement('div');
    div.innerHTML = C.chatMsg(msg);
    const node = div.firstElementChild;
    if (node) {
      messagesEl.appendChild(node);
      node.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
  }
  function showTyping() {
    const div = document.createElement('div');
    div.innerHTML = C.typingIndicator();
    const node = div.firstElementChild;
    if (node) { messagesEl.appendChild(node); node.scrollIntoView({ behavior: 'smooth', block: 'end' }); }
  }
  function removeTyping() { document.getElementById('typingIndicator')?.remove(); }

  /* ── Réponses EN ─────────────────────────────────────── */
  const _answersEN = {
    'Dakar Arena':
      'Dakar Arena is on the Route de Diamniadio.\n\n🚌 BRT Dakar-Diamniadio (Dakar Arena stop)\n🚕 Taxi from city center (~15-20 min)\n🚗 Toll highway, Dakar Arena exit\n🚌 Official YOG shuttles from partner hotels',
    'compétitions':
      'Program for July 31, 2026:\n\n🏃 09:30 — 100m Hurdles Women (L.S. Senghor Stadium)\n🏊 10:00 — 100m Freestyle Men FINAL (Olympic Pool)\n🥋 11:00 — Judo -60kg Men (Dakar Arena)\n🏀 14:00 — Basketball 3x3 Senegal vs Nigeria (Iba Mar Diop)\n🦵 15:30 — Taekwondo -49kg Women FINAL (Diamniadio)',
    'Judo':
      'Judo is a combat sport where the goal is to throw the opponent to the ground.\n\n🔹 IPPON = instant victory (perfect throw or 20s hold)\n🔹 WAZA-ARI = partial throw (2 = Ippon)\n🔹 SHIDO = penalty\n🔹 Duration: 4 minutes',
    'visiter':
      'Must-see in Dakar:\n\n🏝️ Gorée Island — UNESCO Heritage\n🌊 Pink Lake (Lac Retba) — Natural pink waters\n🎨 Village des Arts — Galleries & artisans\n🕌 Mosque of Divinity — Panoramic view\n🐚 Sandaga Market — Local crafts\n🍽️ Yoff — Fresh fish by the sea',
    'billets':
      'Tickets available:\n\n🌐 Official website dakar2026.sn\n🏨 Partner hotel desks\n✈️ Blaise Diagne International Airport\n\nPrices: 2,000 FCFA (qualifications) → 25,000 FCFA (finals)',
    'Transports':
      'Official Dakar 2026 shuttles:\n\n🚌 Dakar ↔ Diamniadio: every 30 min\n🚌 Dakar ↔ Saly: every 2 hours\n🚇 BRT Dakar-Diamniadio\n🚕 Yango & InDriver available\n\nDeparture from Place de l\'Obélisque',
  };

  function getAnswerEN(frAnswer) {
    for (const [key, val] of Object.entries(_answersEN)) {
      if (frAnswer.includes(key)) return val;
    }
    return frAnswer; // fallback: keep French if no EN translation
  }

  function findAnswer(text) {
    const t = norm(text);
    let best = null, bestScore = 0;
    for (const qa of DATA.qa) {
      const score = norm(qa.q).split(/\W+/).filter(w => w.length > 2 && t.includes(w)).length;
      if (score > bestScore) { bestScore = score; best = qa; }
    }

    if (best && bestScore >= 1) {
      if (_lang === 'EN') return best.aEN || getAnswerEN(best.a);
      if (_lang === 'WO') return best.aWO || ('🇸🇳 ' + best.a);
      return best.a;
    }

    // Réponses par mots-clés selon la langue
    if (_lang === 'EN') {
      if (/sport|disciplin|olympic|game/.test(t))
        return `The Dakar 2026 YOG features ${DATA.sports.length} disciplines: ${DATA.sports.map(s=>s.name).join(', ')}.`;
      if (/athlet/.test(t))
        return `${DATA.athletes.length} athletes tracked. Visit the Athletes page!`;
      if (/medal/.test(t))
        return `Medal standings on the Results page. Senegal is in the top 5! 🇸🇳`;
      if (/venue|stad|site/.test(t))
        return `3 zones: Dakar, Diamniadio and Saly. Check the map for details.`;
      if (/ticket|buy|purchas/.test(t))
        return `Tickets on dakar2026.sn — Prices: 2,000 to 25,000 FCFA.`;
      if (/hello|hi|hey|good/.test(t))
        return `Hello! 👋 Ask me about the Games, venues, transport or Senegal!`;
      return _T('ast_no_answer');
    }

    if (_lang === 'WO') {
      if (/sport|jëkk|jambur/.test(t))
        return `JOJ Dakar 2026 am ${DATA.sports.length} jëkkëru-yëng-yëng: ${DATA.sports.map(s=>s.name).join(', ')}.`;
      if (/lëkkël|athlet/.test(t))
        return `${DATA.athletes.length} lëkkël yi gis nañu. Gis page Lëkkël bi!`;
      if (/sargaale|medal/.test(t))
        return `Sargaale yi ci page Xam-xam bi. Senegaal ci kanam! 🇸🇳`;
      if (/waar|stade|site/.test(t))
        return `3 seen: Dakar, Diamniadio ak Saly. Gis kàrt bi.`;
      if (/mangi|hello|salut|bonjour/.test(t))
        return `Mangi fi! 👋 Laaj ci Jëkkëru-yëng-yëng yi, waar yi woy Senegaal!`;
      return _T('ast_no_answer');
    }

    // Français (défaut)
    if (/sport|disciplin/.test(t))
      return `Les JOJ Dakar 2026 comptent ${DATA.sports.length} disciplines : ${DATA.sports.map(s=>s.name).join(', ')}.`;
    if (/athlete|sportif/.test(t))
      return `${DATA.athletes.length} athlètes sont suivis. Consultez la page Athlètes !`;
    if (/medaill|medal/.test(t))
      return `Tableau des médailles sur la page Résultats. Le Sénégal figure dans le top 5 ! 🇸🇳`;
    if (/lieu|stade|venue|site/.test(t))
      return `3 zones : Dakar, Diamniadio et Saly. Consultez la carte pour les détails.`;
    if (/billet|ticket|entr/.test(t))
      return `Billets disponibles sur le site officiel. Prix : 2 000 à 25 000 FCFA.`;
    if (/bonjour|salut|hello|hi/.test(t))
      return `Bonjour ! 👋 Posez-moi vos questions sur les Jeux, sites, transports ou le Sénégal !`;
    return _T('ast_no_answer');
  }
}

/* ══════════════════════════════════════════════════════════
   LIKES
══════════════════════════════════════════════════════════ */
const _liked = new Set();
function initLikes() {
  document.querySelectorAll('.like-btn').forEach(btn => {
    const fresh = btn.cloneNode(true);
    btn.replaceWith(fresh);
  });
  document.querySelectorAll('.like-btn').forEach(btn => {
    const id   = btn.dataset.postId;
    const base = parseInt(btn.dataset.likes, 10) || 0;
    if (_liked.has(id)) { btn.classList.add('liked'); btn.querySelector('.like-icon').textContent = '❤️'; }
    btn.addEventListener('click', () => {
      const icon  = btn.querySelector('.like-icon');
      const count = btn.querySelector('.like-count');
      if (_liked.has(id)) {
        _liked.delete(id); btn.classList.remove('liked');
        if (icon)  icon.textContent  = '🤍';
        if (count) count.textContent = C.formatNum(base);
      } else {
        _liked.add(id); btn.classList.add('liked');
        if (icon)  icon.textContent  = '❤️';
        if (count) count.textContent = C.formatNum(base + 1);
      }
    });
  });
}

/* ══════════════════════════════════════════════════════════
   SHARE
══════════════════════════════════════════════════════════ */
function initShareButtons() {
  document.querySelectorAll('.post-card__share-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const url = window.location.href;
      if (navigator.share) {
        navigator.share({ title:'Dakar 2026', text:'Suivez les JOJ Dakar 2026 !', url }).catch(() => {});
      } else {
        navigator.clipboard?.writeText(url)
          .then(() => toast('Lien copié !'))
          .catch(() => toast('URL: ' + url));
      }
    });
  });
}

/* ══════════════════════════════════════════════════════════
   MORE SHEET
══════════════════════════════════════════════════════════ */
function initMoreSheet() {
  const overlay = document.getElementById('sheetOverlay');
  const sheet   = document.getElementById('moreSheet');
  const moreBtn = document.getElementById('moreBtn');
  const open  = () => { overlay?.classList.add('open');  sheet?.classList.add('open');  document.body.style.overflow = 'hidden'; };
  const close = () => { overlay?.classList.remove('open'); sheet?.classList.remove('open'); document.body.style.overflow = ''; };
  moreBtn?.addEventListener('click', e => { e.preventDefault(); open(); });
  overlay?.addEventListener('click', close);
  sheet?.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
}

/* ══════════════════════════════════════════════════════════
   PWA INSTALL BANNER
══════════════════════════════════════════════════════════ */
let _installPrompt = null;
window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault();
  _installPrompt = e;
  const banner = document.getElementById('installBanner');
  if (banner) banner.style.display = 'flex';
});

function initInstallBanner() {
  const btn     = document.getElementById('installBtn');
  const dismiss = document.getElementById('installDismiss');
  btn?.addEventListener('click', async () => {
    if (!_installPrompt) return;
    _installPrompt.prompt();
    const { outcome } = await _installPrompt.userChoice;
    if (outcome === 'accepted') document.getElementById('installBanner').style.display = 'none';
    _installPrompt = null;
  });
  dismiss?.addEventListener('click', () => {
    document.getElementById('installBanner').style.display = 'none';
  });
}

/* ══════════════════════════════════════════════════════════
   TOAST
══════════════════════════════════════════════════════════ */
function toast(msg, dur = 2800) {
  let el = document.getElementById('_toast');
  if (!el) {
    el = document.createElement('div');
    el.id = '_toast';
    el.style.cssText = 'position:fixed;bottom:calc(var(--bottom-h,72px)+12px);left:50%;transform:translateX(-50%) translateY(20px);background:#111;color:#fff;padding:10px 20px;border-radius:99px;font-size:13px;font-weight:600;z-index:9999;opacity:0;transition:opacity .2s,transform .2s;pointer-events:none;white-space:nowrap;max-width:90vw;text-align:center;';
    document.body.appendChild(el);
  }
  el.textContent = msg;
  requestAnimationFrame(() => {
    el.style.opacity = '1';
    el.style.transform = 'translateX(-50%) translateY(0)';
  });
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transform = 'translateX(-50%) translateY(20px)';
  }, dur);
}

/* ══════════════════════════════════════════════════════════
   SERVICE WORKER
══════════════════════════════════════════════════════════ */
function registerSW() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js')
      .then(() => console.log('[DK26] SW registered'))
      .catch(e => console.warn('[DK26] SW error', e));
  }
}

/* ══════════════════════════════════════════════════════════
   BOOT
══════════════════════════════════════════════════════════ */
window.addEventListener('hashchange', () => render(false));

function boot() {
  initMoreSheet();
  initLangSwitcher();
  initLangPicker();
  initSearch();
  initNotifications();
  initInstallBanner();
  registerSW();

  const hash = window.location.hash;
  if (!hash || hash === '#') {
    window.location.hash = 'home';
  } else {
    render(false);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
