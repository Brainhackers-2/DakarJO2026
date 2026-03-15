/* ══════════════════════════════════════════════════════════
   DAKAR 2026 — Mock Data
   ══════════════════════════════════════════════════════════ */

const DATA = {

  /* ── SPORTS ─────────────────────────────────────────────── */
  sports: [
    { id:'athletics',  name:'Athlétisme',      nameEN:'Athletics',      nameWO:'Jaambur',         icon:'🏃', category:'Athlétisme', categoryEN:'Athletics', categoryWO:'Jaambur', venue:'Stade L. S. Senghor', color:'#F97316', bg:'#FFF7ED' },
    { id:'swimming',   name:'Natation',         nameEN:'Swimming',       nameWO:'Jëkkëru Ndox',    icon:'🏊', category:'Aquatique',  categoryEN:'Aquatic',   categoryWO:'Ndox',    venue:'Piscine Olympique',   color:'#0EA5E9', bg:'#F0F9FF' },
    { id:'judo',       name:'Judo',             nameEN:'Judo',           nameWO:'Judo',            icon:'🥋', category:'Combat',     categoryEN:'Combat',    categoryWO:'Fëkk',   venue:'Dakar Arena',         color:'#EAB308', bg:'#FEFCE8' },
    { id:'basketball', name:'Basketball 3x3',   nameEN:'Basketball 3x3', nameWO:'Basketball 3x3', icon:'🏀', category:'Collectif',  categoryEN:'Team',      categoryWO:'Mbokk',  venue:'Stade Iba Mar Diop',  color:'#EF4444', bg:'#FEF2F2' },
    { id:'cycling',    name:'Cyclisme',          nameEN:'Cycling',        nameWO:'Vélo',            icon:'🚴', category:'Cyclisme',   categoryEN:'Cycling',   categoryWO:'Vélo',   venue:'Circuit de Saly',     color:'#16A34A', bg:'#F0FDF4' },
    { id:'wrestling',  name:'Lutte',             nameEN:'Wrestling',      nameWO:'Lamb',            icon:'🤼', category:'Combat',     categoryEN:'Combat',    categoryWO:'Fëkk',   venue:'Arène Nationale',     color:'#7C3AED', bg:'#F5F3FF' },
    { id:'tabletennis',name:'Tennis de table',   nameEN:'Table Tennis',   nameWO:'Tennis de table', icon:'🏓', category:'Raquette',   categoryEN:'Racket',    categoryWO:'Raquette', venue:'Dakar Arena',       color:'#EC4899', bg:'#FDF2F8' },
    { id:'taekwondo',  name:'Taekwondo',         nameEN:'Taekwondo',      nameWO:'Taekwondo',       icon:'🦵', category:'Combat',     categoryEN:'Combat',    categoryWO:'Fëkk',   venue:'Centre Diamniadio',   color:'#F97316', bg:'#FFF7ED' },
  ],

  /* ── EVENTS ─────────────────────────────────────────────── */
  events: [
    { id:'e1',  sportId:'athletics',   sportName:'Athlétisme',    sportIcon:'🏃', title:'100m Haies — Demi-finale Femmes',        titleEN:"100m Hurdles — Women's Semifinal",       titleWO:'100m Haies — Demi-finale Jigéen',     date:'2026-07-31', time:'09:30', venue:'Stade L. S. Senghor',    location:'Dakar',      status:'live',     teamA:null,           teamB:null,           scoreA:null, scoreB:null, result:'En cours — Série 2',                    resultEN:'In progress — Heat 2',                  resultWO:'Ci kanam — Série 2' },
    { id:'e2',  sportId:'swimming',    sportName:'Natation',      sportIcon:'🏊', title:'100m Nage Libre — Finale Hommes',        titleEN:"100m Freestyle — Men's Final",           titleWO:"100m Nage Libre — Finale Goor",       date:'2026-07-31', time:'10:00', venue:'Piscine Olympique',       location:'Dakar',      status:'live',     teamA:null,           teamB:null,           scoreA:null, scoreB:null, result:'En cours — Tour 3',                     resultEN:'In progress — Round 3',                 resultWO:'Ci kanam — Tour 3' },
    { id:'e3',  sportId:'judo',        sportName:'Judo',          sportIcon:'🥋', title:'Judo — Catégorie -60kg Hommes',          titleEN:"Judo — Men's -60kg Category",            titleWO:'Judo — Catégorie -60kg Goor',         date:'2026-07-31', time:'11:00', venue:'Dakar Arena',             location:'Dakar',      status:'upcoming', teamA:null,           teamB:null,           scoreA:null, scoreB:null, result:null },
    { id:'e4',  sportId:'basketball',  sportName:'Basketball 3x3',sportIcon:'🏀', title:'Basketball 3x3 — Sénégal vs Nigeria',    titleEN:'Basketball 3x3 — Senegal vs Nigeria',    titleWO:'Basketball 3x3 — Senegaal vs Nijeriya',date:'2026-07-31', time:'14:00', venue:'Stade Iba Mar Diop',      location:'Dakar',      status:'upcoming', teamA:'🇸🇳 Sénégal',   teamB:'🇳🇬 Nigeria',   scoreA:null, scoreB:null, result:null },
    { id:'e5',  sportId:'cycling',     sportName:'Cyclisme',      sportIcon:'🚴', title:'Cyclisme sur route — Course en ligne',   titleEN:'Road Cycling — Road Race',               titleWO:'Vélo — Jaay Boppal',                  date:'2026-08-01', time:'07:00', venue:'Circuit de Saly',         location:'Saly',       status:'upcoming', teamA:null,           teamB:null,           scoreA:null, scoreB:null, result:null },
    { id:'e6',  sportId:'wrestling',   sportName:'Lutte',         sportIcon:'🤼', title:'Lutte Libre — 65kg Hommes — Quarts',     titleEN:"Freestyle Wrestling — Men's 65kg — QF",  titleWO:'Lamb — 65kg Goor — Fëkk',            date:'2026-07-31', time:'08:00', venue:'Arène Nationale',         location:'Diamniadio', status:'finished', teamA:'🇸🇳 Diallo M.', teamB:'🇨🇲 Mbarga P.', scoreA:1,    scoreB:0,    result:'🥇 Diallo remporte la médaille !',      resultEN:'🥇 Diallo wins the medal!',             resultWO:'🥇 Diallo dafa jëm!' },
    { id:'e7',  sportId:'athletics',   sportName:'Athlétisme',    sportIcon:'🏃', title:'400m — Finale Hommes',                   titleEN:"400m — Men's Final",                     titleWO:'400m — Finale Goor',                  date:'2026-08-01', time:'18:30', venue:'Stade L. S. Senghor',    location:'Dakar',      status:'upcoming', teamA:null,           teamB:null,           scoreA:null, scoreB:null, result:null },
    { id:'e8',  sportId:'taekwondo',   sportName:'Taekwondo',     sportIcon:'🦵', title:'Taekwondo -49kg Femmes — Finale',        titleEN:"Taekwondo -49kg Women — Final",          titleWO:'Taekwondo -49kg Jigéen — Finale',     date:'2026-07-31', time:'15:30', venue:'Centre Diamniadio',       location:'Diamniadio', status:'finished', teamA:'🇸🇳 Ndiaye F.', teamB:'🇰🇪 Wanjiru A.', scoreA:12,   scoreB:8,    result:"🥇 Médaille d'or pour Fatou Ndiaye !",  resultEN:'🥇 Gold medal for Fatou Ndiaye!',       resultWO:'🥇 Wuri bu Ndaw gi — Fatou Ndiaye!' },
    { id:'e9',  sportId:'tabletennis', sportName:'Tennis de table',sportIcon:'🏓', title:'Tennis de Table — Simple Hommes 1/4',   titleEN:"Table Tennis — Men's Singles QF",        titleWO:"Tennis de table — Simple Goor 1/4",   date:'2026-08-02', time:'10:00', venue:'Dakar Arena',             location:'Dakar',      status:'upcoming', teamA:null,           teamB:null,           scoreA:null, scoreB:null, result:null },
    { id:'e10', sportId:'swimming',    sportName:'Natation',      sportIcon:'🏊', title:'200m 4 Nages — Finale Femmes',           titleEN:"200m Medley — Women's Final",            titleWO:"200m 4 Nages — Finale Jigéen",        date:'2026-08-02', time:'16:00', venue:'Piscine Olympique',       location:'Dakar',      status:'upcoming', teamA:null,           teamB:null,           scoreA:null, scoreB:null, result:null },
    { id:'e11', sportId:'wrestling',   sportName:'Lutte',         sportIcon:'🤼', title:'Lutte Gréco-romaine — 55kg Hommes',      titleEN:"Greco-Roman Wrestling — Men's 55kg",     titleWO:'Lamb Gréco-romaine — 55kg Goor',      date:'2026-08-02', time:'09:00', venue:'Arène Nationale',         location:'Diamniadio', status:'upcoming', teamA:null,           teamB:null,           scoreA:null, scoreB:null, result:null },
    { id:'e12', sportId:'athletics',   sportName:'Athlétisme',    sportIcon:'🏃', title:'Saut en longueur — Finale Femmes',       titleEN:"Long Jump — Women's Final",              titleWO:"Taxawal — Finale Jigéen",             date:'2026-08-01', time:'11:00', venue:'Stade L. S. Senghor',    location:'Dakar',      status:'upcoming', teamA:null,           teamB:null,           scoreA:null, scoreB:null, result:null },
  ],

  /* ── FEATURED LIVE MATCH ─────────────────────────────────── */
  featuredMatch: {
    sport: 'Basketball 3x3',
    sportIcon: '🏀',
    teamA: 'US', teamAFull: 'USA',
    teamB: 'FR', teamBFull: 'FRA',
    scoreA: 68, scoreB: 72,
    period: 'Q4', clock: '3:24',
  },

  /* ── ATHLETES ────────────────────────────────────────────── */
  athletes: [
    {
      id:'a1', name:'Fatou Ndiaye', country:'Sénégal', flag:'🇸🇳',
      sport:'Taekwondo', sportIcon:'🦵', age:17,
      photo:'https://i.pravatar.cc/300?img=47',
      medal:'gold', sn:true,
      bio:'Prodige du Taekwondo sénégalais, Fatou Ndiaye est championne d\'Afrique des moins de 18 ans. Elle s\'entraîne depuis l\'âge de 9 ans à Dakar et représente la nouvelle génération du sport sénégalais.',
      stats:{ events:12, wins:10, pb:'12 victoires consécutives' }
    },
    {
      id:'a2', name:'Moussa Diallo', country:'Sénégal', flag:'🇸🇳',
      sport:'Lutte', sportIcon:'🤼', age:18,
      photo:'https://i.pravatar.cc/300?img=12',
      medal:'silver', sn:true,
      bio:'Héritier d\'une famille de lutteurs, Moussa Diallo a commencé la lutte à 7 ans dans son village natal de Thiès. Sa technique et sa puissance en font l\'un des meilleurs espoirs de la lutte africaine.',
      stats:{ events:8, wins:7, pb:'Champion d\'Afrique U18 2025' }
    },
    {
      id:'a3', name:'Aminata Sarr', country:'Sénégal', flag:'🇸🇳',
      sport:'Athlétisme', sportIcon:'🏃', age:16,
      photo:'https://i.pravatar.cc/300?img=44',
      medal:null, sn:true,
      bio:'Spécialiste du 100m et 200m, Aminata Sarr est la plus rapide du Sénégal dans sa catégorie d\'âge. Elle court avec le vent de Dakar dans les voiles.',
      stats:{ events:6, wins:4, pb:'11.8s au 100m' }
    },
    {
      id:'a4', name:'Kofi Mensah', country:'Ghana', flag:'🇬🇭',
      sport:'Natation', sportIcon:'🏊', age:17,
      photo:'https://i.pravatar.cc/300?img=15',
      medal:'gold', sn:false,
      bio:'Nageur prodige du Ghana, Kofi a battu le record d\'Afrique du 100m nage libre en 2025. Il ambitionne de représenter le Ghana aux JO 2028.',
      stats:{ events:10, wins:8, pb:'48.2s au 100m NL' }
    },
    {
      id:'a5', name:'Amina Diarra', country:'Mali', flag:'🇲🇱',
      sport:'Judo', sportIcon:'🥋', age:17,
      photo:'https://i.pravatar.cc/300?img=48',
      medal:'bronze', sn:false,
      bio:'Judoka malienne disciplinée et technique, Amina est connue pour son ippon explosif. Elle est la fierté de Bamako.',
      stats:{ events:14, wins:11, pb:'Championne CEDEAO 2025' }
    },
    {
      id:'a6', name:'Kwame Asante', country:'Ghana', flag:'🇬🇭',
      sport:'Cyclisme', sportIcon:'🚴', age:18,
      photo:'https://i.pravatar.cc/300?img=16',
      medal:null, sn:false,
      bio:'Cycliste endurant venu des hauts plateaux du Ghana, Kwame excelle sur les longues distances et les routes vallonnées.',
      stats:{ events:5, wins:3, pb:'2h08min sur 60km' }
    },
    {
      id:'a7', name:'Ibrahima Sy', country:'Sénégal', flag:'🇸🇳',
      sport:'Basketball 3x3', sportIcon:'🏀', age:17,
      photo:'https://i.pravatar.cc/300?img=13',
      medal:null, sn:true,
      bio:'Meneur de jeu électrique, Ibrahima Sy est l\'architecte du jeu de l\'équipe sénégalaise de basketball 3x3.',
      stats:{ events:9, wins:6, pb:'21 pts en un match' }
    },
    {
      id:'a8', name:'Nia Okonkwo', country:'Nigeria', flag:'🇳🇬',
      sport:'Athlétisme', sportIcon:'🏃', age:16,
      photo:'https://i.pravatar.cc/300?img=46',
      medal:'silver', sn:false,
      bio:'Sprinteuse nigériane fulgurante, Nia court le 100m en 11.4s à seulement 16 ans.',
      stats:{ events:11, wins:9, pb:'11.4s au 100m' }
    },
    {
      id:'a9', name:'Lamine Touré', country:'Sénégal', flag:'🇸🇳',
      sport:'Tennis de table', sportIcon:'🏓', age:16,
      photo:'https://i.pravatar.cc/300?img=14',
      medal:null, sn:true,
      bio:'Pongiste surdoué formé à Dakar, Lamine Touré possède un revers dévastateur. Il a commencé à jouer à 8 ans.',
      stats:{ events:7, wins:5, pb:'Finaliste Zone 2 ITTF 2025' }
    },
    {
      id:'a10', name:'Yasmine Benali', country:'Maroc', flag:'🇲🇦',
      sport:'Natation', sportIcon:'🏊', age:17,
      photo:'https://i.pravatar.cc/300?img=45',
      medal:'bronze', sn:false,
      bio:'Nageuse marocaine spécialiste du dos crawlé, Yasmine a dominé les championnats d\'Afrique du Nord.',
      stats:{ events:13, wins:10, pb:'2:08 au 200m dos' }
    },
    {
      id:'a11', name:'Cheikh Fall', country:'Sénégal', flag:'🇸🇳',
      sport:'Taekwondo', sportIcon:'🦵', age:18,
      photo:'https://i.pravatar.cc/300?img=11',
      medal:null, sn:true,
      bio:'Grand et puissant, Cheikh Fall utilise sa morphologie pour dominer ses adversaires en Taekwondo.',
      stats:{ events:9, wins:7, pb:'Champion du Sénégal U20' }
    },
    {
      id:'a12', name:'Grace Mutuku', country:'Kenya', flag:'🇰🇪',
      sport:'Athlétisme', sportIcon:'🏃', age:16,
      photo:'https://i.pravatar.cc/300?img=49',
      medal:'gold', sn:false,
      bio:'Coureuse de fond kényane exceptionnelle, Grace Mutuku s\'est imposée sur le circuit mondial junior.',
      stats:{ events:15, wins:13, pb:'8:42 au 3000m' }
    },
  ],

  /* ── MEDAL TABLE ─────────────────────────────────────────── */
  medals: [
    { rank:1,  country:'Kenya',         flag:'🇰🇪', gold:5, silver:3, bronze:2, total:10, sn:false },
    { rank:2,  country:'Nigeria',       flag:'🇳🇬', gold:4, silver:5, bronze:3, total:12, sn:false },
    { rank:3,  country:'Ghana',         flag:'🇬🇭', gold:4, silver:2, bronze:4, total:10, sn:false },
    { rank:4,  country:'Sénégal',       flag:'🇸🇳', gold:3, silver:2, bronze:3, total:8,  sn:true  },
    { rank:5,  country:'Maroc',         flag:'🇲🇦', gold:3, silver:1, bronze:5, total:9,  sn:false },
    { rank:6,  country:'Éthiopie',      flag:'🇪🇹', gold:2, silver:4, bronze:2, total:8,  sn:false },
    { rank:7,  country:'Afrique du Sud',flag:'🇿🇦', gold:2, silver:3, bronze:1, total:6,  sn:false },
    { rank:8,  country:'Côte d\'Ivoire',flag:'🇨🇮', gold:1, silver:3, bronze:4, total:8,  sn:false },
    { rank:9,  country:'Tanzanie',      flag:'🇹🇿', gold:1, silver:2, bronze:2, total:5,  sn:false },
    { rank:10, country:'Cameroun',      flag:'🇨🇲', gold:1, silver:1, bronze:3, total:5,  sn:false },
  ],

  /* ── FAN POSTS ───────────────────────────────────────────── */
  posts: [
    { id:'p1', user:'Mamadou_Dakar',   avatar:'https://i.pravatar.cc/80?img=3',  text:'Quelle atmosphère incroyable à Dakar Arena ce matin ! L\'Afrique brille 🌍🔥 #Dakar2026',               image:'https://picsum.photos/400/280?random=1',  likes:324,  comments:47,  time:'Il y a 12 min', sport:'Judo',          sportIcon:'🥋' },
    { id:'p2', user:'Aminata_Sports',  avatar:'https://i.pravatar.cc/80?img=20', text:'Fatou Ndiaye vient de remporter la médaille d\'or en Taekwondo ! Toute la fierté du Sénégal 🇸🇳🥇',     image:'https://picsum.photos/400/280?random=2',  likes:1204, comments:203, time:'Il y a 28 min', sport:'Taekwondo',     sportIcon:'🦵' },
    { id:'p3', user:'OlympicFan2026',  avatar:'https://i.pravatar.cc/80?img=7',  text:'La piscine olympique de Dakar est magnifique ! Premier événement aquatique sur le sol africain 💦',    image:'https://picsum.photos/400/280?random=3',  likes:567,  comments:89,  time:'Il y a 45 min', sport:'Natation',      sportIcon:'🏊' },
    { id:'p4', user:'Thierno_Sall',    avatar:'https://i.pravatar.cc/80?img=5',  text:'J\'ai fait 200km pour voir les Jeux à Dakar. Chaque moment en vaut la peine. Quel honneur ! 🌍',         image:null,                                       likes:445,  comments:62,  time:'Il y a 1h',     sport:'Athlétisme',    sportIcon:'🏃' },
    { id:'p5', user:'Ndéye_Mbaye',     avatar:'https://i.pravatar.cc/80?img=22', text:'Le basket 3x3 au Stade Iba Mar Diop c\'est tellement intense ! L\'équipe du Sénégal joue avec cœur 🏀❤️', image:'https://picsum.photos/400/280?random=5',  likes:789,  comments:134, time:'Il y a 2h',     sport:'Basketball 3x3',sportIcon:'🏀' },
    { id:'p6', user:'SportAfrique',    avatar:'https://i.pravatar.cc/80?img=8',  text:'Moussa Diallo en lutte : une technique parfaite, une force incroyable. La relève est là ! 🤼🇸🇳',         image:'https://picsum.photos/400/280?random=6',  likes:923,  comments:178, time:'Il y a 3h',     sport:'Lutte',         sportIcon:'🤼' },
    { id:'p7', user:'Visitor_Paris',   avatar:'https://i.pravatar.cc/80?img=10', text:'Venu de Paris pour Dakar 2026. La ville est magnifique, les gens sont chaleureux ! Merci le Sénégal 🇫🇷🤝🇸🇳',image:'https://picsum.photos/400/280?random=7', likes:1567, comments:289, time:'Il y a 4h',     sport:'Cyclisme',      sportIcon:'🚴' },
    { id:'p8', user:'KofiGhana',       avatar:'https://i.pravatar.cc/80?img=17', text:'Kofi Mensah is incredible! Ghana is proud 🇬🇭🏊 Record d\'Afrique battu today! #Dakar2026',             image:'https://picsum.photos/400/280?random=8',  likes:678,  comments:95,  time:'Il y a 5h',     sport:'Natation',      sportIcon:'🏊' },
  ],

  /* ── VENUES ──────────────────────────────────────────────── */
  venues: [
    { id:'v1', name:'Dakar Arena',                  location:'Dakar',      address:'Route de Diamniadio, Dakar',       capacity:15000, sports:['Judo','Tennis de table','Boxe'],            mapsUrl:'https://maps.google.com/?q=Dakar+Arena',              desc:'La plus grande salle d\'événements du Sénégal, inaugurée en 2019.',     image:'https://picsum.photos/400/220?random=10' },
    { id:'v2', name:'Stade L. S. Senghor',          location:'Dakar',      address:'Avenue L. S. Senghor, Dakar',      capacity:60000, sports:['Athlétisme','Football'],                    mapsUrl:'https://maps.google.com/?q=Stade+Leopold+Sedar+Senghor', desc:'Stade national, réhabilité pour les JOJ 2026.',                          image:'https://picsum.photos/400/220?random=11' },
    { id:'v3', name:'Piscine Olympique de Dakar',   location:'Dakar',      address:'Complexe Sportif, Dakar',          capacity:3000,  sports:['Natation','Water-polo'],                    mapsUrl:'https://maps.google.com/?q=Piscine+Olympique+Dakar',  desc:'Nouvelle infrastructure aquatique aux normes olympiques.',               image:'https://picsum.photos/400/220?random=12' },
    { id:'v4', name:'Stade Iba Mar Diop',           location:'Dakar',      address:'Rue de Thiong, Dakar',             capacity:10000, sports:['Basketball 3x3','Volleyball'],              mapsUrl:'https://maps.google.com/?q=Stade+Iba+Mar+Diop',       desc:'Stade multi-sports en plein cœur de Dakar, rénové pour les JOJ.',        image:'https://picsum.photos/400/220?random=13' },
    { id:'v5', name:'Stade Olympique Diamniadio',   location:'Diamniadio', address:'Pôle Urbain de Diamniadio',        capacity:50000, sports:['Football','Cérémonie d\'ouverture'],        mapsUrl:'https://maps.google.com/?q=Stade+Olympique+Diamniadio', desc:'Flambant neuf, symbole du développement de Diamniadio.',                image:'https://picsum.photos/400/220?random=14' },
    { id:'v6', name:'Centre Sportif de Diamniadio', location:'Diamniadio', address:'Zone Sportive, Diamniadio',        capacity:5000,  sports:['Taekwondo','Gymnastique','Escrime'],        mapsUrl:'https://maps.google.com/?q=Centre+Sportif+Diamniadio', desc:'Complexe sportif couvert avec plusieurs salles spécialisées.',           image:'https://picsum.photos/400/220?random=15' },
    { id:'v7', name:'Arène Nationale',              location:'Diamniadio', address:'Diamniadio, Sénégal',              capacity:20000, sports:['Lutte sénégalaise','Lutte libre'],          mapsUrl:'https://maps.google.com/?q=Arene+Nationale+Diamniadio', desc:'Temple de la lutte sénégalaise, avec une ambiance électrique.',          image:'https://picsum.photos/400/220?random=16' },
    { id:'v8', name:'Circuit de Saly',              location:'Saly',       address:'Station Balnéaire, Petite Côte',   capacity:10000, sports:['Cyclisme sur route','Triathlon'],            mapsUrl:'https://maps.google.com/?q=Saly+Portudal',             desc:'Circuit cycliste en bord de mer avec un décor de rêve.',                 image:'https://picsum.photos/400/220?random=17' },
  ],

  /* ── CHATBOT Q&A ─────────────────────────────────────────── */
  qa: [
    {
      q:'Comment aller à Dakar Arena ?', icon:'🗺️',
      a:'Dakar Arena est sur la Route de Diamniadio.\n\n🚌 BRT Dakar-Diamniadio (arrêt Dakar Arena)\n🚕 Taxi depuis le centre (~15-20 min)\n🚗 Autoroute à péage, sortie Dakar Arena\n🚌 Navettes officielles JOJ depuis les hôtels partenaires'
    },
    {
      q:'Quelles compétitions aujourd\'hui ?', icon:'📅',
      a:'Programme du 31 juillet 2026 :\n\n🏃 09h30 — 100m Haies Femmes (Stade L.S. Senghor)\n🏊 10h00 — 100m NL Hommes FINALE (Piscine Olympique)\n🥋 11h00 — Judo -60kg Hommes (Dakar Arena)\n🏀 14h00 — Basketball 3x3 Sénégal vs Nigeria (Stade Iba Mar Diop)\n🦵 15h30 — Taekwondo -49kg Femmes FINALE (Diamniadio)'
    },
    {
      q:'Règles du Judo ?', icon:'🥋',
      a:'Le Judo est un sport de combat où l\'objectif est de projeter l\'adversaire au sol.\n\n🔹 IPPON = victoire immédiate (projection parfaite ou immobilisation 20s)\n🔹 WAZA-ARI = projection partielle (2 = Ippon)\n🔹 SHIDO = pénalité\n🔹 Durée : 4 minutes\n\nLe bleu attaque (TORI), le blanc défend (UKE).'
    },
    {
      q:'Que visiter à Dakar ?', icon:'🌍',
      a:'Les incontournables de Dakar :\n\n🏝️ Île de Gorée — Site UNESCO\n🌊 Lac Rose (Lac Retba) — Eaux roses naturelles\n🎨 Village des Arts — Galeries et artisans\n🕌 Mosquée de la Divinité — Vue panoramique\n🐚 Marché Sandaga — Artisanat local\n🍽️ Yoff — Poisson frais au bord de mer\n\nTous accessibles en 30-60 min depuis les stades.'
    },
    {
      q:'Où acheter des billets ?', icon:'🎟️',
      a:'Billets disponibles :\n\n🌐 Site officiel dakar2026.sn\n🏨 Guichets dans les hôtels partenaires\n✈️ Aéroport International Blaise Diagne\n\nPrix : 2 000 FCFA (qualifications) → 25 000 FCFA (finales)'
    },
    {
      q:'Transports entre les sites ?', icon:'🚌',
      a:'Navettes officielles Dakar 2026 :\n\n🚌 Dakar ↔ Diamniadio : toutes les 30 min\n🚌 Dakar ↔ Saly : toutes les 2h\n🚇 BRT (Bus Rapid Transit) Dakar-Diamniadio\n🚕 Yango et InDriver disponibles\n\nDépart depuis la Place de l\'Obélisque.'
    },
  ],

  /* ── TRANSPORT INFO ──────────────────────────────────────── */
  transport: {
    Dakar:      ['🚇 BRT Dakar-Diamniadio disponible', '🚕 Yango, InDriver toute la ville', '🚌 Navettes officielles JOJ', '🚌 Bus DDD lignes 7, 8, 15'],
    Diamniadio: ['🚌 Navette depuis Place de l\'Obélisque (30 min)', '🚇 BRT terminus Diamniadio', '🚗 Autoroute à péage (20 min depuis Dakar)', '🚕 Taxis spéciaux JOJ'],
    Saly:       ['🚌 Navette depuis Gare de Dakar (1h30)', '🚗 Route nationale N1 (80 km)', '🚌 Bus AlloTransport Mbour-Saly', '🏍️ Taxis-motos locaux'],
  },
};
