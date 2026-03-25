/* ══════════════════════════════════════════════════════════
   DAKAR 2026 — Reusable HTML Component Functions
   ══════════════════════════════════════════════════════════ */

const C = {

  /* ── PAGE HEADER (partagé sur toutes les pages) ───────── */
  pageHeader({ title, titleStrong = '', subtitle = '', back = false }) {
    const lang = (typeof _lang !== 'undefined') ? _lang : (localStorage.getItem('dk26_lang') || 'FR');
    return `
    <div class="page-header">
      <div class="page-header__left">
        ${back ? `<button class="ph-back" onclick="history.back()">‹</button>` : ''}
        <div class="page-header__text">
          <h1 class="page-header__title">${title}${titleStrong ? ` <strong>${titleStrong}</strong>` : ''}</h1>
          ${subtitle ? `<p class="page-header__sub">${subtitle}</p>` : ''}
        </div>
      </div>
      <div class="page-header__actions">
        <button class="ph-btn ph-btn--lang" data-action="lang">🌐 <span class="ph-lang-code">${lang}</span></button>
        <button class="ph-btn" data-action="search">🔍</button>
        <button class="ph-btn ph-btn--notif" data-action="notif">🔔<span class="ph-notif-dot"></span></button>
      </div>
    </div>`;
  },

  /* ── FEATURED LIVE MATCH CARD ─────────────────────────── */
  liveMatchCard(m) {
    const t = (k) => (typeof _T === 'function') ? _T(k) : k;
    return `
    <div class="live-match-card fade-in">
      <div class="live-match-card__header">
        <span class="live-match-card__badge"><span class="live-dot live-dot--white"></span> ${t('status_live')}</span>
        <button class="live-match-card__watch">▶ ${t('live_watch')}</button>
      </div>
      <div class="live-match-card__body">
        <div class="live-match-card__team">
          <div class="live-match-card__flag">${m.teamA}</div>
          <div class="live-match-card__team-name">${m.teamAFull}</div>
        </div>
        <div class="live-match-card__center">
          <div class="live-match-card__score">${m.scoreA} <span class="live-match-card__dash">-</span> ${m.scoreB}</div>
          <div class="live-match-card__meta">
            <span class="live-match-card__period">${m.period}</span>
            <span class="live-match-card__clock">${m.clock}</span>
            <span class="live-match-card__sport">${m.sport}</span>
          </div>
        </div>
        <div class="live-match-card__team">
          <div class="live-match-card__flag">${m.teamB}</div>
          <div class="live-match-card__team-name">${m.teamBFull}</div>
        </div>
      </div>
    </div>`;
  },

  /* ── STATUS BADGE ──────────────────────────────────────── */
  badge(status) {
    const t = (k) => (typeof _T === 'function') ? _T(k) : ({ status_live:'EN DIRECT', status_upcoming:'À VENIR', status_finished:'TERMINÉ' }[k] || k);
    const cfg = {
      live:     { cls:'badge--live',     label:`<span class="live-dot live-dot--white"></span> ${t('status_live')}` },
      upcoming: { cls:'badge--upcoming', label: t('status_upcoming') },
      finished: { cls:'badge--finished', label: t('status_finished') },
    };
    const { cls, label } = cfg[status] || cfg.upcoming;
    return `<span class="badge ${cls}">${label}</span>`;
  },

  /* ── LOCATION TAG ──────────────────────────────────────── */
  locTag(location) {
    const cls = { Dakar:'tag--dakar', Diamniadio:'tag--diamniadio', Saly:'tag--saly' };
    return `<span class="event-card__location-tag ${cls[location] || ''}">${location}</span>`;
  },

  /* ── MEDAL ICON ────────────────────────────────────────── */
  medalIcon(medal) {
    return { gold:'🥇', silver:'🥈', bronze:'🥉' }[medal] || '';
  },

  /* ── MEDAL LABEL CLASS ─────────────────────────────────── */
  medalCls(medal) {
    return { gold:'medal--gold', silver:'medal--silver', bronze:'medal--bronze' }[medal] || '';
  },

  /* ── SPORT DETAIL CARD (page Sports) ──────────────────── */
  sportDetailCard(s) {
    const name = (typeof _D === 'function') ? (_D(s,'name') || s.name) : s.name;
    const desc = (typeof _D === 'function') ? (_D(s,'desc') || s.desc) : s.desc;
    const cat  = (typeof _tCat === 'function') ? (_tCat(s.category) || s.category) : s.category;
    return `
    <div class="card sport-detail-card">
      <div class="sport-detail-card__top" style="background:linear-gradient(135deg,${s.color}22,${s.color}44);">
        <div class="sport-detail-card__icon-wrap" style="background:${s.color}22;border:2px solid ${s.color}33;">
          <span class="sport-detail-card__emoji">${s.icon}</span>
        </div>
        <span class="sport-detail-card__cat" style="background:${s.color}18;color:${s.color};">${cat}</span>
      </div>
      <div class="sport-detail-card__body">
        <div class="sport-detail-card__name">${name}</div>
        <p class="sport-detail-card__desc">${desc}</p>
      </div>
    </div>`;
  },

  /* ── SPORT CARD (home scroll row) ──────────────────────── */
  sportCard(s) {
    const tSport = (typeof _tSport === 'function') ? _tSport : (n => n);
    const tCat   = (typeof _tCat   === 'function') ? _tCat   : (c => c);
    return `
    <a href="#schedule?sport=${encodeURIComponent(s.name)}" class="sport-card">
      <div class="sport-card__icon" style="background:${s.bg};">${s.icon}</div>
      <span class="sport-card__name">${tSport(s.name)}</span>
      <span class="sport-card__cat" style="background:${s.bg};color:${s.color};">${tCat(s.category)}</span>
    </a>`;
  },

  /* ── EVENT CARD ────────────────────────────────────────── */
  eventCard(e) {
    const borderCls = e.status === 'live' ? 'card--red-left' : e.status === 'finished' ? 'card--gray-left' : 'card--orange-left';
    const vs = (e.teamA && e.teamB) ? `
      <div class="event-card__vs">
        <span class="event-card__team event-card__team--left">${e.teamA}</span>
        ${(e.scoreA !== null) ? `<span class="event-card__score">${e.scoreA} — ${e.scoreB}</span>` : '<span class="event-card__vs-sep">VS</span>'}
        <span class="event-card__team event-card__team--right">${e.teamB}</span>
      </div>` : '';
    const tSport  = (typeof _tSport === 'function') ? _tSport : (n => n);
    const dField  = (typeof _D === 'function') ? _D : ((o, f) => o[f] || '');
    const dispResult = dField(e, 'result');
    const result = dispResult ? `<div class="event-card__result">🏆 ${dispResult}</div>` : '';
    return `
    <div class="card ${borderCls} event-card fade-in">
      <div class="event-card__header">
        <div class="event-card__sport">
          <span class="event-card__sport-icon">${e.sportIcon}</span>
          <div>
            <div class="event-card__sport-name">${tSport(e.sportName)}</div>
            <div class="event-card__title">${dField(e, 'title')}</div>
          </div>
        </div>
        ${C.badge(e.status)}
      </div>
      ${vs}${result}
      <div class="event-card__footer">
        <span>🕐 ${e.time}</span>
        <span class="event-card__sep">•</span>
        <span>📍 ${e.venue}</span>
        ${C.locTag(e.location)}
      </div>
    </div>`;
  },

  /* ── ATHLETE CARD ──────────────────────────────────────── */
  athleteCard(a) {
    const t = (k) => (typeof _T === 'function') ? _T(k) : k;
    const medal = a.medal ? `<div class="athlete-card__medal-badge">${C.medalIcon(a.medal)}</div>` : '';
    const snBadge = a.sn ? '<div class="athlete-card__sn-badge">🇸🇳</div>' : '';
    const medalLabel = a.medal ? `<span class="athlete-card__medal-label ${C.medalCls(a.medal)}">${t('ath_medalist')}</span>` : '';
    return `
    <a href="#athletes/${a.id}" class="card athlete-card">
      <div class="athlete-card__img">
        <img src="${a.photo}" alt="${a.name}" loading="lazy" />
        ${medal}${snBadge}
      </div>
      <div class="athlete-card__info">
        <div class="athlete-card__name">${a.name}</div>
        <div class="athlete-card__country">${a.flag} ${a.country}</div>
        <div class="athlete-card__sport"><span>${a.sportIcon}</span><span>${(typeof _tSport === 'function') ? _tSport(a.sport) : a.sport}</span></div>
        <div class="athlete-card__meta">
          <span class="athlete-card__age">${a.age} ${t('ath_age_unit')}</span>
          ${medalLabel}
        </div>
      </div>
    </a>`;
  },

  /* ── MEDAL TABLE ───────────────────────────────────────── */
  medalTable(rows) {
    const t = (k) => (typeof _T === 'function') ? _T(k) : k;
    const rankDisp = (r) => r <= 3 ? ['🥇','🥈','🥉'][r-1] : r;
    const rankCls  = (r) => r <= 3 ? 'medal-table__rank--top' : 'medal-table__rank--normal';
    const rowsHtml = rows.map(r => `
      <div class="medal-table__row ${r.sn ? 'medal-table__row--sn' : ''}">
        <span class="medal-table__rank ${rankCls(r.rank)}">${rankDisp(r.rank)}</span>
        <div class="medal-table__country">
          <span class="medal-table__flag">${r.flag}</span>
          <span class="medal-table__name ${r.sn ? 'medal-table__name--sn' : ''}">${r.country}</span>
          ${r.sn ? '<span class="medal-table__sn-tag">SN</span>' : ''}
        </div>
        <span class="medal-table__val medal-table__val--g">${r.gold}</span>
        <span class="medal-table__val medal-table__val--s">${r.silver}</span>
        <span class="medal-table__val medal-table__val--b">${r.bronze}</span>
        <span class="medal-table__val medal-table__val--t">${r.total}</span>
      </div>`).join('');
    return `
    <div class="card medal-table">
      <div class="medal-table__header">
        <span class="medal-table__col">#</span>
        <span class="medal-table__col">${t('ath_country')}</span>
        <span class="medal-table__col medal-table__col--center">🥇</span>
        <span class="medal-table__col medal-table__col--center">🥈</span>
        <span class="medal-table__col medal-table__col--center">🥉</span>
        <span class="medal-table__col medal-table__col--center">${t('medal_total')}</span>
      </div>
      ${rowsHtml}
    </div>`;
  },

  /* ── POST CARD ─────────────────────────────────────────── */
  postCard(p) {
    const img = p.image ? `
      <div class="post-card__img">
        <img src="${p.image}" alt="Post" loading="lazy" />
      </div>` : '';
    return `
    <div class="card post-card fade-in" data-post-id="${p.id}">
      <div class="post-card__header">
        <div class="post-card__avatar"><img src="${p.avatar}" alt="${p.user}" loading="lazy" /></div>
        <div>
          <div class="post-card__user">@${p.user}</div>
          <div class="post-card__time">${p.time}</div>
        </div>
        <span class="post-card__sport-tag">${p.sportIcon} ${p.sport}</span>
      </div>
      <p class="post-card__text">${p.text}</p>
      ${img}
      <div class="post-card__actions">
        <button class="post-card__action-btn like-btn" data-post-id="${p.id}" data-likes="${p.likes}">
          <span class="like-icon">🤍</span>
          <span class="like-count">${C.formatNum(p.likes)}</span>
        </button>
        <button class="post-card__action-btn">
          <span>💬</span><span>${p.comments}</span>
        </button>
        <button class="post-card__action-btn post-card__share-btn">
          <span>↗️</span><span>${(typeof _T === 'function') ? _T('fan_share_btn') : 'Partager'}</span>
        </button>
      </div>
    </div>`;
  },

  /* ── VENUE CARD ────────────────────────────────────────── */
  venueCard(v) {
    const tags = v.sports.map(s => `<span class="venue-card__tag">${s}</span>`).join('');
    return `
    <div class="card venue-card">
      <div class="venue-card__img">
        <img src="${v.image}" alt="${v.name}" loading="lazy" />
        <div class="venue-card__img-overlay"></div>
        <div class="venue-card__img-title">
          <div class="venue-card__img-name">${v.name}</div>
          <div class="venue-card__img-addr">${v.address}</div>
        </div>
      </div>
      <div class="venue-card__body">
        <div class="venue-card__capacity">🏟️ ${v.capacity.toLocaleString('fr-FR')} ${(typeof _T === 'function') ? _T('venue_capacity') : 'places'}</div>
        <div class="venue-card__tags">${tags}</div>
        <p class="venue-card__desc">${v.desc}</p>
        <a href="${v.mapsUrl}" target="_blank" rel="noopener noreferrer" class="venue-card__btn">
          ${(typeof _T === 'function') ? _T('venue_map_btn') : '🗺️ Voir sur la carte'}
        </a>
      </div>
    </div>`;
  },

  /* ── CHAT MESSAGE ──────────────────────────────────────── */
  chatMsg(msg) {
    const isUser = msg.type === 'user';
    const avatar = isUser
      ? `<div class="chat-msg__avatar" style="background:var(--orange);font-size:18px;">👤</div>`
      : `<div class="chat-msg__avatar">🤖</div>`;
    const ttsBtn = !isUser && ('speechSynthesis' in window)
      ? `<button class="chat-tts-btn" data-tts="${msg.content.replace(/"/g,'&quot;')}" title="Écouter">
           <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="13" height="13" aria-hidden="true">
             <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
             <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
           </svg>
         </button>`
      : '';
    return `
    <div class="chat-msg chat-msg--${msg.type} fade-in">
      ${isUser ? '' : avatar}
      ${isUser
        ? `<div class="chat-msg__bubble">${msg.content.replace(/\n/g,'<br>')}</div>`
        : `<div class="chat-msg__body">
             <div class="chat-msg__bubble">${msg.content.replace(/\n/g,'<br>')}</div>
             ${ttsBtn}
           </div>`}
      ${isUser ? avatar : ''}
    </div>`;
  },

  /* ── TYPING INDICATOR ──────────────────────────────────── */
  typingIndicator() {
    return `
    <div class="chat-msg chat-msg--bot fade-in" id="typingIndicator">
      <div class="chat-msg__avatar">🤖</div>
      <div class="card chat-msg__bubble" style="padding:0;">
        <div class="chat-typing">
          <span></span><span></span><span></span>
        </div>
      </div>
    </div>`;
  },

  /* ── HIGHLIGHT BANNER ──────────────────────────────────── */
  highlightBanner({ href, colorCls, icon, title, desc }) {
    return `
    <a href="${href}" class="highlight-banner ${colorCls}">
      <div class="highlight-banner__icon">${icon}</div>
      <div>
        <div class="highlight-banner__title">${title}</div>
        <div class="highlight-banner__desc">${desc}</div>
      </div>
      <span class="highlight-banner__arrow">→</span>
    </a>`;
  },

  /* ── STAT CARD (hero mini) ─────────────────────────────── */
  heroStat(emoji, val, label) {
    return `
    <div style="background:rgba(255,255,255,.2);backdrop-filter:blur(8px);border-radius:12px;padding:10px 14px;text-align:center;">
      <div style="font-size:20px;font-weight:900;color:#fff;">${val}</div>
      <div style="font-size:10px;color:rgba(255,255,255,.7);">${emoji} ${label}</div>
    </div>`;
  },

  /* ── FORMAT NUMBER ─────────────────────────────────────── */
  formatNum(n) {
    return n >= 1000 ? (n / 1000).toFixed(1) + 'k' : String(n);
  },

  /* ── FORMAT DATE ───────────────────────────────────────── */
  formatDate(dateStr) {
    const localeMap = { FR:'fr-FR', EN:'en-US', WO:'fr-FR' };
    const locale = localeMap[(typeof _lang !== 'undefined' ? _lang : 'FR')] || 'fr-FR';
    return new Date(dateStr).toLocaleDateString(locale, {
      weekday:'long', day:'numeric', month:'long'
    });
  },

  /* ── SECTION WRAPPER ───────────────────────────────────── */
  section({ title, linkHref, linkLabel, content }) {
    const seeAll = (typeof _T === 'function') ? _T('home_see_all') : 'Tout voir →';
    const link = linkHref
      ? `<a href="${linkHref}" class="section-link">${linkLabel || seeAll}</a>`
      : '';
    return `
    <div class="section">
      <div class="section-header">
        <h2 class="section-title">${title}</h2>
        ${link}
      </div>
      ${content}
    </div>`;
  },
};
