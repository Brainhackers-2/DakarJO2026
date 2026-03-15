/* ══════════════════════════════════════════════════════════
   DAKAR 2026 — Page Renderers (multilingues via _T())
   ══════════════════════════════════════════════════════════ */

const PAGES = {

  /* ════════════════════════════════════════════════════════
     🏠  HOME
  ════════════════════════════════════════════════════════ */
  home() {
    const liveEvts   = DATA.events.filter(e => e.status === 'live').slice(0, 2);
    const upcoming   = DATA.events.filter(e => e.status === 'upcoming').slice(0, 3);
    const snAthletes = DATA.athletes.filter(a => a.sn).slice(0, 3);

    const quickNav = [
      { href:'#schedule',  icon:'📅', label:_T('qn_schedule'),  grad:'linear-gradient(135deg,#F97316,#EA580C)' },
      { href:'#results',   icon:'🏆', label:_T('qn_results'),   grad:'linear-gradient(135deg,#EAB308,#D97706)' },
      { href:'#athletes',  icon:'👤', label:_T('qn_athletes'),  grad:'linear-gradient(135deg,#16A34A,#15803D)' },
      { href:'#map',       icon:'🗺️', label:_T('qn_map'),       grad:'linear-gradient(135deg,#3B82F6,#1D4ED8)' },
      { href:'#assistant', icon:'💬', label:_T('qn_assistant'), grad:'linear-gradient(135deg,#7C3AED,#6D28D9)' },
    ];

    const liveSection = liveEvts.length ? `
      ${C.section({
        title:`<span class="live-dot"></span> ${_T('home_live')}`,
        content: liveEvts.map(e => C.eventCard(e)).join('')
      })}` : '';

    return `
    ${C.pageHeader({ title: 'Dakar', titleStrong: '2026', subtitle: _T('ph_home_sub') })}
    <div class="container">
      ${C.liveMatchCard(DATA.featuredMatch)}

      <!-- Quick Nav -->
      <div class="section">
        <div class="quick-nav">
          ${quickNav.map(n => `
          <a href="${n.href}" class="quick-nav__item">
            <div class="quick-nav__icon-wrap" style="background:${n.grad};">${n.icon}</div>
            <span class="quick-nav__label">${n.label}</span>
          </a>`).join('')}
        </div>
      </div>

      ${liveSection}

      ${C.section({
        title: _T('home_sports'),
        linkHref:'#schedule',
        linkLabel: _T('home_see_all'),
        content:`<div class="scroll-x">${DATA.sports.map(s => C.sportCard(s)).join('')}</div>`
      })}

      ${C.section({
        title: _T('home_program'),
        linkHref:'#schedule',
        linkLabel: _T('home_see_all'),
        content: upcoming.map(e => C.eventCard(e)).join('')
      })}

      <div class="section">
        ${C.highlightBanner({ href:'#assistant', colorCls:'highlight-banner--purple', icon:'💬',
          title: _T('home_ast_title'), desc: _T('home_ast_desc') })}
      </div>
      <div class="section">
        ${C.highlightBanner({ href:'#fanzone', colorCls:'highlight-banner--pink', icon:'📸',
          title: _T('home_fan_title'), desc: _T('home_fan_desc') })}
      </div>
      <div class="section">
        ${C.highlightBanner({ href:'#map', colorCls:'highlight-banner--green', icon:'🗺️',
          title: _T('home_map_title'), desc: _T('home_map_desc') })}
      </div>
    </div>`;
  },

  /* ════════════════════════════════════════════════════════
     📅  SCHEDULE
  ════════════════════════════════════════════════════════ */
  schedule(params = {}) {
    const allDates   = [...new Set(DATA.events.map(e => e.date))].sort();
    const sportNames = ['Tous', ...DATA.sports.map(s => s.name)];
    const locations  = ['Tous', 'Dakar', 'Diamniadio', 'Saly'];
    const selSport   = params.sport || 'Tous';
    const selLoc     = params.loc   || 'Tous';
    const selDate    = params.date  || 'Tous';

    const locToggleCls = (loc) => {
      if (selLoc !== loc) return '';
      return { Tous:'active-tous', Dakar:'active-dakar', Diamniadio:'active-diamniadio', Saly:'active-saly' }[loc];
    };

    const filtered = DATA.events.filter(e => {
      const sOk = selSport === 'Tous' || e.sportName === selSport;
      const lOk = selLoc   === 'Tous' || e.location  === selLoc;
      const dOk = selDate  === 'Tous' || e.date      === selDate;
      return sOk && lOk && dOk;
    });

    const grouped = {};
    filtered.forEach(e => { if (!grouped[e.date]) grouped[e.date] = []; grouped[e.date].push(e); });

    const hasFilters = selSport !== 'Tous' || selLoc !== 'Tous' || selDate !== 'Tous';
    const count = filtered.length;
    const subtitle = `${count} ${count !== 1 ? _T('sch_comp_pl') : _T('sch_comp')}`;

    const results = Object.keys(grouped).length === 0
      ? `<div class="empty-state">
          <div class="empty-state__icon">🔍</div>
          <div class="empty-state__title">${_T('sch_empty')}</div>
          <div class="empty-state__desc">${_T('sch_empty_sub')}</div>
         </div>`
      : Object.entries(grouped).map(([date, evts]) => `
        <div class="date-group">
          <div class="date-group__header">
            <span class="date-group__title">📅 ${C.formatDate(date)}</span>
            <span class="date-group__count">${evts.length} ${evts.length > 1 ? _T('sch_evt_pl') : _T('sch_evt')}</span>
          </div>
          <div class="date-group__events">${evts.map(e => C.eventCard(e)).join('')}</div>
        </div>`).join('');

    return `
    ${C.pageHeader({ title: _T('sch_title'), subtitle })}
    <div class="container">
      <div class="filter-panel">
        <label class="filter-label">${_T('f_sport')}</label>
        <select class="filter-select" id="filterSport" style="margin-bottom:14px;">
          ${sportNames.map(s => `<option value="${s}" ${s === selSport ? 'selected' : ''}>${s === 'Tous' ? _T('f_all') : s}</option>`).join('')}
        </select>
        <label class="filter-label">${_T('f_loc')}</label>
        <div class="filter-toggle-group" style="margin-bottom:14px;">
          ${locations.map(l => `<button class="filter-toggle ${l === selLoc ? locToggleCls(l) : ''}" data-loc="${l}">${l === 'Tous' ? _T('f_all') : l}</button>`).join('')}
        </div>
        <label class="filter-label">${_T('f_date')}</label>
        <select class="filter-select" id="filterDate">
          <option value="Tous" ${selDate === 'Tous' ? 'selected' : ''}>${_T('f_all_dates')}</option>
          ${allDates.map(d => `<option value="${d}" ${d === selDate ? 'selected' : ''}>${C.formatDate(d)}</option>`).join('')}
        </select>
        ${hasFilters ? `<button class="filter-reset" id="resetFilters">${_T('f_reset')}</button>` : ''}
      </div>
      ${results}
    </div>`;
  },

  /* ════════════════════════════════════════════════════════
     🏆  RESULTS
  ════════════════════════════════════════════════════════ */
  results(params = {}) {
    const activeTab    = params.tab || 'live';
    const liveEvts     = DATA.events.filter(e => e.status === 'live');
    const finishedEvts = DATA.events.filter(e => e.status === 'finished');
    const snResults    = finishedEvts.filter(e =>
      (e.teamA && e.teamA.includes('🇸🇳')) ||
      (e.result && (e.result.includes('Ndiaye') || e.result.includes('Diallo')))
    );

    const liveCont = `
      ${liveEvts.length ? `
        <div class="section">
          <div class="section-header">
            <h2 class="section-title"><span class="live-dot"></span> ${_T('res_live_title')}</h2>
          </div>
          ${liveEvts.map(e => C.eventCard(e)).join('')}
        </div>` : ''}

      ${snResults.length ? `
        <div class="sn-spotlight">
          <div class="sn-spotlight__header">
            <span style="font-size:22px;">🇸🇳</span>
            <span class="sn-spotlight__title">${_T('res_sn_title')}</span>
          </div>
          <div class="sn-spotlight__items">
            ${snResults.map(e => `
            <div class="sn-spotlight__item">
              <div class="sn-spotlight__item-title">${e.sportIcon} ${e.title}</div>
              ${e.result ? `<div class="sn-spotlight__item-result">${e.result}</div>` : ''}
            </div>`).join('')}
          </div>
        </div>` : ''}

      <div class="section">
        <div class="section-header">
          <h2 class="section-title">${_T('res_recent')}</h2>
        </div>
        ${finishedEvts.map(e => C.eventCard(e)).join('')}
      </div>`;

    const medalCont = `
      <div class="medal-highlight">
        <span style="font-size:36px;">🇸🇳</span>
        <div class="medal-highlight__info">
          <div class="medal-highlight__country">Sénégal</div>
          <div class="medal-highlight__rank">${_T('res_sn_rank')}</div>
        </div>
        <div class="medal-highlight__stats">
          <div class="medal-highlight__stat"><div class="medal-highlight__stat-val">3</div><div class="medal-highlight__stat-lbl">🥇</div></div>
          <div class="medal-highlight__stat"><div class="medal-highlight__stat-val">2</div><div class="medal-highlight__stat-lbl">🥈</div></div>
          <div class="medal-highlight__stat"><div class="medal-highlight__stat-val">3</div><div class="medal-highlight__stat-lbl">🥉</div></div>
        </div>
      </div>
      <div class="section-header" style="margin-bottom:12px;">
        <h2 class="section-title">${_T('res_medals_title')}</h2>
      </div>
      ${C.medalTable(DATA.medals)}`;

    return `
    ${C.pageHeader({ title: _T('res_title'), subtitle: `<span class="live-dot"></span> ${_T('res_sub')}` })}
    <div class="container">
      <div class="tab-switcher">
        <button class="tab-btn tab-btn--live ${activeTab === 'live' ? 'active' : ''}" data-tab="live">
          ${activeTab === 'live' ? '<span class="live-dot live-dot--white"></span>' : ''} ${_T('res_tab_live')} (${liveEvts.length})
        </button>
        <button class="tab-btn tab-btn--medals ${activeTab === 'medals' ? 'active' : ''}" data-tab="medals">
          ${_T('res_tab_medals')}
        </button>
      </div>
      <div id="tabContent" class="fade-in">
        ${activeTab === 'live' ? liveCont : medalCont}
      </div>
    </div>`;
  },

  /* ════════════════════════════════════════════════════════
     👤  ATHLETES
  ════════════════════════════════════════════════════════ */
  athletes(params = {}) {
    const search    = (params.q   || '').toLowerCase();
    const selSport  = params.sport || 'Tous';
    const snOnly    = params.sn === 'true';
    const sportList = ['Tous', ...new Set(DATA.athletes.map(a => a.sport))];

    const filtered = DATA.athletes.filter(a => {
      const qOk  = !search || a.name.toLowerCase().includes(search) || a.country.toLowerCase().includes(search);
      const sOk  = selSport === 'Tous' || a.sport === selSport;
      const snOk = !snOnly || a.sn;
      return qOk && sOk && snOk;
    });

    const goldCount = DATA.athletes.filter(a => a.medal === 'gold').length;
    const snCount   = DATA.athletes.filter(a => a.sn).length;
    const fc = filtered.length;
    const foundLabel = `${fc} ${fc !== 1 ? _T('ath_found_pl') : _T('ath_found')}`;

    return `
    ${C.pageHeader({ title: _T('ath_title'), subtitle: `${DATA.athletes.length} · ${goldCount} 🥇 · ${snCount} 🇸🇳` })}
    <div class="container">
      <div class="filter-panel">
        <div style="position:relative;margin-bottom:12px;">
          <span style="position:absolute;left:12px;top:50%;transform:translateY(-50%);font-size:16px;">🔍</span>
          <input type="text" id="athleteSearch" placeholder="${_T('ath_search_ph')}"
            value="${params.q || ''}"
            style="width:100%;border:1px solid var(--border);border-radius:var(--radius-md);padding:10px 12px 10px 38px;font-size:13px;background:var(--bg);outline:none;font-family:var(--font);" />
        </div>
        <select class="filter-select" id="athleteSport" style="margin-bottom:12px;">
          ${sportList.map(s => `<option value="${s}" ${s === selSport ? 'selected' : ''}>${s === 'Tous' ? _T('f_all') : _tSport(s)}</option>`).join('')}
        </select>
        <button id="snToggle"
          style="width:100%;padding:10px;border-radius:var(--radius-md);font-size:13px;font-weight:700;cursor:pointer;transition:var(--transition);font-family:var(--font);border:1px solid ${snOnly ? 'var(--primary)' : 'var(--border)'};background:${snOnly ? 'var(--primary)' : 'var(--bg)'};color:${snOnly ? 'white' : 'var(--text-secondary)'};">
          ${snOnly ? _T('ath_sn_active') : _T('ath_sn_btn')}
        </button>
      </div>
      <p style="font-size:11px;color:var(--text-muted);font-weight:600;margin-bottom:14px;">${foundLabel}</p>
      ${filtered.length === 0
        ? `<div class="empty-state"><div class="empty-state__icon">🏅</div><div class="empty-state__title">${_T('ath_none')}</div></div>`
        : `<div class="athlete-grid">${filtered.map(a => C.athleteCard(a)).join('')}</div>`
      }
    </div>`;
  },

  /* ════════════════════════════════════════════════════════
     👤  ATHLETE PROFILE
  ════════════════════════════════════════════════════════ */
  athleteProfile(id) {
    const a = DATA.athletes.find(x => x.id === id);
    if (!a) return `<div class="container" style="padding:48px 0;text-align:center;">
      <div style="font-size:48px;">😕</div>
      <p style="margin-top:12px;font-weight:700;">${_T('ath_none')}</p>
      <a href="#athletes" style="color:var(--primary);font-weight:700;">← ${_T('nav_athletes')}</a>
    </div>`;

    const related = DATA.athletes.filter(x => x.sport === a.sport && x.id !== a.id).slice(0, 3);
    const medalBannerCfg = {
      gold:   { txt: _T('medal_gold'),   bg:'#FEF9C3', border:'#FDE68A', color:'#854D0E' },
      silver: { txt: _T('medal_silver'), bg:'#F3F4F6', border:'#D1D5DB', color:'#4B5563' },
      bronze: { txt: _T('medal_bronze'), bg:'#FFF7ED', border:'#FED7AA', color:'#C2410C' },
    };

    const medalBanner = a.medal ? (() => {
      const cfg = medalBannerCfg[a.medal];
      return `<div style="display:flex;align-items:center;gap:12px;padding:14px;border-radius:var(--radius-lg);border:1px solid ${cfg.border};background:${cfg.bg};margin-bottom:16px;">
        <span style="font-size:34px;">${C.medalIcon(a.medal)}</span>
        <div>
          <div style="font-weight:800;color:${cfg.color};">${cfg.txt}</div>
          <div style="font-size:11px;color:var(--text-muted);">JOJ Dakar 2026</div>
        </div>
      </div>`;
    })() : '';

    const medalLabel = a.medal
      ? C.medalIcon(a.medal) + ' ' + {gold:_T('medal_gold'),silver:_T('medal_silver'),bronze:_T('medal_bronze')}[a.medal]
      : '—';

    const relatedHtml = related.length ? `
      <div class="section">
        <div class="section-header">
          <h2 class="section-title">${a.sportIcon} ${_T('ath_related')} ${_tSport(a.sport)}</h2>
        </div>
        <div class="athlete-grid">${related.map(r => C.athleteCard(r)).join('')}</div>
      </div>` : '';

    return `
    ${C.pageHeader({ title: a.name, subtitle: `${a.flag} ${a.country} · ${a.sportIcon} ${_tSport(a.sport)}`, back: true })}
    <div class="profile-hero">
      <img src="${a.photo}" alt="${a.name}" />
      <div class="profile-hero__overlay"></div>
      ${a.medal ? `<div class="profile-hero__medal">${C.medalIcon(a.medal)}</div>` : ''}
      <div class="profile-hero__info">
        <div class="profile-hero__badges">
          <span class="profile-hero__flag">${a.flag}</span>
          <span class="profile-hero__country">${a.country}</span>
          ${a.sn ? '<span class="profile-hero__sn">Sénégal</span>' : ''}
        </div>
        <div class="profile-hero__name">${a.name}</div>
        <div class="profile-hero__sport">${a.sportIcon} ${_tSport(a.sport)} · ${a.age} ${_T('ath_age_unit')}</div>
      </div>
    </div>
    <div class="container" style="padding-top:20px;max-width:640px;">
      ${medalBanner}
      <div class="card" style="padding:16px;margin-bottom:16px;">
        <h3 style="font-size:13px;font-weight:800;margin-bottom:14px;">${_T('ath_stats')}</h3>
        <div class="stats-grid">
          <div class="stat-box"><div class="stat-box__val">${a.stats.events}</div><div class="stat-box__label">${_T('ath_events')}</div></div>
          <div class="stat-box"><div class="stat-box__val">${a.stats.wins}</div><div class="stat-box__label">${_T('ath_wins')}</div></div>
          <div class="stat-box"><div class="stat-box__val stat-box__val--sm">${a.stats.pb}</div><div class="stat-box__label">${_T('ath_pb')}</div></div>
        </div>
      </div>
      <div class="card" style="padding:16px;margin-bottom:16px;">
        <h3 style="font-size:13px;font-weight:800;margin-bottom:10px;">${_T('ath_bio')}</h3>
        <p style="font-size:13px;color:var(--text-secondary);line-height:1.7;">${a.bio}</p>
      </div>
      <div class="card" style="padding:16px;margin-bottom:20px;">
        <h3 style="font-size:13px;font-weight:800;margin-bottom:10px;">${_T('ath_info')}</h3>
        <div class="info-row"><span class="info-row__label">${_T('ath_country')}</span><span class="info-row__val">${a.flag} ${a.country}</span></div>
        <div class="info-row"><span class="info-row__label">${_T('ath_sport_lbl')}</span><span class="info-row__val">${a.sportIcon} ${_tSport(a.sport)}</span></div>
        <div class="info-row"><span class="info-row__label">${_T('ath_age_lbl')}</span><span class="info-row__val">${a.age} ${_T('ath_age_unit')}</span></div>
        <div class="info-row"><span class="info-row__label">${_T('ath_medal_lbl')}</span><span class="info-row__val">${medalLabel}</span></div>
      </div>
      ${relatedHtml}
    </div>`;
  },

  /* ════════════════════════════════════════════════════════
     🗺️  MAP
  ════════════════════════════════════════════════════════ */
  map(params = {}) {
    const activeLoc = params.loc || 'Dakar';
    const locations = ['Dakar', 'Diamniadio', 'Saly'];
    const locInfo = {
      Dakar:      { emoji:'🌊', desc:'Capitale et principal hub des Jeux — la plupart des événements se déroulent ici.', descEN:'Capital and main hub of the Games — most events take place here.', descWO:'Dëkk bopp ak xarala yu Jëkkëru-yëng-yëng — waxtaan yi dëkk fi.', bg:'#FEF3C7', color:'#92400E' },
      Diamniadio: { emoji:'🏙️', desc:'Nouvelle ville à 30km de Dakar, dotée de sites olympiques flambant neufs.', descEN:'New city 30km from Dakar, with brand-new Olympic venues.', descWO:'Dëkk bu bees bu nekk 30km ak Dakar, am waar olimpik yu bees.', bg:'var(--primary-bg)', color:'var(--primary-dark)' },
      Saly:       { emoji:'🏖️', desc:'Station balnéaire de la Petite Côte accueillant le cyclisme et le triathlon.', descEN:'Seaside resort on the Petite Côte hosting cycling and triathlon.', descWO:'Waar suuf-rëdd ci Petite Côte, dëkkee cyclisme ak triathlon.', bg:'#DBEAFE', color:'#1E40AF' },
    };
    const tabCls = (l) => activeLoc === l
      ? 'background:var(--primary);color:white;box-shadow:var(--shadow-sm);'
      : 'color:var(--text-muted);';
    const venues    = DATA.venues.filter(v => v.location === activeLoc);
    const info      = locInfo[activeLoc];
    const transport = DATA.transport[activeLoc];
    const markerPos = [ {top:'20%',left:'12%'}, {top:'45%',left:'35%'}, {top:'65%',left:'58%'}, {top:'30%',left:'70%'} ];

    const locDesc = _lang === 'EN' ? info.descEN : (_lang === 'WO' ? info.descWO : info.desc);
    const vCount = venues.length;

    return `
    ${C.pageHeader({ title: _T('map_title'), subtitle: `${DATA.venues.length} ${_T('map_sub')}` })}
    <div class="container">
      <div style="display:flex;background:var(--white);border:1px solid var(--border-light);border-radius:var(--radius-lg);box-shadow:var(--shadow-sm);padding:4px;margin-bottom:20px;margin-top:12px;gap:4px;">
        ${locations.map(l => `
        <button style="flex:1;display:flex;align-items:center;justify-content:center;gap:5px;padding:10px 6px;border-radius:var(--radius-md);font-size:12px;font-weight:700;transition:var(--transition);cursor:pointer;border:none;font-family:var(--font);${tabCls(l)}" data-maploc="${l}">
          ${locInfo[l].emoji} ${l}
        </button>`).join('')}
      </div>

      <div class="map-visual" style="margin-bottom:16px;">
        ${venues.slice(0, 4).map((v, i) => {
          const pos = markerPos[i] || { top:`${20+i*20}%`, left:`${15+i*25}%` };
          return `<div class="map-visual__marker" style="top:${pos.top};left:${pos.left};">
            <div class="map-visual__pin"><span>${i+1}</span></div>
            <div class="map-visual__pin-label">${v.name}</div>
          </div>`;
        }).join('')}
        <div class="map-visual__info">${info.emoji} ${activeLoc} · ${vCount} ${vCount > 1 ? _T('map_sites') : _T('map_site')}</div>
      </div>

      <div style="border-radius:var(--radius-lg);padding:14px 16px;background:${info.bg};margin-bottom:20px;font-size:13px;font-weight:600;color:${info.color};">
        ${info.emoji} ${locDesc}
      </div>

      <div class="section-header" style="margin-bottom:12px;">
        <h2 class="section-title">🏟️ ${_T('map_sites_at')} ${activeLoc} (${vCount})</h2>
      </div>
      <div class="venues-grid" style="margin-bottom:24px;">
        ${venues.map(v => C.venueCard(v)).join('')}
      </div>

      <div class="card" style="padding:16px;margin-bottom:32px;">
        <h3 style="font-size:13px;font-weight:800;margin-bottom:12px;">${_T('map_how')}</h3>
        <div class="transport-list">
          ${transport.map(t => `<div class="transport-item">${t}</div>`).join('')}
        </div>
      </div>
    </div>`;
  },

  /* ════════════════════════════════════════════════════════
     📸  FAN ZONE
  ════════════════════════════════════════════════════════ */
  fanzone(params = {}) {
    const selSport  = params.sport || 'Tous';
    const sportList = ['Tous', ...new Set(DATA.posts.map(p => p.sport))];
    const filtered  = selSport === 'Tous' ? DATA.posts : DATA.posts.filter(p => p.sport === selSport);
    const totalLikes = DATA.posts.reduce((s, p) => s + p.likes, 0);
    const subtitle = `${DATA.posts.length} ${_T('fan_posts')} · ${C.formatNum(totalLikes)} ${_T('fan_likes')}`;

    return `
    ${C.pageHeader({ title: _T('fan_title'), subtitle })}
    <div class="container" style="max-width:640px;">
      <div style="display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;margin-top:12px;margin-bottom:16px;padding-bottom:4px;">
        ${sportList.map(s => `
        <button style="flex-shrink:0;padding:6px 12px;border-radius:var(--radius-full);font-size:11px;font-weight:700;cursor:pointer;transition:var(--transition);font-family:var(--font);border:1px solid ${s===selSport?'var(--pink)':'var(--border)'};background:${s===selSport?'var(--pink)':'var(--white)'};color:${s===selSport?'white':'var(--text-secondary)'};"
          data-fanfilter="${s}">${s === 'Tous' ? _T('f_all') : s}</button>`).join('')}
      </div>
      <div class="card" style="padding:14px;margin-bottom:16px;">
        <p style="font-size:10px;font-weight:800;text-transform:uppercase;letter-spacing:.06em;color:var(--text-muted);margin-bottom:8px;">${_T('fan_trending')}</p>
        <div class="trending-tags">
          ${['#Dakar2026','#JOJDakar','#SénégalChampion','#AfriqueOlympique','#FatouNdiaye'].map(t => `<span class="trending-tag">${t}</span>`).join('')}
        </div>
      </div>
      <div style="display:flex;flex-direction:column;gap:14px;margin-bottom:32px;">
        ${filtered.map(p => C.postCard(p)).join('')}
      </div>
    </div>
    <button class="fab" id="shareFab">📷</button>
    <div class="modal-overlay" id="shareModal">
      <div class="modal" onclick="event.stopPropagation()">
        <h3 class="modal__title">${_T('fan_share_title')}</h3>
        <p class="modal__sub">${_T('fan_share_sub')}</p>
        <textarea class="modal-textarea" placeholder="${_T('fan_placeholder')}"></textarea>
        <div class="modal-actions">
          <button class="modal-action-btn">🖼️ Photo</button>
          <button class="modal-action-btn">🏷️ Sport</button>
        </div>
        <button class="modal-submit" id="modalSubmit">${_T('fan_publish')}</button>
        <button class="modal-cancel" id="modalCancel">${_T('fan_cancel')}</button>
      </div>
    </div>`;
  },

  /* ════════════════════════════════════════════════════════
     💬  ASSISTANT
  ════════════════════════════════════════════════════════ */
  assistant() {
    const suggestions = DATA.qa.map(q => `
      <button class="chat-suggestion" data-qa="${encodeURIComponent(q.q)}">
        <span class="chat-suggestion__icon">${q.icon}</span>
        <span>${q.q}</span>
      </button>`).join('');

    const greeting = (_T('ast_greeting') || '').replace(/\n/g, '<br>');

    return `
    ${C.pageHeader({ title: _T('ast_title'), subtitle: `<span class="live-dot live-dot--green"></span> ${_T('ast_sub')}` })}

    <div class="container" style="max-width:680px;padding-bottom:140px;">
      <div style="display:flex;justify-content:center;margin:14px 0 4px;">
        <div style="display:flex;background:var(--bg);border:1px solid var(--border);border-radius:var(--radius-md);padding:3px;gap:2px;" id="chatLangSwitch">
          ${['FR','EN','WO'].map(l => `<button style="padding:5px 16px;border-radius:8px;font-size:11px;font-weight:800;cursor:pointer;border:none;font-family:var(--font);transition:var(--transition);background:${l===_lang?'var(--primary)':'transparent'};color:${l===_lang?'white':'var(--text-muted)'};" data-chatlang="${l}">${l}</button>`).join('')}
        </div>
      </div>
      <div style="margin:16px 0 8px;">
        <p style="font-size:10px;font-weight:800;text-transform:uppercase;letter-spacing:.08em;color:var(--text-muted);text-align:center;margin-bottom:12px;">${_T('ast_suggestions')}</p>
        <div class="chat-suggestions">${suggestions}</div>
      </div>
      <div class="chat-messages" id="chatMessages">
        <div class="chat-msg chat-msg--bot fade-in">
          <div class="chat-msg__avatar">🤖</div>
          <div class="chat-msg__bubble">${greeting}</div>
        </div>
      </div>
    </div>

    <div class="chat-input-bar" id="chatInputBar">
      <div class="chat-quick-chips">
        ${DATA.qa.slice(0, 4).map(q => `<button class="chat-chip" data-qa="${encodeURIComponent(q.q)}">${q.icon} ${q.q}</button>`).join('')}
      </div>
      <div class="chat-input-row">
        <input type="text" class="chat-input" id="chatInput" placeholder="${_T('ast_placeholder')}" />
        <button class="chat-send-btn" id="chatSend" disabled>↑</button>
      </div>
    </div>`;
  },
};
