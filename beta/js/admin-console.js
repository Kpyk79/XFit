/* ============================================================
   XFit — «Командний центр» адміністратора.
   Відкривається після входу в адмін-режим поверх сайту:
   Огляд · Клієнти · Заявки · Сайт · Оголошення · Налаштування,
   швидкий пошук Ctrl+K (або «/»), бічна панель на ПК / лист знизу на телефоні.
   Дані: window.XFitAdmin (js/admin.js) і window.XFitMembers (js/admin-members.js).
   ============================================================ */
(function () {
  const A = () => window.XFitAdmin || {};
  const M = () => window.XFitMembers;
  const C = () => window.XFitCard;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const desktop = () => matchMedia('(min-width: 861px)').matches;
  const store = {
    get: (k) => { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
    set: (k, v) => { try { sessionStorage.setItem(k, v); } catch (e) { /* ignore */ } },
  };

  const IC = {
    home: '<path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1z"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3.5 7l8.5 6 8.5-6"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    mega: '<path d="M3 11v2a2 2 0 0 0 2 2h1l4 4V5L6 9H5a2 2 0 0 0-2 2z"/><path d="M15 8a5 5 0 0 1 0 8M18 5a9 9 0 0 1 0 14"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',
    more: '<circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    scan: '<path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M8 9v6M11 9v6M13.5 9v6M16 9v6"/>',
    card: '<rect x="2.5" y="5" width="19" height="14" rx="3"/><path d="M2.5 9.5h19M6 15h4"/>',
    bolt: '<path d="M13 3L5 14h6l-1 7 8-11h-6z"/>',
    phone: '<path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    edit: '<path d="M4 20h4l10.5-10.5a2.1 2.1 0 0 0-4-4L4 16v4z"/><path d="M13.5 6.5l4 4"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
    trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    out: '<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 16l-4-4 4-4M6 12h10"/>',
    site: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 9h18M7 6.5h.01M10 6.5h.01"/>',
    grid: '<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
    share: '<path d="M12 3v12M8 7l4-4 4 4M6 11H5v10h14V11h-1"/>',
    msg: '<path d="M4 5h16v11H8l-4 4z"/>',
    img: '<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-8 9"/>',
  };
  const ic = (n) => `<svg class="xi" viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>`;
  const LOGO = '<svg class="xc-logo" viewBox="314 60 792 435" role="img" aria-label="XFit"><use href="#xfMark" fill="#39ff6a"/><use href="#xfWord" fill="#f2f5f2"/></svg>';
  const COLORS = ['linear-gradient(140deg,#9ef0b4,#39ff6a)', 'linear-gradient(140deg,#c9d2ff,#7a8cff)', 'linear-gradient(140deg,#ffd9a0,#ffb020)', 'linear-gradient(140deg,#ffc2d1,#ff6b9a)', 'linear-gradient(140deg,#b8f1ff,#3ec8ff)'];
  const hash = (s) => [...String(s)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
  const initials = (n) => String(n || '?').trim().split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase();
  const avatar = (key, name) => `<div class="xc-av" style="background:${COLORS[hash(key) % COLORS.length]}">${esc(initials(name))}</div>`;
  function plural(n, f) {
    const a = Math.abs(n) % 100, b = a % 10;
    if (a > 10 && a < 20) return f[2];
    if (b > 1 && b < 5) return f[1];
    if (b === 1) return f[0];
    return f[2];
  }
  const fmtD = (iso) => (iso ? new Date(iso.slice(0, 10) + 'T12:00:00').toLocaleDateString('uk-UA', { day: 'numeric', month: 'short', year: iso.slice(0, 4) === String(new Date().getFullYear()) ? undefined : 'numeric' }) : '—');
  function ago(iso) {
    const min = Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 6e4));
    if (min < 2) return 'щойно';
    if (min < 60) return min + ' хв';
    const h = Math.round(min / 60);
    if (h < 24) return h + ' год';
    const d = Math.round(h / 24);
    return d < 30 ? d + ' дн' : fmtD(iso);
  }

  // «5 хв тому», «щойно» або дата («29 жовт.») — без «тому» після дати
  const agoText = (iso) => { const r = ago(iso); return /^\d+ (хв|год|дн)$/.test(r) ? r + ' тому' : r; };

  /* ---------- Стан ---------- */
  let built = false;
  let current = store.get('xc_section') || 'overview';
  let loaded = false;
  let loadError = '';
  let leads = [];
  let leadsError = '';
  const filter = { clients: 'all' };
  const query = { clients: '' };
  const pendingLeadDeletes = new Map();
  const HANDLED_KEY = 'xfit_leads_handled_v1';
  const localHandled = () => { try { return new Set(JSON.parse(localStorage.getItem(HANDLED_KEY) || '[]')); } catch (e) { return new Set(); } };
  /* ---------- Роль адміністратора і зал ----------
     owner — бачить усе й перемикає «Усі / Подільськ / Балта»; gym — лише свій зал; none — без доступу. */
  let role = { role: 'owner', gym: null, email: '' };
  let scope = 'all';
  const GYM_LIST = [['podilsk', 'Подільськ'], ['balta', 'Балта']];
  // Instagram-стрічка (Behold) на сторінці залу: site_settings '<зал>:behold_feed'
  const INSTA_DEFAULT = { podilsk: 'M7bGSF2KmUeXIosYqRnm', balta: '' };
  const insta = {};
  const beholdId = (raw) => {
    const v = String(raw || '').trim();
    const m = v.match(/feed-id=["']?([A-Za-z0-9_-]{6,})/) || v.match(/behold\.so\/([A-Za-z0-9_-]{6,})/) || v.match(/^([A-Za-z0-9_-]{6,})$/);
    return m ? m[1] : '';
  };
  async function loadInsta(g) {
    const { sb, isRemote } = A();
    let v = INSTA_DEFAULT[g] || '';
    if (isRemote) {
      const { data, error } = await sb.from('site_settings').select('key,value').eq('key', g + ':behold_feed');
      if (!error && data && data[0]) v = beholdId(data[0].value);
    }
    insta[g] = v;
  }
  const nameOf = (slug) => (GYM_LIST.find((g) => g[0] === slug) || [, ''])[1];
  const slugOf = (name) => (GYM_LIST.find((g) => g[1] === name || g[0] === name) || [''])[0];
  const isOwner = () => role.role === 'owner';
  const inScope = (gymName) => scope === 'all' || gymName === nameOf(scope);
  async function loadRole() {
    const { sb, isRemote } = A();
    if (!isRemote) { role = { role: 'owner', gym: null, email: '' }; }
    else {
      const { data, error } = await sb.rpc('my_admin_role');
      // база ще без ролей (до supabase-update-gyms.sql) — як раніше, повний доступ
      role = error || !data ? { role: 'owner', gym: null, email: '' } : data;
    }
    scope = role.role === 'gym' ? role.gym : (['all', 'podilsk', 'balta'].includes(store.get('xc_gym')) ? store.get('xc_gym') : 'all');
  }
  function setScope(next) {
    if (!isOwner() || !['all', 'podilsk', 'balta'].includes(next)) return;
    scope = next;
    store.set('xc_gym', next);
    renderScope(); renderNav(); render();
  }
  function renderScope() {
    if (!built) return;
    const html = isOwner()
      ? `<div class="xc-scope" role="radiogroup" aria-label="Зал">${[['all', 'Усі'], ...GYM_LIST].map(([k, t]) => `<button type="button" role="radio" aria-checked="${scope === k}" data-scope="${k}">${t}</button>`).join('')}</div>`
      : role.role === 'gym' ? `<div class="xc-scope xc-scope--fixed">${ic('home')}XFit ${esc(nameOf(role.gym))}</div>` : '';
    $('#xcScopeSide').innerHTML = html;
    $('#xcScopeTop').innerHTML = html;
  }
  const allMembers = () => (M() ? M().list() : []);
  const members = () => allMembers().filter((m) => inScope(m.gym));
  const stateOf = (m) => C().stateOf(m);
  const isHandled = (l) => !!l.handled_at || localHandled().has(l.id);
  const visibleLeads = () => leads.filter((l) => !pendingLeadDeletes.has(l.id) && (!l.gym || inScope(l.gym)));

  const SECTIONS = [['overview', 'Огляд', 'home'], ['clients', 'Клієнти', 'users', 'pending'], ['leads', 'Заявки', 'mail', 'newLeads'], ['site', 'Сайт', 'globe'], ['news', 'Оголошення', 'mega'], ['prefs', 'Налаштування', 'gear']];
  const counts = () => {
    const ms = members();
    return {
      newLeads: visibleLeads().filter((l) => !isHandled(l)).length,
      pending: ms.filter((m) => stateOf(m).state === 'pending').length,
      active: ms.filter((m) => ['active', 'soon'].includes(stateOf(m).state)).length,
      soon: ms.filter((m) => stateOf(m).state === 'soon').length,
    };
  };

  /* ---------- Розмітка ---------- */
  function build() {
    if (built) return;
    built = true;
    document.body.insertAdjacentHTML('beforeend', `
      <div class="xc" id="xc" hidden>
        <aside class="xc-side" aria-label="Розділи адмінки">
          <div class="xc-brand">${LOGO}<span>ADMIN</span></div>
          <div id="xcScopeSide"></div>
          <nav id="xcSideNav"></nav>
          <div class="xc-side-foot">
            <button type="button" class="xc-btn xc-btn--sm xc-btn--ghost" data-act="search">${ic('search')}Пошук<span class="xc-kbd" style="margin-left:auto">Ctrl K</span></button>
            <button type="button" class="xc-btn xc-btn--sm xc-btn--ghost" data-act="toSite">${ic('site')}Перейти на сайт</button>
            <button type="button" class="xc-btn xc-btn--sm xc-btn--ghost xc-mut" data-act="logout">${ic('out')}Вийти</button>
          </div>
        </aside>
        <main class="xc-main" id="xcMain">
          <div class="xc-mtop">${LOGO}
            <div id="xcScopeTop"></div>
            <button type="button" class="xc-btn xc-btn--sm xc-btn--icon" data-act="search" aria-label="Пошук">${ic('search')}</button>
            <button type="button" class="xc-btn xc-btn--sm" data-act="toSite" aria-label="Перейти на сайт">${ic('site')}Сайт</button>
          </div>
          <div class="xc-page"><div id="xcView"></div></div>
        </main>
      </div>
      <nav class="xc-tabbar xc-layer" id="xcTabbar" aria-label="Розділи" hidden></nav>
      <div class="xc-scrim xc-layer" id="xcScrim" hidden></div>
      <section class="xc-drawer xc-layer" id="xcDrawer" hidden role="dialog" aria-modal="true" aria-labelledby="xcDTitle">
        <div class="xc-dh"><div class="xc-handle" id="xcHandle"><span></span></div><div style="flex:1;min-width:0" id="xcDHead"></div><button type="button" class="xc-btn xc-btn--sm xc-btn--icon" data-act="close" aria-label="Закрити">${ic('close')}</button></div>
        <div class="xc-db" id="xcDBody"></div>
        <div class="xc-df" id="xcDFoot"></div>
      </section>
      <section class="xc-pal xc-layer" id="xcPal" hidden role="dialog" aria-modal="true" aria-label="Пошук">
        <label class="xc-search">${ic('search')}<input id="xcPalInput" type="search" placeholder="Знайти клієнта, заявку або дію…" autocomplete="off" enterkeyhint="go"><span class="xc-kbd">Esc</span></label>
        <div class="xc-res" id="xcPalRes"></div>
        <div class="xc-pal-foot"><span><span class="xc-kbd">↑↓</span> вибір</span><span><span class="xc-kbd">↵</span> відкрити</span><span style="margin-left:auto">Ctrl K — з будь-якого місця</span></div>
      </section>
      <div class="xc-fab xc-layer" id="xcFab" hidden></div>
      <div class="xc-toasts xc-layer" id="xcToasts" aria-live="polite"></div>`);
    bindGlobal();
  }

  /* ---------- Відкрити / закрити ---------- */
  const root = () => $('#xc');
  let opened = false;
  const isOpen = () => built && opened;
  function open(section) {
    build();
    if (section) current = section;
    const r = root();
    opened = true;
    r.hidden = false;
    $('#xcTabbar').hidden = false;
    document.documentElement.classList.add('no-scroll');
    document.body.classList.add('xc-open');
    requestAnimationFrame(() => r.classList.add('is-on'));
    store.set('xc_closed', '');
    renderFab();
    go(current, !loaded);
    if (!loaded) loadAll();
    else refreshLeads();
  }
  function close() {
    if (!built) return;
    closePal(); closeDrawer();
    opened = false;
    const r = root();
    r.classList.remove('is-on');
    $('#xcTabbar').hidden = true;
    document.body.classList.remove('xc-open');
    document.documentElement.classList.remove('no-scroll');
    setTimeout(() => { if (!opened) r.hidden = true; }, 300);
    store.set('xc_closed', '1');
    renderFab();
  }

  /* ---------- Дані ---------- */
  let loadingP = null;
  function loadAll() { if (!loadingP) loadingP = doLoad().finally(() => { loadingP = null; }); return loadingP; }
  async function doLoad() {
    loadError = '';
    try {
      await M().loadLibs();
      await loadRole();
      renderScope();
      await Promise.all([M().load(), loadLeads(), M().loadPlans()]);
      await buildRefs();
      loaded = true;
    } catch (err) {
      loadError = err.message || 'Не вдалося завантажити дані';
    }
    renderNav();
    render();
  }
  /* ---------- Залучення: джерела реєстрацій і запрошення друзів ---------- */
  // Код запрошення клієнта = перші 10 знаків SHA-256 від секретного коду його карти (як у js/card.js)
  let refOwner = {};
  async function buildRefs() {
    refOwner = {};
    if (!window.crypto || !crypto.subtle) return;
    await Promise.all(allMembers().filter((m) => m.token).map(async (m) => {
      const h = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(m.token));
      refOwner[[...new Uint8Array(h)].map((b) => b.toString(16).padStart(2, '0')).join('').slice(0, 10)] = m;
    }));
  }
  const SOURCES = { poster: 'QR на рецепції', friend: 'Запросив друг', site: 'Сайт', lead: 'Після заявки', app: 'Додаток', direct: 'Посилання', admin: 'Видав адміністратор' };
  const sourceOf = (m) => (m.referred_by ? 'friend' : m.source || (m.status === 'pending' || m.desired_plan ? 'site' : 'admin'));
  const inviter = (m) => (m.referred_by && refOwner[m.referred_by]) || null;
  const hasCol = (k) => members().some((m) => k in m);
  function growthPanel() {
    const ms = members();
    const week = Date.now() - 7 * DAY;
    const fresh = ms.filter((m) => m.created_at && new Date(m.created_at).getTime() > week).length;
    const by = {};
    ms.forEach((m) => { const k = sourceOf(m); by[k] = (by[k] || 0) + 1; });
    const max = Math.max(1, ...Object.values(by));
    const bars = Object.entries(by).sort((a, b) => b[1] - a[1]).map(([k, n]) => `<div class="xc-src"><span>${esc(SOURCES[k] || k)}</span><i style="--w:${Math.round((n / max) * 100)}%"></i><b class="xc-num">${n}</b></div>`).join('');
    const counts2 = {};
    ms.forEach((m) => { const o = inviter(m); if (o) counts2[o.id] = (counts2[o.id] || 0) + 1; });
    const top = Object.entries(counts2).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([id, n]) => { const o = M().get(id); return o ? `<div class="xc-row xc-row--m" data-member="${esc(o.id)}" role="button" tabindex="0">${avatar(o.id, o.full_name)}<div class="t"><div class="n">${esc(o.full_name)}</div><div class="s">друзів за запрошенням: ${n}</div></div></div>` : ''; }).join('');
    const tracked = hasCol('source');
    return `<section class="xc-panel" style="margin-top:14px"><div class="xc-ph"><h2>Залучення в додаток</h2><button type="button" class="xc-link" data-act="growHelp">Як залучати? →</button></div>
      <div class="xc-grow">
        <div><div class="xc-mut" style="font-size:12.5px">Карт у додатку</div><div class="xc-big xc-num">${ms.length}</div><div class="xc-g">${fresh ? '+' + fresh + ' за 7 днів' : 'за тиждень нових немає'}</div></div>
        <div class="xc-srcs">${bars || '<div class="xc-empty">Ще немає клієнтів</div>'}${tracked ? '' : '<p class="xc-mut" style="font-size:12px;margin:6px 0 0">Джерела стануть точнішими після supabase-update-growth.sql.</p>'}</div>
        <div>${top ? '<div class="xc-mut" style="font-size:12.5px;margin-bottom:4px">Найбільше запросили</div><div class="xc-list">' + top + '</div>' : '<p class="xc-mut" style="font-size:13px;margin:0">Коли клієнти почнуть запрошувати друзів кнопкою «Запросити друга» у своїй карті, тут зʼявляться лідери.</p>'}</div>
      </div>
      <div class="xc-quick" style="margin-top:14px"><a class="xc-btn xc-btn--sm xc-btn--pri" href="poster.html" target="_blank" rel="noopener">${ic('scan')}Плакат з QR для рецепції ↗</a><button type="button" class="xc-btn xc-btn--sm" data-act="check">${ic('card')}Видати карту клієнту з пластиком</button></div></section>`;
  }
  function growHelp() {
    openDrawer('<div class="xc-title" id="xcDTitle">Як залучити клієнтів у додаток</div><div class="xc-mut" style="font-size:13px">Сценарій для рецепції</div>', `
      <ol class="xc-steps">
        <li><b>Плакат з QR на рецепції й у роздягальні.</b> Новенькі реєструються самі за хвилину, поки чекають тренера. <a class="xc-link" href="poster.html" target="_blank" rel="noopener">Відкрити плакат ↗</a></li>
        <li><b>Клієнт з пластиковою картою на вході.</b> Відскануй карту → якщо клієнта ще немає в додатку, натисни «Створити клієнта з цією карткою» → «Видати в телефон» → клієнт наводить камеру на QR на твоєму екрані. Готово: його пластик тепер і в телефоні.</li>
        <li><b>Нова реєстрація на телефоні клієнта.</b> Приходить у «Клієнти» з позначкою «Нова реєстрація» → прийми оплату → «Активувати». Відкриються «Мої тренування».</li>
        <li><b>Абонемент закінчується.</b> Блок «Потребує уваги» показує, кому нагадати. Продовження — «+1 міс» в один дотик.</li>
        <li><b>Запросити друга.</b> Порадь кожному активному клієнту кнопку «Запросити друга» у його карті. Тут видно, хто скільки привів, — можна дарувати бонус (наприклад, тиждень безкоштовно).</li>
      </ol>
      <p class="xc-mut" style="font-size:13px">Таймер відкривається клієнту одразу після реєстрації — це головна причина встановити додаток ще до оплати.</p>`, '<button type="button" class="xc-btn xc-btn--pri" data-act="close">Зрозуміло</button>');
  }
  // Видати карту в телефон: великий QR на екрані адміністратора — клієнт сканує своєю камерою
  function handoff(m) {
    const url = C().cardUrl(m.token);
    let box = $('#xcQr');
    if (!box) {
      document.body.insertAdjacentHTML('beforeend', '<div class="xc-qr xc-layer" id="xcQr" role="dialog" aria-modal="true" aria-labelledby="xcQrName" hidden><div class="xc-qr__box"><div class="xc-qr__code" id="xcQrCode"></div><div class="xc-qr__name" id="xcQrName"></div><p>Клієнт наводить камеру свого телефону на код — карта відкриється й збережеться. Потім «Встановити XFit», щоб карта була на екрані.</p><button type="button" class="xc-btn xc-btn--pri" data-act="qrClose">Готово</button></div></div>');
      box = $('#xcQr');
    }
    const qr = qrcode(0, 'M');
    qr.addData(url);
    qr.make();
    $('#xcQrCode').innerHTML = qr.createSvgTag({ cellSize: 6, margin: 3, scalable: true });
    $('#xcQrName').textContent = m.full_name || '';
    box.hidden = false;
    requestAnimationFrame(() => box.classList.add('is-on'));
  }
  function closeHandoff() { const b = $('#xcQr'); if (!b) return; b.classList.remove('is-on'); setTimeout(() => { b.hidden = true; }, 250); }

  async function loadLeads() {
    const { sb, isRemote } = A();
    leadsError = '';
    if (!isRemote) { leads = []; leadsError = 'Заявки з сайту доступні, коли сайт підключено до бази даних.'; return; }
    const { data, error } = await sb.from('leads').select('*').order('created_at', { ascending: false });
    if (error) { leadsError = 'Не вдалося завантажити заявки. Перевір інтернет і спробуй ще раз.'; return; }
    leads = data || [];
  }
  let refreshing = false;
  async function refreshLeads() {
    if (refreshing || !loaded) return;
    refreshing = true;
    const before = new Set(leads.map((l) => l.id));
    const was = counts().newLeads;
    try { await loadLeads(); } catch (e) { /* ignore */ }
    refreshing = false;
    const fresh = leads.filter((l) => !before.has(l.id));
    renderNav();
    if (fresh.length) {
      if (['overview', 'leads'].includes(current) && !$('#xcDrawer').classList.contains('is-on')) {
        render();
        fresh.forEach((l) => { const r = $(`#xcView [data-lead="${CSS.escape(l.id)}"]`); if (r) r.classList.add('is-new'); });
      }
      if (counts().newLeads > was) bump('newLeads');
      toast(fresh.length === 1 ? `Нова заявка: ${fresh[0].name || 'без імені'}` : `Нових заявок: ${fresh.length}`);
    }
  }

  /* ---------- Навігація ---------- */
  function renderNav() {
    if (!built) return;
    const c = counts();
    const badge = (k) => (k && c[k] ? `<span class="xc-cnt xc-num" data-cnt="${k}">${c[k]}</span>` : '');
    $('#xcSideNav').innerHTML = SECTIONS.map(([id, t, i, k]) => `<button type="button" class="xc-nav" data-go="${id}" ${id === current ? 'aria-current="page"' : ''}>${ic(i)}${t}${badge(k)}</button>`).join('');
    const tabs = [['overview', 'Огляд', 'home'], ['clients', 'Клієнти', 'users', 'pending'], ['leads', 'Заявки', 'mail', 'newLeads'], ['site', 'Сайт', 'globe'], ['more', 'Ще', 'more']];
    $('#xcTabbar').innerHTML = tabs.map(([id, t, i, k]) => `<button type="button" class="xc-tab" data-go="${id}" ${(id === current || (id === 'more' && ['news', 'prefs'].includes(current))) ? 'aria-current="page"' : ''}>${ic(i)}${t}${badge(k)}</button>`).join('');
  }
  function bump(k) {
    requestAnimationFrame(() => $$(`[data-cnt="${k}"]`).forEach((el) => { el.classList.remove('is-bump'); void el.offsetWidth; el.classList.add('is-bump'); }));
  }
  function go(id, skeleton) {
    if (id === 'more') { openMore(); return; }
    if (!SECTIONS.some((s) => s[0] === id)) id = 'overview';
    current = id;
    store.set('xc_section', id);
    renderNav();
    const v = $('#xcView');
    if (skeleton || !loaded) {
      v.innerHTML = `<div class="xc-top"><div><div class="xc-eyebrow">&nbsp;</div><div class="xc-h1 xc-disp">${esc(SECTIONS.find((s) => s[0] === id)[1])}</div></div></div>${'<div class="xc-skel"></div>'.repeat(4)}`;
      if (loaded) setTimeout(() => { if (current === id) render(); }, 220);
    } else render();
    $('#xcMain').scrollTo({ top: 0 });
  }
  function render() {
    if (!built) return;
    const v = $('#xcView');
    if (loadError) {
      v.innerHTML = `<div class="xc-view"><div class="xc-top"><div><h1 class="xc-h1 xc-disp">Не вдалося завантажити</h1></div></div><section class="xc-panel"><p class="xc-mut" style="margin:0 0 14px">${esc(loadError)}</p><button type="button" class="xc-btn xc-btn--pri" data-act="reload">Спробувати ще раз</button></section></div>`;
      return;
    }
    if (!loaded) return;
    if (role.role === 'none') {
      v.innerHTML = `<div class="xc-view"><div class="xc-top"><div><div class="xc-eyebrow">${esc(role.email || '')}</div><h1 class="xc-h1 xc-disp">Немає доступу</h1></div></div><section class="xc-panel"><p class="xc-mut" style="margin:0 0 14px">Цьому акаунту ще не призначено зал. Попроси власника XFit відкрити «Налаштування → Адміністратори залів» і вибрати твій зал.</p><button type="button" class="xc-btn" data-act="logout">${ic('out')}Вийти</button></section></div>`;
      return;
    }
    v.innerHTML = `<div class="xc-view">${VIEWS[current]()}</div>`;
    bindView();
  }

  /* ---------- Розділи ---------- */
  const DAY = 864e5;
  const dayISO = (t) => { const d = new Date(t); return new Date(d.getTime() - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); };
  function series(fn) { const out = []; for (let i = 13; i >= 0; i--) out.push(fn(dayISO(Date.now() - i * DAY))); return out; }
  function spark(vals, col = '#39ff6a') {
    const max = Math.max(1, ...vals), min = Math.min(...vals);
    const span = Math.max(1, max - min);
    const pts = vals.map((v, i) => `${(i / (vals.length - 1)) * 120},${(30 - ((v - min) / span) * 26).toFixed(1)}`).join(' ');
    const id = 'xcg' + col.slice(1);
    return `<svg class="sp" viewBox="0 0 120 34" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${col}" stop-opacity=".25"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></linearGradient></defs><polygon points="0,34 ${pts} 120,34" fill="url(#${id})"/><polyline points="${pts}" fill="none" stroke="${col}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg>`;
  }
  const memberSub = (m) => {
    const st = stateOf(m);
    const card = m.barcode ? (C().plasticNo(m.barcode) ? ' · пластикова карта №' + esc(C().plasticNo(m.barcode)) : '') : '';
    const sent = m.created_at ? ' · подано ' + new Date(m.created_at).toLocaleString('uk-UA', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : '';
    return (st.state === 'pending' ? 'Обрав: ' + esc(m.desired_plan || 'абонемент не вказано') + sent : esc(m.plan || '—') + ' · до ' + fmtD(m.valid_to)) + card;
  };
  const pillText = (st) => (st.state === 'pending' ? 'Нова реєстрація' : st.state === 'expired' ? 'Неактивна' : st.state === 'soon' ? (st.left === 0 ? 'Останній день' : `Ще ${st.left} ${plural(st.left, ['день', 'дні', 'днів'])}`) : 'Активна');
  const pill = (m) => { const st = stateOf(m); return `<span class="xc-pill xc-st-${st.state}">${pillText(st)}</span>`; };
  const memberRow = (m) => `<div class="xc-row xc-row--m" data-member="${esc(m.id)}" role="button" tabindex="0">${avatar(m.id, m.full_name)}<div class="t"><div class="n">${esc(m.full_name || 'Без імені')}${gymTag(m.gym)}</div><div class="s">${memberSub(m)}</div></div>${pill(m)}${stateOf(m).state === 'pending' ? `<button type="button" class="xc-btn xc-btn--sm xc-btn--pri" data-activate="${esc(m.id)}">Активувати</button>` : `<button type="button" class="xc-btn xc-btn--sm" data-renew="${esc(m.id)}">+1 міс</button>`}</div>`;
  const leadRow = (l) => `<div class="xc-row${isHandled(l) ? ' is-done' : ''}" data-lead="${esc(l.id)}" role="button" tabindex="0"><div class="xc-av" style="background:${COLORS[hash(l.id) % COLORS.length]}">${esc(initials(l.name))}</div><div class="t"><div class="n">${esc(l.name || 'Без імені')}${gymTag(l.gym)} <span class="xc-mut" style="font-weight:500">· <span class="xc-num">${esc(l.phone)}</span></span></div><div class="s">${esc(l.message || '—')}</div></div><span class="when">${ago(l.created_at)}</span></div>`;
  // у режимі «Усі» біля клієнта й заявки видно зал
  const gymTag = (g) => (scope === 'all' && g ? `<span class="xc-gymtag">${esc(g)}</span>` : '');
  const top = (eyebrow, title, acts = '') => `<div class="xc-top"><div><div class="xc-eyebrow">${eyebrow}</div><h1 class="xc-h1 xc-disp">${title}</h1></div>${acts ? `<div class="xc-acts">${acts}</div>` : ''}</div>`;
  const localNote = () => (A().isRemote ? '' : '<div class="xc-note">Локальний режим: зміни зберігаються лише в цьому браузері.</div>');

  const VIEWS = {
    overview() {
      const c = counts();
      const ms = members();
      const attention = ms.filter((m) => ['pending', 'soon'].includes(stateOf(m).state))
        .sort((a, b) => (stateOf(a).state === 'pending' ? -1 : 0) - (stateOf(b).state === 'pending' ? -1 : 0) || (a.valid_to || '').localeCompare(b.valid_to || ''));
      const vl = visibleLeads();
      const todayKey = dayISO(Date.now());
      const leadsToday = vl.filter((l) => dayISO(l.created_at) === todayKey).length;
      const activeOn = (d) => ms.filter((m) => m.valid_from && m.valid_to && m.valid_from <= d && m.valid_to >= d).length;
      const activeWeek = c.active - activeOn(dayISO(Date.now() - 7 * DAY));
      const h = new Date().getHours();
      const hi = h < 5 ? 'Доброї ночі' : h < 12 ? 'Доброго ранку' : h < 18 ? 'Доброго дня' : 'Доброго вечора';
      const date = new Date().toLocaleDateString('uk-UA', { weekday: 'long', day: 'numeric', month: 'long' });
      return top(esc(date) + (scope !== 'all' ? ' · XFit ' + esc(nameOf(scope)) : ''), hi + ' 👋', `<button type="button" class="xc-search" data-act="search">${ic('search')}<span>Пошук по клієнтах і заявках</span><span class="xc-kbd">Ctrl K</span></button><button type="button" class="xc-btn xc-btn--pri" data-act="new">${ic('plus')}Новий клієнт</button>`)
        + localNote()
        + `<div class="xc-stats">
          <button type="button" class="xc-stat" data-go="leads"><div class="k">${ic('mail')}Нові заявки</div><div class="v xc-num">${c.newLeads}</div><div class="d">${leadsToday ? '+' + leadsToday + ' за сьогодні' : 'сьогодні ще немає'}</div>${spark(series((d) => vl.filter((l) => dayISO(l.created_at) === d).length))}</button>
          <button type="button" class="xc-stat" data-go="clients" data-filter="pending"><div class="k">${ic('users')}Нові реєстрації</div><div class="v xc-num">${c.pending}</div><div class="d">${c.pending ? 'чекають активації' : 'усіх активовано'}</div>${spark(series((d) => ms.filter((m) => m.created_at && dayISO(m.created_at) === d).length))}</button>
          <button type="button" class="xc-stat" data-go="clients" data-filter="active"><div class="k">${ic('card')}Активні абонементи</div><div class="v xc-num">${c.active}</div><div class="d">${activeWeek > 0 ? '+' + activeWeek + ' за тиждень' : activeWeek < 0 ? activeWeek + ' за тиждень' : 'як і тиждень тому'}</div>${spark(series(activeOn))}</button>
          <button type="button" class="xc-stat xc-stat--warn" data-go="clients" data-filter="soon"><div class="k">${ic('bolt')}Закінчуються ≤ 5 днів</div><div class="v xc-num">${c.soon}</div><div class="d">${c.soon ? 'нагадай клієнтам' : 'нікому не треба нагадувати'}</div>${spark(series((d) => ms.filter((m) => m.valid_to && m.valid_to >= d && (new Date(m.valid_to) - new Date(d)) / DAY <= 5).length), '#ffb020')}</button>
        </div>
        <div class="xc-grid2">
          <section class="xc-panel"><div class="xc-ph"><h2>Потребує уваги</h2><button type="button" class="xc-link" data-go="clients" data-filter="all">Усі клієнти →</button></div><div class="xc-list">${attention.slice(0, 6).map(memberRow).join('') || '<div class="xc-empty">Усе під контролем ✓</div>'}</div></section>
          <section class="xc-panel"><div class="xc-ph"><h2>Останні заявки</h2><button type="button" class="xc-link" data-go="leads">Усі →</button></div><div class="xc-list">${leadsError ? `<div class="xc-empty">${esc(leadsError)}</div>` : vl.filter((l) => !isHandled(l)).slice(0, 4).map(leadRow).join('') || '<div class="xc-empty">Нових заявок немає</div>'}</div></section>
        </div>` + growthPanel();
    },
    clients() {
      const f = filter.clients;
      const q = query.clients.trim().toLowerCase();
      const qd = q.replace(/\D/g, '');
      const ms = members();
      const inF = (m, k) => k === 'all' || stateOf(m).state === k || (k === 'active' && stateOf(m).state === 'soon');
      const list = ms.filter((m) => inF(m, f) && (!q || (m.full_name || '').toLowerCase().includes(q)
        || (qd.length >= 3 && ((m.phone || '').replace(/\D/g, '').includes(qd) || (m.barcode || '').includes(qd) || (m.card_number || '').includes(qd)))));
      const n = (k) => ms.filter((m) => inF(m, k)).length;
      return top(`${ms.length} ${plural(ms.length, ['клієнт', 'клієнти', 'клієнтів'])}`, 'Клієнти', `<button type="button" class="xc-btn" data-act="check">${ic('scan')}Перевірити карту</button><button type="button" class="xc-btn xc-btn--pri" data-act="new">${ic('plus')}Новий клієнт</button>`)
        + localNote()
        + `<section class="xc-panel"><label class="xc-search">${ic('search')}<input id="xcCq" type="search" placeholder="Імʼя, телефон або штрихкод" value="${esc(query.clients)}" autocomplete="off" aria-label="Пошук клієнтів"></label>
        <div class="xc-chips">${[['all', 'Усі'], ['pending', 'Нові'], ['active', 'Активні'], ['soon', 'Закінчуються'], ['expired', 'Неактивні']].map(([k, t]) => `<button type="button" class="xc-chip" data-filter="${k}" aria-pressed="${f === k}">${t} · ${n(k)}</button>`).join('')}</div>
        <div class="xc-list" style="margin-top:8px">${list.map(memberRow).join('') || `<div class="xc-empty">${ms.length ? 'Нікого не знайдено. Спробуй інше імʼя чи номер.' : 'Клієнтів ще немає. Натисни «Новий клієнт», щоб видати першу карту.'}</div>`}</div></section>`;
    },
    leads() {
      const vl = visibleLeads();
      const fresh = vl.filter((l) => !isHandled(l)).length;
      return top(leadsError ? '&nbsp;' : `${fresh} ${plural(fresh, ['нова', 'нові', 'нових'])}`, 'Заявки з сайту', `<button type="button" class="xc-btn" data-act="refresh">Оновити</button>`)
        + `<section class="xc-panel"><div class="xc-list">${leadsError ? `<div class="xc-empty">${esc(leadsError)}</div>` : vl.map(leadRow).join('') || '<div class="xc-empty">Заявок поки немає</div>'}</div></section>
        <p class="xc-mut" style="text-align:center;font-size:13px;margin-top:14px">Натисни на заявку, щоб подзвонити, позначити як оброблену або видалити.</p>`;
    },
    site() {
      const t = siteTarget();
      const tabs = isOwner() ? `<div class="xc-chips" style="margin:0 0 14px">${[...GYM_LIST, ['main', 'Головна']].map(([k, n]) => `<button type="button" class="xc-chip" data-site-target="${k}" aria-pressed="${t === k}">${k === 'main' ? 'Головна сторінка' : 'XFit ' + n}</button>`).join('')}</div>` : '';
      const tile = (sel, title, sub, icon) => `<button type="button" class="xc-tile" data-edit-section="${sel}" data-edit-page="${t}"><div class="xc-av xc-av--plain">${ic(icon)}</div><div><b>${title}</b><small>${sub}</small></div></button>`;
      const url = t === 'main' ? 'xfit.com.ua' : `xfit.com.ua/${t}.html`;
      const head = top(esc(url), t === 'main' ? 'Головна сторінка' : 'Сторінка XFit ' + esc(nameOf(t)), `<a class="xc-btn" href="${t === 'main' ? './' : t + '.html'}" target="_blank" rel="noopener">${ic('site')}Відкрити</a><button type="button" class="xc-btn xc-btn--pri" data-edit-section="#home" data-edit-page="${t}">${ic('edit')}Редагувати сторінку</button>`);
      if (t === 'main') {
        return head + localNote() + tabs + `<div class="xc-tiles">
          ${tile('#home', 'Головний екран', 'Заголовок, опис, цифри', 'home')}
          ${tile('#about', 'Про нас', 'Історія мережі', 'users')}
          ${tile('#programs', 'Програми', 'Напрями тренувань', 'bolt')}
          ${tile('#locations', 'Наші зали', 'Адреси й телефони обох залів', 'globe')}
          ${tile('#contact', 'Контакти', 'Текст біля форми заявки', 'phone')}
        </div><p class="xc-mut" style="text-align:center;font-size:13px;margin-top:14px">Тренери, галерея, ціни й розклад — на сторінках залів.</p>`;
      }
      const plans = M().planInfo(t);
      const field = (k, v) => `<span contenteditable="true" spellcheck="false" data-k="${esc(k)}">${esc(v)}</span>`;
      const cards = plans.map((p, i) => `<div class="xc-plan${i === 1 ? ' is-hot' : ''}"><div class="pn">${field(p.id + '.name', p.name)}</div><div class="pp"><b>${field(p.id + '.amount', p.amount)}</b><span>${field(p.id + '.period', p.period)}</span></div></div>`).join('');
      return head + localNote() + tabs
        + `<section class="xc-panel"><div class="xc-ph"><h2>Абонементи й ціни · ${esc(nameOf(t))}</h2></div><p class="xc-mut" style="margin:0 0 14px;font-size:13.5px">Натисни на назву, ціну чи період і зміни текст. Період («/міс», «/6 міс», «/рік») визначає, на скільки активується абонемент клієнта. Додати чи прибрати абонемент — на сторінці залу (розділ «Абонементи»).</p>
          <div class="xc-prev"><div class="xc-plans" data-plans-gym="${t}">${cards || '<div class="xc-empty">Абонементів не знайдено</div>'}</div></div>
          <div class="xc-bar" id="xcPriceBar" hidden><span class="dot"></span><span>Є незбережені зміни</span><span class="sp"><button type="button" class="xc-btn xc-btn--sm" data-act="priceCancel">Скасувати</button><button type="button" class="xc-btn xc-btn--sm xc-btn--pri" data-act="priceSave">${ic('check')}Зберегти</button></span></div></section>
        ${instaPanel(t)}
        <div class="xc-tiles">
          ${tile('#home', 'Головний екран залу', 'Заголовок і опис', 'home')}
          ${tile('#trainers', 'Тренери', 'Фото, імена, ролі', 'users')}
          ${tile('#gallery', 'Галерея', 'Фото залу', 'img')}
          ${tile('#pricing', 'Абонементи', 'Переваги кожного плану', 'card')}
          ${tile('#schedule', 'Розклад', 'Години роботи', 'bolt')}
          ${tile('#location', 'Як знайти', 'Адреса, телефон, Instagram', 'phone')}
        </div>
        <p class="xc-mut" style="text-align:center;font-size:13px;margin-top:14px">Фото й тексти редагуються прямо на сторінці залу — натисни на розділ.</p>`;
    },
    news() {
      const g = newsTarget();
      const tabs = isOwner() ? `<div class="xc-chips" style="margin:0 0 14px">${[['', 'Уся мережа (головна)'], ...GYM_LIST.map(([k, n]) => [k, 'XFit ' + n])].map(([k, n]) => `<button type="button" class="xc-chip" data-news-target="${k}" aria-pressed="${g === k}">${n}</button>`).join('')}</div>` : '';
      if (!news.loaded || news.gym !== g) { loadNews(g).then(() => { if (current === 'news') render(); }); return top('&nbsp;', 'Оголошення') + tabs + '<div class="xc-skel"></div>'.repeat(3); }
      const items = [...news.items].sort((a, b) => (b.sortOrder || 0) - (a.sortOrder || 0));
      const where = g ? 'на сторінці XFit ' + nameOf(g) : 'на головній сторінці';
      return top(news.enabled ? 'Показуються ' + esc(where) : 'Сховано з сайту', 'Оголошення', `<button type="button" class="xc-btn xc-btn--pri" data-act="addNews">${ic('plus')}Нове оголошення</button>`)
        + localNote() + tabs
        + `<section class="xc-panel" style="display:flex;align-items:center;gap:14px"><div style="flex:1"><b>Розділ «Анонси» ${esc(where)}</b><div class="xc-mut" style="font-size:13px">${news.enabled ? 'Відвідувачі бачать оголошення й пункт «Анонси» в меню' : 'Увімкни, щоб відвідувачі побачили оголошення'}</div></div><button type="button" class="xc-switch" role="switch" aria-checked="${news.enabled}" aria-label="Показувати оголошення на сайті" data-act="newsToggle"></button></section>
        <div class="xc-news${news.enabled ? '' : ' xc-off'}">${items.map((n) => `<article class="xc-ncard">${n.image ? `<img src="${esc(n.image)}" alt="" loading="lazy">` : ''}<span class="xc-mut" style="font-size:12px">${esc(n.date || '')}</span><h4>${esc(n.title || 'Без заголовка')}</h4><p>${esc(n.text || '')}</p><div class="xc-quick" style="margin-top:auto"><button type="button" class="xc-btn xc-btn--sm" data-news-edit="${esc(n.id)}">${ic('edit')}Змінити</button><button type="button" class="xc-btn xc-btn--sm xc-btn--ghost xc-btn--danger" data-news-del="${esc(n.id)}">${ic('trash')}Видалити</button></div></article>`).join('') || '<div class="xc-empty">Оголошень ще немає</div>'}</div>
        <p class="xc-mut" style="text-align:center;font-size:13px;margin-top:14px">Афішу (фото) до оголошення можна додати на сайті — <button type="button" class="xc-link" data-edit-section="#announcements" data-edit-page="${g || 'main'}">відкрити розділ</button>.</p>`;
    },
    prefs() {
      const pageName = A().gym ? 'сторінки XFit ' + nameOf(A().gym) : 'головної сторінки';
      const canReset = isOwner() || A().gym === role.gym;
      const admins = isOwner() && A().isRemote ? `<section class="xc-panel" style="margin-top:14px"><div class="xc-ph"><h2>Адміністратори залів</h2></div>
          <p class="xc-mut" style="margin:0 0 12px;font-size:13.5px">Власник бачить обидва зали. Адміністратор залу — лише клієнтів, заявки й сторінку свого залу.</p>
          <div class="xc-list" id="xcAdmins">${adminsHtml()}</div>
          <form class="xc-form xc-newadmin" id="xcNewAdmin" novalidate>
            <div class="xc-ph" style="margin-top:6px"><h2 style="font-size:15px">Додати адміністратора</h2></div>
            <div class="xc-two"><label class="xc-field"><span>Email</span><input name="email" type="email" autocomplete="off" placeholder="admin@gmail.com" required></label>
            <label class="xc-field"><span>Зал</span><select name="role"><option value="podilsk">Адміністратор Подільська</option><option value="balta">Адміністратор Балти</option><option value="owner">Власник — усі зали</option></select></label></div>
            <label class="xc-field"><span>Тимчасовий пароль</span><div style="display:flex;gap:8px"><input name="password" type="text" autocomplete="off" minlength="8" placeholder="щонайменше 8 символів" style="flex:1" required><button type="button" class="xc-btn" data-act="genPass">Згенерувати</button></div></label>
            <p class="xc-err" id="xcNewAdminErr"></p>
            <button class="xc-btn xc-btn--pri" type="submit">${ic('plus')}Створити акаунт</button>
            <div id="xcNewAdminDone"></div>
          </form></section>` : '';
      return top(role.email ? esc(role.email) : 'Обліковий запис і сайт', 'Налаштування')
        + localNote()
        + `<div class="xc-grid2" style="margin-top:0">
          <section class="xc-panel"><div class="xc-ph"><h2>Пароль адміністратора</h2></div><form class="xc-form" id="xcPw" novalidate><label class="xc-field"><span>Поточний пароль</span><input name="cur" type="password" autocomplete="current-password" required></label><label class="xc-field"><span>Новий пароль</span><input name="next" type="password" autocomplete="new-password" minlength="6" placeholder="щонайменше 6 символів" required></label><p class="xc-err" id="xcPwErr"></p><button class="xc-btn xc-btn--pri" type="submit">Оновити пароль</button></form></section>
          <section class="xc-panel xc-danger"><div class="xc-ph"><h2>Небезпечна зона</h2></div>${canReset ? `<p class="xc-mut" style="margin:0 0 12px;font-size:13.5px">Скидання поверне тексти, фото, тренерів і оголошення ${esc(pageName)} до початкових${A().isRemote ? ' — для всіх відвідувачів' : ''}. Клієнтів, заявки й інші сторінки не зачепить.</p><div id="xcResetBox"><button type="button" class="xc-btn xc-btn--danger" data-act="reset">${ic('trash')}Скинути зміни ${esc(pageName)}</button></div>` : '<p class="xc-mut" style="margin:0 0 12px;font-size:13.5px">Скинути можна лише сторінку свого залу — відкрий її.</p>'}
          <div style="height:1px;background:var(--xc-line);margin:18px 0"></div><button type="button" class="xc-btn" data-act="logout">${ic('out')}Вийти з адмін-режиму</button></section>
        </div>` + admins;
    },
  };

  /* ---------- Сторінки залів: що редагуємо й де ---------- */
  const pageOf = (t) => (t === 'main' ? '' : t);
  const pageUrl = (t) => (t === 'main' || !t ? './' : t + '.html');
  function instaPanel(t) {
    if (insta[t] === undefined) { loadInsta(t).then(() => { if (current === 'site') render(); }); return '<div class="xc-skel" style="margin-top:14px"></div>'; }
    const v = insta[t];
    const ig = t === 'balta' ? '@xfitbalta' : '@xfit_podilsk';
    return `<section class="xc-panel" style="margin-top:14px"><div class="xc-ph"><h2>Instagram на сторінці · ${esc(nameOf(t))}</h2><span class="xc-mut" style="font-size:13px">${v ? '● показується' : '○ вимкнено'}</span></div>
      <p class="xc-mut" style="margin:0 0 12px;font-size:13.5px">Блок «Життя залу в Instagram» зі свіжими постами ${ig}. Створи стрічку на <a class="xc-link" href="https://app.behold.so" target="_blank" rel="noopener">behold.so</a> (підключи Instagram залу → New feed → Widget), скопіюй код вставки або ID стрічки й встав сюди. Порожнє поле — блок не показується.</p>
      <form class="xc-form" id="xcInsta" data-gym="${t}" novalidate><label class="xc-field"><span>Код або ID стрічки Behold</span><input name="feed" value="${esc(v)}" placeholder="напр. M7bGSF2KmUeXIosYqRnm" autocomplete="off" spellcheck="false"></label><p class="xc-err" id="xcInstaErr"></p><button class="xc-btn xc-btn--pri" type="submit">${ic('check')}Зберегти</button></form></section>`;
  }
  function siteTarget() {
    if (!isOwner()) return role.gym || 'podilsk';
    if (scope !== 'all') return scope;
    const t = store.get('xc_site_target');
    return ['podilsk', 'balta', 'main'].includes(t) ? t : (A().gym || 'podilsk');
  }
  function newsTarget() {
    if (!isOwner()) return role.gym || '';
    if (scope !== 'all') return scope;
    const t = store.get('xc_news_target');
    return ['', 'podilsk', 'balta'].includes(t) ? t : (A().gym || '');
  }

  /* ---------- Оголошення залу або мережі (напряму з бази) ---------- */
  const news = { gym: null, loaded: false, enabled: false, items: [] };
  const enabledKey = (g) => (g ? g + ':' : '') + 'announcements_enabled';
  async function loadNews(g) {
    const { sb, isRemote } = A();
    if (!isRemote) {
      const st = A().announcements();
      Object.assign(news, { gym: g, loaded: true, enabled: st.enabled, items: st.items });
      return;
    }
    const [it, en] = await Promise.all([
      sb.from('announcements').select('*').eq('gym', g).order('sort_order', { ascending: false }),
      sb.from('site_settings').select('value').eq('key', enabledKey(g)),
    ]);
    Object.assign(news, {
      gym: g, loaded: true,
      enabled: !en.error && en.data && en.data[0] ? en.data[0].value === 'true' : false,
      items: (it.data || []).map((r) => ({ id: r.id, title: r.title, text: r.body, date: r.date_label, image: r.image_url, sortOrder: r.sort_order })),
    });
  }
  // після змін — оновити оголошення на поточній сторінці, якщо це та сама сторінка
  const syncPage = (g) => { if ((A().gym || '') === g && A().resync) A().resync(); };
  async function newsSave(item, g) {
    const { sb } = A();
    const { error } = await sb.from('announcements').upsert({ id: item.id, title: item.title || '', body: item.text || '', date_label: item.date || '', image_url: item.image || null, sort_order: item.sortOrder || Date.now(), gym: g });
    if (error) throw new Error('Не вдалося зберегти оголошення');
  }
  async function newsDelete(id) {
    const g = news.gym;
    const gone = news.items.find((x) => x.id === id);
    if (!gone) return;
    if (!A().isRemote) { await A().deleteAnnouncement(id); news.loaded = false; render(); return; }
    const { error } = await A().sb.from('announcements').delete().eq('id', id);
    if (error) { toast('Не вдалося видалити'); return; }
    news.items = news.items.filter((x) => x.id !== id);
    render(); syncPage(g);
    toast('Оголошення видалено', async () => { await newsSave(gone, g).catch(() => {}); news.loaded = false; render(); syncPage(g); });
  }

  /* ---------- Адміністратори залів (лише власник) ---------- */
  let admins = null;
  const ROLE_NAMES = [['owner', 'Власник — усі зали'], ['podilsk', 'Адміністратор Подільська'], ['balta', 'Адміністратор Балти'], ['none', 'Без доступу']];
  function adminsHtml() {
    if (!admins) { loadAdmins(); return '<div class="xc-skel"></div>'; }
    if (admins.error) return `<div class="xc-empty">${esc(admins.error)}</div>`;
    return admins.list.map((a) => {
      const r = !a.has_access ? 'none' : a.gym || 'owner';
      const self = a.email === role.email;
      return `<div class="xc-row xc-row--admin"><div class="xc-av xc-av--plain">${esc(initials(a.email))}</div><div class="t"><div class="n">${esc(a.email)}${self ? ' <span class="xc-mut" style="font-weight:500">· це ти</span>' : ''}</div><div class="s">${a.last_sign_in ? 'входив ' + agoText(a.last_sign_in) : 'ще не входив'}</div></div>
        <select class="xc-role" data-admin-email="${esc(a.email)}" ${self ? 'disabled' : ''} aria-label="Роль ${esc(a.email)}">${ROLE_NAMES.map(([k, n]) => `<option value="${k}"${k === r ? ' selected' : ''}>${n}</option>`).join('')}</select>${self ? '' : `<button type="button" class="xc-btn xc-btn--sm xc-btn--ghost xc-btn--danger" data-act="delAdmin" data-id="${esc(a.email)}" title="Видалити акаунт" aria-label="Видалити акаунт ${esc(a.email)}">${ic('trash')}</button>`}</div>`;
    }).join('') || '<div class="xc-empty">Акаунтів не знайдено</div>';
  }
  async function loadAdmins() {
    const { data, error } = await A().sb.rpc('list_admins');
    admins = error ? { error: /function|schema cache/i.test(error.message || '') ? 'Спершу виконай supabase-update-gyms.sql.' : 'Не вдалося завантажити список.' } : { list: data || [] };
    const box = $('#xcAdmins');
    if (box) box.innerHTML = adminsHtml();
  }
  async function setRole(email, r) {
    const { error } = await A().sb.rpc('set_admin_role', { p_email: email, p_role: r });
    if (error) toast(/cannot_change_self/.test(error.message) ? 'Свою роль змінити не можна' : 'Не вдалося змінити роль');
    else toast(`${email}: ${ROLE_NAMES.find((x) => x[0] === r)[1]}`);
    admins = null;
    loadAdmins();
  }

  function bindView() {
    const cq = $('#xcCq');
    if (cq) cq.addEventListener('input', () => { query.clients = cq.value; const pos = cq.selectionStart; render(); const n = $('#xcCq'); n.focus(); try { n.setSelectionRange(pos, pos); } catch (e) { /* type=search */ } });
    $$('.xc-plan [data-k]').forEach((el) => el.addEventListener('input', () => { $('#xcPriceBar').hidden = false; }));
    $$('.xc-plan [data-k]').forEach((el) => el.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); el.blur(); } }));
    const ins = $('#xcInsta');
    if (ins) ins.addEventListener('submit', async (e) => {
      e.preventDefault();
      const g = ins.dataset.gym;
      const raw = ins.feed.value.trim();
      const id = beholdId(raw);
      if (raw && !id) { $('#xcInstaErr').textContent = 'Не бачу ID стрічки. Встав код вставки з Behold або сам ID (напр. M7bGSF2KmUeXIosYqRnm).'; return; }
      const { sb, isRemote } = A();
      if (!isRemote) { $('#xcInstaErr').textContent = 'Стрічку можна змінити, коли сайт підключено до бази даних.'; return; }
      const btn = ins.querySelector('button[type=submit]');
      btn.disabled = true;
      const { error } = await sb.from('site_settings').upsert({ key: g + ':behold_feed', value: id });
      btn.disabled = false;
      if (error) { $('#xcInstaErr').textContent = 'Не вдалося зберегти: ' + error.message; return; }
      insta[g] = id;
      toast(id ? 'Instagram-стрічку збережено ✓ — уже на сайті' : 'Блок Instagram вимкнено');
      render();
    });
    const na = $('#xcNewAdmin');
    if (na) na.addEventListener('submit', async (e) => {
      e.preventDefault();
      const err = $('#xcNewAdminErr');
      const email = na.email.value.trim().toLowerCase();
      const password = na.password.value;
      const r = na.role.value;
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { err.textContent = 'Перевір email.'; return; }
      if (password.length < 8) { err.textContent = 'Пароль — щонайменше 8 символів. Натисни «Згенерувати».'; return; }
      err.textContent = '';
      const btn = na.querySelector('button[type=submit]');
      btn.disabled = true;
      let res;
      try { res = await A().sb.functions.invoke('create-admin', { body: { email, password, role: r } }); } catch (x) { res = { error: x }; }
      btn.disabled = false;
      if (res.error) {
        let code = '';
        try { code = (await res.error.context.json()).error; } catch (x) { /* немає тіла */ }
        err.textContent = code === 'exists' ? 'Акаунт із цим email уже є — признач йому зал у списку вище.'
          : code === 'forbidden' ? 'Додавати адміністраторів може лише власник.'
          : /Failed to send|not found|404/i.test(String(res.error.message)) ? 'Функція створення акаунтів ще не встановлена на сервері.'
          : 'Не вдалося створити акаунт. Спробуй ще раз.';
        return;
      }
      $('#xcNewAdminDone').innerHTML = `<div class="xc-result xc-result--active" style="margin-top:10px"><b>✓ Акаунт створено</b><span>Передай адміністратору дані для входу (пароль більше ніде не показується):</span><span class="xc-num">${esc(email)} · ${esc(password)}</span><button type="button" class="xc-btn xc-btn--sm" style="margin-top:8px" data-copy="${esc('Вхід в адмінку XFit: https://xfit.com.ua (5 разів натиснути на логотип). Email: ' + email + ' · Пароль: ' + password + ' — зміни пароль у «Налаштуваннях».')}">${ic('copy')}Скопіювати для адміністратора</button></div>`;
      na.email.value = ''; na.password.value = '';
      admins = null; loadAdmins();
      toast(email + ': акаунт створено');
    });
    const pw = $('#xcPw');
    if (pw) pw.addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = pw.querySelector('button[type=submit]');
      btn.disabled = true;
      const err = await A().changePassword(pw.cur.value, pw.next.value);
      btn.disabled = false;
      $('#xcPwErr').textContent = err;
      if (!err) { pw.reset(); toast('Пароль оновлено'); }
    });
  }

  /* ---------- Бічна панель / лист знизу ---------- */
  let lastFocus = null;
  let onDrawerClose = null;
  function openDrawer(head, body, foot, onClose) {
    if (onDrawerClose) { const f = onDrawerClose; onDrawerClose = null; f(); }
    onDrawerClose = onClose || null;
    const d = $('#xcDrawer');
    if (d.hidden) lastFocus = document.activeElement;
    $('#xcDHead').innerHTML = head;
    $('#xcDBody').innerHTML = body;
    $('#xcDFoot').innerHTML = foot || '';
    $('#xcDFoot').hidden = !foot;
    $('#xcDBody').scrollTop = 0;
    d.hidden = false; $('#xcScrim').hidden = false;
    d.style.transform = '';
    requestAnimationFrame(() => { d.classList.add('is-on'); $('#xcScrim').classList.add('is-on'); });
    setTimeout(() => { const f = d.querySelector('.xc-db input:not([readonly]), .xc-db select'); if (f && desktop()) f.focus(); }, 320);
  }
  function closeDrawer() {
    const d = $('#xcDrawer');
    if (!d || d.hidden) return;
    if (onDrawerClose) { const f = onDrawerClose; onDrawerClose = null; f(); }
    d.classList.remove('is-on'); $('#xcScrim').classList.remove('is-on'); d.style.transform = '';
    setTimeout(() => { if (!d.classList.contains('is-on')) { d.hidden = true; if ($('#xcPal').hidden) $('#xcScrim').hidden = true; } }, 420);
    if (lastFocus && lastFocus.focus && lastFocus.isConnected) lastFocus.focus({ preventScroll: true });
  }
  // тягнути лист униз, щоб закрити (телефон)
  function bindDrag() {
    const h = $('#xcHandle'), d = $('#xcDrawer');
    let drag = null;
    h.addEventListener('pointerdown', (e) => { drag = { y: e.clientY }; d.style.transition = 'none'; h.setPointerCapture(e.pointerId); });
    h.addEventListener('pointermove', (e) => { if (drag) d.style.transform = `translateY(${Math.max(0, e.clientY - drag.y)}px)`; });
    const end = (e) => { if (!drag) return; const dy = e.clientY - drag.y; drag = null; d.style.transition = ''; if (dy > 110) closeDrawer(); else d.style.transform = ''; };
    h.addEventListener('pointerup', end); h.addEventListener('pointercancel', end);
  }

  const memberHead = (m) => `<div style="display:flex;align-items:center;gap:12px">${avatar(m.id, m.full_name)}<div style="min-width:0"><div class="xc-title" id="xcDTitle">${esc(m.full_name || 'Без імені')}</div><div style="margin-top:4px">${pill(m)}</div></div></div>`;
  function memberDrawer(id) {
    const m = M().get(id);
    if (!m) return;
    const st = stateOf(m);
    const url = C().cardUrl(m.token);
    const total = m.valid_from && m.valid_to ? Math.max(1, C().daysBetween(m.valid_from, m.valid_to) + 1) : 1;
    const left = Math.max(0, st.left || 0);
    const plastic = m.barcode && C().plasticNo(m.barcode);
    const sms = m.phone ? `sms:${esc(String(m.phone).replace(/[^+\d]/g, ''))}?&body=${encodeURIComponent('XFit: твоя карта клієнта — відкрий посилання й збережи карту на телефоні: ' + url)}` : '';
    openDrawer(memberHead(m), `
      <dl class="xc-kv"><dt>Телефон</dt><dd class="xc-num">${m.phone ? `<a href="tel:${esc(String(m.phone).replace(/[^+\d]/g, ''))}" style="color:inherit">${esc(m.phone)}</a>` : '—'}</dd>
        <dt>Абонемент</dt><dd>${st.state === 'pending' ? 'обрав: ' + esc(m.desired_plan || '—') : esc(m.plan || '—')}</dd>
        <dt>Діє</dt><dd class="xc-num">${m.valid_to ? fmtD(m.valid_from) + ' — ' + fmtD(m.valid_to) : 'після оплати'}</dd>
        ${m.gym ? `<dt>Зал</dt><dd>${esc(m.gym)}</dd>` : ''}
        <dt>Карта</dt><dd class="xc-num">${plastic ? 'пластикова №' + esc(plastic) + ' · ' : ''}${esc(m.barcode ? C().fmtBarcode(m.barcode) : C().groupNumber(m.card_number))}</dd>
        ${m.birth_date ? `<dt>Народження</dt><dd class="xc-num">${fmtD(m.birth_date)}</dd>` : ''}
        <dt>Прийшов</dt><dd>${esc(SOURCES[sourceOf(m)] || sourceOf(m))}${inviter(m) ? ' · ' + esc(inviter(m).full_name) : ''}</dd>
        ${m.notes ? `<dt>Нотатка</dt><dd>${esc(m.notes)}</dd>` : ''}</dl>
      ${m.valid_to && st.state !== 'pending' ? `<div class="xc-prog"><i data-w="${Math.min(100, (left / total) * 100)}"></i></div><div style="display:flex;justify-content:space-between;font-size:12.5px;margin-top:6px"><span class="xc-mut">${st.state === 'expired' ? 'Абонемент закінчився' : 'Залишилось'}</span><b class="xc-num">${st.state === 'expired' ? fmtD(m.valid_to) : left + ' ' + plural(left, ['день', 'дні', 'днів'])}</b></div>` : ''}
      <button type="button" class="xc-btn xc-btn--pri xc-handoff" data-act="handoff" data-id="${esc(m.id)}">${ic('phone')}Видати карту в телефон клієнта</button>
      <div class="xc-actions">
        <button type="button" class="xc-btn xc-btn--sm" data-copy="${esc(url)}">${ic('copy')}Посилання на карту</button>
        ${sms ? `<a class="xc-btn xc-btn--sm" href="${sms}">${ic('msg')}SMS клієнту</a>` : ''}
        ${navigator.share ? `<button type="button" class="xc-btn xc-btn--sm" data-act="share" data-id="${esc(m.id)}">${ic('share')}Поділитися</button>` : ''}
        <button type="button" class="xc-btn xc-btn--sm" data-act="edit" data-id="${esc(m.id)}">${ic('edit')}Змінити</button>
        <button type="button" class="xc-btn xc-btn--sm xc-btn--ghost xc-btn--danger" data-act="askDel" data-id="${esc(m.id)}">${ic('trash')}Видалити</button>
      </div><div id="xcDelBox"></div>
      <div class="xc-cardbox"><div class="xc-ph"><h2>Карта клієнта</h2><a class="xc-link" href="${esc(url)}" target="_blank" rel="noopener">Відкрити ↗</a></div><div id="xcCardPreview"></div></div>`,
    st.state === 'pending'
      ? `<button type="button" class="xc-btn xc-btn--pri" data-activate="${esc(m.id)}">${ic('check')}Активувати карту</button>`
      : `<button type="button" class="xc-btn" data-renew="${esc(m.id)}">+1 місяць</button><button type="button" class="xc-btn xc-btn--pri" data-act="edit" data-id="${esc(m.id)}">Продовжити</button>`);
    try { C().render($('#xcCardPreview'), m); } catch (e) { /* карта не обовʼязкова */ }
    setTimeout(() => { const b = $('#xcDrawer .xc-prog i'); if (b) b.style.width = b.dataset.w + '%'; }, 260);
  }

  const OTHER = '__other__';
  function memberForm(m, prefill) {
    const isNew = !m;
    const activating = m && stateOf(m).state === 'pending';
    const today = C().todayISO();
    // адміністратор залу — лише свій зал; власник — обидва
    const gymList = role.role === 'gym' ? [nameOf(role.gym)] : M().gyms();
    const curGym = (m && m.gym) || (prefill && prefill.gym) || (scope !== 'all' ? nameOf(scope) : '') || gymList[0];
    const info = M().planInfo(curGym);
    const names = info.map((x) => x.name);
    const curPlan = (m && m.plan) || (m && M().matchPlan(m.desired_plan, curGym)) || names[1] || names[0] || '';
    const planList = curPlan && !names.includes(curPlan) ? [curPlan, ...names] : names;
    const from = (m && !activating && m.valid_from) || today;
    const months = (info.find((x) => x.name === curPlan) || { months: 1 }).months;
    const to = (m && !activating && m.valid_to) || (months ? M().addMonths(from, months) : from);
    const v = (k) => esc((m && m[k]) || (prefill && prefill[k]) || '');
    const head = m ? memberHead(m) : '<div class="xc-title" id="xcDTitle">Новий клієнт</div><div class="xc-mut" style="font-size:13px">Після збереження зʼявиться карта й посилання для клієнта</div>';
    openDrawer(head, `<form class="xc-form" id="xcMemForm" autocomplete="off" novalidate>
      ${activating ? '<p class="xc-mut" style="margin:0;font-size:13.5px">Клієнт оплатив на рецепції? Обери абонемент — дата закінчення поставиться сама.</p>' : ''}
      <label class="xc-field"><span>Прізвище та імʼя</span><input name="full_name" maxlength="80" value="${v('full_name')}" placeholder="Напр. Олена Коваленко"></label>
      <label class="xc-field"><span>Телефон</span><input name="phone" type="tel" maxlength="20" value="${v('phone')}" placeholder="+380…"></label>
      <div class="xc-two">
        <label class="xc-field"><span>Абонемент${m && m.desired_plan && !m.plan ? ` <small>обрав: ${esc(m.desired_plan)}</small>` : ''}</span><select name="plan">${planList.map((x) => `<option${x === curPlan ? ' selected' : ''}>${esc(x)}</option>`).join('')}<option value="${OTHER}">✎ Інший…</option></select></label>
        <label class="xc-field"><span>Зал</span><select name="gym">${(curGym && !gymList.includes(curGym) ? [curGym, ...gymList] : gymList).map((x) => `<option${x === curGym ? ' selected' : ''}>${esc(x)}</option>`).join('')}</select></label>
      </div>
      <label class="xc-field" id="xcPlanOther" hidden><span>Назва абонемента</span><input name="plan_other" maxlength="40" placeholder="Напр. Студентський"></label>
      <div class="xc-two">
        <label class="xc-field"><span>Діє з</span><input name="valid_from" type="date" value="${esc(from)}"></label>
        <label class="xc-field"><span>Діє до</span><input name="valid_to" type="date" value="${esc(to)}"></label>
      </div>
      <div class="xc-quick">${[1, 3, 6, 12].map((n) => `<button type="button" class="xc-btn xc-btn--sm" data-months="${n}">${n} міс</button>`).join('')}</div>
      <div class="xc-two">
        <label class="xc-field"><span>Дата народження</span><input name="birth_date" type="date" value="${v('birth_date')}"></label>
        <label class="xc-field"><span>Email</span><input name="email" type="email" maxlength="120" value="${v('email')}"></label>
      </div>
      <label class="xc-field"><span>Штрихкод карти <small>пластикова карта — 13 цифр; порожнє — згенерується</small></span><input name="barcode" inputmode="numeric" maxlength="15" value="${v('barcode')}" placeholder="2 500000 000000"></label>
      <label class="xc-field"><span>Нотатка (бачить лише адмін)</span><input name="notes" maxlength="200" value="${v('notes')}"></label>
      <p class="xc-err" id="xcMemErr"></p>
    </form>`, `<button type="button" class="xc-btn" data-act="${m ? 'openMember' : 'close'}" data-id="${m ? esc(m.id) : ''}">Скасувати</button><button type="button" class="xc-btn xc-btn--pri" data-act="saveMember" data-id="${m ? esc(m.id) : ''}">${ic('check')}${isNew ? 'Створити карту' : activating ? 'Активувати карту' : 'Зберегти'}</button>`);
    const f = $('#xcMemForm');
    const recalc = () => {
      const i = M().planInfo(f.gym.value).find((x) => x.name === f.plan.value);
      if (i) f.valid_to.value = i.months ? M().addMonths(f.valid_from.value || today, i.months) : (f.valid_from.value || today);
    };
    f.plan.addEventListener('change', () => {
      const other = f.plan.value === OTHER;
      $('#xcPlanOther').hidden = !other;
      if (other) f.plan_other.focus(); else recalc();
    });
    f.valid_from.addEventListener('change', recalc);
    // інший зал — свої абонементи
    f.gym.addEventListener('change', () => {
      const keep = f.plan.value;
      const ns = M().planInfo(f.gym.value).map((x) => x.name);
      f.plan.innerHTML = ns.map((x) => `<option${x === keep ? ' selected' : ''}>${esc(x)}</option>`).join('') + `<option value="${OTHER}">✎ Інший…</option>`;
      if (!ns.includes(keep)) f.plan.value = ns[1] || ns[0] || OTHER;
      recalc();
    });
    $$('[data-months]', f).forEach((b) => b.addEventListener('click', () => { f.valid_to.value = M().addMonths(f.valid_from.value || today, Number(b.dataset.months)); }));
    f.addEventListener('submit', (e) => { e.preventDefault(); saveMember(m ? m.id : ''); });
  }
  async function saveMember(id) {
    const f = $('#xcMemForm');
    const err = (t, field) => { $('#xcMemErr').textContent = t; if (field) f[field].focus(); };
    const m = id ? M().get(id) : null;
    const d = Object.fromEntries(new FormData(f).entries());
    d.full_name = d.full_name.trim();
    if (d.full_name.length < 3) return err('Вкажи прізвище та імʼя.', 'full_name');
    if (d.plan === OTHER) { d.plan = (d.plan_other || '').trim(); if (!d.plan) return err('Вкажи назву абонемента.', 'plan_other'); }
    delete d.plan_other;
    if (!d.valid_from || !d.valid_to) return err('Вкажи дати абонемента.', 'valid_from');
    if (d.valid_to < d.valid_from) return err('Дата «до» раніша за дату «з».', 'valid_to');
    d.barcode = String(d.barcode || '').replace(/\D/g, '');
    if (d.barcode && !C().isBarcode(d.barcode)) return err('Штрихкод має 13 цифр, починається з 2, і контрольна цифра має сходитись — перевір ще раз.', 'barcode');
    if (d.barcode && members().some((x) => x.barcode === d.barcode && (!m || x.id !== m.id))) return err('Цей штрихкод уже має інший клієнт.', 'barcode');
    const wasPending = m && stateOf(m).state === 'pending';
    const rec = { ...(m || {}), ...d, birth_date: d.birth_date || null, status: 'active' };
    if (!rec.barcode) rec.barcode = M().uniqueBarcode();
    rec.barcode_source = rec.barcode.startsWith('251') ? 'app' : 'plastic';
    if (!m) { rec.card_number = M().uniqueNumber(); rec.token = C().newToken(); if (hasCol('source') || !A().isRemote) rec.source = 'admin'; }
    const btn = $('#xcDFoot [data-act="saveMember"]');
    btn.disabled = true;
    try {
      const saved = await M().upsert(rec);
      toast(!m ? `Карту створено: ${saved.full_name}` : wasPending ? `Карту активовано: ${saved.full_name}` : 'Збережено');
      render(); renderNav();
      if (wasPending) bump('pending');
      await buildRefs();
      memberDrawer(saved.id);
      if (!m) setTimeout(() => handoff(saved), 450); // нова карта — одразу показуємо QR для телефону клієнта
    } catch (e) {
      btn.disabled = false;
      err(e.message);
    }
  }

  function leadDrawer(id) {
    const l = leads.find((x) => x.id === id);
    if (!l) return;
    const tel = String(l.phone || '').replace(/[^+\d]/g, '');
    const done = isHandled(l);
    openDrawer(`<div class="xc-title" id="xcDTitle">Заявка: ${esc(l.name || 'без імені')}</div><div class="xc-mut" style="font-size:13px">${new Date(l.created_at).toLocaleString('uk-UA', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' })}${done ? ' · оброблено' : ''}</div>`,
      `<dl class="xc-kv"><dt>Телефон</dt><dd class="xc-num">${esc(l.phone || '—')}</dd><dt>Повідомлення</dt><dd class="full">${esc(l.message || '—')}</dd></dl>
      <div class="xc-actions">${tel ? `<a class="xc-btn xc-btn--sm xc-btn--pri" href="tel:${esc(tel)}">${ic('phone')}Подзвонити</a>` : ''}<button type="button" class="xc-btn xc-btn--sm" data-copy="${esc(l.phone || '')}">${ic('copy')}Скопіювати номер</button><button type="button" class="xc-btn xc-btn--sm xc-btn--ghost xc-btn--danger" data-act="delLead" data-id="${esc(l.id)}">${ic('trash')}Видалити</button></div>`,
      `<button type="button" class="xc-btn" data-act="leadToMember" data-id="${esc(l.id)}">${ic('plus')}Клієнт</button><button type="button" class="xc-btn xc-btn--pri" data-act="leadDone" data-id="${esc(l.id)}">${ic('check')}${done ? 'У нові' : 'Оброблено'}</button>`);
  }
  let handledWarned = false;
  async function toggleHandled(id) {
    const l = leads.find((x) => x.id === id);
    if (!l) return;
    const next = !isHandled(l);
    const set = localHandled();
    let ok = false;
    if (A().isRemote && 'handled_at' in l) {
      const { error } = await A().sb.from('leads').update({ handled_at: next ? new Date().toISOString() : null }).eq('id', id);
      ok = !error;
      if (ok) { l.handled_at = next ? new Date().toISOString() : null; set.delete(id); }
    }
    if (!ok) {
      if (next) set.add(id); else set.delete(id);
      l.handled_at = null;
      if (A().isRemote && !handledWarned) { handledWarned = true; setTimeout(() => toast('Позначка збережена лише на цьому пристрої — виконай supabase-update-leads.sql, щоб вона була всюди'), 2800); }
    }
    try { localStorage.setItem(HANDLED_KEY, JSON.stringify([...set])); } catch (e) { /* ignore */ }
    closeDrawer(); render(); renderNav();
    bump('newLeads');
    toast(next ? 'Позначено як оброблену' : 'Повернуто в нові');
  }
  // Видалення з можливістю «Повернути»: справжнє видалення — через 5 секунд
  function deleteLead(id) {
    const timer = setTimeout(async () => {
      pendingLeadDeletes.delete(id);
      const { error } = await A().sb.from('leads').delete().eq('id', id);
      if (error) { toast('Не вдалося видалити заявку'); render(); renderNav(); return; }
      leads = leads.filter((l) => l.id !== id);
    }, 5000);
    pendingLeadDeletes.set(id, timer);
    closeDrawer(); render(); renderNav();
    toast('Заявку видалено', () => { clearTimeout(pendingLeadDeletes.get(id)); pendingLeadDeletes.delete(id); render(); renderNav(); });
  }
  addEventListener('pagehide', () => pendingLeadDeletes.forEach((t, id) => { clearTimeout(t); A().sb && A().sb.from('leads').delete().eq('id', id); }));

  /* ---------- Перевірка карти на рецепції ---------- */
  let stopScan = null;
  function stopCamera() { if (stopScan) stopScan(); stopScan = null; }
  function checkDrawer() {
    const canScan = !!(window.XFitScanner && navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
    openDrawer('<div class="xc-title" id="xcDTitle">Перевірити карту</div><div class="xc-mut" style="font-size:13px">Відскануй сканером, камерою або введи номер</div>',
      `<div class="xc-form">${canScan ? '<div class="xc-scan"><video id="xcVideo" playsinline muted></video><span></span></div><button type="button" class="xc-btn xc-btn--pri" data-act="scan">' + ic('scan') + 'Сканувати камерою</button>' : '<p class="xc-mut" style="margin:0;font-size:13.5px">Цей браузер не вміє сканувати коди камерою. Введи номер вручну.</p>'}
      <form class="xc-two" id="xcCheckForm" style="grid-template-columns:minmax(0,1fr) auto"><label class="xc-field"><input id="xcCheckInput" inputmode="numeric" placeholder="Штрихкод або номер карти" aria-label="Штрихкод або номер карти"></label><button type="submit" class="xc-btn" style="height:46px">Перевірити</button></form>
      <div id="xcResult" aria-live="polite"></div>
      <p class="xc-mut" style="margin:0;font-size:12.5px">Порада: сканер на рецепції працює з будь-якого розділу адмінки — просто відскануй карту, і тут одразу зʼявиться клієнт.</p></div>`, '', stopCamera);
    $('#xcCheckForm').addEventListener('submit', (e) => { e.preventDefault(); const v = $('#xcCheckInput').value; showCheck(M().findByCode(v), v); });
  }
  function showCheck(m, raw) {
    const box = $('#xcResult');
    if (!box) return;
    if (!m) {
      const d = String(raw || '').replace(/\D/g, '');
      const plastic = C().isBarcode(d) && !d.startsWith('251');
      box.innerHTML = `<div class="xc-result xc-result--none"><b>${plastic ? 'Цієї пластикової карти ще немає в додатку' : 'Карту не знайдено'}</b><span class="xc-mut xc-num">${esc(raw)}</span>${plastic ? `<button type="button" class="xc-btn xc-btn--sm xc-btn--pri" style="margin-top:8px" data-act="fromPlastic" data-code="${esc(d)}">${ic('plus')}Створити клієнта з цією карткою</button>` : ''}</div>`;
      return;
    }
    const st = stateOf(m);
    box.innerHTML = `<div class="xc-result xc-result--${st.state}"><b>${st.state === 'expired' || st.state === 'pending' ? '✕ Абонемент неактивний' : '✓ Абонемент активний'}</b><span style="font-size:18px;font-weight:800">${esc(m.full_name)}</span><span class="xc-mut">${esc(m.plan || m.desired_plan || '—')}${m.valid_to ? ' · до ' + fmtD(m.valid_to) : ''}${['active', 'soon'].includes(st.state) ? ` · ще ${st.left} ${plural(st.left, ['день', 'дні', 'днів'])}` : ''}</span><button type="button" class="xc-btn xc-btn--sm" style="margin-top:8px" data-act="openMember" data-id="${esc(m.id)}">Відкрити клієнта</button></div>`;
  }
  async function startScan() {
    const video = $('#xcVideo');
    stopCamera();
    try {
      stopScan = await window.XFitScanner.start(video, ['ean_13', 'qr_code', 'code_128'], (raw) => {
        if (navigator.vibrate) navigator.vibrate(120);
        showCheck(M().findByCode(raw), raw);
        stopCamera();
      });
    } catch (err) { toast(window.XFitScanner.errorText(err)); }
  }

  function newsDrawer(id) {
    const n = news.items.find((x) => x.id === id);
    if (!n) return;
    openDrawer('<div class="xc-title" id="xcDTitle">Оголошення</div>', `<form class="xc-form" id="xcNewsForm"><label class="xc-field"><span>Заголовок</span><input name="title" maxlength="120" value="${esc(n.title)}"></label><label class="xc-field"><span>Текст</span><textarea name="text" rows="5" maxlength="2000">${esc(n.text)}</textarea></label><label class="xc-field"><span>Дата або підпис</span><input name="date" maxlength="40" value="${esc(n.date)}" placeholder="Напр. 12 грудня"></label></form>`,
      `<button type="button" class="xc-btn" data-act="close">Скасувати</button><button type="button" class="xc-btn xc-btn--pri" data-act="saveNews" data-id="${esc(id)}">${ic('check')}Зберегти</button>`);
  }
  function openMore() {
    openDrawer('<div class="xc-title" id="xcDTitle">Ще</div>', `<div class="xc-list">${[['news', 'Оголошення', 'mega'], ['prefs', 'Налаштування', 'gear']].map(([id, t, i]) => `<button type="button" class="xc-row" data-go="${id}"><div class="xc-av xc-av--plain">${ic(i)}</div><div class="t"><div class="n">${t}</div></div>›</button>`).join('')}
      <button type="button" class="xc-row" data-act="search"><div class="xc-av xc-av--plain">${ic('search')}</div><div class="t"><div class="n">Пошук</div></div>›</button>
      <button type="button" class="xc-row" data-act="toSite"><div class="xc-av xc-av--plain">${ic('site')}</div><div class="t"><div class="n">Перейти на сайт</div></div>›</button>
      <button type="button" class="xc-row" data-act="logout"><div class="xc-av xc-av--plain xc-mut">${ic('out')}</div><div class="t"><div class="n xc-mut">Вийти з адмін-режиму</div></div></button></div>`);
  }

  /* ---------- Сканер штрихкодів на рецепції ----------
     USB/Bluetooth-сканер «друкує» код дуже швидко (мілісекунди між символами) і натискає Enter.
     Коли адмінка відкрита і курсор не в полі вводу — ловимо такий потік і одразу показуємо клієнта. */
  const SHIFT_DIGITS = ')!@#$%^&*(';
  const CODE_CHARS = { Slash: '/?', Period: '.>', Semicolon: ';:', Minus: '-_', Equal: '=+', Comma: ',<', Quote: '\'"', BracketLeft: '[{', BracketRight: ']}', Backslash: '\\|', Backquote: '`~', NumpadDecimal: '..', NumpadDivide: '//', NumpadSubtract: '--', NumpadAdd: '++', NumpadMultiply: '**' };
  // символ за фізичною клавішею — незалежно від розкладки клавіатури
  function keyChar(e) {
    const c = e.code || '';
    const k = e.key && e.key.length === 1 && e.key.charCodeAt(0) < 128 ? e.key : '';
    // [без Shift, з Shift] для цієї клавіші; якщо розкладка англійська — e.key вже один із них
    const pair = /^Digit\d$/.test(c) ? c[5] + SHIFT_DIGITS[+c[5]]
      : /^Numpad\d$/.test(c) ? c[6] + c[6]
      : /^Key[A-Z]$/.test(c) ? c[3].toLowerCase() + c[3]
      : CODE_CHARS[c] || '';
    if (!pair) return k;
    if (k && pair.includes(k)) return k;
    return pair[e.shiftKey ? 1 : 0];
  }
  const scan = { buf: '', t: 0, timer: null };
  const scanReset = () => { scan.buf = ''; clearTimeout(scan.timer); };
  // true — натискання належить сканеру і далі не обробляється
  function scanKey(e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return false;
    const ae = document.activeElement;
    // у полі «Штрихкод або номер карти» сканер теж перехоплюємо — щоб кожне сканування замінювало попередній код
    if (ae && ae.id !== 'xcCheckInput' && (/INPUT|TEXTAREA|SELECT/.test(ae.tagName) || ae.isContentEditable)) { scanReset(); return false; }
    const now = performance.now();
    const fast = now - scan.t < 60;
    if (e.key === 'Enter' || e.key === 'Tab') {
      if (scan.buf.length >= 8 && fast) { e.preventDefault(); scanDone(); return true; }
      scanReset();
      return false;
    }
    const ch = keyChar(e);
    if (!ch) return false;
    if (scan.buf && !fast) scan.buf = '';
    const mine = !!scan.buf; // перший символ ще може бути звичайним натисканням
    scan.buf += ch; scan.t = now;
    clearTimeout(scan.timer);
    // сканер без Enter у кінці: код завершено, якщо пауза
    scan.timer = setTimeout(() => { if (scan.buf.length >= 8) scanDone(); else scanReset(); }, 160);
    if (mine) e.preventDefault();
    return mine;
  }
  async function scanDone() {
    const code = scan.buf;
    scanReset();
    if (!isOpen()) open();
    if (!loaded) await loadAll();
    if (!loaded) return;
    closePal();
    if (!$('#xcResult') || !$('#xcDrawer').classList.contains('is-on')) checkDrawer();
    if (document.activeElement && document.activeElement.id === 'xcCheckInput') document.activeElement.blur();
    $('#xcCheckInput').value = code;
    const m = M().findByCode(code);
    showCheck(m, code);
    if (navigator.vibrate) navigator.vibrate(m ? 80 : [60, 60, 60]);
    beep(!!m && ['active', 'soon'].includes(stateOf(m).state));
  }
  // короткий сигнал: високий — абонемент активний, низький — ні
  let audio = null;
  function beep(ok) {
    try {
      audio = audio || new (window.AudioContext || window.webkitAudioContext)();
      const o = audio.createOscillator(), g = audio.createGain();
      o.frequency.value = ok ? 1320 : 300;
      g.gain.setValueAtTime(0.12, audio.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + (ok ? 0.15 : 0.35));
      o.connect(g); g.connect(audio.destination);
      o.start(); o.stop(audio.currentTime + (ok ? 0.15 : 0.35));
    } catch (e) { /* без звуку */ }
  }

  /* ---------- Пошук Ctrl+K ---------- */
  let palItems = [], palSel = 0;
  function hl(text, q) {
    text = String(text || '');
    if (!q) return esc(text);
    const i = text.toLowerCase().indexOf(q.toLowerCase());
    return i < 0 ? esc(text) : esc(text.slice(0, i)) + '<mark>' + esc(text.slice(i, i + q.length)) + '</mark>' + esc(text.slice(i + q.length));
  }
  function renderPal() {
    const q = $('#xcPalInput').value.trim(), ql = q.toLowerCase(), qd = q.replace(/\D/g, '');
    const ms = !loaded ? [] : members().filter((m) => !q || (m.full_name || '').toLowerCase().includes(ql) || (qd.length >= 3 && ((m.phone || '').replace(/\D/g, '').includes(qd) || (m.barcode || '').includes(qd) || (m.card_number || '').includes(qd))))
      .sort((a, b) => (stateOf(a).state === 'pending' ? -1 : 0) - (stateOf(b).state === 'pending' ? -1 : 0)).slice(0, q ? 6 : 3);
    const ls = !q ? [] : visibleLeads().filter((l) => (l.name || '').toLowerCase().includes(ql) || (l.message || '').toLowerCase().includes(ql) || (qd.length >= 3 && (l.phone || '').replace(/\D/g, '').includes(qd))).slice(0, 4);
    const acts = [
      ['Новий клієнт', 'plus', () => memberForm(null)],
      ['Перевірити карту', 'scan', () => checkDrawer()],
      ['Нове оголошення', 'mega', () => addNews()],
      ['Редагувати сторінку сайту', 'edit', () => editSite('#home')],
      ...SECTIONS.map(([id, t, i]) => ['Перейти: ' + t, i, () => go(id)]),
      ['Перейти на сайт', 'site', () => close()],
    ].filter(([t]) => !q || t.toLowerCase().includes(ql)).slice(0, q ? 5 : 4);
    palItems = [...ms.map((m) => ['m', m]), ...ls.map((l) => ['l', l]), ...acts.map((a) => ['a', a])];
    palSel = Math.min(palSel, Math.max(0, palItems.length - 1));
    let i = 0;
    const sec = (title, arr, fn) => (arr.length ? `<div class="xc-grp">${title}</div>` + arr.map((x) => fn(x, i++)).join('') : '');
    $('#xcPalRes').innerHTML = sec('Клієнти', ms, (m, k) => `<div class="xc-row${k === palSel ? ' is-sel' : ''}" data-pi="${k}">${avatar(m.id, m.full_name)}<div class="t"><div class="n">${hl(m.full_name, q)}</div><div class="s">${memberSub(m)}</div></div>${stateOf(m).state === 'pending' ? '<span class="xc-pill xc-st-pending">Активувати ↵</span>' : pill(m)}</div>`)
      + sec('Заявки', ls, (l, k) => `<div class="xc-row${k === palSel ? ' is-sel' : ''}" data-pi="${k}"><div class="xc-av" style="background:${COLORS[hash(l.id) % COLORS.length]}">${esc(initials(l.name))}</div><div class="t"><div class="n">${hl(l.name, q)} · <span class="xc-num">${esc(l.phone)}</span></div><div class="s">${hl(l.message, q)}</div></div><span class="when">${ago(l.created_at)}</span></div>`)
      + sec('Дії', acts, (a, k) => `<div class="xc-row${k === palSel ? ' is-sel' : ''}" data-pi="${k}"><div class="xc-av xc-av--plain">${ic(a[1])}</div><div class="t"><div class="n">${hl(a[0], q)}</div></div></div>`)
      || `<div class="xc-empty">Нічого не знайдено за «${esc(q)}»</div>`;
    const sel = $('#xcPalRes .is-sel');
    if (sel) sel.scrollIntoView({ block: 'nearest' });
  }
  function openPal() {
    if (!isOpen()) open();
    closeDrawer();
    const p = $('#xcPal');
    p.hidden = false; $('#xcScrim').hidden = false;
    $('#xcPalInput').value = ''; palSel = 0; renderPal();
    $('#xcPalInput').focus();
    requestAnimationFrame(() => { p.classList.add('is-on'); $('#xcScrim').classList.add('is-on'); });
  }
  function closePal() {
    const p = $('#xcPal');
    if (!p || p.hidden) return;
    p.classList.remove('is-on');
    if ($('#xcDrawer').hidden) $('#xcScrim').classList.remove('is-on');
    setTimeout(() => { if (!p.classList.contains('is-on')) { p.hidden = true; if ($('#xcDrawer').hidden) $('#xcScrim').hidden = true; } }, 250);
  }
  function runPal(k) {
    const it = palItems[k];
    if (!it) return;
    closePal();
    setTimeout(() => {
      if (it[0] === 'm') { if (stateOf(it[1]).state === 'pending') memberForm(it[1]); else memberDrawer(it[1].id); }
      else if (it[0] === 'l') leadDrawer(it[1].id);
      else it[1][2]();
    }, 180);
  }

  /* ---------- Сповіщення ---------- */
  function toast(text, undo) {
    build();
    const t = document.createElement('div');
    t.className = 'xc-toast';
    t.innerHTML = `<i>✓</i><span>${esc(text)}</span>${undo ? '<button type="button" class="xc-btn xc-btn--sm" style="margin-left:auto">Повернути</button>' : ''}`;
    $('#xcToasts').appendChild(t);
    const kill = () => { t.classList.add('is-out'); setTimeout(() => t.remove(), 300); };
    if (undo) t.querySelector('button').addEventListener('click', () => { undo(); t.remove(); });
    setTimeout(kill, undo ? 5000 : 2800);
  }

  /* ---------- Плаваюча панель на сайті ---------- */
  function renderFab() {
    if (!built) return;
    const fab = $('#xcFab');
    const admin = A().isAdmin && A().isAdmin();
    if (!admin || isOpen()) { fab.hidden = true; return; }
    const editing = A().isEditing && A().isEditing();
    fab.innerHTML = editing
      ? `<span class="xc-fab__dot"></span><span class="xc-fab__txt">Редагування</span><button type="button" class="xc-btn xc-btn--sm" data-act="editCancel">Скасувати</button><button type="button" class="xc-btn xc-btn--sm xc-btn--pri" data-act="editSave">${ic('check')}Зберегти</button><button type="button" class="xc-btn xc-btn--sm xc-btn--icon" data-act="openConsole" aria-label="Командний центр">${ic('grid')}</button>`
      : `<span class="xc-fab__dot"></span><span class="xc-fab__txt">Адмін</span><button type="button" class="xc-btn xc-btn--sm" data-act="editStart">${ic('edit')}Редагувати</button><button type="button" class="xc-btn xc-btn--sm xc-btn--pri" data-act="openConsole">${ic('grid')}Панель</button>`;
    fab.hidden = false;
  }
  function editSite(sel, page) {
    if (page === undefined && role.role === 'gym' && (A().gym || '') !== role.gym) page = role.gym;
    // розділ на іншій сторінці (зал / головна) — відкриваємо її одразу в режимі редагування
    if (page !== undefined && pageOf(page) !== (A().gym || '')) {
      store.set('xc_edit', sel || '#home');
      store.set('xc_closed', '1');
      location.href = pageUrl(page) + (sel || '');
      return;
    }
    close();
    A().setEditing(true);
    const target = sel && document.querySelector(sel);
    setTimeout(() => { if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' }); else scrollTo({ top: 0, behavior: 'smooth' }); }, 60);
    toast('Натискай на текст, щоб змінити. Фото — кнопками на них.');
  }
  async function addNews() {
    if (current !== 'news') go('news');
    const g = newsTarget();
    let item;
    if (!A().isRemote) { item = await A().addAnnouncement(); news.loaded = false; await loadNews(g); }
    else {
      item = { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), title: 'Нове оголошення', text: 'Опис події, акції чи анонсу…', date: new Date().toLocaleDateString('uk-UA', { day: '2-digit', month: 'long' }), image: null, sortOrder: Date.now() };
      try { await newsSave(item, g); } catch (e) { toast(e.message); return; }
      news.items.unshift(item); syncPage(g);
    }
    render();
    newsDrawer(item.id);
    setTimeout(() => { const t = $('#xcNewsForm [name=title]'); if (t) { t.focus(); t.select(); } }, 350);
  }

  /* ---------- Події ---------- */
  function bindGlobal() {
    bindDrag();
    $('#xcScrim').addEventListener('click', () => { closeDrawer(); closePal(); });
    $('#xcPalInput').addEventListener('input', () => { palSel = 0; renderPal(); });
    $('#xcPalInput').addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') { e.preventDefault(); palSel = Math.min(palItems.length - 1, palSel + 1); renderPal(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); palSel = Math.max(0, palSel - 1); renderPal(); }
      else if (e.key === 'Enter') { e.preventDefault(); runPal(palSel); }
    });
    $('#xcPalRes').addEventListener('click', (e) => { const r = e.target.closest('[data-pi]'); if (r) runPal(+r.dataset.pi); });

    document.addEventListener('click', onClick);
    document.addEventListener('change', (e) => { const sel = e.target.closest && e.target.closest('.xc-role'); if (sel) setRole(sel.dataset.adminEmail, sel.value); });
    document.addEventListener('keydown', (e) => {
      if (!A().isAdmin || !A().isAdmin()) return;
      if (isOpen() && scanKey(e)) return;
      if ((e.ctrlKey || e.metaKey) && !e.shiftKey && e.key.toLowerCase() === 'k') { e.preventDefault(); $('#xcPal').hidden ? openPal() : closePal(); return; }
      if (!isOpen()) return;
      const tag = document.activeElement && document.activeElement.tagName;
      if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(tag) && !document.activeElement.isContentEditable) { e.preventDefault(); openPal(); }
      else if (e.key === 'Escape') { if ($('#xcQr') && !$('#xcQr').hidden) closeHandoff(); else if (!$('#xcPal').hidden) closePal(); else if (!$('#xcDrawer').hidden) closeDrawer(); }
      else if (e.key === 'Enter' && e.target.matches && e.target.matches('.xc-row[data-member], .xc-row[data-lead]')) e.target.click();
    });
    document.addEventListener('visibilitychange', () => { if (!document.hidden && isOpen()) refreshLeads(); });
    setInterval(() => { if (isOpen() && !document.hidden) refreshLeads(); }, 60000);
  }

  async function onClick(e) {
    const el = e.target.closest('[data-go], [data-act], [data-member], [data-lead], [data-activate], [data-renew], [data-filter], [data-copy], [data-news-edit], [data-news-del], [data-edit-section], [data-scope], [data-site-target], [data-news-target]');
    if (!el || !el.closest('.xc, .xc-layer')) return;
    const d = el.dataset;
    if (d.activate) { e.stopPropagation(); const m = M().get(d.activate); if (m) memberForm(m); return; }
    if (d.renew) {
      e.stopPropagation();
      const m = M().get(d.renew);
      if (!m) return;
      el.disabled = true;
      try {
        const saved = await M().renew(m);
        render(); renderNav();
        if (!$('#xcDrawer').hidden && $('#xcDrawer').classList.contains('is-on')) memberDrawer(saved.id);
        toast(`${saved.full_name}: продовжено до ${fmtD(saved.valid_to)}`);
      } catch (err) { el.disabled = false; toast(err.message); }
      return;
    }
    if (d.copy !== undefined) {
      try { await navigator.clipboard.writeText(d.copy); toast('Скопійовано'); }
      catch (err) { const i = document.createElement('input'); i.value = d.copy; document.body.appendChild(i); i.select(); document.execCommand('copy'); i.remove(); toast('Скопійовано'); }
      return;
    }
    if (d.newsEdit) { newsDrawer(d.newsEdit); return; }
    if (d.newsDel) { await newsDelete(d.newsDel); return; }
    if (d.editSection) {
      // адміністратор залу редагує лише свою сторінку
      editSite(d.editSection, d.editPage);
      return;
    }
    if (d.scope) { setScope(d.scope); return; }
    if (d.siteTarget) { store.set('xc_site_target', d.siteTarget); render(); return; }
    if (d.newsTarget !== undefined) { store.set('xc_news_target', d.newsTarget); render(); return; }
    if (d.filter && el.classList.contains('xc-chip')) { filter.clients = d.filter; render(); return; }
    if (d.go) {
      if (el.closest('#xcDrawer')) closeDrawer();
      if (d.filter) filter.clients = d.filter;
      go(d.go, true);
      return;
    }
    if (d.member) { memberDrawer(d.member); return; }
    if (d.lead) { leadDrawer(d.lead); return; }
    const id = d.id;
    switch (d.act) {
      case 'search': openPal(); break;
      case 'growHelp': growHelp(); break;
      case 'handoff': { const m = M().get(id); if (m) handoff(m); break; }
      case 'qrClose': closeHandoff(); break;
      case 'fromPlastic': memberForm(null, { barcode: d.code }); break;
      case 'close': closeDrawer(); break;
      case 'reload': loadAll(); go(current, true); break;
      case 'refresh': await refreshLeads(); render(); toast('Оновлено'); break;
      case 'delAdmin': {
        // перше натискання — підтвердження, друге — видалення
        if (!el.classList.contains('is-confirm')) {
          el.classList.add('is-confirm'); el.innerHTML = 'Так, видалити';
          setTimeout(() => { if (el.isConnected) { el.classList.remove('is-confirm'); el.innerHTML = ic('trash'); } }, 4000);
          break;
        }
        el.disabled = true;
        let res;
        try { res = await A().sb.functions.invoke('create-admin', { body: { action: 'delete', email: id } }); } catch (x) { res = { error: x }; }
        if (res.error) {
          let code = '';
          try { code = (await res.error.context.json()).error; } catch (x) { /* немає тіла */ }
          el.disabled = false;
          toast(code === 'last_owner' ? 'Не можна видалити єдиного власника' : code === 'self' ? 'Себе видалити не можна'
            : code === 'forbidden' ? 'Видаляти адміністраторів може лише власник' : 'Не вдалося видалити акаунт — онови функцію create-admin на сервері');
          break;
        }
        toast(id + ': акаунт видалено');
        admins = null; loadAdmins();
        break;
      }
      case 'genPass': {
        const abc = 'abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789';
        const r = crypto.getRandomValues(new Uint32Array(10));
        $('#xcNewAdmin [name=password]').value = Array.from(r, (x) => abc[x % abc.length]).join('');
        break;
      }
      case 'new': memberForm(null); break;
      case 'check': checkDrawer(); break;
      case 'scan': startScan(); break;
      case 'edit': memberForm(M().get(id)); break;
      case 'openMember': memberDrawer(id); break;
      case 'saveMember': saveMember(id); break;
      case 'share': {
        const m = M().get(id);
        if (m) navigator.share({ title: 'Твоя карта XFit', text: `${m.full_name}, твоя карта клієнта XFit:`, url: C().cardUrl(m.token) }).catch(() => {});
        break;
      }
      case 'askDel': {
        const m = M().get(id);
        $('#xcDelBox').innerHTML = `<div class="xc-confirm"><b>Видалити клієнта «${esc(m.full_name)}»?</b><span class="xc-mut" style="font-size:13.5px">Його карта перестане працювати на рецепції. Цю дію не можна скасувати.</span><div class="xc-quick"><button type="button" class="xc-btn xc-btn--sm" data-act="noDel">Ні</button><button type="button" class="xc-btn xc-btn--sm xc-btn--solid-danger" data-act="doDel" data-id="${esc(id)}">Так, видалити</button></div></div>`;
        $('#xcDelBox').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        break;
      }
      case 'noDel': $('#xcDelBox').innerHTML = ''; break;
      case 'doDel': {
        const m = M().get(id);
        el.disabled = true;
        try { await M().remove(id); closeDrawer(); render(); renderNav(); toast(`${m ? m.full_name : 'Клієнта'}: видалено`); } catch (err) { el.disabled = false; toast(err.message); }
        break;
      }
      case 'leadDone': toggleHandled(id); break;
      case 'delLead': deleteLead(id); break;
      case 'leadToMember': { const l = leads.find((x) => x.id === id); memberForm(null, l ? { full_name: l.name, phone: l.phone, gym: l.gym } : null); break; }
      case 'priceSave': {
        const g = ($('[data-plans-gym]') || {}).dataset ? $('[data-plans-gym]').dataset.plansGym : siteTarget();
        const changes = {};
        $$('.xc-plan [data-k]').forEach((x) => { const v = x.textContent.trim(); if (v || /period$/.test(x.dataset.k)) changes[x.dataset.k] = v; });
        el.disabled = true;
        try {
          await M().savePlans(g, changes);
          // ця ж сторінка — одразу показуємо нові ціни
          if ((A().gym || '') === g) Object.entries(changes).forEach(([k, v]) => { const t = document.querySelector(`[data-edit-key="${CSS.escape(k)}"]`); if (t) t.textContent = v; });
          toast('Ціни збережено ✓ — уже на сайті');
          render();
        } catch (err) { el.disabled = false; toast(err.message); }
        break;
      }
      case 'priceCancel': render(); toast('Зміни скасовано'); break;
      case 'addNews': addNews(); break;
      case 'saveNews': {
        const f = $('#xcNewsForm');
        const fields = { title: f.title.value.trim() || 'Без заголовка', text: f.text.value.trim(), date: f.date.value.trim() };
        el.disabled = true;
        let ok = true;
        if (!A().isRemote) { ok = await A().saveAnnouncement(id, fields); news.loaded = false; }
        else {
          const item = news.items.find((x) => x.id === id);
          try { Object.assign(item, fields); await newsSave(item, news.gym); syncPage(news.gym); } catch (err) { ok = false; }
        }
        closeDrawer(); render();
        toast(ok ? 'Оголошення збережено' : 'Не вдалося зберегти. Перевір інтернет.');
        break;
      }
      case 'newsToggle': {
        const on = el.getAttribute('aria-checked') !== 'true';
        if (!A().isRemote) { await A().setAnnouncementsEnabled(on); news.loaded = false; render(); break; }
        const { error } = await A().sb.from('site_settings').upsert({ key: enabledKey(news.gym), value: String(on) });
        if (error) { toast('Не вдалося зберегти'); break; }
        news.enabled = on; render(); syncPage(news.gym);
        toast(on ? 'Оголошення показуються на сайті' : 'Оголошення сховано з сайту');
        break;
      }
      case 'reset':
        $('#xcResetBox').innerHTML = `<div class="xc-confirm"><b>Точно скинути зміни сайту?</b><label class="xc-field"><span>Щоб підтвердити, введи СКИНУТИ</span><input id="xcRsIn" autocomplete="off" autocapitalize="characters"></label><div class="xc-quick"><button type="button" class="xc-btn xc-btn--sm" data-act="noReset">Скасувати</button><button type="button" class="xc-btn xc-btn--sm xc-btn--solid-danger" data-act="doReset">Скинути</button></div></div>`;
        $('#xcRsIn').focus();
        break;
      case 'noReset': render(); break;
      case 'doReset':
        if ($('#xcRsIn').value.trim().toUpperCase() !== 'СКИНУТИ') { $('#xcRsIn').style.borderColor = 'var(--xc-bad)'; $('#xcRsIn').focus(); break; }
        el.disabled = true;
        await A().resetAll();
        break;
      case 'toSite': close(); break;
      case 'openConsole': open(); break;
      case 'editStart':
        if (role.role === 'gym' && (A().gym || '') !== role.gym) { editSite('#home', role.gym); break; }
        A().setEditing(true); toast('Натискай на текст, щоб змінити. Фото — кнопками на них.'); break;
      case 'editCancel': A().setEditing(false, true); toast('Зміни скасовано'); break;
      case 'editSave': el.disabled = true; if (await A().saveContent()) A().setEditing(false); else el.disabled = false; break;
      case 'logout': close(); await A().logout(); break;
    }
  }

  /* ---------- Звʼязок з js/admin.js ---------- */
  function onAdmin(quiet) {
    build();
    const editSel = store.get('xc_edit');
    if (editSel) { store.set('xc_edit', ''); store.set('xc_closed', '1'); renderFab(); setTimeout(() => editSite(editSel), 400); return; }
    if (store.get('xc_closed') === '1') { renderFab(); if (!quiet) toast('Адмін-режим увімкнено'); } else open();
  }
  document.addEventListener('xfit:admin', (e) => {
    if (e.detail.on) onAdmin();
    else {
      loaded = false; leads = []; admins = null; news.loaded = false;
      if (built) { close(); store.set('xc_closed', ''); $('#xcFab').hidden = true; }
    }
  });
  document.addEventListener('xfit:editing', () => renderFab());
  document.addEventListener('xfit:announcements', () => { if (!A().isRemote && isOpen() && current === 'news' && $('#xcDrawer').hidden) { news.loaded = false; render(); } });

  window.XFitConsole = { open, close, toast };
  // адмін-режим міг увімкнутись ще до завантаження цього файлу (збережений вхід)
  if (A().isAdmin && A().isAdmin()) onAdmin(true);
})();
