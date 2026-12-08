import {
  INDONESIAN_CITIES,
  RELIGIONS,
  VIDEO_FAITH_FILTERS,
  EDUCATION_VIDEOS,
  EDUCATION_PILLARS,
  SERVICE_CATEGORIES,
  PUSAKA_SERVICES,
  MONTH_NAMES_ID,
  CALENDAR_YEARS,
  CALENDAR_YEAR_NOTES,
  CALENDAR_EVENTS_BY_YEAR,
  SERVICE_UPDATES
} from './data.js';
import {
  calculatePrayerTimes,
  getNextPrayerStatus,
  formatIndonesianDates,
  inferIndonesiaTimezone,
  findNearestCity
} from './prayer-times.js';
import {
  calculateQibla,
  getTurnInstruction,
  createCompassController,
  createAngleSmoother
} from './qibla-compass.js';
import {
  escapeHtml,
  getSession,
  getAttendanceLog,
  recordAsnAttendance,
  openLoginModal,
  openSettingsModal,
  openReligionWorkspace,
  openServiceWorkspace,
  openInstitutionsWorkspace,
  openEmisWorkspace,
  openDigitalLibraryWorkspace,
  openNewsReaderModal
} from './workspaces.js';

const savedCityId = localStorage.getItem('pusaka-default-city') || 'jakarta';
const initialCity = INDONESIAN_CITIES.find((c) => c.id === savedCityId) || INDONESIAN_CITIES[0];

const state = {
  cityId: initialCity.id,
  coords: {
    name: initialCity.name,
    lat: initialCity.lat,
    lng: initialCity.lng,
    tz: initialCity.tz,
    tzLabel: initialCity.tzLabel,
    isCustomGps: false
  },
  methodKey: localStorage.getItem('pusaka-default-method') || 'kemenag',
  currentHeading: 0,
  activeVideoFaith: 'all',
  activeVideoId: EDUCATION_VIDEOS[0].id,
  videoListExpanded: false,
  activeServiceTab: 'populer',
  serviceKeyword: '',
  calendarScope: 'all',
  calendarFaith: 'all',
  calendarYear: 2026,
  calendarMonth: 11,
  selectedDate: '2026-12-25',
  activeNavSection: 'beranda',
  lastFocusedEl: null
};

const RELIGION_ICONS = {
  islam: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a8.5 8.5 0 1 0 8.5 11.4A6.8 6.8 0 1 1 12 3z"/><polygon points="17.5 5 18.4 7.1 20.6 7.3 18.9 8.8 19.4 11 17.5 9.8 15.6 11 16.1 8.8 14.4 7.3 16.6 7.1 17.5 5"/></svg>',
  kristen: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v18"/><path d="M7 9h10"/></svg>',
  katolik: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v18"/><path d="M7 9h10"/><circle cx="12" cy="9" r="5"/></svg>',
  hindu: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h16"/><path d="M7 20v-4h10v4"/><path d="M8 16l2-5h4l2 5"/><path d="M10 11l2-6 2 6"/></svg>',
  buddha: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2"/><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8"/></svg>',
  khonghucu: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9c5 2 11 2 16 0"/><path d="M6 13h12"/><path d="M7 13v7M17 13v7M4 20h16"/><circle cx="12" cy="5.5" r="1.5"/></svg>'
};

const qs = (sel) => document.querySelector(sel);

/* ==========================================================================
   Theme Toggle (SVG-safe hidden attribute), Font Scale & Reduced Motion
   ========================================================================== */

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('pusaka-theme', theme);
  const btn = qs('#theme-toggle-btn');
  const label = qs('#theme-toggle-text');
  const sun = qs('#theme-icon-sun');
  const moon = qs('#theme-icon-moon');
  const isDark = theme === 'dark';

  if (btn) {
    btn.setAttribute('aria-pressed', String(isDark));
    const desc = isDark ? 'Mode Gelap aktif (klik untuk beralih ke Mode Terang)' : 'Mode Terang aktif (klik untuk beralih ke Mode Gelap)';
    btn.setAttribute('aria-label', desc);
    btn.setAttribute('title', desc);
  }
  if (label) label.textContent = isDark ? 'Mode Terang' : 'Mode Gelap';
  // SVGElement does not reliably reflect .hidden property to [hidden] attribute in all browsers
  if (sun) sun.toggleAttribute('hidden', isDark);
  if (moon) moon.toggleAttribute('hidden', !isDark);
}

function applyFontScale(scale) {
  document.documentElement.setAttribute('data-font-scale', scale);
  localStorage.setItem('pusaka-font-scale', scale);
  window.requestAnimationFrame(() => {
    updateHeaderCompactMode();
    updateNavIndicator(state.activeNavSection);
  });
}

function applyReducedMotion(enabled) {
  localStorage.setItem('pusaka-reduced-motion', String(enabled));
  if (enabled) {
    document.documentElement.setAttribute('data-reduced-motion', 'true');
  } else {
    document.documentElement.removeAttribute('data-reduced-motion');
  }
}

function initTheme() {
  const current = document.documentElement.getAttribute('data-theme') || 'light';
  applyTheme(current);
  qs('#theme-toggle-btn')?.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
  });
}

/* ==========================================================================
   Overflow-Proof Responsive Header + Seamless Scroll-Spy Indicator
   ========================================================================== */

const SPY_SECTIONS = ['beranda', 'jadwal-ibadah', 'keagamaan', 'pendidikan', 'layanan', 'kalender-info'];
let spyLockUntil = 0;

/**
 * Ensures desktop nav switches to burger drawer BEFORE it can collide with
 * or clip the logged-in user button on the right edge at medium widths.
 */
function updateHeaderCompactMode() {
  const header = qs('.site-header');
  const inner = qs('.header-inner');
  const brand = qs('.brand-link');
  const nav = qs('.desktop-nav');
  const actions = qs('.header-actions');
  if (!header || !inner || !brand || !nav || !actions) return;

  if (window.innerWidth < 1240) {
    header.classList.add('is-compact-nav');
    return;
  }

  header.classList.remove('is-compact-nav');
  const needed = brand.offsetWidth + nav.scrollWidth + actions.offsetWidth + 32;
  if (needed > inner.clientWidth) {
    header.classList.add('is-compact-nav');
  }
}

function updateNavIndicator(sectionId) {
  state.activeNavSection = sectionId;
  const header = qs('.site-header');
  const nav = qs('.desktop-nav');
  const indicator = qs('#nav-active-indicator');
  const desktopLinks = Array.from(document.querySelectorAll('.desktop-nav .nav-link[data-nav-section]'));

  desktopLinks.forEach((link) => {
    const isMatch = link.getAttribute('data-nav-section') === sectionId;
    if (isMatch) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  });

  if (nav && indicator && !header?.classList.contains('is-compact-nav')) {
    const activeLink = desktopLinks.find((l) => l.getAttribute('data-nav-section') === sectionId);
    if (activeLink && activeLink.offsetWidth > 0) {
      nav.style.setProperty('--ind-x', `${activeLink.offsetLeft}px`);
      nav.style.setProperty('--ind-w', `${activeLink.offsetWidth}px`);
      indicator.classList.add('is-visible');
    }
  }

  document.querySelectorAll('.mobile-bottom-nav .bottom-nav-item[data-nav-section]').forEach((item) => {
    item.classList.toggle('is-active', item.getAttribute('data-nav-section') === sectionId);
  });
}

function computeActiveSectionFromScroll() {
  const scrollBottom = window.scrollY + window.innerHeight;
  const docHeight = document.documentElement.scrollHeight;
  if (docHeight - scrollBottom <= 48) {
    return SPY_SECTIONS[SPY_SECTIONS.length - 1];
  }

  const headerHeight = qs('.site-header')?.offsetHeight || 68;
  const triggerLine = headerHeight + Math.min(200, window.innerHeight * 0.28);
  let active = SPY_SECTIONS[0];

  for (const id of SPY_SECTIONS) {
    const el = document.getElementById(id);
    if (!el) continue;
    const rect = el.getBoundingClientRect();
    if (rect.top <= triggerLine) {
      active = id;
    }
  }
  return active;
}

function initScrollSpy() {
  let ticking = false;

  const syncFromScroll = () => {
    ticking = false;
    if (Date.now() < spyLockUntil) return;
    const nextSection = computeActiveSectionFromScroll();
    if (nextSection !== state.activeNavSection) {
      updateNavIndicator(nextSection);
    }
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(syncFromScroll);
      }
    },
    { passive: true }
  );

  document.querySelectorAll('[data-nav-section]').forEach((link) => {
    link.addEventListener('click', () => {
      const targetId = link.getAttribute('data-nav-section');
      if (!targetId) return;
      spyLockUntil = Date.now() + 650;
      updateNavIndicator(targetId);
    });
  });

  const handleLayoutChange = () => {
    updateHeaderCompactMode();
    updateNavIndicator(state.activeNavSection);
  };

  window.addEventListener('resize', handleLayoutChange, { passive: true });
  document.fonts?.ready?.then(handleLayoutChange);
  updateHeaderCompactMode();
  updateNavIndicator(computeActiveSectionFromScroll());
}

/* ==========================================================================
   Auth Header & ASN Home Presence Card Sync
   ========================================================================== */

function syncAuthUI() {
  const session = getSession();
  const authBtn = qs('#auth-header-btn');
  const drawerAuthBtn = qs('#drawer-auth-btn');
  const asnBanner = qs('#asn-presence-banner');

  if (authBtn) {
    if (session) {
      const initials = session.name
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase() || '')
        .join('');
      authBtn.innerHTML = `<span class="auth-avatar" aria-hidden="true">${escapeHtml(initials || 'PK')}</span><span class="auth-name-label">${escapeHtml(session.name)}</span>`;
      authBtn.setAttribute('aria-label', `Profil akun ${session.name}`);
      authBtn.setAttribute('title', session.name);
    } else {
      authBtn.textContent = 'Masuk';
      authBtn.setAttribute('aria-label', 'Masuk ke akun Pusaka');
      authBtn.removeAttribute('title');
    }
  }

  if (drawerAuthBtn) {
    drawerAuthBtn.textContent = session ? `Akun: ${session.name}` : 'Masuk / Akun Simulasi';
  }

  if (asnBanner) {
    const showAsn = Boolean(session && session.role === 'asn');
    asnBanner.hidden = !showAsn;
    if (showAsn) {
      qs('#asn-banner-name').textContent = `${session.name} (${session.identifier})`;
      const log = getAttendanceLog();
      qs('#asn-banner-status').textContent =
        log.length > 0
          ? `Terakhir dicatat: ${log[0].action} (${log[0].mode}) pukul ${log[0].time} · ${log[0].date}`
          : `${session.unit} · Belum ada catatan presensi hari ini.`;
    }
  }

  window.requestAnimationFrame(() => {
    updateHeaderCompactMode();
    updateNavIndicator(state.activeNavSection);
  });
}

function triggerLoginModal() {
  openLoginModal({
    openModal,
    closeModal,
    onAuthChange: syncAuthUI
  });
}

function triggerSettingsModal(initialTab = 'appearance') {
  openSettingsModal({
    openModal,
    closeModal,
    state,
    initialTab,
    onThemeChange: applyTheme,
    onFontScaleChange: applyFontScale,
    onReducedMotionChange: applyReducedMotion,
    onDefaultMethodChange: (methodKey) => {
      localStorage.setItem('pusaka-default-method', methodKey);
      setMethod(methodKey);
    },
    onDefaultCityChange: (cityId) => {
      localStorage.setItem('pusaka-default-city', cityId);
      setCity(cityId);
    },
    onPrayerReminderChange: () => {
      renderPrayerReminderBar();
    },
    onTestAdzanReminder: (prayerKey) => triggerAdzanSimulation(prayerKey),
    onAuthChange: syncAuthUI
  });
}

/* ==========================================================================
   Global Live Search
   ========================================================================== */

function collectSearchItems() {
  const items = [];
  RELIGIONS.forEach((rel) => {
    items.push({
      type: 'Keagamaan',
      title: `Agama ${rel.name}: ${rel.tagline}`,
      desc: rel.summary,
      action: () => openReligionDetail(rel.id)
    });
  });
  EDUCATION_VIDEOS.forEach((vid) => {
    items.push({
      type: 'Video Edukasi',
      title: vid.title,
      desc: vid.summary,
      action: () => {
        state.activeVideoFaith = 'all';
        renderVideoFilters();
        renderVideoPlaylist();
        selectVideo(vid.id);
        qs('#pendidikan')?.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
  EDUCATION_PILLARS.forEach((pil) => {
    items.push({
      type: 'Pendidikan',
      title: pil.title,
      desc: pil.description,
      action: () => openPillarWorkspace(pil.mode)
    });
  });
  PUSAKA_SERVICES.forEach((srv) => {
    items.push({
      type: srv.badge,
      title: srv.title,
      desc: srv.shortDesc,
      action: () => openServiceDetail(srv.id)
    });
  });
  return items;
}

const ALL_SEARCH_ITEMS = collectSearchItems();

function renderSearchResults(query) {
  const panel = qs('#global-search-results');
  const clearBtn = qs('#global-search-clear');
  const trimmed = query.trim().toLowerCase();

  if (clearBtn) clearBtn.toggleAttribute('hidden', trimmed.length === 0);
  if (!panel) return;

  if (!trimmed) {
    panel.hidden = true;
    panel.innerHTML = '';
    return;
  }

  const matches = ALL_SEARCH_ITEMS.filter((item) =>
    `${item.title} ${item.desc} ${item.type}`.toLowerCase().includes(trimmed)
  ).slice(0, 8);

  panel.hidden = false;

  if (matches.length === 0) {
    panel.innerHTML = `
      <div class="search-results-header">
        <span>Hasil untuk "${escapeHtml(query.trim())}"</span>
        <span>0 ditemukan</span>
      </div>
      <p style="font-size: var(--text-sm); color: var(--text-muted); margin-bottom: var(--space-3);">
        Tidak ada layanan atau materi yang cocok dengan kata kunci tersebut. Coba kata seperti <strong>Halal</strong>, <strong>Haji</strong>, <strong>Nikah</strong>, <strong>EMIS</strong>, atau nama agama.
      </p>
      <button type="button" class="btn btn-secondary" id="reset-global-search-btn">Atur Ulang Pencarian</button>
    `;
    qs('#reset-global-search-btn')?.addEventListener('click', () => {
      const input = qs('#global-search-input');
      if (input) {
        input.value = '';
        input.focus();
      }
      renderSearchResults('');
    });
    return;
  }

  panel.innerHTML = `
    <div class="search-results-header">
      <span>Hasil untuk "${escapeHtml(query.trim())}"</span>
      <span>${matches.length} hasil teratas</span>
    </div>
    <ul class="search-result-list">
      ${matches
        .map(
          (item, idx) => `
          <li>
            <button type="button" class="search-result-item" data-search-idx="${idx}">
              <span>
                <span class="search-result-title" style="display: block;">${escapeHtml(item.title)}</span>
                <span class="search-result-desc">${escapeHtml(item.desc.slice(0, 110))}…</span>
              </span>
              <span class="badge">${escapeHtml(item.type)}</span>
            </button>
          </li>
        `
        )
        .join('')}
    </ul>
  `;

  panel.querySelectorAll('[data-search-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-search-idx'));
      panel.hidden = true;
      matches[idx]?.action();
    });
  });
}

function initGlobalSearch() {
  const input = qs('#global-search-input');
  const clearBtn = qs('#global-search-clear');

  input?.addEventListener('input', (e) => renderSearchResults(e.target.value));
  clearBtn?.addEventListener('click', () => {
    if (input) {
      input.value = '';
      input.focus();
    }
    renderSearchResults('');
  });

  document.querySelectorAll('[data-quick-query]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const val = btn.getAttribute('data-quick-query') || '';
      if (input) {
        input.value = val;
        input.focus();
      }
      renderSearchResults(val);
    });
  });
}

/* ==========================================================================
   Prayer Times & Cross-Platform Qibla Compass
   ========================================================================== */

let latestPrayerEntries = [];
let latestQibla = calculateQibla(state.coords.lat, state.coords.lng);
const needleSmoother = createAngleSmoother(1);

function setMethod(methodKey) {
  state.methodKey = methodKey;
  document.querySelectorAll('[data-method]').forEach((b) => {
    b.setAttribute('aria-pressed', String(b.getAttribute('data-method') === methodKey));
  });
  renderPrayerAndQibla();
}

function setCity(cityId) {
  const found = INDONESIAN_CITIES.find((c) => c.id === cityId);
  if (!found) return;
  state.cityId = found.id;
  state.coords = { ...found, isCustomGps: false };
  const select = qs('#city-select');
  if (select) select.value = found.id;
  const banner = qs('#location-status-banner');
  if (banner) banner.hidden = true;
  renderPrayerAndQibla();
}

function renderPrayerAndQibla() {
  const now = new Date();
  const { method, entries } = calculatePrayerTimes({
    date: now,
    lat: state.coords.lat,
    lng: state.coords.lng,
    tz: state.coords.tz,
    methodKey: state.methodKey
  });
  latestPrayerEntries = entries;

  const dates = formatIndonesianDates(now);
  const status = getNextPrayerStatus(entries, state.coords.tz, now);

  qs('#active-location-label').textContent = state.coords.isCustomGps
    ? `${state.coords.name} (${state.coords.lat.toFixed(2)}, ${state.coords.lng.toFixed(2)} · ${state.coords.tzLabel})`
    : `${state.coords.name} (${state.coords.tzLabel})`;

  qs('#gregorian-date').textContent = dates.gregorian;
  qs('#hijri-date').textContent = `${dates.hijri} · ${method.hijriNote}`;
  qs('#next-prayer-name').textContent = `${status.nextLabel} (${status.nextTime})`;
  qs('#next-prayer-countdown').textContent = status.countdown;
  qs('#prayer-method-note').textContent = method.description;

  const grid = qs('#prayer-times-grid');
  grid.innerHTML = entries
    .map((entry) => {
      const isNext = entry.key === status.nextKey;
      return `
        <div class="prayer-tile ${isNext ? 'is-next' : ''}" role="listitem">
          <span class="prayer-tile-label">${escapeHtml(entry.label)}</span>
          <span class="prayer-tile-time tabular-nums">${escapeHtml(entry.time)}</span>
        </div>
      `;
    })
    .join('');

  latestQibla = calculateQibla(state.coords.lat, state.coords.lng);
  qs('#qibla-bearing-val').textContent = `${latestQibla.bearing}°`;
  qs('#qibla-distance-val').textContent = `${latestQibla.distanceKm.toLocaleString('id-ID')} km`;
  updateCompassVisuals(state.currentHeading, null);
  renderPrayerReminderBar();
}

let adzanAudioCtx = null;
let adzanToastTimer = null;
let lastTriggeredAdzanKey = '';

function isPrayerReminderEnabled() {
  return localStorage.getItem('pusaka-prayer-reminder') === 'true';
}

function isPrayerReminderSoundEnabled() {
  return localStorage.getItem('pusaka-prayer-reminder-sound') !== 'false';
}

function playAdzanChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;
    if (!adzanAudioCtx) {
      adzanAudioCtx = new AudioCtx();
    }
    if (adzanAudioCtx.state === 'suspended') {
      adzanAudioCtx.resume();
    }
    const notes = [523.25, 659.25, 783.99];
    const startAt = adzanAudioCtx.currentTime + 0.02;
    notes.forEach((freq, idx) => {
      const osc = adzanAudioCtx.createOscillator();
      const gain = adzanAudioCtx.createGain();
      const noteStart = startAt + idx * 0.24;
      const noteEnd = noteStart + 0.48;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, noteStart);
      gain.gain.setValueAtTime(0.0001, noteStart);
      gain.gain.exponentialRampToValueAtTime(0.14, noteStart + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, noteEnd);
      osc.connect(gain);
      gain.connect(adzanAudioCtx.destination);
      osc.start(noteStart);
      osc.stop(noteEnd + 0.02);
    });
    return true;
  } catch {
    return false;
  }
}

function hideAdzanToast() {
  const toast = qs('#adzan-toast');
  if (!toast) return;
  toast.hidden = true;
  if (adzanToastTimer) {
    window.clearTimeout(adzanToastTimer);
    adzanToastTimer = null;
  }
}

function showAdzanNotification({ prayerLabel, prayerTime, isSimulation = false }) {
  const toast = qs('#adzan-toast');
  if (!toast) return;

  const soundOn = isPrayerReminderSoundEnabled();
  const played = soundOn ? playAdzanChime() : false;
  const methodLabel = state.methodKey === 'khgt' ? 'Muhammadiyah (KHGT)' : 'Kemenag RI';
  const soundNote = !soundOn
    ? 'Mode visual aktif (nada penanda dimatikan di Pengaturan).'
    : played
      ? 'Nada penanda lembut diputar.'
      : 'Nada penanda siap (ketuk Putar Ulang Nada jika audio browser dibisukan).';

  toast.innerHTML = `
    <div class="adzan-toast-head">
      <div style="display: grid; gap: 4px; min-width: 0;">
        <span class="badge ${isSimulation ? 'badge-warm' : ''}" style="justify-self: start;">
          ${isSimulation ? 'Simulasi Pengingat Adzan' : 'Waktu Sholat Tiba'}
        </span>
        <strong style="font-family: var(--font-heading); font-size: var(--text-base); color: var(--text-primary);">
          Waktu Sholat ${escapeHtml(prayerLabel)} (${escapeHtml(prayerTime)} ${escapeHtml(state.coords.tzLabel)})
        </strong>
      </div>
      <button type="button" id="adzan-toast-close-btn" class="btn btn-close-red" aria-label="Tutup pengingat adzan">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <line x1="18" y1="6" x2="6" y2="18"/>
          <line x1="6" y1="6" x2="18" y2="18"/>
        </svg>
        <span>Tutup</span>
      </button>
    </div>
    <p style="font-size: var(--text-sm); color: var(--text-body);">
      Lokasi: <strong>${escapeHtml(state.coords.name)}</strong> · Standar ${escapeHtml(methodLabel)}.
    </p>
    <p style="font-size: var(--text-xs); color: var(--text-muted);">${escapeHtml(soundNote)}</p>
    <div class="adzan-toast-actions">
      <button type="button" id="adzan-toast-replay-btn" class="btn btn-secondary">Putar Ulang Nada</button>
      <button type="button" id="adzan-toast-settings-btn" class="btn btn-primary">Atur Pengingat</button>
    </div>
  `;

  toast.hidden = false;
  qs('#adzan-toast-close-btn')?.addEventListener('click', hideAdzanToast);
  qs('#adzan-toast-replay-btn')?.addEventListener('click', () => {
    playAdzanChime();
  });
  qs('#adzan-toast-settings-btn')?.addEventListener('click', () => {
    hideAdzanToast();
    triggerSettingsModal('prayer');
  });

  if (adzanToastTimer) {
    window.clearTimeout(adzanToastTimer);
  }
  adzanToastTimer = window.setTimeout(hideAdzanToast, 12000);
}

function triggerAdzanSimulation(prayerKey = 'next') {
  if (latestPrayerEntries.length === 0) return '';
  let targetLabel = '';
  let targetTime = '';

  if (prayerKey === 'next') {
    const status = getNextPrayerStatus(latestPrayerEntries, state.coords.tz, new Date());
    targetLabel = status.nextLabel;
    targetTime = status.nextTime;
  } else {
    const found = latestPrayerEntries.find((e) => e.key === prayerKey);
    if (found) {
      targetLabel = found.label;
      targetTime = found.time;
    } else {
      const status = getNextPrayerStatus(latestPrayerEntries, state.coords.tz, new Date());
      targetLabel = status.nextLabel;
      targetTime = status.nextTime;
    }
  }

  showAdzanNotification({
    prayerLabel: targetLabel,
    prayerTime: targetTime,
    isSimulation: true
  });
  return `${targetLabel} (${targetTime})`;
}

function renderPrayerReminderBar() {
  const bar = qs('#prayer-reminder-bar');
  if (!bar) return;

  if (!isPrayerReminderEnabled()) {
    bar.hidden = true;
    bar.innerHTML = '';
    return;
  }

  const soundLabel = isPrayerReminderSoundEnabled() ? 'Nada aktif' : 'Visual saja';
  bar.hidden = false;
  bar.innerHTML = `
    <div style="display: inline-flex; align-items: center; gap: var(--space-2); min-width: 0;">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="color: var(--brand-primary); flex-shrink: 0;">
        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
        <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
      </svg>
      <span><strong>Pengingat Adzan Aktif</strong> · ${escapeHtml(soundLabel)}</span>
    </div>
    <div style="display: inline-flex; flex-wrap: wrap; gap: var(--space-2);">
      <button type="button" id="prayer-bar-test-btn" class="btn btn-secondary" style="min-height: 36px; padding: var(--space-1) var(--space-3); font-size: var(--text-xs);">Uji Notifikasi</button>
      <button type="button" id="prayer-bar-settings-btn" class="btn btn-ghost" style="min-height: 36px; padding: var(--space-1) var(--space-2); font-size: var(--text-xs);">Atur</button>
    </div>
  `;

  qs('#prayer-bar-test-btn')?.addEventListener('click', () => {
    triggerAdzanSimulation('next');
  });
  qs('#prayer-bar-settings-btn')?.addEventListener('click', () => {
    triggerSettingsModal('prayer');
  });
}

function updatePrayerCountdownOnly() {
  if (latestPrayerEntries.length === 0) return;
  const now = new Date();
  const status = getNextPrayerStatus(latestPrayerEntries, state.coords.tz, now);
  qs('#next-prayer-name').textContent = `${status.nextLabel} (${status.nextTime})`;
  qs('#next-prayer-countdown').textContent = status.countdown;

  if (isPrayerReminderEnabled()) {
    const dueEntry = latestPrayerEntries.find((entry) => entry.isFardhu && entry.time === status.localClock);
    if (dueEntry) {
      const triggerKey = `${now.toISOString().slice(0, 10)}:${dueEntry.key}`;
      if (lastTriggeredAdzanKey !== triggerKey) {
        lastTriggeredAdzanKey = triggerKey;
        showAdzanNotification({
          prayerLabel: dueEntry.label,
          prayerTime: dueEntry.time,
          isSimulation: false
        });
      }
    }
  }
}

function updateCompassVisuals(headingDeg, continuousHeading) {
  state.currentHeading = headingDeg;
  const ring = qs('#compass-ring-rotator');
  const needle = qs('#qibla-needle-rotator');
  const guide = qs('#qibla-guidance-box');

  const cont = typeof continuousHeading === 'number' ? continuousHeading : headingDeg;
  const needleTarget = needleSmoother.update(latestQibla.bearing - headingDeg).continuous;

  if (ring) ring.style.transform = `rotate(${-cont}deg)`;
  if (needle) needle.style.transform = `rotate(${needleTarget}deg)`;

  const turn = getTurnInstruction(headingDeg, latestQibla.bearing);
  if (guide) {
    guide.textContent = `${turn.text} (Kiblat ${latestQibla.bearing}° dari Utara)`;
    guide.classList.toggle('is-aligned', turn.aligned);
  }
}

function showLocationStatus(message, isWarn = false) {
  const banner = qs('#location-status-banner');
  if (!banner) return;
  banner.hidden = false;
  banner.textContent = message;
  banner.classList.toggle('is-warn', isWarn);
}

function initPrayerAndQibla() {
  const select = qs('#city-select');
  if (select) {
    select.innerHTML = INDONESIAN_CITIES.map(
      (c) => `<option value="${c.id}" ${c.id === state.cityId ? 'selected' : ''}>${escapeHtml(c.name)} (${c.tzLabel})</option>`
    ).join('');

    select.addEventListener('change', (e) => setCity(e.target.value));
  }

  document.querySelectorAll('[data-method]').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.getAttribute('data-method') === state.methodKey));
    btn.addEventListener('click', () => setMethod(btn.getAttribute('data-method')));
  });

  qs('#detect-location-btn')?.addEventListener('click', () => {
    if (!('geolocation' in navigator)) {
      showLocationStatus('Browser Anda tidak mendukung deteksi lokasi otomatis. Silakan pilih kota dari daftar.', true);
      return;
    }

    showLocationStatus('Mendeteksi koordinat lokasi Anda…', false);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;
        const tzInfo = inferIndonesiaTimezone(lng);
        const nearby = findNearestCity(lat, lng, INDONESIAN_CITIES);
        const label = nearby ? `Sekitar ${nearby.city.name}` : 'Lokasi GPS Anda';

        state.coords = {
          name: label,
          lat,
          lng,
          tz: tzInfo.tz,
          tzLabel: tzInfo.tzLabel,
          isCustomGps: true
        };
        if (nearby && select) {
          select.value = nearby.city.id;
        }
        showLocationStatus(
          `Lokasi terdeteksi: ${label} (${lat.toFixed(4)}, ${lng.toFixed(4)} · ${tzInfo.tzLabel}). Jadwal sholat dan sudut kiblat telah diperbarui.`,
          false
        );
        renderPrayerAndQibla();
      },
      (err) => {
        const reason =
          err.code === 1
            ? 'Izin lokasi ditolak oleh pengguna/browser.'
            : 'Lokasi perangkat tidak tersedia saat ini.';
        showLocationStatus(`${reason} Anda tetap dapat memilih kota secara manual dari daftar di atas.`, true);
      },
      { enableHighAccuracy: false, timeout: 8000, maximumAge: 300000 }
    );
  });

  const simBox = qs('#qibla-sim-box');
  const simToggle = qs('#compass-sim-toggle-btn');
  const compassToggle = qs('#compass-toggle-btn');
  const statusEl = qs('#compass-status-text');
  const slider = qs('#qibla-heading-slider');
  const simHeadingVal = qs('#qibla-sim-heading-val');

  const compassCtrl = createCompassController({
    onHeading: (heading, continuous, source) => {
      updateCompassVisuals(heading, continuous);
      if (statusEl) {
        statusEl.textContent = `${source} · Arah hadap: ${Math.round(heading)}°`;
      }
    },
    onStatusChange: (status, msg) => {
      if (statusEl) statusEl.textContent = msg;
      if (compassToggle) {
        compassToggle.textContent = status === 'listening' ? 'Hentikan Kompas Perangkat' : 'Aktifkan Kompas Perangkat';
      }
    },
    onFallbackNeeded: () => {
      if (simBox) simBox.hidden = false;
      if (simToggle) simToggle.setAttribute('aria-expanded', 'true');
    }
  });

  compassToggle?.addEventListener('click', () => {
    needleSmoother.reset(latestQibla.bearing - state.currentHeading);
    compassCtrl.start();
  });

  simToggle?.addEventListener('click', () => {
    if (!simBox) return;
    const nextHidden = !simBox.hidden;
    simBox.hidden = nextHidden;
    simToggle.setAttribute('aria-expanded', String(!nextHidden));
  });

  slider?.addEventListener('input', (e) => {
    const val = Number(e.target.value);
    if (simHeadingVal) simHeadingVal.textContent = `${val}°`;
    updateCompassVisuals(val, val);
  });

  renderPrayerAndQibla();
  window.setInterval(updatePrayerCountdownOnly, 1000);
}

/* ==========================================================================
   Keagamaan (6 Agama) - Lengkap & Interaktif
   ========================================================================== */

function openReligionDetail(religionId) {
  openReligionWorkspace(religionId, {
    openModal,
    onOpenService: (srvId) => openServiceDetail(srvId)
  });
}

function renderReligions() {
  const container = qs('#religions-grid');
  if (!container) return;

  container.innerHTML = RELIGIONS.map(
    (rel) => `
    <article class="card religion-card" aria-labelledby="rel-title-${rel.id}">
      <div style="display: grid; gap: var(--space-3);">
        <div class="religion-head">
          <span class="religion-icon-wrap">${RELIGION_ICONS[rel.iconKey] || ''}</span>
          <div>
            <h3 id="rel-title-${rel.id}" class="religion-name">${escapeHtml(rel.name)}</h3>
            <p class="religion-tagline">${escapeHtml(rel.tagline)}</p>
          </div>
        </div>
        <p class="religion-summary">
          <strong>Isi fitur:</strong> ${escapeHtml(rel.summary)}
        </p>
        <div class="religion-tags">
          ${rel.highlights.map((tag) => `<span class="badge">${escapeHtml(tag)}</span>`).join('')}
        </div>
      </div>

      <button type="button" class="btn btn-secondary" data-religion-id="${rel.id}">
        Buka Fitur ${escapeHtml(rel.name)}
      </button>
    </article>
  `
  ).join('');

  container.querySelectorAll('[data-religion-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openReligionDetail(btn.getAttribute('data-religion-id'));
    });
  });
}

/* ==========================================================================
   Pendidikan (Filter Video Lintas 6 Agama + Institusi Crest & Maps)
   ========================================================================== */

function openPillarWorkspace(mode) {
  if (mode === 'institutions') {
    openInstitutionsWorkspace({ openModal });
  } else if (mode === 'emis-info') {
    openEmisWorkspace({ openModal });
  } else {
    openDigitalLibraryWorkspace({ openModal });
  }
}

function selectVideo(videoId) {
  const video = EDUCATION_VIDEOS.find((v) => v.id === videoId) || EDUCATION_VIDEOS[0];
  state.activeVideoId = video.id;

  const iframe = qs('#edu-video-iframe');
  if (iframe) {
    iframe.src = `https://www.youtube.com/embed/${video.id}?rel=0`;
    iframe.title = video.title;
  }

  qs('#active-video-category').textContent = video.category;
  qs('#active-video-title').textContent = video.title;
  qs('#active-video-channel').textContent = video.channel;
  qs('#active-video-summary').textContent = video.summary;

  const extLink = qs('#active-video-external');
  if (extLink) extLink.href = `https://www.youtube.com/watch?v=${video.id}`;

  const list = qs('#active-video-takeaways');
  if (list) {
    list.innerHTML = video.keyTakeaways.map((point) => `<li>${escapeHtml(point)}</li>`).join('');
  }

  document.querySelectorAll('[data-video-id]').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.getAttribute('data-video-id') === video.id));
  });
}

function renderVideoFilters() {
  const filterWrap = qs('#video-faith-filters');
  if (!filterWrap) return;

  filterWrap.innerHTML = VIDEO_FAITH_FILTERS.map(
    (f) => `
    <button
      type="button"
      class="workspace-tab-btn"
      data-video-faith="${f.id}"
      aria-pressed="${String(f.id === state.activeVideoFaith)}"
    >
      ${escapeHtml(f.label)}
    </button>
  `
  ).join('');

  filterWrap.querySelectorAll('[data-video-faith]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeVideoFaith = btn.getAttribute('data-video-faith');
      state.videoListExpanded = false;
      renderVideoFilters();
      renderVideoPlaylist();
    });
  });
}

function renderVideoPlaylist() {
  const playlist = qs('#video-playlist-grid');
  const toggleWrap = qs('#video-playlist-toggle-wrap');
  if (!playlist) return;

  const INITIAL_VIDEO_COUNT = 3;
  const filtered =
    state.activeVideoFaith === 'all'
      ? EDUCATION_VIDEOS
      : EDUCATION_VIDEOS.filter((v) => v.faithId === state.activeVideoFaith);

  if (!filtered.some((v) => v.id === state.activeVideoId) && filtered.length > 0) {
    selectVideo(filtered[0].id);
  }

  const shouldShowToggle = filtered.length > INITIAL_VIDEO_COUNT;
  const visibleVideos =
    !shouldShowToggle || state.videoListExpanded
      ? filtered
      : filtered.slice(0, INITIAL_VIDEO_COUNT);

  playlist.innerHTML = visibleVideos
    .map(
      (vid) => `
      <button
        type="button"
        class="video-playlist-btn"
        data-video-id="${vid.id}"
        aria-pressed="${String(vid.id === state.activeVideoId)}"
      >
        <span class="badge">${escapeHtml(vid.category)}</span>
        <span class="video-playlist-title">${escapeHtml(vid.title)}</span>
        <span class="video-playlist-meta">${escapeHtml(vid.channel)} · Klik untuk putar &amp; baca ringkasan</span>
      </button>
    `
    )
    .join('');

  playlist.querySelectorAll('[data-video-id]').forEach((btn) => {
    btn.addEventListener('click', () => selectVideo(btn.getAttribute('data-video-id')));
  });

  if (toggleWrap) {
    if (shouldShowToggle) {
      const remaining = filtered.length - INITIAL_VIDEO_COUNT;
      toggleWrap.innerHTML = `
        <button type="button" id="video-more-toggle-btn" class="btn btn-secondary" aria-expanded="${String(state.videoListExpanded)}">
          ${state.videoListExpanded ? 'Tampilkan Lebih Sedikit' : `Lihat Lebih Banyak (${remaining} video lainnya)`}
        </button>
      `;
      qs('#video-more-toggle-btn')?.addEventListener('click', () => {
        state.videoListExpanded = !state.videoListExpanded;
        renderVideoPlaylist();
      });
    } else {
      toggleWrap.innerHTML = '';
    }
  }
}

function renderEducationSection() {
  renderVideoFilters();
  renderVideoPlaylist();
  selectVideo(state.activeVideoId);

  const pillarsGrid = qs('#edu-pillars-grid');
  if (pillarsGrid) {
    pillarsGrid.innerHTML = EDUCATION_PILLARS.map(
      (pillar) => `
      <article class="card pillar-card">
        <div style="display: grid; gap: var(--space-3);">
          <div>
            <span class="section-eyebrow">${escapeHtml(pillar.subtitle)}</span>
            <h3 style="font-size: var(--text-xl); margin-top: var(--space-1);">${escapeHtml(pillar.title)}</h3>
          </div>
          <p class="pillar-desc" style="font-size: var(--text-sm); color: var(--text-body);">${escapeHtml(pillar.description)}</p>
          <ul class="pillar-list">
            ${pillar.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}
          </ul>
        </div>
        <button type="button" class="btn btn-secondary" data-pillar-mode="${escapeHtml(pillar.mode)}">
          ${escapeHtml(pillar.ctaLabel)}
        </button>
      </article>
    `
    ).join('');

    pillarsGrid.querySelectorAll('[data-pillar-mode]').forEach((btn) => {
      btn.addEventListener('click', () => openPillarWorkspace(btn.getAttribute('data-pillar-mode')));
    });
  }
}

/* ==========================================================================
   Layanan Pusaka (Self-Contained In-App Workspaces)
   ========================================================================== */

function openServiceDetail(serviceId) {
  openServiceWorkspace(serviceId, {
    openModal,
    closeModal,
    onOpenLogin: triggerLoginModal,
    onAttendanceSaved: syncAuthUI,
    onOpenLiveAgent: openLiveAgentWidget
  });
}

function renderServiceTabs() {
  const tablist = qs('#service-tablist');
  if (!tablist) return;

  tablist.innerHTML = SERVICE_CATEGORIES.map(
    (cat) => `
    <button
      type="button"
      role="tab"
      id="tab-${cat.id}"
      class="tab-btn"
      aria-selected="${String(cat.id === state.activeServiceTab)}"
      tabindex="${cat.id === state.activeServiceTab ? '0' : '-1'}"
      data-service-tab="${cat.id}"
    >
      ${escapeHtml(cat.label)}
    </button>
  `
  ).join('');

  const tabButtons = Array.from(tablist.querySelectorAll('[role="tab"]'));
  tabButtons.forEach((btn, index) => {
    btn.addEventListener('click', () => {
      activateServiceTab(btn.getAttribute('data-service-tab'));
    });

    btn.addEventListener('keydown', (e) => {
      let targetIdx = null;
      if (e.key === 'ArrowRight') targetIdx = (index + 1) % tabButtons.length;
      else if (e.key === 'ArrowLeft') targetIdx = (index - 1 + tabButtons.length) % tabButtons.length;
      else if (e.key === 'Home') targetIdx = 0;
      else if (e.key === 'End') targetIdx = tabButtons.length - 1;

      if (targetIdx !== null) {
        e.preventDefault();
        tabButtons[targetIdx].focus();
        activateServiceTab(tabButtons[targetIdx].getAttribute('data-service-tab'));
      }
    });
  });
}

function activateServiceTab(tabId) {
  state.activeServiceTab = tabId;
  document.querySelectorAll('[data-service-tab]').forEach((btn) => {
    const selected = btn.getAttribute('data-service-tab') === tabId;
    btn.setAttribute('aria-selected', String(selected));
    btn.setAttribute('tabindex', selected ? '0' : '-1');
  });
  renderServicesGrid();
}

function renderServicesGrid() {
  const grid = qs('#services-grid');
  const countEl = qs('#services-count-label');
  if (!grid) return;

  const kw = state.serviceKeyword.trim().toLowerCase();
  const filtered = PUSAKA_SERVICES.filter((srv) => {
    const matchesTab = state.activeServiceTab === 'populer' ? srv.popular : srv.category === state.activeServiceTab;
    const matchesKeyword = !kw || `${srv.title} ${srv.shortDesc} ${srv.badge}`.toLowerCase().includes(kw);
    return matchesTab && matchesKeyword;
  });

  if (countEl) {
    countEl.textContent = `${filtered.length} layanan ditampilkan`;
  }

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="empty-state-box" style="grid-column: 1 / -1;">
        <h3 style="font-size: var(--text-lg);">Layanan tidak ditemukan di kategori ini</h3>
        <p style="font-size: var(--text-sm); color: var(--text-muted); max-width: 46ch;">
          Tidak ada layanan yang cocok dengan kata kunci “${escapeHtml(state.serviceKeyword.trim())}”. Anda dapat menghapus filter atau mencari di seluruh kategori lewat pencarian atas.
        </p>
        <button type="button" id="clear-service-filter-btn" class="btn btn-primary">Tampilkan Semua Layanan Kategori Ini</button>
      </div>
    `;
    qs('#clear-service-filter-btn')?.addEventListener('click', () => {
      state.serviceKeyword = '';
      const input = qs('#service-filter-input');
      if (input) input.value = '';
      renderServicesGrid();
    });
    return;
  }

  grid.innerHTML = filtered
    .map(
      (srv) => `
      <article class="card service-card">
        <div class="service-card-top">
          <div>
            <span class="badge ${srv.category === 'asn' ? 'badge-warm' : ''}">${escapeHtml(srv.badge)}</span>
          </div>
          <h3 class="service-title">${escapeHtml(srv.title)}</h3>
          <p class="service-desc">${escapeHtml(srv.shortDesc)}</p>
        </div>

        <button type="button" class="btn btn-primary" data-service-detail="${srv.id}">
          ${escapeHtml(srv.ctaLabel)}
        </button>
      </article>
    `
    )
    .join('');

  grid.querySelectorAll('[data-service-detail]').forEach((btn) => {
    btn.addEventListener('click', () => openServiceDetail(btn.getAttribute('data-service-detail')));
  });
}

function initServices() {
  renderServiceTabs();
  renderServicesGrid();

  qs('#service-filter-input')?.addEventListener('input', (e) => {
    state.serviceKeyword = e.target.value;
    renderServicesGrid();
  });

  qs('#asn-quick-checkin-btn')?.addEventListener('click', () => {
    recordAsnAttendance('Presensi Masuk', 'WFO (Kantor)');
    syncAuthUI();
  });

  qs('#asn-open-workspace-btn')?.addEventListener('click', () => {
    openServiceDetail('presensi-asn');
  });
}

/* ==========================================================================
   Conventional Interactive Calendar (Multi-Year 2025-2028) & News Reader
   ========================================================================== */

const CALENDAR_FAITH_FILTERS = [
  { id: 'all', label: 'Semua Agama' },
  { id: 'islam', label: 'Islam' },
  { id: 'kristen', label: 'Kristen' },
  { id: 'katolik', label: 'Katolik' },
  { id: 'hindu', label: 'Hindu' },
  { id: 'buddha', label: 'Buddha' },
  { id: 'khonghucu', label: 'Khonghucu' }
];

function matchesCalendarFaith(ev, faith) {
  if (Array.isArray(ev.faithIds)) {
    return ev.faithIds.includes(faith);
  }
  return ev.faithId === faith;
}

function getFilteredCalendarEvents() {
  const yearEvents = CALENDAR_EVENTS_BY_YEAR[state.calendarYear] || [];
  return yearEvents.filter((ev) => {
    if (state.calendarScope === 'umum') return ev.scope === 'umum';
    if (state.calendarScope === 'keagamaan') {
      if (ev.scope !== 'keagamaan') return false;
      return state.calendarFaith === 'all' || matchesCalendarFaith(ev, state.calendarFaith);
    }
    // Scope "all" (Keduanya): when a specific faith is selected, show ONLY that faith's events
    if (state.calendarFaith !== 'all') {
      return ev.scope === 'keagamaan' && matchesCalendarFaith(ev, state.calendarFaith);
    }
    return true;
  });
}

function formatDateReadable(dateStr) {
  const [y, m, d] = dateStr.split('-').map(Number);
  return `${d} ${MONTH_NAMES_ID[m - 1]} ${y}`;
}

function renderCalendarGrid(filteredEvents) {
  const grid = qs('#calendar-days-grid');
  const monthSelect = qs('#calendar-month-select');
  const yearSelect = qs('#calendar-year-select');
  if (!grid) return;

  if (monthSelect) monthSelect.value = String(state.calendarMonth);
  if (yearSelect) yearSelect.value = String(state.calendarYear);

  const year = state.calendarYear;
  const month = state.calendarMonth;
  const firstWeekday = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const eventsByDate = new Map();
  filteredEvents.forEach((ev) => {
    if (ev.month === month) {
      if (!eventsByDate.has(ev.date)) eventsByDate.set(ev.date, []);
      eventsByDate.get(ev.date).push(ev);
    }
  });

  const cells = [];
  for (let i = 0; i < firstWeekday; i += 1) {
    cells.push('<div class="cal-day-empty" aria-hidden="true"></div>');
  }

  for (let day = 1; day <= daysInMonth; day += 1) {
    const dateKey = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const dayOfWeek = new Date(year, month, day).getDay();
    const isSunday = dayOfWeek === 0;
    const dayEvents = eventsByDate.get(dateKey) || [];
    const isToday = dateKey === '2026-12-02';
    const isSelected = dateKey === state.selectedDate;
    const hasRedDate = dayEvents.some((e) => e.isRedDate);
    const hasReligious = dayEvents.some((e) => e.scope === 'keagamaan' && !e.isRedDate);
    const hasGeneral = dayEvents.some((e) => e.scope === 'umum' && !e.isRedDate);
    const firstEv = dayEvents.find((e) => e.isRedDate) || dayEvents[0];

    const classes = ['cal-day-cell'];
    if (isSunday) classes.push('is-sunday');
    if (hasRedDate) classes.push('is-red-date');
    if (dayEvents.length > 0) classes.push('has-event');
    if (isToday) classes.push('is-today');
    if (isSelected) classes.push('is-selected');

    const dotsHtml =
      dayEvents.length > 0
        ? `<span class="cal-day-dots" aria-hidden="true">${hasRedDate ? '<span class="cal-dot-red"></span>' : ''}${hasReligious ? '<span class="cal-dot-religious"></span>' : ''}${hasGeneral ? '<span class="cal-dot-general"></span>' : ''}</span>`
        : '';

    const tagClass = firstEv
      ? firstEv.isRedDate
        ? 'is-red'
        : firstEv.scope === 'umum'
          ? 'is-general'
          : ''
      : '';
    const tagHtml = firstEv
      ? `<span class="cal-day-tag ${tagClass}">${escapeHtml(firstEv.shortLabel)}</span>`
      : '';

    const ariaParts = [formatDateReadable(dateKey)];
    if (isSunday) ariaParts.push('Hari Minggu');
    if (dayEvents.length > 0) {
      ariaParts.push(dayEvents.map((e) => e.title).join(', '));
    }
    const ariaText = ariaParts.join(': ');

    cells.push(`
      <button
        type="button"
        class="${classes.join(' ')}"
        data-cal-date="${dateKey}"
        aria-label="${escapeHtml(ariaText)}"
        aria-pressed="${String(isSelected)}"
      >
        <span class="cal-day-top">
          <span class="cal-day-num tabular-nums">${day}</span>
          ${dotsHtml}
        </span>
        ${tagHtml}
      </button>
    `);
  }

  grid.innerHTML = cells.join('');

  grid.querySelectorAll('[data-cal-date]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.selectedDate = btn.getAttribute('data-cal-date');
      renderCalendarAll();
    });
  });
}

function renderCalendarDetailAndList(filteredEvents) {
  const detailEl = qs('#calendar-event-detail');
  const listEl = qs('#calendar-holiday-list');
  const countEl = qs('#calendar-count-label');
  const listHeading = qs('#calendar-list-heading');
  const yearNoteEl = qs('#calendar-year-note');

  if (listHeading) {
    listHeading.textContent = `Daftar Hari Besar (${state.calendarYear})`;
  }
  if (yearNoteEl) {
    yearNoteEl.textContent = CALENDAR_YEAR_NOTES[state.calendarYear] || '';
  }

  if (detailEl) {
    const selectedEvents = filteredEvents.filter((ev) => ev.date === state.selectedDate);
    const [selY, selM, selD] = state.selectedDate.split('-').map(Number);
    const isSelectedSunday = new Date(selY, selM - 1, selD).getDay() === 0;
    const activeFaithObj = CALENDAR_FAITH_FILTERS.find((f) => f.id === state.calendarFaith);
    const filterContextText =
      state.calendarScope === 'umum'
        ? 'Hari Besar Umum'
        : state.calendarFaith !== 'all'
          ? `agama ${activeFaithObj?.label || state.calendarFaith}`
          : 'filter aktif';

    if (selectedEvents.length === 0) {
      detailEl.innerHTML = `
        <div style="display: flex; flex-wrap: wrap; gap: var(--space-2); align-items: center;">
          <span class="badge">${escapeHtml(formatDateReadable(state.selectedDate))}</span>
          ${isSelectedSunday ? '<span class="badge badge-danger">Tanggal Merah : Akhir Pekan (Minggu)</span>' : ''}
        </div>
        <strong style="font-family: var(--font-heading); font-size: var(--text-base); color: var(--text-primary);">Tidak ada agenda ${escapeHtml(filterContextText)} pada tanggal ini</strong>
        <p style="font-size: var(--text-xs); color: var(--text-muted);">
          Pilih kotak tanggal bertanda titik warna atau klik salah satu daftar agenda di bawah untuk menyorot tanggalnya.
        </p>
      `;
    } else {
      detailEl.innerHTML = `
        <div style="display: flex; flex-wrap: wrap; gap: var(--space-2); align-items: center;">
          <span class="badge">${escapeHtml(formatDateReadable(state.selectedDate))}</span>
          ${isSelectedSunday ? '<span class="badge badge-danger">Hari Minggu</span>' : ''}
        </div>
        ${selectedEvents
          .map(
            (ev) => `
            <div style="display: grid; gap: 6px; ${selectedEvents.length > 1 ? 'padding-top: var(--space-2); border-top: 1px solid var(--border-subtle);' : ''}">
              <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: var(--space-2);">
                <strong style="font-family: var(--font-heading); font-size: var(--text-base); color: var(--text-primary);">${escapeHtml(ev.title)}</strong>
                <div style="display: flex; flex-wrap: wrap; gap: var(--space-1);">
                  ${
                    ev.isRedDate
                      ? `<span class="badge badge-danger">${ev.holidayKind === 'cuti-bersama' ? 'Tanggal Merah · Cuti Bersama' : 'Tanggal Merah · Libur Nasional'}</span>`
                      : ''
                  }
                  <span class="badge ${ev.scope === 'umum' ? 'badge-warm' : ''}">${escapeHtml(ev.faithLabel)}</span>
                </div>
              </div>
              ${
                ev.isRedDate && ev.redDateReason
                  ? `<p style="font-size: var(--text-xs); font-weight: 700; color: var(--calendar-red-text);">Keterangan Tanggal Merah: ${escapeHtml(ev.redDateReason)}</p>`
                  : ''
              }
              <p style="font-size: var(--text-sm); color: var(--text-body);">${escapeHtml(ev.description)}</p>
            </div>
          `
          )
          .join('')}
      `;
    }
  }

  if (countEl) countEl.textContent = `${filteredEvents.length} agenda`;

  if (listEl) {
    listEl.innerHTML =
      filteredEvents.length === 0
        ? `<li class="modal-feature-item">Tidak ada agenda untuk kombinasi filter ini pada tahun ${state.calendarYear}.</li>`
        : filteredEvents
            .map((ev) => {
              const isActive = ev.date === state.selectedDate;
              return `
                <li>
                  <button type="button" class="holiday-list-btn ${isActive ? 'is-active' : ''}" data-holiday-id="${escapeHtml(ev.id)}">
                    <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: var(--space-2);">
                      <strong style="font-family: var(--font-heading); font-size: var(--text-sm); color: var(--text-primary);">${escapeHtml(ev.title)}</strong>
                      <span class="badge ${ev.isRedDate ? 'badge-danger' : ev.scope === 'umum' ? 'badge-warm' : ''}">${escapeHtml(formatDateReadable(ev.date))}</span>
                    </div>
                    <div style="display: flex; flex-wrap: wrap; gap: var(--space-2); align-items: center;">
                      <span style="font-size: var(--text-xs); color: var(--brand-primary); font-weight: 600;">${escapeHtml(ev.faithLabel)}</span>
                      ${
                        ev.isRedDate
                          ? `<span style="font-size: var(--text-xs); color: var(--calendar-red-text); font-weight: 700;">${ev.holidayKind === 'cuti-bersama' ? 'Cuti Bersama' : 'Libur Nasional'}</span>`
                          : ''
                      }
                    </div>
                    <span style="font-size: var(--text-xs); color: var(--text-body);">${escapeHtml(ev.description)}</span>
                  </button>
                </li>
              `;
            })
            .join('');

    listEl.querySelectorAll('[data-holiday-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-holiday-id');
        const target = filteredEvents.find((e) => e.id === id);
        if (!target) return;
        state.calendarYear = target.year;
        state.calendarMonth = target.month;
        state.selectedDate = target.date;
        renderCalendarAll();
      });
    });
  }
}

function renderCalendarAll() {
  const faithRow = qs('#calendar-filter-row');
  if (faithRow) {
    faithRow.hidden = state.calendarScope === 'umum';
  }
  const filtered = getFilteredCalendarEvents();
  renderCalendarGrid(filtered);
  renderCalendarDetailAndList(filtered);
}

function renderCalendarAndUpdates() {
  const monthSelect = qs('#calendar-month-select');
  if (monthSelect) {
    monthSelect.innerHTML = MONTH_NAMES_ID.map(
      (name, idx) => `<option value="${idx}" ${idx === state.calendarMonth ? 'selected' : ''}>${escapeHtml(name)}</option>`
    ).join('');

    monthSelect.addEventListener('change', (e) => {
      state.calendarMonth = Number(e.target.value);
      state.selectedDate = `${state.calendarYear}-${String(state.calendarMonth + 1).padStart(2, '0')}-01`;
      renderCalendarAll();
    });
  }

  const yearSelect = qs('#calendar-year-select');
  if (yearSelect) {
    yearSelect.innerHTML = CALENDAR_YEARS.map(
      (yr) => `<option value="${yr}" ${yr === state.calendarYear ? 'selected' : ''}>${yr}</option>`
    ).join('');

    yearSelect.addEventListener('change', (e) => {
      state.calendarYear = Number(e.target.value);
      const filteredForYear = getFilteredCalendarEvents();
      const firstEv = filteredForYear[0];
      if (firstEv) {
        state.calendarMonth = firstEv.month;
        state.selectedDate = firstEv.date;
      } else {
        state.selectedDate = `${state.calendarYear}-${String(state.calendarMonth + 1).padStart(2, '0')}-01`;
      }
      renderCalendarAll();
    });
  }

  qs('#cal-prev-btn')?.addEventListener('click', () => {
    if (state.calendarMonth > 0) {
      state.calendarMonth -= 1;
    } else {
      const idx = CALENDAR_YEARS.indexOf(state.calendarYear);
      if (idx > 0) {
        state.calendarYear = CALENDAR_YEARS[idx - 1];
        state.calendarMonth = 11;
      } else {
        state.calendarMonth = 11;
      }
    }
    state.selectedDate = `${state.calendarYear}-${String(state.calendarMonth + 1).padStart(2, '0')}-01`;
    renderCalendarAll();
  });

  qs('#cal-next-btn')?.addEventListener('click', () => {
    if (state.calendarMonth < 11) {
      state.calendarMonth += 1;
    } else {
      const idx = CALENDAR_YEARS.indexOf(state.calendarYear);
      if (idx !== -1 && idx < CALENDAR_YEARS.length - 1) {
        state.calendarYear = CALENDAR_YEARS[idx + 1];
        state.calendarMonth = 0;
      } else {
        state.calendarMonth = 0;
      }
    }
    state.selectedDate = `${state.calendarYear}-${String(state.calendarMonth + 1).padStart(2, '0')}-01`;
    renderCalendarAll();
  });

  qs('#cal-today-btn')?.addEventListener('click', () => {
    state.calendarYear = 2026;
    state.calendarMonth = 11;
    state.selectedDate = '2026-12-02';
    renderCalendarAll();
  });

  document.querySelectorAll('[data-cal-scope]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.calendarScope = btn.getAttribute('data-cal-scope');
      if (state.calendarScope === 'umum') {
        state.calendarFaith = 'all';
      }
      document.querySelectorAll('[data-cal-scope]').forEach((b) => {
        b.setAttribute('aria-pressed', String(b.getAttribute('data-cal-scope') === state.calendarScope));
      });
      renderCalendarFaithButtons();
      renderCalendarAll();
    });
  });

  function renderCalendarFaithButtons() {
    const filterRow = qs('#calendar-filter-row');
    if (!filterRow) return;
    filterRow.innerHTML = CALENDAR_FAITH_FILTERS.map(
      (f) => `
      <button type="button" class="workspace-tab-btn" data-cal-faith="${f.id}" aria-pressed="${String(f.id === state.calendarFaith)}">
        ${escapeHtml(f.label)}
      </button>
    `
    ).join('');

    filterRow.querySelectorAll('[data-cal-faith]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.calendarFaith = btn.getAttribute('data-cal-faith');
        renderCalendarFaithButtons();
        renderCalendarAll();
      });
    });
  }

  renderCalendarFaithButtons();
  renderCalendarAll();

  const updEl = qs('#updates-list');
  if (updEl) {
    updEl.innerHTML = SERVICE_UPDATES.map(
      (item) => `
      <li>
        <button type="button" class="news-card-btn" data-news-id="${escapeHtml(item.id)}">
          <div style="display: flex; flex-wrap: wrap; justify-content: space-between; gap: var(--space-2); align-items: center;">
            <span class="badge">${escapeHtml(item.tag)}</span>
            <span style="font-size: var(--text-xs); color: var(--text-muted);">${escapeHtml(item.date)}</span>
          </div>
          <strong style="font-family: var(--font-heading); font-size: var(--text-sm); color: var(--text-primary);">${escapeHtml(item.title)}</strong>
          <p style="font-size: var(--text-sm); color: var(--text-body);">${escapeHtml(item.description)}</p>
          <span style="font-size: var(--text-xs); color: var(--brand-primary); font-weight: 600;">Baca selengkapnya</span>
        </button>
      </li>
    `
    ).join('');

    updEl.querySelectorAll('[data-news-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openNewsReaderModal(btn.getAttribute('data-news-id'), { openModal });
      });
    });
  }
}

/* ==========================================================================
   Accessible Focus-Trapped Modal & Mobile Drawer
   ========================================================================== */

function getFocusableElements(container) {
  return Array.from(
    container.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])')
  );
}

function handleTrapKeydown(e, container, onClose) {
  if (e.key === 'Escape') {
    onClose();
    return;
  }
  if (e.key !== 'Tab') return;

  const focusables = getFocusableElements(container);
  if (focusables.length === 0) return;

  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  }
}

let activeKeyHandler = null;

function openModal({ eyebrow, title, bodyHtml, wide = false }) {
  const backdrop = qs('#detail-modal-backdrop');
  const dialog = qs('#detail-modal');
  if (!backdrop || !dialog) return;

  state.lastFocusedEl = document.activeElement;
  dialog.classList.toggle('is-wide', wide);
  qs('#modal-eyebrow').textContent = eyebrow;
  qs('#modal-title').textContent = title;
  const modalBody = qs('#modal-body');
  if (modalBody) {
    modalBody.innerHTML = bodyHtml;
    modalBody.scrollTop = 0;
  }

  backdrop.hidden = false;
  document.body.style.overflow = 'hidden';
  qs('#modal-close-btn')?.focus();

  if (activeKeyHandler) {
    document.removeEventListener('keydown', activeKeyHandler);
  }
  activeKeyHandler = (e) => handleTrapKeydown(e, dialog, closeModal);
  document.addEventListener('keydown', activeKeyHandler);
}

function closeModal() {
  const backdrop = qs('#detail-modal-backdrop');
  if (!backdrop || backdrop.hidden) return;
  backdrop.hidden = true;
  document.body.style.overflow = '';
  if (activeKeyHandler) {
    document.removeEventListener('keydown', activeKeyHandler);
    activeKeyHandler = null;
  }
  state.lastFocusedEl?.focus();
}

function openDrawer() {
  const drawer = qs('#mobile-drawer');
  const trigger = qs('#mobile-menu-btn');
  if (!drawer) return;
  state.lastFocusedEl = document.activeElement;
  drawer.hidden = false;
  trigger?.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
  qs('#drawer-close-btn')?.focus();

  if (activeKeyHandler) {
    document.removeEventListener('keydown', activeKeyHandler);
  }
  activeKeyHandler = (e) => handleTrapKeydown(e, drawer, closeDrawer);
  document.addEventListener('keydown', activeKeyHandler);
}

function closeDrawer() {
  const drawer = qs('#mobile-drawer');
  const trigger = qs('#mobile-menu-btn');
  if (!drawer || drawer.hidden) return;
  drawer.hidden = true;
  trigger?.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
  if (activeKeyHandler) {
    document.removeEventListener('keydown', activeKeyHandler);
    activeKeyHandler = null;
  }
  state.lastFocusedEl?.focus();
}

function initModalsAndNavigation() {
  qs('#modal-close-btn')?.addEventListener('click', closeModal);
  qs('#detail-modal-backdrop')?.addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closeModal();
  });

  qs('#mobile-menu-btn')?.addEventListener('click', openDrawer);
  qs('#drawer-close-btn')?.addEventListener('click', closeDrawer);
  qs('#mobile-drawer')?.addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closeDrawer();
  });
  document.querySelectorAll('.drawer-link').forEach((link) => {
    link.addEventListener('click', closeDrawer);
  });

  qs('#auth-header-btn')?.addEventListener('click', triggerLoginModal);
  qs('#open-settings-btn')?.addEventListener('click', () => triggerSettingsModal());
  qs('#footer-settings-btn')?.addEventListener('click', () => triggerSettingsModal());
  qs('#footer-login-btn')?.addEventListener('click', triggerLoginModal);
  qs('#footer-live-agent-btn')?.addEventListener('click', openLiveAgentWidget);

  qs('#drawer-live-agent-btn')?.addEventListener('click', () => {
    closeDrawer();
    openLiveAgentWidget();
  });
  qs('#drawer-settings-btn')?.addEventListener('click', () => {
    closeDrawer();
    triggerSettingsModal();
  });
  qs('#drawer-auth-btn')?.addEventListener('click', () => {
    closeDrawer();
    triggerLoginModal();
  });
}

/* ==========================================================================
   In-App Live Agent Chat Widget (Self-Contained, No WhatsApp Redirect)
   ========================================================================== */

const LIVE_AGENT_STORAGE_KEY = 'pusaka-live-agent-chat';
const LIVE_AGENT_QUICK_TOPICS = [
  'Cek estimasi porsi haji',
  'Daftar sertifikat halal gratis',
  'Daftar nikah online SIMKAH',
  'Pengingat adzan & kiblat',
  'Presensi & akun ASN'
];

let liveAgentReplyTimer = null;
let liveAgentEscHandler = null;
let liveAgentLastFocus = null;

function formatChatClock(date = new Date()) {
  return date.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
}

function createInitialChatMessages() {
  const session = getSession();
  const greeting = session
    ? `Halo ${session.name}, selamat datang di Live Agent Pusaka Kemenag. Anda dapat langsung bertanya di chat website ini tanpa berpindah aplikasi. Silakan pilih topik cepat di bawah atau tulis pertanyaan Anda.`
    : 'Halo! Selamat datang di Live Agent Pusaka Kemenag. Anda dapat berkonsultasi langsung di halaman web ini tanpa perlu berpindah ke WhatsApp. Silakan pilih topik cepat di bawah atau ketik pertanyaan Anda.';

  return [
    {
      id: 'welcome-1',
      sender: 'agent',
      text: greeting,
      time: formatChatClock()
    }
  ];
}

function loadLiveAgentMessages() {
  try {
    const raw = localStorage.getItem(LIVE_AGENT_STORAGE_KEY);
    if (!raw) return createInitialChatMessages();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : createInitialChatMessages();
  } catch {
    return createInitialChatMessages();
  }
}

function saveLiveAgentMessages(messages) {
  try {
    localStorage.setItem(LIVE_AGENT_STORAGE_KEY, JSON.stringify(messages.slice(-30)));
  } catch {
    // Ignore storage quota errors in private browsing
  }
}

function buildAgentReply(rawText) {
  const q = rawText.trim().toLowerCase();

  if (/(haji|porsi|manasik|umrah|ppiu|pihk)/.test(q)) {
    return {
      text: 'Untuk memantau perkiraan tahun berangkat haji, Anda bisa langsung memasukkan 10 digit nomor porsi di ruang kerja Cek Estimasi Haji (atau mencoba nomor contoh yang tersedia).',
      action: { label: 'Buka Cek Porsi Haji', type: 'service', target: 'estimasi-haji' }
    };
  }
  if (/(halal|sehati|sihalal|bpjph|umkm|produk)/.test(q)) {
    return {
      text: 'Pelaku usaha mikro dan kecil dapat mengajukan Sertifikasi Halal Gratis (SEHATI) atau mengecek status sertifikat halal BPJPH langsung di portal ini.',
      action: { label: 'Buka Pendaftaran Halal SEHATI', type: 'service', target: 'daftar-sehati-halal' }
    };
  }
  if (/(nikah|simkah|kua|kawin|pengantin)/.test(q)) {
    return {
      text: 'Pendaftaran nikah online (SIMKAH) maupun pengecekan keabsahan buku/kartu nikah dapat diajukan langsung melalui layanan Nikah & Keluarga.',
      action: { label: 'Buka Daftar Nikah SIMKAH', type: 'service', target: 'simkah-nikah' }
    };
  }
  if (/(sholat|salat|adzan|azan|kiblat|khgt|waktu)/.test(q)) {
    return {
      text: 'Portal ini menyediakan jadwal sholat metode Kemenag RI dan Muhammadiyah (KHGT), Kompas Kiblat Android/iOS, serta Pengingat Adzan yang dapat diuji langsung di menu Pengaturan.',
      action: { label: 'Buka Pengaturan Adzan', type: 'settings', target: 'prayer' }
    };
  }
  if (/(beasiswa|bib|emis|pintar|madrasah|pesantren|pendidikan|kampus|buku)/.test(q)) {
    return {
      text: 'Informasi Beasiswa Indonesia Bangkit (BIB), pelatihan MOOC PINTAR, EMIS 4.0, dan direktori lembaga pendidikan lintas 6 agama tersedia lengkap di portal ini.',
      action: { label: 'Buka Beasiswa BIB', type: 'service', target: 'beasiswa-bib' }
    };
  }
  if (/(asn|sso|presensi|absen|nip|login|masuk|akun|sim sdm)/.test(q)) {
    return {
      text: 'Pegawai ASN maupun masyarakat umum dapat mencoba login simulasi 1 klik lewat tombol Masuk di kanan atas untuk mengakses kartu presensi ASN dan riwayat pengajuan.',
      action: { label: 'Buka Menu Masuk / SSO', type: 'login', target: '' }
    };
  }
  if (/(dumas|pengaduan|lapor|ppid|kerukunan|keluhan|masukan)/.test(q)) {
    return {
      text: 'Anda dapat menyampaikan pengaduan layanan lewat DUMAS atau mengajukan permohonan informasi publik PPID dan langsung mendapatkan nomor tiket pelacakan.',
      action: { label: 'Buat Laporan DUMAS', type: 'service', target: 'dumas-pengaduan' }
    };
  }
  if (/(agama|islam|kristen|katolik|hindu|buddha|khonghucu|kitab|doa|kalender|tanggal merah)/.test(q)) {
    return {
      text: 'Setiap dari 6 agama resmi memiliki ruang baca kitab suci, kumpulan doa, direktori rumah ibadah + Google Maps, serta filter kalender hari besar 2025 sampai 2028.',
      action: { label: 'Lihat Kanal 6 Agama', type: 'section', target: '#keagamaan' }
    };
  }

  return {
    text: 'Terima kasih, pesan Anda sudah diterima petugas Live Agent Pusaka di website ini. Silakan sebutkan layanan yang Anda cari (misalnya: Haji, Halal, SIMKAH, Pengingat Adzan, Beasiswa, atau ASN) agar saya arahkan langsung ke fiturnya.',
    action: { label: 'Lihat Semua Layanan', type: 'section', target: '#layanan' }
  };
}

function executeChatAction(action) {
  if (!action) return;
  closeLiveAgentWidget({ restoreFocus: false });

  if (action.type === 'service') {
    openServiceDetail(action.target);
  } else if (action.type === 'settings') {
    triggerSettingsModal(action.target || 'appearance');
  } else if (action.type === 'login') {
    triggerLoginModal();
  } else if (action.type === 'section') {
    qs(action.target)?.scrollIntoView({ behavior: 'smooth' });
  }
}

function renderLiveAgentMessages(messages, isTyping = false) {
  const container = qs('#live-agent-messages');
  if (!container) return;

  const itemsHtml = messages
    .map(
      (msg, idx) => `
      <div class="chat-msg ${msg.sender === 'user' ? 'is-user' : 'is-agent'}">
        <span>${escapeHtml(msg.text)}</span>
        ${
          msg.action
            ? `<div class="chat-msg-actions">
                 <button type="button" class="btn btn-secondary" data-chat-action-idx="${idx}" style="min-height: 36px; padding: var(--space-1) var(--space-3); font-size: var(--text-xs);">
                   ${escapeHtml(msg.action.label)}
                 </button>
               </div>`
            : ''
        }
        <span class="chat-msg-meta">${msg.sender === 'user' ? 'Anda' : 'Petugas Pusaka'} · ${escapeHtml(msg.time)}</span>
      </div>
    `
    )
    .join('');

  const typingHtml = isTyping
    ? `<div class="chat-msg is-agent"><span>Petugas Pusaka sedang mengetik…</span></div>`
    : '';

  container.innerHTML = itemsHtml + typingHtml;

  container.querySelectorAll('[data-chat-action-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-chat-action-idx'));
      executeChatAction(messages[idx]?.action);
    });
  });

  container.scrollTop = container.scrollHeight;
}

function renderLiveAgentQuickChips() {
  const wrap = qs('#live-agent-quick-chips');
  if (!wrap) return;

  wrap.innerHTML = LIVE_AGENT_QUICK_TOPICS.map(
    (topic) => `<button type="button" class="chat-chip-btn" data-chat-topic="${escapeHtml(topic)}">${escapeHtml(topic)}</button>`
  ).join('');

  wrap.querySelectorAll('[data-chat-topic]').forEach((btn) => {
    btn.addEventListener('click', () => {
      sendLiveAgentMessage(btn.getAttribute('data-chat-topic') || '');
    });
  });
}

function sendLiveAgentMessage(rawText) {
  const text = rawText.trim();
  if (!text) return;

  if (liveAgentReplyTimer) {
    window.clearTimeout(liveAgentReplyTimer);
    liveAgentReplyTimer = null;
  }

  const messages = loadLiveAgentMessages();
  messages.push({
    id: `u-${Date.now()}`,
    sender: 'user',
    text,
    time: formatChatClock()
  });
  saveLiveAgentMessages(messages);
  renderLiveAgentMessages(messages, true);

  const reducedMotion = document.documentElement.getAttribute('data-reduced-motion') === 'true';
  const delayMs = reducedMotion ? 50 : 420;

  liveAgentReplyTimer = window.setTimeout(() => {
    const reply = buildAgentReply(text);
    const updated = loadLiveAgentMessages();
    updated.push({
      id: `a-${Date.now()}`,
      sender: 'agent',
      text: reply.text,
      action: reply.action,
      time: formatChatClock()
    });
    saveLiveAgentMessages(updated);
    renderLiveAgentMessages(updated, false);
    liveAgentReplyTimer = null;
  }, delayMs);
}

function openLiveAgentWidget() {
  const panel = qs('#live-agent-panel');
  const fab = qs('#live-agent-fab');
  if (!panel) return;

  liveAgentLastFocus = document.activeElement;
  panel.hidden = false;
  if (fab) {
    fab.hidden = true;
    fab.setAttribute('aria-expanded', 'true');
  }

  renderLiveAgentQuickChips();
  renderLiveAgentMessages(loadLiveAgentMessages(), false);
  qs('#live-agent-input')?.focus();

  if (liveAgentEscHandler) {
    document.removeEventListener('keydown', liveAgentEscHandler);
  }
  liveAgentEscHandler = (e) => {
    if (e.key !== 'Escape') return;
    const modalOpen = !qs('#detail-modal-backdrop')?.hidden;
    const drawerOpen = !qs('#mobile-drawer')?.hidden;
    if (!modalOpen && !drawerOpen) {
      closeLiveAgentWidget();
    }
  };
  document.addEventListener('keydown', liveAgentEscHandler);
}

function closeLiveAgentWidget({ restoreFocus = true } = {}) {
  const panel = qs('#live-agent-panel');
  const fab = qs('#live-agent-fab');
  if (!panel || panel.hidden) return;

  panel.hidden = true;
  if (fab) {
    fab.hidden = false;
    fab.setAttribute('aria-expanded', 'false');
  }

  if (liveAgentEscHandler) {
    document.removeEventListener('keydown', liveAgentEscHandler);
    liveAgentEscHandler = null;
  }

  if (restoreFocus) {
    (liveAgentLastFocus && document.contains(liveAgentLastFocus) ? liveAgentLastFocus : fab)?.focus();
  }
}

function initLiveAgentWidget() {
  qs('#live-agent-fab')?.addEventListener('click', openLiveAgentWidget);
  qs('#live-agent-close-btn')?.addEventListener('click', () => closeLiveAgentWidget());

  qs('#live-agent-reset-btn')?.addEventListener('click', () => {
    if (liveAgentReplyTimer) {
      window.clearTimeout(liveAgentReplyTimer);
      liveAgentReplyTimer = null;
    }
    const fresh = createInitialChatMessages();
    saveLiveAgentMessages(fresh);
    renderLiveAgentMessages(fresh, false);
    qs('#live-agent-input')?.focus();
  });

  qs('#live-agent-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = qs('#live-agent-input');
    if (!input) return;
    const val = input.value;
    if (!val.trim()) return;
    input.value = '';
    sendLiveAgentMessage(val);
    input.focus();
  });
}

/* ==========================================================================
   Bootstrap
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initGlobalSearch();
  initPrayerAndQibla();
  renderReligions();
  renderEducationSection();
  initServices();
  renderCalendarAndUpdates();
  initModalsAndNavigation();
  initLiveAgentWidget();
  syncAuthUI();
  initScrollSpy();
});
