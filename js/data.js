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

  /* ── SPORTS COMPLETS (25 compétition + 10 engagement) ───── */
  sportsFull: [

    /* ─── SPORTS DE COMPÉTITION (25) ─────────────────────── */
    { id:'sc1',  type:'competition', icon:'🏃', name:'Athlétisme',           nameEN:'Athletics',          category:'Individuel',  categoryEN:'Individual',  color:'#F97316', bg:'#FFF7ED', desc:"Courses, sauts et lancers. L'athlétisme est le cœur des JO.", descEN:'Races, jumps and throws. Athletics is the heart of the Olympics.' },
    { id:'sc2',  type:'competition', icon:'🏊', name:'Natation',             nameEN:'Swimming',           category:'Aquatique',   categoryEN:'Aquatic',     color:'#0EA5E9', bg:'#F0F9FF', desc:'Épreuves en bassin de 50 m, plusieurs styles : libre, dos, brasse, papillon.', descEN:'Events in a 50 m pool: freestyle, backstroke, breaststroke, butterfly.' },
    { id:'sc3',  type:'competition', icon:'🤿', name:'Plongeon',             nameEN:'Diving',             category:'Aquatique',   categoryEN:'Aquatic',     color:'#06B6D4', bg:'#ECFEFF', desc:"Figures acrobatiques depuis le plongeoir ou la plateforme à 10 m d'altitude.", descEN:'Acrobatic dives from the springboard or 10 m platform.' },
    { id:'sc4',  type:'competition', icon:'🚣', name:'Canoë-Kayak',          nameEN:'Canoe Kayak',        category:'Nautique',    categoryEN:'Nautical',    color:'#14B8A6', bg:'#F0FDFA', desc:'Vitesse ou slalom sur eau vive. Technique, puissance et équilibre réunis.', descEN:'Sprint or slalom on whitewater. Technique, power and balance combined.' },
    { id:'sc5',  type:'competition', icon:'⛵', name:'Voile',                nameEN:'Sailing',            category:'Nautique',    categoryEN:'Nautical',    color:'#3B82F6', bg:'#EFF6FF', desc:"Régates sur l'océan Atlantique, en individuel ou en équipe. Le vent comme moteur.", descEN:'Regattas on the Atlantic Ocean, individual or team. Wind as engine.' },
    { id:'sc6',  type:'competition', icon:'🥋', name:'Judo',                 nameEN:'Judo',               category:'Combat',      categoryEN:'Combat',      color:'#EAB308', bg:'#FEFCE8', desc:"L'art de la souplesse. Ippon, waza-ari : la victoire par la technique et la précision.", descEN:'The gentle way. Ippon, waza-ari: victory through technique and precision.' },
    { id:'sc7',  type:'competition', icon:'🦵', name:'Taekwondo',            nameEN:'Taekwondo',          category:'Combat',      categoryEN:'Combat',      color:'#F97316', bg:'#FFF7ED', desc:'Art martial coréen, célèbre pour ses coups de pied spectaculaires et rapides.', descEN:'Korean martial art, known for its spectacular high and fast kicks.' },
    { id:'sc8',  type:'competition', icon:'🥊', name:'Boxe',                 nameEN:'Boxing',             category:'Combat',      categoryEN:'Combat',      color:'#EF4444', bg:'#FEF2F2', desc:'Le noble art. Vitesse, puissance et stratégie dans un carré de 6 m.', descEN:'The noble art. Speed, power and strategy in a 6-metre ring.' },
    { id:'sc9',  type:'competition', icon:'🤼', name:'Lutte',                nameEN:'Wrestling',          category:'Combat',      categoryEN:'Combat',      color:'#7C3AED', bg:'#F5F3FF', desc:'Lutte libre et gréco-romaine. Sport ancestral, discipline olympique depuis 708 av. J.-C.', descEN:'Freestyle and Greco-Roman. Ancestral sport, Olympic since 708 BC.' },
    { id:'sc10', type:'competition', icon:'🤺', name:'Escrime',              nameEN:'Fencing',            category:'Combat',      categoryEN:'Combat',      color:'#6366F1', bg:'#EEF2FF', desc:"Fleuret, épée, sabre. L'art du duel codifié, finesse et rapidité d'exécution.", descEN:'Foil, épée, sabre. The codified art of duelling, finesse and speed.' },
    { id:'sc11', type:'competition', icon:'🏀', name:'Basketball 3x3',       nameEN:'Basketball 3x3',     category:'Collectif',   categoryEN:'Team',        color:'#EF4444', bg:'#FEF2F2', desc:"3 contre 3, terrain réduit, 10 minutes d'action intense. Format urbain des JO modernes.", descEN:'3 vs 3, half court, 10 minutes of intense action. The urban Olympic format.' },
    { id:'sc12', type:'competition', icon:'🤾', name:'Handball',             nameEN:'Handball',           category:'Collectif',   categoryEN:'Team',        color:'#EC4899', bg:'#FDF2F8', desc:"7 joueurs, 2 buts, 60 minutes d'intensité. Sport d'équipe spectaculaire et physique.", descEN:'7 players, 2 goals, 60 minutes of intensity. Spectacular and physical team sport.' },
    { id:'sc13', type:'competition', icon:'🏐', name:'Volleyball de plage',  nameEN:'Beach Volleyball',   category:'Collectif',   categoryEN:'Team',        color:'#F59E0B', bg:'#FFFBEB', desc:"2 contre 2 sur sable chaud. La plage de Saly accueille ce sport de soleil et de puissance.", descEN:'2 vs 2 on warm sand. Saly beach hosts this sunny, powerful sport.' },
    { id:'sc14', type:'competition', icon:'🏉', name:'Rugby à 7',            nameEN:'Rugby Sevens',       category:'Collectif',   categoryEN:'Team',        color:'#16A34A', bg:'#F0FDF4', desc:"7 joueurs, 7 minutes par mi-temps. Le rugby à 7 allie vitesse, endurance et talent.", descEN:'7 players, 7 minutes per half. Rugby Sevens combines speed, endurance and skill.' },
    { id:'sc15', type:'competition', icon:'🏸', name:'Badminton',            nameEN:'Badminton',          category:'Raquette',    categoryEN:'Racket',      color:'#10B981', bg:'#ECFDF5', desc:"Le sport le plus rapide au monde au smash (493 km/h). Vitesse, reflexes et endurance.", descEN:'The fastest smash sport in the world (493 km/h). Speed, reflexes, endurance.' },
    { id:'sc16', type:'competition', icon:'🏓', name:'Tennis de table',      nameEN:'Table Tennis',       category:'Raquette',    categoryEN:'Racket',      color:'#EC4899', bg:'#FDF2F8', desc:"Ping-pong au niveau olympique : échanges ultra-rapides, effets et précision millimétrée.", descEN:'Olympic ping-pong: ultra-fast rallies, spins and millimetre precision.' },
    { id:'sc17', type:'competition', icon:'🎾', name:'Tennis',               nameEN:'Tennis',             category:'Raquette',    categoryEN:'Racket',      color:'#84CC16', bg:'#F7FEE7', desc:"Grand Chelem en miniature : simple et double sur courts rapides sous le soleil de Dakar.", descEN:'Mini Grand Slam: singles and doubles on fast courts under Dakar sun.' },
    { id:'sc18', type:'competition', icon:'🚴', name:'Cyclisme',             nameEN:'Cycling',            category:'Cyclisme',    categoryEN:'Cycling',     color:'#16A34A', bg:'#F0FDF4', desc:"Route et piste autour de Dakar et Saly. Vitesse, souffle et stratégie collective.", descEN:'Road and track around Dakar and Saly. Speed, endurance and team strategy.' },
    { id:'sc19', type:'competition', icon:'🤸', name:'Gymnastique',          nameEN:'Gymnastics',         category:'Gym',         categoryEN:'Gymnastics',  color:'#D946EF', bg:'#FDF4FF', desc:"Artistique et rythmique : grâce, souplesse et maîtrise du corps à la perfection.", descEN:'Artistic and rhythmic: grace, flexibility and perfect body control.' },
    { id:'sc20', type:'competition', icon:'🏋', name:'Haltérophilie',        nameEN:'Weightlifting',      category:'Force',       categoryEN:'Strength',    color:'#64748B', bg:'#F8FAFC', desc:"Arraché et épaulé-jeté. La force pure au service de la technique et de la concentration.", descEN:'Snatch and clean-and-jerk. Pure strength in service of technique and focus.' },
    { id:'sc21', type:'competition', icon:'🏹', name:'Tir à l\'arc',         nameEN:'Archery',            category:'Précision',   categoryEN:'Precision',   color:'#059669', bg:'#ECFDF5', desc:"70 mètres, cible de 122 cm. La précision, la respiration et le mental avant tout.", descEN:'70 metres, 122 cm target. Precision, breathing and mental strength above all.' },
    { id:'sc22', type:'competition', icon:'🎯', name:'Tir sportif',          nameEN:'Shooting',           category:'Précision',   categoryEN:'Precision',   color:'#475569', bg:'#F8FAFC', desc:"Carabine et pistolet. Immobilité parfaite et concentration absolue pour viser la cible.", descEN:'Rifle and pistol. Perfect stillness and absolute focus to hit the target.' },
    { id:'sc23', type:'competition', icon:'🕺', name:'Breaking',             nameEN:'Breaking',           category:'Urbain',      categoryEN:'Urban',       color:'#8B5CF6', bg:'#F5F3FF', desc:"Battle de danse hip-hop. Nouveau sport olympique depuis Paris 2024, très attendu à Dakar.", descEN:'Hip-hop dance battle. New Olympic sport since Paris 2024, highly anticipated in Dakar.' },
    { id:'sc24', type:'competition', icon:'🛹', name:'Skateboard',           nameEN:'Skateboard',         category:'Urbain',      categoryEN:'Urban',       color:'#F97316', bg:'#FFF7ED', desc:"Street et park. Figures de style sur rampes et rails urbains. Jeune, créatif, explosif.", descEN:'Street and park. Style tricks on ramps and urban rails. Young, creative, explosive.' },
    { id:'sc25', type:'competition', icon:'🏊', name:'Triathlon',            nameEN:'Triathlon',          category:'Endurance',   categoryEN:'Endurance',   color:'#0EA5E9', bg:'#F0F9FF', desc:"Natation, vélo, course à pied enchaînés. L'épreuve reine de l'endurance multi-sport.", descEN:'Swimming, cycling, running combined. The ultimate multi-sport endurance event.' },

    /* ─── SPORTS D'ENGAGEMENT (10) ───────────────────────── */
    { id:'se1',  type:'engagement',  icon:'🤼', name:'Lutte Traditionnelle', nameEN:'Traditional Wrestling', category:'Culture',   categoryEN:'Culture',   color:'#92400E', bg:'#FEF3C7', desc:"La lutte sénégalaise (Laamb) : sport national, héritage culturel et spectacle populaire.", descEN:"Senegalese wrestling (Laamb): national sport, cultural heritage and popular spectacle." },
    { id:'se2',  type:'engagement',  icon:'🕺', name:'Capoeira',             nameEN:'Capoeira',              category:'Culture',   categoryEN:'Culture',   color:'#B45309', bg:'#FFFBEB', desc:"Art martial brésilien alliant danse, acrobatie et musique. Originaire d'Afrique.", descEN:'Brazilian martial art combining dance, acrobatics and music. African origins.' },
    { id:'se3',  type:'engagement',  icon:'🥏', name:'Ultimate Frisbee',     nameEN:'Ultimate Frisbee',      category:'Collectif', categoryEN:'Team',      color:'#3B82F6', bg:'#EFF6FF', desc:"Sport non-contact, auto-arbitré. Esprit de fair-play et dynamisme garantis.", descEN:'Non-contact, self-refereed sport. Spirit of fair play and guaranteed dynamism.' },
    { id:'se4',  type:'engagement',  icon:'🏒', name:'Floorball',            nameEN:'Floorball',             category:'Collectif', categoryEN:'Team',      color:'#0EA5E9', bg:'#F0F9FF', desc:"Hockey en salle avec balle en plastique. Sport accessible et très populaire en Europe.", descEN:'Indoor hockey with a plastic ball. Accessible and very popular across Europe.' },
    { id:'se5',  type:'engagement',  icon:'🏈', name:'Flag Football',        nameEN:'Flag Football',         category:'Collectif', categoryEN:'Team',      color:'#EF4444', bg:'#FEF2F2', desc:"Football américain sans contact, avec drapeaux. Inscrit aux JO 2028 de Los Angeles.", descEN:'Non-contact American football with flags. Added to the LA 2028 Olympics.' },
    { id:'se6',  type:'engagement',  icon:'⚪', name:'Pétanque',             nameEN:'Pétanque',              category:'Précision', categoryEN:'Precision',  color:'#6B7280', bg:'#F9FAFB', desc:"Jeu de boules d'origine française. Accessible à tous, compétitif au plus haut niveau.", descEN:'Boules game of French origin. Accessible to all, competitive at the highest level.' },
    { id:'se7',  type:'engagement',  icon:'🥋', name:'Wushu',               nameEN:'Wushu',                 category:'Combat',    categoryEN:'Combat',    color:'#DC2626', bg:'#FEF2F2', desc:"Art martial chinois alliant formes codifiées (taolu) et combats libres (sanda).", descEN:'Chinese martial art combining codified forms (taolu) and free fighting (sanda).' },
    { id:'se8',  type:'engagement',  icon:'🏄', name:'Surf',                 nameEN:'Surfing',               category:'Nautique',  categoryEN:'Nautical',  color:'#06B6D4', bg:'#ECFEFF', desc:"Glisse sur les vagues de l'Atlantique. Dakar possède des spots de surf de classe mondiale.", descEN:"Riding Atlantic waves. Dakar has world-class surf spots right on its doorstep." },
    { id:'se9',  type:'engagement',  icon:'💃', name:'Danse Sportive',       nameEN:'Sport Dance',           category:'Danse',     categoryEN:'Dance',     color:'#EC4899', bg:'#FDF2F8', desc:"Disciplines variées : salsa, afrobeat, hip-hop. La danse comme compétition et célébration.", descEN:'Varied disciplines: salsa, afrobeat, hip-hop. Dance as competition and celebration.' },
    { id:'se10', type:'engagement',  icon:'🎮', name:'E-Sports',             nameEN:'E-Sports',              category:'Digital',   categoryEN:'Digital',   color:'#7C3AED', bg:'#F5F3FF', desc:"Compétitions de jeux vidéo. L'e-sport touche 3 milliards de joueurs dans le monde.", descEN:'Video game competitions. E-sports reaches 3 billion players worldwide.' },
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
      photo:'img/fatou.jpeg',
      medal:'gold', sn:true,
      bio:'Prodige du Taekwondo sénégalais, Fatou Ndiaye est championne d\'Afrique des moins de 18 ans. Elle s\'entraîne depuis l\'âge de 9 ans à Dakar et représente la nouvelle génération du sport sénégalais.',
      stats:{ events:12, wins:10, pb:'12 victoires consécutives' }
    },
    {
      id:'a2', name:'Moussa Diallo', country:'Sénégal', flag:'🇸🇳',
      sport:'Lutte', sportIcon:'🤼', age:18,
      photo:'img/moussa.jpeg',
      medal:'silver', sn:true,
      bio:'Héritier d\'une famille de lutteurs, Moussa Diallo a commencé la lutte à 7 ans dans son village natal de Thiès. Sa technique et sa puissance en font l\'un des meilleurs espoirs de la lutte africaine.',
      stats:{ events:8, wins:7, pb:'Champion d\'Afrique U18 2025' }
    },
    {
      id:'a3', name:'Aminata Sarr', country:'Sénégal', flag:'🇸🇳',
      sport:'Athlétisme', sportIcon:'🏃', age:16,
      photo:'img/Aminata.jpeg',
      medal:null, sn:true,
      bio:'Spécialiste du 100m et 200m, Aminata Sarr est la plus rapide du Sénégal dans sa catégorie d\'âge. Elle court avec le vent de Dakar dans les voiles.',
      stats:{ events:6, wins:4, pb:'11.8s au 100m' }
    },
    {
      id:'a4', name:'Kofi Mensah', country:'Ghana', flag:'🇬🇭',
      sport:'Natation', sportIcon:'🏊', age:17,
      photo:'img/Kofi.jpeg',
      medal:'gold', sn:false,
      bio:'Nageur prodige du Ghana, Kofi a battu le record d\'Afrique du 100m nage libre en 2025. Il ambitionne de représenter le Ghana aux JO 2028.',
      stats:{ events:10, wins:8, pb:'48.2s au 100m NL' }
    },
    {
      id:'a5', name:'Amina Diarra', country:'Mali', flag:'🇲🇱',
      sport:'Judo', sportIcon:'🥋', age:17,
      photo:'img/amina.jpeg',
      medal:'bronze', sn:false,
      bio:'Judoka malienne disciplinée et technique, Amina est connue pour son ippon explosif. Elle est la fierté de Bamako.',
      stats:{ events:14, wins:11, pb:'Championne CEDEAO 2025' }
    },
    {
      id:'a6', name:'Kwame Asante', country:'Ghana', flag:'🇬🇭',
      sport:'Cyclisme', sportIcon:'🚴', age:18,
      photo:'img/Kwame.jpeg',
      medal:null, sn:false,
      bio:'Cycliste endurant venu des hauts plateaux du Ghana, Kwame excelle sur les longues distances et les routes vallonnées.',
      stats:{ events:5, wins:3, pb:'2h08min sur 60km' }
    },
    {
      id:'a7', name:'Ibrahima Sy', country:'Sénégal', flag:'🇸🇳',
      sport:'Basketball 3x3', sportIcon:'🏀', age:17,
      photo:'img/ibrahiam.jpeg',
      medal:null, sn:true,
      bio:'Meneur de jeu électrique, Ibrahima Sy est l\'architecte du jeu de l\'équipe sénégalaise de basketball 3x3.',
      stats:{ events:9, wins:6, pb:'21 pts en un match' }
    },
    {
      id:'a8', name:'Nia Okonkwo', country:'Nigeria', flag:'🇳🇬',
      sport:'Athlétisme', sportIcon:'🏃', age:16,
      photo:'img/nia.jpeg',
      medal:'silver', sn:false,
      bio:'Sprinteuse nigériane fulgurante, Nia court le 100m en 11.4s à seulement 16 ans.',
      stats:{ events:11, wins:9, pb:'11.4s au 100m' }
    },
    {
      id:'a9', name:'Lamine Touré', country:'Sénégal', flag:'🇸🇳',
      sport:'Tennis de table', sportIcon:'🏓', age:16,
      photo:'img/lamine.jpeg',
      medal:null, sn:true,
      bio:'Pongiste surdoué formé à Dakar, Lamine Touré possède un revers dévastateur. Il a commencé à jouer à 8 ans.',
      stats:{ events:7, wins:5, pb:'Finaliste Zone 2 ITTF 2025' }
    },
    {
      id:'a10', name:'Yasmine Benali', country:'Maroc', flag:'🇲🇦',
      sport:'Natation', sportIcon:'🏊', age:17,
      photo:'img/jasmine.jpeg',
      medal:'bronze', sn:false,
      bio:'Nageuse marocaine spécialiste du dos crawlé, Yasmine a dominé les championnats d\'Afrique du Nord.',
      stats:{ events:13, wins:10, pb:'2:08 au 200m dos' }
    },
    {
      id:'a11', name:'Cheikh Fall', country:'Sénégal', flag:'🇸🇳',
      sport:'Taekwondo', sportIcon:'🦵', age:18,
      photo:'img/cheikh.jpeg',
      medal:null, sn:true,
      bio:'Grand et puissant, Cheikh Fall utilise sa morphologie pour dominer ses adversaires en Taekwondo.',
      stats:{ events:9, wins:7, pb:'Champion du Sénégal U20' }
    },
    {
      id:'a12', name:'Grace Mutuku', country:'Kenya', flag:'🇰🇪',
      sport:'Athlétisme', sportIcon:'🏃', age:16,
      photo:'img/grace.jpeg',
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
    { id:'v9', name:'Zone Nautique de Saly',        location:'Saly',       address:'Port de Saly, Petite Côte',        capacity:4000,  sports:['Voile','Canoë-Kayak','Aviron'],             mapsUrl:'https://maps.google.com/?q=Port+Saly+Portudal',        desc:'Plan d\'eau calme et idéal pour les sports nautiques olympiques.',        image:'https://picsum.photos/400/220?random=18' },
    { id:'v10', name:'Complexe de Plage Mbour',     location:'Saly',       address:'Plage de Mbour, Petite Côte',      capacity:5000,  sports:['Beach Volley','Breakdance'],                mapsUrl:'https://maps.google.com/?q=Plage+Mbour',               desc:'Cadre exceptionnel sur le sable pour les sports de plage.',              image:'https://picsum.photos/400/220?random=19' },
  ],

  /* ── CHATBOT Q&A ─────────────────────────────────────────── */
  qa: [
    {
      q:'Comment aller à Dakar Arena ?', icon:'🗺️',
      a:'Dakar Arena est sur la Route de Diamniadio.\n\n🚌 BRT Dakar-Diamniadio (arrêt Dakar Arena)\n🚕 Taxi depuis le centre (~15-20 min)\n🚗 Autoroute à péage, sortie Dakar Arena\n🚌 Navettes officielles JOJ depuis les hôtels partenaires',
      qEN:'How to get to Dakar Arena?',
      aEN:'Dakar Arena is on the Route de Diamniadio.\n\n🚌 BRT Dakar-Diamniadio (Dakar Arena stop)\n🚕 Taxi from the city centre (~15-20 min)\n🚗 Toll motorway, Dakar Arena exit\n🚌 Official YOG shuttles from partner hotels',
      qWO:'Nan la dem ci Dakar Arena ?',
      aWO:'Dakar Arena nekk ci Route de Diamniadio.\n\n🚌 BRT Dakar-Diamniadio (arrêt Dakar Arena)\n🚕 Taxi ci dëkk bu mag (~15-20 min)\n🚗 Autoroute, sortie Dakar Arena\n🚌 Navette JOJ yi',
    },
    {
      q:'Quelles compétitions aujourd\'hui ?', icon:'📅',
      a:'Programme du 31 juillet 2026 :\n\n🏃 09h30 — 100m Haies Femmes (Stade L.S. Senghor)\n🏊 10h00 — 100m NL Hommes FINALE (Piscine Olympique)\n🥋 11h00 — Judo -60kg Hommes (Dakar Arena)\n🏀 14h00 — Basketball 3x3 Sénégal vs Nigeria (Stade Iba Mar Diop)\n🦵 15h30 — Taekwondo -49kg Femmes FINALE (Diamniadio)',
      qEN:"What competitions are on today?",
      aEN:'Schedule for July 31, 2026:\n\n🏃 09:30 — 100m Hurdles Women (Stade L.S. Senghor)\n🏊 10:00 — 100m Freestyle Men FINAL (Olympic Pool)\n🥋 11:00 — Judo -60kg Men (Dakar Arena)\n🏀 14:00 — Basketball 3x3 Sénégal vs Nigeria (Stade Iba Mar Diop)\n🦵 15:30 — Taekwondo -49kg Women FINAL (Diamniadio)',
      qWO:'Jaambur yu am tey ?',
      aWO:'Yëgël bi 31 Juillet 2026:\n\n🏃 09h30 — 100m Haies Jigéen (Stade L.S. Senghor)\n🏊 10h00 — 100m NL Goor FINALE (Piscine Olympique)\n🥋 11h00 — Judo -60kg Goor (Dakar Arena)\n🏀 14h00 — Basketball 3x3 Sénégal vs Nigeria\n🦵 15h30 — Taekwondo -49kg Jigéen FINALE',
    },
    {
      q:'Règles du Judo ?', icon:'🥋',
      a:'Le Judo est un sport de combat où l\'objectif est de projeter l\'adversaire au sol.\n\n🔹 IPPON = victoire immédiate (projection parfaite ou immobilisation 20s)\n🔹 WAZA-ARI = projection partielle (2 = Ippon)\n🔹 SHIDO = pénalité\n🔹 Durée : 4 minutes\n\nLe bleu attaque (TORI), le blanc défend (UKE).',
      qEN:'Judo rules?',
      aEN:'Judo is a combat sport where the goal is to throw the opponent to the ground.\n\n🔹 IPPON = immediate victory (perfect throw or 20s hold)\n🔹 WAZA-ARI = partial throw (2 = Ippon)\n🔹 SHIDO = penalty\n🔹 Duration: 4 minutes\n\nBlue attacks (TORI), white defends (UKE).',
      qWO:'Règles bu Judo bi ?',
      aWO:'Judo dafa jëkkër ci fëkk ak topp.\n\n🔹 IPPON = dëgg dëgg (projection bu baax walla immobilisation 20s)\n🔹 WAZA-ARI = projection bu doy (2 = Ippon)\n🔹 SHIDO = pénalité\n🔹 Yoon: 4 minutes',
    },
    {
      q:'Que visiter à Dakar ?', icon:'🌍',
      a:'Les incontournables de Dakar :\n\n🏝️ Île de Gorée — Site UNESCO\n🌊 Lac Rose (Lac Retba) — Eaux roses naturelles\n🎨 Village des Arts — Galeries et artisans\n🕌 Mosquée de la Divinité — Vue panoramique\n🐚 Marché Sandaga — Artisanat local\n🍽️ Yoff — Poisson frais au bord de mer\n\nTous accessibles en 30-60 min depuis les stades.',
      qEN:'What to visit in Dakar?',
      aEN:'Must-sees in Dakar:\n\n🏝️ Gorée Island — UNESCO World Heritage\n🌊 Pink Lake (Lac Retba) — Natural pink waters\n🎨 Village des Arts — Galleries and craftsmen\n🕌 Mosque of the Divinity — Panoramic view\n🐚 Sandaga Market — Local crafts\n🍽️ Yoff — Fresh fish by the sea\n\nAll reachable in 30-60 min from the venues.',
      qWO:'Lan la xool ci Dakar ?',
      aWO:'Yëgël yu baax yi ci Dakar:\n\n🏝️ Ile de Gorée — UNESCO\n🌊 Lac Rose (Lac Retba)\n🎨 Village des Arts\n🕌 Mosquée de la Divinité\n🐚 Marché Sandaga\n🍽️ Yoff — Jën bu dëkk\n\nYëpp nekk ci 30-60 min.',
    },
    {
      q:'Où acheter des billets ?', icon:'🎟️',
      a:'Billets disponibles :\n\n🌐 Site officiel dakar2026.sn\n🏨 Guichets dans les hôtels partenaires\n✈️ Aéroport International Blaise Diagne\n\nPrix : 2 000 FCFA (qualifications) → 25 000 FCFA (finales)',
      qEN:'Where to buy tickets?',
      aEN:'Tickets available:\n\n🌐 Official website dakar2026.sn\n🏨 Counters in partner hotels\n✈️ Blaise Diagne International Airport\n\nPrice: 2,000 FCFA (qualifications) → 25,000 FCFA (finals)',
      qWO:'Fan la jënd billet yi ?',
      aWO:'Billet yi am fi:\n\n🌐 Site officiel dakar2026.sn\n🏨 Guichets ci hôtel partenaire yi\n✈️ Aéroport Blaise Diagne\n\nPrix: 2 000 FCFA → 25 000 FCFA',
    },
    {
      q:'Transports entre les sites ?', icon:'🚌',
      a:'Navettes officielles Dakar 2026 :\n\n🚌 Dakar ↔ Diamniadio : toutes les 30 min\n🚌 Dakar ↔ Saly : toutes les 2h\n🚇 BRT (Bus Rapid Transit) Dakar-Diamniadio\n🚕 Yango et InDriver disponibles\n\nDépart depuis la Place de l\'Obélisque.',
      qEN:'Transport between venues?',
      aEN:'Official Dakar 2026 shuttles:\n\n🚌 Dakar ↔ Diamniadio: every 30 min\n🚌 Dakar ↔ Saly: every 2 hours\n🚇 BRT (Bus Rapid Transit) Dakar-Diamniadio\n🚕 Yango and InDriver available\n\nDeparture from Place de l\'Obélisque.',
      qWO:'Transport ci site yi ?',
      aWO:'Navette officiel Dakar 2026:\n\n🚌 Dakar ↔ Diamniadio: 30 min ci 30 min\n🚌 Dakar ↔ Saly: 2h ci 2h\n🚇 BRT Dakar-Diamniadio\n🚕 Yango ak InDriver am\n\nDépart Place de l\'Obélisque.',
    },
  ],

  /* ── TRANSPORT INFO ──────────────────────────────────────── */
  transport: {
    Dakar:      ['🚇 BRT Dakar-Diamniadio disponible', '🚕 Yango, InDriver toute la ville', '🚌 Navettes officielles JOJ', '🚌 Bus DDD lignes 7, 8, 15'],
    Diamniadio: ['🚌 Navette depuis Place de l\'Obélisque (30 min)', '🚇 BRT terminus Diamniadio', '🚗 Autoroute à péage (20 min depuis Dakar)', '🚕 Taxis spéciaux JOJ'],
    Saly:       ['🚌 Navette depuis Gare de Dakar (1h30)', '🚗 Route nationale N1 (80 km)', '🚌 Bus AlloTransport Mbour-Saly', '🏍️ Taxis-motos locaux'],
  },
};
