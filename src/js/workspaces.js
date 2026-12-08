/**
 * Self-contained in-app workspaces for Pusaka Kemenag:
 * - Simulated Auth (Masyarakat Umum & SSO Pegawai ASN)
 * - Full Settings Modal (Theme, Ramah Lansia Font Scale, Motion, Prayer Defaults, Account, Policies)
 * - 6-Religion Interactive Reader & Directory Hub
 * - Service Simulators (Haji Porsi Estimator, Halal Checker, Nikah Checker, ASN Presence, Forms)
 * - Education Institutions Directory, EMIS Guide, Digital Library & News Article Reader
 */

import {
  INDONESIAN_CITIES,
  RELIGIONS,
  EDUCATION_INSTITUTIONS,
  DIGITAL_BOOKS,
  SAMPLE_HALAL_PRODUCTS,
  SAMPLE_HAJI_PORSI,
  SAMPLE_NIKAH_CODES,
  PUSAKA_SERVICES,
  SERVICE_UPDATES
} from './data.js';

const SESSION_KEY = 'pusaka-demo-session';
const TICKETS_KEY = 'pusaka-service-tickets';
const ATTENDANCE_KEY = 'pusaka-asn-attendance';

const DEMO_USER_UMUM = {
  role: 'umum',
  name: 'Ardina Rasti Widiani, S.Pd.',
  identifier: 'ardina.rasti@contoh.id',
  unit: 'Akun Publik Warga'
};

const DEMO_USER_ASN = {
  role: 'asn',
  name: 'Lintas Atlantik Mannawang, S.Kom.',
  identifier: 'NIP 198904122015031004',
  unit: 'Kanwil Kemenag DKI Jakarta'
};

export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function getSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && (parsed.name === 'Ahmad Fauzi, S.Ag.' || parsed.name === 'Ahmad Fauzi')) {
      parsed.name = DEMO_USER_ASN.name;
      localStorage.setItem(SESSION_KEY, JSON.stringify(parsed));
    } else if (parsed && parsed.name === 'Siti Aminah') {
      parsed.name = DEMO_USER_UMUM.name;
      parsed.identifier = DEMO_USER_UMUM.identifier;
      localStorage.setItem(SESSION_KEY, JSON.stringify(parsed));
    }
    return parsed;
  } catch {
    return null;
  }
}

export function saveSession(session) {
  if (!session) {
    localStorage.removeItem(SESSION_KEY);
    return;
  }
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

export function getTickets() {
  try {
    const raw = localStorage.getItem(TICKETS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function addTicket(ticket) {
  const list = getTickets();
  list.unshift(ticket);
  localStorage.setItem(TICKETS_KEY, JSON.stringify(list.slice(0, 15)));
}

export function getAttendanceLog() {
  try {
    const raw = localStorage.getItem(ATTENDANCE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function recordAsnAttendance(actionType, workMode = 'WFO') {
  const log = getAttendanceLog();
  const now = new Date();
  const entry = {
    action: actionType,
    mode: workMode,
    time: now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
    date: now.toLocaleDateString('id-ID', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }),
    iso: now.toISOString()
  };
  log.unshift(entry);
  localStorage.setItem(ATTENDANCE_KEY, JSON.stringify(log.slice(0, 12)));
  return entry;
}

/* ==========================================================================
   1. Simulated Login & Account Workspace
   ========================================================================== */

export function openLoginModal({ openModal, closeModal, onAuthChange }) {
  const current = getSession();

  if (current) {
    const tickets = getTickets();
    const roleLabel = current.role === 'asn' ? 'Pegawai ASN (SSO Kemenag)' : 'Masyarakat Umum';
    const bodyHtml = `
      <div class="sim-notice" style="margin-bottom: var(--space-4);">
        Mode Simulasi UI/UX: Sesi akun tersimpan lokal di browser Anda (tanpa koneksi database).
      </div>
      <div class="card" style="padding: var(--space-4); margin-bottom: var(--space-4); display: grid; gap: var(--space-2);">
        <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: var(--space-2);">
          <strong style="font-family: var(--font-heading); font-size: var(--text-lg); color: var(--text-primary);">${escapeHtml(current.name)}</strong>
          <span class="badge ${current.role === 'asn' ? 'badge-warm' : ''}">${escapeHtml(roleLabel)}</span>
        </div>
        <p style="font-size: var(--text-sm); color: var(--text-muted);">${escapeHtml(current.identifier)} · ${escapeHtml(current.unit)}</p>
      </div>

      <h3 style="font-size: var(--text-base); margin-bottom: var(--space-2);">Riwayat Pengajuan Simulasi (${tickets.length})</h3>
      ${
        tickets.length === 0
          ? `<p style="font-size: var(--text-sm); color: var(--text-muted); margin-bottom: var(--space-4);">Belum ada pengajuan layanan tersimpan di sesi browser ini.</p>`
          : `<ul class="modal-feature-list" style="margin-bottom: var(--space-4);">
              ${tickets
                .slice(0, 5)
                .map(
                  (t) => `
                  <li class="modal-feature-item">
                    <div style="display: flex; justify-content: space-between; gap: var(--space-2); flex-wrap: wrap;">
                      <strong style="font-size: var(--text-sm); color: var(--text-primary);">${escapeHtml(t.serviceTitle)}</strong>
                      <span class="badge">${escapeHtml(t.ticketId)}</span>
                    </div>
                    <span style="font-size: var(--text-xs); color: var(--text-muted);">${escapeHtml(t.createdAt)} · ${escapeHtml(t.summary)}</span>
                  </li>
                `
                )
                .join('')}
            </ul>`
      }

      <div style="display: flex; flex-wrap: wrap; justify-content: space-between; gap: var(--space-3);">
        <button type="button" id="switch-role-demo-btn" class="btn btn-secondary">
          ${current.role === 'asn' ? 'Ganti ke Akun Masyarakat Umum' : 'Ganti ke Akun Pegawai ASN (SSO)'}
        </button>
        <button type="button" id="logout-demo-btn" class="btn btn-primary">Keluar Akun</button>
      </div>
    `;

    openModal({ eyebrow: 'Akun Pusaka', title: 'Profil & Aktivitas Anda', bodyHtml, wide: false });

    document.getElementById('switch-role-demo-btn')?.addEventListener('click', () => {
      const nextSession =
        current.role === 'asn'
          ? { ...DEMO_USER_UMUM, loggedInAt: new Date().toISOString() }
          : { ...DEMO_USER_ASN, loggedInAt: new Date().toISOString() };
      saveSession(nextSession);
      onAuthChange();
      closeModal();
    });

    document.getElementById('logout-demo-btn')?.addEventListener('click', () => {
      saveSession(null);
      onAuthChange();
      closeModal();
    });
    return;
  }

  let activeTab = 'login';

  function renderAuthBody() {
    const bodyEl = document.getElementById('modal-body');
    if (!bodyEl) return;

    const tabsHtml = `
      <div class="sim-notice" style="margin-bottom: var(--space-4);">
        Mode Simulasi UI/UX: Tidak memerlukan database. Anda dapat mencoba masuk dengan formulir atau tombol uji coba cepat di bawah.
      </div>
      <div class="workspace-tabs" role="tablist" aria-label="Pilihan akses akun Pusaka">
        <button type="button" class="workspace-tab-btn" role="tab" data-auth-tab="login" aria-selected="${activeTab === 'login'}">Masuk Akun</button>
        <button type="button" class="workspace-tab-btn" role="tab" data-auth-tab="sso" aria-selected="${activeTab === 'sso'}">SSO Kemenag (ASN)</button>
        <button type="button" class="workspace-tab-btn" role="tab" data-auth-tab="register" aria-selected="${activeTab === 'register'}">Daftar Baru</button>
      </div>
    `;

    let formHtml = '';
    if (activeTab === 'login') {
      formHtml = `
        <form id="demo-auth-form" class="form-grid">
          <div class="form-field">
            <label class="form-label" for="auth-email">Email atau Nomor Ponsel</label>
            <input id="auth-email" class="form-input" type="text" required placeholder="nama@email.com">
          </div>
          <div class="form-field">
            <label class="form-label" for="auth-pass">Kata Sandi</label>
            <input id="auth-pass" class="form-input" type="password" required placeholder="Minimal 6 karakter">
          </div>
          <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: var(--space-2);">
            <label style="display: inline-flex; align-items: center; gap: var(--space-2); font-size: var(--text-sm);">
              <input type="checkbox" checked> Ingat sesi di perangkat ini
            </label>
            <button type="button" id="forgot-pass-btn" class="btn btn-ghost" style="min-height: 36px; padding: var(--space-1) var(--space-2);">Lupa Password?</button>
          </div>
          <div id="auth-inline-msg" class="status-banner" hidden></div>
          <button type="submit" class="btn btn-primary">Masuk ke Pusaka</button>
        </form>
      `;
    } else if (activeTab === 'sso') {
      formHtml = `
        <form id="demo-sso-form" class="form-grid">
          <p style="font-size: var(--text-sm); color: var(--text-body);">
            Akses 1 akun SSO Kemenag untuk presensi kerja, SIM SDM, dan layanan kepegawaian internal langsung dari beranda.
          </p>
          <div class="form-field">
            <label class="form-label" for="sso-nip">NIP Pegawai ASN (18 digit)</label>
            <input id="sso-nip" class="form-input" type="text" required placeholder="Contoh: 198904122015031004">
          </div>
          <div class="form-field">
            <label class="form-label" for="sso-name">Nama Pegawai (untuk tampilan simulasi)</label>
            <input id="sso-name" class="form-input" type="text" placeholder="Contoh: Lintas Atlantik Mannawang, S.Kom.">
          </div>
          <button type="submit" class="btn btn-primary">Masuk Dengan SSO Kemenag</button>
        </form>
      `;
    } else {
      formHtml = `
        <form id="demo-register-form" class="form-grid">
          <div class="form-field">
            <label class="form-label" for="reg-name">Nama Lengkap</label>
            <input id="reg-name" class="form-input" type="text" required placeholder="Nama lengkap Anda">
          </div>
          <div class="form-field">
            <label class="form-label" for="reg-email">Alamat Email</label>
            <input id="reg-email" class="form-input" type="email" required placeholder="email@contoh.id">
          </div>
          <div class="form-field">
            <label class="form-label" for="reg-pass">Buat Kata Sandi</label>
            <input id="reg-pass" class="form-input" type="password" required placeholder="Minimal 6 karakter">
          </div>
          <button type="submit" class="btn btn-primary">Buat Akun Simulasi</button>
        </form>
      `;
    }

    const quickHtml = `
      <div style="margin-top: var(--space-5); padding-top: var(--space-4); border-top: 1px solid var(--border-subtle); display: grid; gap: var(--space-2);">
        <span style="font-size: var(--text-xs); font-weight: 700; color: var(--text-muted); text-transform: uppercase;">Uji Coba Cepat UI/UX (1 Klik)</span>
        <div style="display: flex; flex-wrap: wrap; gap: var(--space-2);">
          <button type="button" id="quick-login-umum" class="btn btn-secondary" style="flex: 1 1 200px;">Coba: Masyarakat Umum (Ardina Rasti)</button>
          <button type="button" id="quick-login-asn" class="btn btn-secondary" style="flex: 1 1 200px;">Coba: Pegawai ASN (Lintas Atlantik)</button>
        </div>
      </div>
    `;

    bodyEl.innerHTML = tabsHtml + formHtml + quickHtml;

    bodyEl.querySelectorAll('[data-auth-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTab = btn.getAttribute('data-auth-tab');
        renderAuthBody();
      });
    });

    document.getElementById('forgot-pass-btn')?.addEventListener('click', () => {
      const msg = document.getElementById('auth-inline-msg');
      if (msg) {
        msg.hidden = false;
        msg.textContent = 'Simulasi lupa sandi: pada versi produksi, tautan reset dikirim ke email atau WhatsApp terdaftar. Gunakan tombol Coba Cepat di bawah untuk pengujian UI/UX.';
      }
    });

    document.getElementById('demo-auth-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('auth-email').value.trim();
      const displayName = email.includes('@') ? email.split('@')[0] : email;
      saveSession({ role: 'umum', name: displayName, identifier: email, unit: 'Akun Publik Warga', loggedInAt: new Date().toISOString() });
      onAuthChange();
      closeModal();
    });

    document.getElementById('demo-sso-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const nip = document.getElementById('sso-nip').value.trim();
      const name = document.getElementById('sso-name').value.trim() || DEMO_USER_ASN.name;
      saveSession({ role: 'asn', name, identifier: `NIP ${nip}`, unit: 'Kementerian Agama RI (SSO)', loggedInAt: new Date().toISOString() });
      onAuthChange();
      closeModal();
    });

    document.getElementById('demo-register-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('reg-name').value.trim();
      const email = document.getElementById('reg-email').value.trim();
      saveSession({ role: 'umum', name, identifier: email, unit: 'Akun Publik Terdaftar', loggedInAt: new Date().toISOString() });
      onAuthChange();
      closeModal();
    });

    document.getElementById('quick-login-umum')?.addEventListener('click', () => {
      saveSession({ ...DEMO_USER_UMUM, loggedInAt: new Date().toISOString() });
      onAuthChange();
      closeModal();
    });

    document.getElementById('quick-login-asn')?.addEventListener('click', () => {
      saveSession({ ...DEMO_USER_ASN, loggedInAt: new Date().toISOString() });
      onAuthChange();
      closeModal();
    });
  }

  openModal({ eyebrow: 'Akses Akun Pusaka', title: 'Login ke Akun Pusaka Anda', bodyHtml: '', wide: false });
  renderAuthBody();
}

/* ==========================================================================
   2. In-App Settings Modal (Mirrors /settings + Accessibility Preferences)
   ========================================================================== */

export function openSettingsModal({
  openModal,
  closeModal,
  state,
  initialTab = 'appearance',
  onThemeChange,
  onFontScaleChange,
  onReducedMotionChange,
  onDefaultMethodChange,
  onDefaultCityChange,
  onPrayerReminderChange,
  onTestAdzanReminder,
  onAuthChange
}) {
  let activeTab = initialTab;

  function renderSettingsBody() {
    const bodyEl = document.getElementById('modal-body');
    if (!bodyEl) return;

    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const isLargeFont = document.documentElement.getAttribute('data-font-scale') === 'large';
    const isReducedMotion = document.documentElement.getAttribute('data-reduced-motion') === 'true';
    const prayerReminder = localStorage.getItem('pusaka-prayer-reminder') === 'true';
    const prayerReminderSound = localStorage.getItem('pusaka-prayer-reminder-sound') !== 'false';
    const session = getSession();

    const tabsHtml = `
      <div class="workspace-tabs" role="tablist" aria-label="Kategori pengaturan Pusaka">
        <button type="button" class="workspace-tab-btn" role="tab" data-set-tab="appearance" aria-selected="${activeTab === 'appearance'}">Tampilan &amp; Lansia</button>
        <button type="button" class="workspace-tab-btn" role="tab" data-set-tab="prayer" aria-selected="${activeTab === 'prayer'}">Ibadah &amp; Lokasi</button>
        <button type="button" class="workspace-tab-btn" role="tab" data-set-tab="account" aria-selected="${activeTab === 'account'}">Pengaturan Akun</button>
        <button type="button" class="workspace-tab-btn" role="tab" data-set-tab="about" aria-selected="${activeTab === 'about'}">Tentang &amp; Kebijakan</button>
      </div>
    `;

    let contentHtml = '';
    if (activeTab === 'appearance') {
      contentHtml = `
        <div class="form-grid">
          <div class="toggle-row">
            <div>
              <strong style="font-family: var(--font-heading); font-size: var(--text-sm); color: var(--text-primary);">Mode Gelap (Dark Mode)</strong>
              <p style="font-size: var(--text-xs); color: var(--text-muted);">Mengurangi silau layar di malam hari dengan tetap menjaga kontras WCAG AA/AAA.</p>
            </div>
            <button type="button" id="set-dark-switch" class="switch-btn" role="switch" aria-checked="${isDark}" aria-label="Aktifkan Mode Gelap"></button>
          </div>

          <div class="toggle-row">
            <div>
              <strong style="font-family: var(--font-heading); font-size: var(--text-sm); color: var(--text-primary);">Ukuran Huruf Besar (Ramah Lansia)</strong>
              <p style="font-size: var(--text-xs); color: var(--text-muted);">Memperbesar seluruh teks portal dan jadwal ibadah dari 16px menjadi 18px agar lebih nyaman dibaca.</p>
            </div>
            <button type="button" id="set-font-switch" class="switch-btn" role="switch" aria-checked="${isLargeFont}" aria-label="Aktifkan Ukuran Huruf Besar Ramah Lansia"></button>
          </div>

          <div class="toggle-row">
            <div>
              <strong style="font-family: var(--font-heading); font-size: var(--text-sm); color: var(--text-primary);">Kurangi Animasi &amp; Transisi</strong>
              <p style="font-size: var(--text-xs); color: var(--text-muted);">Menonaktifkan efek gerak agar lebih tenang dan ramah bagi pengguna sensitif gerak.</p>
            </div>
            <button type="button" id="set-motion-switch" class="switch-btn" role="switch" aria-checked="${isReducedMotion}" aria-label="Kurangi Animasi"></button>
          </div>
        </div>
      `;
    } else if (activeTab === 'prayer') {
      contentHtml = `
        <div class="form-grid">
          <div class="form-field">
            <label class="form-label" for="set-method-select">Standar Perhitungan Jadwal Sholat Bawaan</label>
            <select id="set-method-select" class="form-input">
              <option value="kemenag" ${state.methodKey === 'kemenag' ? 'selected' : ''}>Kemenag RI (Subuh 20°, Isya 18°, ihtiyat +2 menit)</option>
              <option value="khgt" ${state.methodKey === 'khgt' ? 'selected' : ''}>Muhammadiyah / KHGT (Subuh 18°, Isya 18°, ihtiyat +1 menit)</option>
            </select>
          </div>

          <div class="form-field">
            <label class="form-label" for="set-city-select">Kota Bawaan Saat Halaman Dibuka</label>
            <select id="set-city-select" class="form-input">
              ${INDONESIAN_CITIES.map((c) => `<option value="${c.id}" ${c.id === state.cityId ? 'selected' : ''}>${escapeHtml(c.name)} (${c.tzLabel})</option>`).join('')}
            </select>
          </div>

          <div class="toggle-row">
            <div>
              <strong style="font-family: var(--font-heading); font-size: var(--text-sm); color: var(--text-primary);">Pengingat Waktu Adzan (Notifikasi Web)</strong>
              <p style="font-size: var(--text-xs); color: var(--text-muted);">Menampilkan notifikasi pengingat di layar saat waktu sholat fardhu tiba serta penanda aktif pada kartu Jadwal Sholat.</p>
            </div>
            <button type="button" id="set-reminder-switch" class="switch-btn" role="switch" aria-checked="${prayerReminder}" aria-label="Aktifkan Pengingat Waktu Adzan"></button>
          </div>

          <div class="toggle-row">
            <div>
              <strong style="font-family: var(--font-heading); font-size: var(--text-sm); color: var(--text-primary);">Nada Penanda Lembut (Web Audio)</strong>
              <p style="font-size: var(--text-xs); color: var(--text-muted);">Memutar bunyi penanda 3 nada lembut saat pengingat adzan muncul (tanpa file audio eksternal).</p>
            </div>
            <button type="button" id="set-reminder-sound-switch" class="switch-btn" role="switch" aria-checked="${prayerReminderSound}" aria-label="Aktifkan Nada Penanda Pengingat Adzan"></button>
          </div>

          <div class="scripture-box">
            <strong style="font-family: var(--font-heading); font-size: var(--text-sm); color: var(--text-primary);">Uji &amp; Simulasikan Pengingat Adzan</strong>
            <p style="font-size: var(--text-xs); color: var(--text-muted);">Cek langsung tampilan notifikasi pengingat adzan dan nada penanda sekarang tanpa menunggu pergantian waktu sholat.</p>
            <div style="display: flex; flex-wrap: wrap; gap: var(--space-2); align-items: center;">
              <select id="set-reminder-test-select" class="form-input" style="max-width: 220px;" aria-label="Pilih waktu sholat untuk simulasi">
                <option value="next">Waktu Sholat Berikutnya</option>
                <option value="subuh">Subuh</option>
                <option value="dzuhur">Dzuhur</option>
                <option value="ashar">Ashar</option>
                <option value="maghrib">Maghrib</option>
                <option value="isya">Isya</option>
              </select>
              <button type="button" id="set-reminder-test-btn" class="btn btn-primary">Simulasikan Pengingat Adzan</button>
            </div>
            <div id="set-reminder-test-msg" class="status-banner" hidden></div>
          </div>
        </div>
      `;
    } else if (activeTab === 'account') {
      contentHtml = session
        ? `
          <form id="set-profile-form" class="form-grid">
            <div class="form-field">
              <label class="form-label" for="set-profile-name">Nama Tampilan Akun</label>
              <input id="set-profile-name" class="form-input" type="text" required value="${escapeHtml(session.name)}">
            </div>
            <div class="form-field">
              <label class="form-label" for="set-profile-unit">Keterangan / Unit Kerja</label>
              <input id="set-profile-unit" class="form-input" type="text" value="${escapeHtml(session.unit)}">
            </div>
            <div style="display: flex; flex-wrap: wrap; gap: var(--space-3); justify-content: space-between;">
              <button type="submit" class="btn btn-primary">Simpan Perubahan Akun</button>
              <button type="button" id="set-logout-btn" class="btn btn-secondary">Keluar Akun</button>
            </div>
            <div id="set-account-msg" class="status-banner" hidden></div>
          </form>
        `
        : `
          <div class="empty-state-box">
            <h3 style="font-size: var(--text-lg);">Anda Belum Masuk Akun</h3>
            <p style="font-size: var(--text-sm); color: var(--text-muted); max-width: 44ch;">
              Masuk dengan akun simulasi Masyarakat Umum atau SSO Pegawai ASN untuk mengelola profil, riwayat pengajuan, dan presensi pegawai.
            </p>
            <button type="button" id="set-open-login-btn" class="btn btn-primary">Buka Halaman Login</button>
          </div>
        `;
    } else {
      contentHtml = `
        <div class="form-grid">
          <div class="scripture-box">
            <strong style="font-family: var(--font-heading); color: var(--text-primary);">Tentang Aplikasi Pusaka (Redesigned UI/UX)</strong>
            <p style="font-size: var(--text-sm); color: var(--text-body);">
              Pusaka (Pusat Layanan Keagamaan) Kementerian Agama RI dirancang ulang agar masyarakat lintas 6 agama dan pegawai ASN dapat mengakses jadwal ibadah, edukasi, dan layanan publik secara mudah, tenang, dan aksesibel di desktop maupun ponsel.
            </p>
          </div>
          <div class="scripture-box">
            <strong style="font-family: var(--font-heading); color: var(--text-primary);">Kebijakan Privasi &amp; Ketentuan Penggunaan</strong>
            <p style="font-size: var(--text-sm); color: var(--text-body);">
              Pada mode prototipe UI/UX ini, lokasi GPS dan kompas diproses sepenuhnya di sisi perangkat Anda (tidak dikirim ke server eksternal). Data akun simulasi dan preferensi disimpan sementara di localStorage browser.
            </p>
          </div>
          <div style="display: flex; flex-wrap: wrap; gap: var(--space-3); align-items: center; justify-content: space-between;">
            <span style="font-size: var(--text-xs); color: var(--text-muted);">Versi Prototipe UI/UX 2.0 · Standar WCAG 2.1 AA/AAA</span>
            <a href="design-system.html" class="btn btn-secondary">Lihat Dokumentasi Design System</a>
          </div>
        </div>
      `;
    }

    bodyEl.innerHTML = tabsHtml + contentHtml;

    bodyEl.querySelectorAll('[data-set-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTab = btn.getAttribute('data-set-tab');
        renderSettingsBody();
      });
    });

    document.getElementById('set-dark-switch')?.addEventListener('click', () => {
      onThemeChange(!isDark ? 'dark' : 'light');
      renderSettingsBody();
    });

    document.getElementById('set-font-switch')?.addEventListener('click', () => {
      onFontScaleChange(!isLargeFont ? 'large' : 'standard');
      renderSettingsBody();
    });

    document.getElementById('set-motion-switch')?.addEventListener('click', () => {
      onReducedMotionChange(!isReducedMotion);
      renderSettingsBody();
    });

    document.getElementById('set-method-select')?.addEventListener('change', (e) => {
      onDefaultMethodChange(e.target.value);
    });

    document.getElementById('set-city-select')?.addEventListener('change', (e) => {
      onDefaultCityChange(e.target.value);
    });

    document.getElementById('set-reminder-switch')?.addEventListener('click', () => {
      const nextVal = !prayerReminder;
      localStorage.setItem('pusaka-prayer-reminder', String(nextVal));
      onPrayerReminderChange?.(nextVal);
      renderSettingsBody();
    });

    document.getElementById('set-reminder-sound-switch')?.addEventListener('click', () => {
      const nextSound = !prayerReminderSound;
      localStorage.setItem('pusaka-prayer-reminder-sound', String(nextSound));
      onPrayerReminderChange?.(prayerReminder);
      renderSettingsBody();
    });

    document.getElementById('set-reminder-test-btn')?.addEventListener('click', () => {
      const selectedKey = document.getElementById('set-reminder-test-select')?.value || 'next';
      const label = onTestAdzanReminder?.(selectedKey);
      const msg = document.getElementById('set-reminder-test-msg');
      if (msg) {
        msg.hidden = false;
        const autoLabel = prayerReminder ? 'Aktif (otomatis menyala saat jam sholat tiba)' : 'Nonaktif (simulasi tetap dapat diuji di sini)';
        msg.textContent = `Simulasi pengingat ${label || 'waktu sholat'} ditampilkan di pojok kanan atas layar. Status pengingat otomatis saat ini: ${autoLabel}.`;
      }
    });

    document.getElementById('set-profile-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const current = getSession();
      if (!current) return;
      current.name = document.getElementById('set-profile-name').value.trim() || current.name;
      current.unit = document.getElementById('set-profile-unit').value.trim() || current.unit;
      saveSession(current);
      onAuthChange();
      const msg = document.getElementById('set-account-msg');
      if (msg) {
        msg.hidden = false;
        msg.textContent = 'Perubahan profil lokal berhasil disimpan.';
      }
    });

    document.getElementById('set-logout-btn')?.addEventListener('click', () => {
      saveSession(null);
      onAuthChange();
      renderSettingsBody();
    });

    document.getElementById('set-open-login-btn')?.addEventListener('click', () => {
      closeModal();
      openLoginModal({ openModal, closeModal, onAuthChange });
    });
  }

  openModal({ eyebrow: 'Preferensi Portal', title: 'Pengaturan Pusaka', bodyHtml: '', wide: true });
  renderSettingsBody();
}

/* ==========================================================================
   3. Self-Contained 6-Religion Workspace
   ========================================================================== */

export function openReligionWorkspace(religionId, { openModal, onOpenService }) {
  const rel = RELIGIONS.find((r) => r.id === religionId);
  if (!rel) return;

  let activeTab = 'scripture';
  let readerZoom = 1;
  let placeQuery = '';

  function renderReligionBody() {
    const bodyEl = document.getElementById('modal-body');
    if (!bodyEl) return;

    const tabsHtml = `
      <p style="font-size: var(--text-sm); color: var(--text-body); margin-bottom: var(--space-3);">${escapeHtml(rel.summary)}</p>
      <div class="workspace-tabs" role="tablist" aria-label="Fitur Agama ${escapeHtml(rel.name)}">
        <button type="button" class="workspace-tab-btn" role="tab" data-rel-tab="scripture" aria-selected="${activeTab === 'scripture'}">Kitab Suci</button>
        <button type="button" class="workspace-tab-btn" role="tab" data-rel-tab="prayers" aria-selected="${activeTab === 'prayers'}">Pilihan Doa (${rel.prayers.length})</button>
        <button type="button" class="workspace-tab-btn" role="tab" data-rel-tab="places" aria-selected="${activeTab === 'places'}">Rumah Ibadah (${rel.places.length})</button>
        <button type="button" class="workspace-tab-btn" role="tab" data-rel-tab="discourses" aria-selected="${activeTab === 'discourses'}">Khotbah, Tokoh &amp; Ormas</button>
        <button type="button" class="workspace-tab-btn" role="tab" data-rel-tab="services" aria-selected="${activeTab === 'services'}">Layanan Terkait</button>
      </div>
    `;

    let panelHtml = '';
    if (activeTab === 'scripture') {
      panelHtml = `
        <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: var(--space-2); margin-bottom: var(--space-3);">
          <strong style="font-size: var(--text-sm); color: var(--text-primary);">${escapeHtml(rel.scriptureLabel)}</strong>
          <div style="display: inline-flex; flex-wrap: wrap; gap: var(--space-2);">
            <button type="button" id="rel-font-dec" class="btn btn-secondary" style="min-height: 38px;">A-</button>
            <button type="button" id="rel-font-inc" class="btn btn-secondary" style="min-height: 38px;">A+</button>
          </div>
        </div>
        <div class="form-grid" style="margin-bottom: var(--space-4);">
          ${rel.scriptureSamples
            .map(
              (s) => `
              <div class="scripture-box">
                <span class="badge" style="justify-self: start;">${escapeHtml(s.reference)}</span>
                <p class="scripture-original" style="font-size: calc(var(--text-lg) * ${readerZoom});">${escapeHtml(s.original)}</p>
                <p style="font-size: calc(var(--text-sm) * ${readerZoom}); color: var(--text-body);">${escapeHtml(s.translation)}</p>
              </div>
            `
            )
            .join('')}
        </div>
        ${
          rel.scriptureUrl
            ? `<div class="scripture-box" style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: var(--space-3);">
                 <div>
                   <strong style="font-family: var(--font-heading); font-size: var(--text-sm); color: var(--text-primary);">Baca Naskah Kitab Suci Lengkap</strong>
                   <p style="font-size: var(--text-xs); color: var(--text-muted);">Terhubung langsung ke portal kitab suci daring resmi sesuai agama ${escapeHtml(rel.name)}.</p>
                 </div>
                 <a href="${escapeHtml(rel.scriptureUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">${escapeHtml(rel.scriptureSiteLabel)}</a>
               </div>`
            : ''
        }
      `;
    } else if (activeTab === 'prayers') {
      panelHtml = `
        <div class="form-grid">
          ${rel.prayers
            .map(
              (p, idx) => `
              <div class="scripture-box">
                <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: var(--space-2);">
                  <strong style="font-family: var(--font-heading); font-size: var(--text-base); color: var(--text-primary);">${escapeHtml(p.title)}</strong>
                  <button type="button" class="btn btn-secondary" data-copy-prayer="${idx}" style="min-height: 38px;">Salin Doa</button>
                </div>
                <p style="font-size: var(--text-base); font-weight: 600; color: var(--text-primary);">${escapeHtml(p.text)}</p>
                <p style="font-size: var(--text-sm); color: var(--text-muted);">${escapeHtml(p.meaning)}</p>
              </div>
            `
            )
            .join('')}
        </div>
      `;
    } else if (activeTab === 'places') {
      const q = placeQuery.trim().toLowerCase();
      const places = rel.places.filter((p) => !q || `${p.name} ${p.city} ${p.type} ${p.address}`.toLowerCase().includes(q));
      panelHtml = `
        <div class="form-field" style="margin-bottom: var(--space-3);">
          <label class="sr-only" for="rel-place-search">Cari rumah ibadah</label>
          <input id="rel-place-search" class="form-input" type="search" placeholder="Cari nama, kota, atau jenis rumah ibadah…" value="${escapeHtml(placeQuery)}">
        </div>
        <ul class="modal-feature-list">
          ${
            places.length === 0
              ? `<li class="modal-feature-item">Tidak ada rumah ibadah yang cocok dengan pencarian Anda.</li>`
              : places
                  .map(
                    (p) => `
                    <li class="modal-feature-item">
                      <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: var(--space-2);">
                        <strong style="font-family: var(--font-heading); color: var(--text-primary);">${escapeHtml(p.name)}</strong>
                        <span class="badge">${escapeHtml(p.type)}</span>
                      </div>
                      <span style="font-size: var(--text-xs); color: var(--brand-primary); font-weight: 600;">${escapeHtml(p.city)}</span>
                      <span style="font-size: var(--text-sm); color: var(--text-body); margin-bottom: var(--space-2);">${escapeHtml(p.address)}</span>
                      <div>
                        <a href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(p.mapsQuery || `${p.name} ${p.city}`)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary" style="min-height: 38px;">
                          Buka di Google Maps
                        </a>
                      </div>
                    </li>
                  `
                  )
                  .join('')
          }
        </ul>
      `;
    } else if (activeTab === 'discourses') {
      const t = rel.teachingsAndOrgs;
      panelHtml = `
        <div class="form-grid">
          <div class="scripture-box">
            <strong style="font-family: var(--font-heading); font-size: var(--text-base); color: var(--text-primary);">${escapeHtml(t.discourseTitle)}</strong>
            <ul class="pillar-list">
              ${t.discourseItems.map((d) => `<li>${escapeHtml(d)}</li>`).join('')}
            </ul>
          </div>
          <div class="scripture-box">
            <strong style="font-family: var(--font-heading); font-size: var(--text-base); color: var(--text-primary);">Ormas &amp; Lembaga Keagamaan Resmi</strong>
            <ul class="pillar-list">
              ${t.orgs.map((o) => `<li>${escapeHtml(o)}</li>`).join('')}
            </ul>
          </div>
          <div class="scripture-box">
            <strong style="font-family: var(--font-heading); font-size: var(--text-base); color: var(--text-primary);">Tokoh Agama &amp; Teladan</strong>
            <ul class="pillar-list">
              ${t.figures.map((f) => `<li>${escapeHtml(f)}</li>`).join('')}
            </ul>
          </div>
        </div>
      `;
    } else {
      const related = PUSAKA_SERVICES.filter((s) => rel.relatedServiceIds.includes(s.id));
      panelHtml = `
        <div class="form-grid">
          ${related
            .map(
              (srv) => `
              <div class="modal-feature-item">
                <div style="display: flex; flex-wrap: wrap; justify-content: space-between; gap: var(--space-2); align-items: center;">
                  <strong style="font-family: var(--font-heading); color: var(--text-primary);">${escapeHtml(srv.title)}</strong>
                  <span class="badge">${escapeHtml(srv.badge)}</span>
                </div>
                <p style="font-size: var(--text-sm); color: var(--text-body); margin-bottom: var(--space-2);">${escapeHtml(srv.shortDesc)}</p>
                <button type="button" class="btn btn-primary" data-jump-service="${srv.id}" style="justify-self: start;">Buka Layanan di Aplikasi Ini</button>
              </div>
            `
            )
            .join('')}
        </div>
      `;
    }

    bodyEl.innerHTML = tabsHtml + panelHtml;

    bodyEl.querySelectorAll('[data-rel-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTab = btn.getAttribute('data-rel-tab');
        renderReligionBody();
      });
    });

    document.getElementById('rel-font-dec')?.addEventListener('click', () => {
      readerZoom = Math.max(0.85, Math.round((readerZoom - 0.1) * 100) / 100);
      renderReligionBody();
    });
    document.getElementById('rel-font-inc')?.addEventListener('click', () => {
      readerZoom = Math.min(1.35, Math.round((readerZoom + 0.1) * 100) / 100);
      renderReligionBody();
    });

    bodyEl.querySelectorAll('[data-copy-prayer]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const idx = Number(btn.getAttribute('data-copy-prayer'));
        const prayer = rel.prayers[idx];
        if (!prayer) return;
        try {
          await navigator.clipboard?.writeText(`${prayer.title}\n${prayer.text}\n(${prayer.meaning})`);
          btn.textContent = 'Tersalin';
          setTimeout(() => { btn.textContent = 'Salin Doa'; }, 1600);
        } catch {
          btn.textContent = 'Siap Dibaca';
        }
      });
    });

    document.getElementById('rel-place-search')?.addEventListener('input', (e) => {
      placeQuery = e.target.value;
      const pos = e.target.selectionStart || placeQuery.length;
      renderReligionBody();
      const nextInput = document.getElementById('rel-place-search');
      if (nextInput) {
        nextInput.focus();
        nextInput.setSelectionRange(pos, pos);
      }
    });

    bodyEl.querySelectorAll('[data-jump-service]').forEach((btn) => {
      btn.addEventListener('click', () => {
        onOpenService(btn.getAttribute('data-jump-service'));
      });
    });
  }

  openModal({ eyebrow: `Ruang Keagamaan · ${rel.name}`, title: `Portal Agama ${rel.name}`, bodyHtml: '', wide: true });
  renderReligionBody();
}

/* ==========================================================================
   4. Self-Contained Service Workspace (All Modes Inside App)
   ========================================================================== */

export function openServiceWorkspace(serviceId, { openModal, closeModal, onOpenLogin, onAttendanceSaved, onOpenLiveAgent }) {
  const srv = PUSAKA_SERVICES.find((s) => s.id === serviceId);
  if (!srv) return;

  if (srv.mode === 'live-agent') {
    closeModal?.();
    onOpenLiveAgent?.();
    return;
  }

  if (srv.mode === 'library') {
    openDigitalLibraryWorkspace({ openModal });
    return;
  }

  openModal({ eyebrow: srv.badge, title: srv.title, bodyHtml: '', wide: true });
  const bodyEl = document.getElementById('modal-body');
  if (!bodyEl) return;

  if (srv.mode === 'haji-estimator') {
    bodyEl.innerHTML = `
      <p style="font-size: var(--text-sm); color: var(--text-body); margin-bottom: var(--space-3);">${escapeHtml(srv.details)}</p>
      <div class="sim-notice" style="margin-bottom: var(--space-4);">
        Simulasi UI/UX: Coba masukkan 10 digit nomor porsi (contoh: <strong>1300482910</strong> atau <strong>0900114522</strong>) untuk melihat tampilan hasil estimasi.
      </div>
      <form id="haji-check-form" class="form-grid" style="margin-bottom: var(--space-4);">
        <div class="form-field">
          <label class="form-label" for="haji-porsi-input">Nomor Porsi Haji (10 Digit)</label>
          <input id="haji-porsi-input" class="form-input tabular-nums" type="text" maxlength="10" required placeholder="Contoh: 1300482910">
        </div>
        <div style="display: flex; flex-wrap: wrap; gap: var(--space-2);">
          <button type="submit" class="btn btn-primary">Cek Estimasi Berangkat</button>
          <button type="button" class="btn btn-secondary" data-porsi-sample="1300482910">Isi Contoh 1</button>
          <button type="button" class="btn btn-secondary" data-porsi-sample="0900114522">Isi Contoh 2</button>
        </div>
      </form>
      <div id="haji-result-box"></div>
    `;

    const showResult = (porsi) => {
      const box = document.getElementById('haji-result-box');
      if (!box) return;
      const clean = porsi.replace(/\D/g, '');
      if (clean.length !== 10) {
        box.innerHTML = `<div class="status-banner is-warn">Nomor porsi harus terdiri dari 10 digit angka.</div>`;
        return;
      }
      const preset = SAMPLE_HAJI_PORSI[clean];
      const modYear = 2032 + (Number(clean.slice(-2)) % 9);
      const data = preset || {
        name: `Porsi Simulasi #${clean}`,
        province: 'Indonesia (Simulasi Antrean)',
        regYear: 2019,
        estDeparture: modYear,
        waitYears: `± ${modYear - 2019} tahun dari pendaftaran`,
        status: 'Terdaftar (Simulasi UI/UX)'
      };
      box.innerHTML = `
        <div class="scripture-box">
          <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: var(--space-2);">
            <strong style="font-family: var(--font-heading); color: var(--text-primary);">${escapeHtml(data.name)}</strong>
            <span class="badge badge-warm">Perkiraan Berangkat: ${data.estDeparture} M</span>
          </div>
          <p style="font-size: var(--text-sm); color: var(--text-body);">Wilayah: <strong>${escapeHtml(data.province)}</strong> · Masa Tunggu: <strong>${escapeHtml(data.waitYears)}</strong></p>
          <p style="font-size: var(--text-xs); color: var(--brand-primary); font-weight: 600;">Status: ${escapeHtml(data.status)}</p>
        </div>
      `;
    };

    bodyEl.querySelectorAll('[data-porsi-sample]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = btn.getAttribute('data-porsi-sample');
        document.getElementById('haji-porsi-input').value = val;
        showResult(val);
      });
    });

    document.getElementById('haji-check-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      showResult(document.getElementById('haji-porsi-input').value);
    });
    return;
  }

  if (srv.mode === 'halal-checker') {
    bodyEl.innerHTML = `
      <p style="font-size: var(--text-sm); color: var(--text-body); margin-bottom: var(--space-3);">${escapeHtml(srv.details)}</p>
      <div class="form-field" style="margin-bottom: var(--space-4);">
        <label class="form-label" for="halal-search-input">Cari Nama Produk, Produsen, atau Nomor Sertifikat</label>
        <input id="halal-search-input" class="form-input" type="search" placeholder="Contoh: Kopi, Keripik, Sambal, ID3111…">
      </div>
      <ul id="halal-results-list" class="modal-feature-list"></ul>
    `;

    const renderHalal = (kw = '') => {
      const q = kw.trim().toLowerCase();
      const list = SAMPLE_HALAL_PRODUCTS.filter((p) => !q || `${p.name} ${p.producer} ${p.certNo}`.toLowerCase().includes(q));
      const ul = document.getElementById('halal-results-list');
      if (!ul) return;
      ul.innerHTML =
        list.length === 0
          ? `<li class="modal-feature-item">Tidak ada produk contoh yang cocok. Coba kata kunci <strong>Kopi</strong>, <strong>Keripik</strong>, <strong>Sambal</strong>, <strong>Teh</strong>, atau <strong>Roti</strong>.</li>`
          : list
              .map(
                (p) => `
                <li class="modal-feature-item">
                  <div style="display: flex; flex-wrap: wrap; justify-content: space-between; gap: var(--space-2);">
                    <strong style="font-family: var(--font-heading); color: var(--text-primary);">${escapeHtml(p.name)}</strong>
                    <span class="badge">${escapeHtml(p.status)}</span>
                  </div>
                  <span style="font-size: var(--text-xs); color: var(--text-muted);">Pelaku Usaha: ${escapeHtml(p.producer)} · No. Sertifikat: <strong class="tabular-nums">${escapeHtml(p.certNo)}</strong></span>
                  <span style="font-size: var(--text-xs); color: var(--brand-primary);">Berlaku hingga ${escapeHtml(p.validUntil)}</span>
                </li>
              `
              )
              .join('');
    };

    renderHalal('');
    document.getElementById('halal-search-input')?.addEventListener('input', (e) => renderHalal(e.target.value));
    return;
  }

  if (srv.mode === 'nikah-check') {
    bodyEl.innerHTML = `
      <p style="font-size: var(--text-sm); color: var(--text-body); margin-bottom: var(--space-3);">${escapeHtml(srv.details)}</p>
      <form id="nikah-verify-form" class="form-grid" style="margin-bottom: var(--space-4);">
        <div class="form-field">
          <label class="form-label" for="nikah-code-input">Nomor Registrasi SIMKAH / Seri Buku Nikah</label>
          <input id="nikah-code-input" class="form-input" type="text" required placeholder="Contoh: SIMKAH-2026-08421">
        </div>
        <div style="display: flex; flex-wrap: wrap; gap: var(--space-2);">
          <button type="submit" class="btn btn-primary">Verifikasi Data Nikah</button>
          <button type="button" id="nikah-sample-btn" class="btn btn-secondary">Coba Contoh Kode</button>
        </div>
      </form>
      <div id="nikah-verify-result"></div>
    `;

    const verify = (code) => {
      const box = document.getElementById('nikah-verify-result');
      if (!box) return;
      const key = code.trim().toUpperCase();
      const found = SAMPLE_NIKAH_CODES[key];
      if (!found) {
        box.innerHTML = `<div class="status-banner is-warn">Kode "${escapeHtml(key)}" tidak ditemukan pada data contoh UI/UX. Coba tekan <strong>Coba Contoh Kode</strong>.</div>`;
        return;
      }
      box.innerHTML = `
        <div class="scripture-box">
          <span class="badge" style="justify-self: start;">${escapeHtml(found.status)}</span>
          <strong style="font-family: var(--font-heading); font-size: var(--text-lg); color: var(--text-primary);">${escapeHtml(found.groom)} &amp; ${escapeHtml(found.bride)}</strong>
          <p style="font-size: var(--text-sm); color: var(--text-body);">Lokasi Pencatatan: ${escapeHtml(found.kua)} · Tanggal Akad: ${escapeHtml(found.date)}</p>
        </div>
      `;
    };

    document.getElementById('nikah-sample-btn')?.addEventListener('click', () => {
      document.getElementById('nikah-code-input').value = 'SIMKAH-2026-08421';
      verify('SIMKAH-2026-08421');
    });

    document.getElementById('nikah-verify-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      verify(document.getElementById('nikah-code-input').value);
    });
    return;
  }

  if (srv.mode === 'asn-presence') {
    const renderPresence = () => {
      const session = getSession();
      const log = getAttendanceLog();
      if (!session || session.role !== 'asn') {
        bodyEl.innerHTML = `
          <div class="empty-state-box">
            <h3 style="font-size: var(--text-lg);">Login SSO Pegawai ASN Diperlukan</h3>
            <p style="font-size: var(--text-sm); color: var(--text-muted); max-width: 46ch;">
              Fitur Presensi ASN khusus pegawai Kementerian Agama. Anda dapat mencoba masuk dengan 1 klik melalui mode simulasi SSO ASN.
            </p>
            <button type="button" id="presence-login-btn" class="btn btn-primary">Masuk Sebagai Pegawai ASN (Simulasi)</button>
          </div>
        `;
        document.getElementById('presence-login-btn')?.addEventListener('click', () => {
          closeModal();
          onOpenLogin();
        });
        return;
      }

      bodyEl.innerHTML = `
        <div class="scripture-box" style="margin-bottom: var(--space-4);">
          <div style="display: flex; flex-wrap: wrap; justify-content: space-between; gap: var(--space-2);">
            <strong style="font-family: var(--font-heading); color: var(--text-primary);">${escapeHtml(session.name)}</strong>
            <span class="badge badge-warm">${escapeHtml(session.identifier)}</span>
          </div>
          <span style="font-size: var(--text-xs); color: var(--text-muted);">${escapeHtml(session.unit)}</span>
          <div style="display: flex; flex-wrap: wrap; gap: var(--space-2); margin-top: var(--space-2); align-items: center;">
            <label for="presence-mode-select" class="sr-only">Mode Kehadiran</label>
            <select id="presence-mode-select" class="form-input" style="max-width: 200px;">
              <option value="WFO (Kantor)">WFO (Kantor)</option>
              <option value="Dinas Luar">Dinas Luar</option>
              <option value="Tugas Belajar / Diklat">Tugas Belajar / Diklat</option>
            </select>
            <button type="button" id="asn-checkin-btn" class="btn btn-primary">Catat Presensi Masuk</button>
            <button type="button" id="asn-checkout-btn" class="btn btn-secondary">Catat Presensi Pulang</button>
          </div>
        </div>
        <h3 style="font-size: var(--text-base); margin-bottom: var(--space-2);">Riwayat Presensi Terakhir</h3>
        <ul class="modal-feature-list">
          ${
            log.length === 0
              ? `<li class="modal-feature-item">Belum ada catatan presensi hari ini. Klik tombol Catat Presensi Masuk di atas.</li>`
              : log
                  .map(
                    (l) => `
                    <li class="modal-feature-item">
                      <div style="display: flex; justify-content: space-between; gap: var(--space-2);">
                        <strong style="font-size: var(--text-sm); color: var(--text-primary);">${escapeHtml(l.action)} (${escapeHtml(l.mode)})</strong>
                        <span class="badge tabular-nums">${escapeHtml(l.time)}</span>
                      </div>
                      <span style="font-size: var(--text-xs); color: var(--text-muted);">${escapeHtml(l.date)}</span>
                    </li>
                  `
                  )
                  .join('')
          }
        </ul>
      `;

      document.getElementById('asn-checkin-btn')?.addEventListener('click', () => {
        const mode = document.getElementById('presence-mode-select').value;
        recordAsnAttendance('Presensi Masuk', mode);
        onAttendanceSaved();
        renderPresence();
      });

      document.getElementById('asn-checkout-btn')?.addEventListener('click', () => {
        const mode = document.getElementById('presence-mode-select').value;
        recordAsnAttendance('Presensi Pulang', mode);
        onAttendanceSaved();
        renderPresence();
      });
    };

    renderPresence();
    return;
  }

  if (srv.mode === 'form' && Array.isArray(srv.formFields)) {
    bodyEl.innerHTML = `
      <p style="font-size: var(--text-sm); color: var(--text-body); margin-bottom: var(--space-3);">${escapeHtml(srv.details)}</p>
      <h3 style="font-size: var(--text-sm); margin-bottom: var(--space-2);">Persyaratan:</h3>
      <ul class="pillar-list" style="margin-bottom: var(--space-4);">
        ${srv.requirements.map((r) => `<li>${escapeHtml(r)}</li>`).join('')}
      </ul>
      <div class="sim-notice" style="margin-bottom: var(--space-4);">
        Simulasi Pengajuan Layanan: Data tersimpan sementara sebagai tiket di riwayat akun browser Anda.
      </div>
      <form id="service-sim-form" class="form-grid">
        ${srv.formFields
          .map(
            (f) => `
            <div class="form-field">
              <label class="form-label" for="srv-field-${escapeHtml(f.name)}">${escapeHtml(f.label)}</label>
              <input id="srv-field-${escapeHtml(f.name)}" name="${escapeHtml(f.name)}" class="form-input" type="text" ${f.required ? 'required' : ''} placeholder="${escapeHtml(f.placeholder)}">
            </div>
          `
          )
          .join('')}
        <button type="submit" class="btn btn-primary">${escapeHtml(srv.ctaLabel)}</button>
      </form>
      <div id="service-form-result" style="margin-top: var(--space-4);"></div>
    `;

    document.getElementById('service-sim-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const firstVal = e.target.querySelector('input')?.value?.trim() || srv.title;
      const ticketId = `PSK-${Math.floor(100000 + Math.random() * 900000)}`;
      addTicket({
        ticketId,
        serviceTitle: srv.title,
        summary: firstVal,
        createdAt: new Date().toLocaleString('id-ID')
      });
      const resBox = document.getElementById('service-form-result');
      if (resBox) {
        resBox.innerHTML = `
          <div class="scripture-box">
            <span class="badge" style="justify-self: start;">Pengajuan Simulasi Berhasil · ${escapeHtml(ticketId)}</span>
            <p style="font-size: var(--text-sm); color: var(--text-body);">
              Pengajuan <strong>${escapeHtml(srv.title)}</strong> atas rincian “${escapeHtml(firstVal)}” telah dicatat di Riwayat Pengajuan Anda.
            </p>
          </div>
        `;
      }
      e.target.reset();
    });
    return;
  }

  // Guide mode (PPIU/PIHK verification)
  bodyEl.innerHTML = `
    <p style="font-size: var(--text-base); color: var(--text-body); margin-bottom: var(--space-4);">${escapeHtml(srv.details)}</p>
    ${
      srv.checklist
        ? `<h3 style="font-size: var(--text-base); margin-bottom: var(--space-2);">Panduan Verifikasi &amp; Langkah Aman:</h3>
           <ul class="pillar-list" style="margin-bottom: var(--space-5);">
             ${srv.checklist.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
           </ul>`
        : ''
    }
    ${
      srv.externalActionUrl
        ? `<div style="display: flex; justify-content: flex-end;">
             <a href="${escapeHtml(srv.externalActionUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">${escapeHtml(srv.externalActionLabel)}</a>
           </div>`
        : ''
    }
  `;
}

/* ==========================================================================
   5. Education & News Workspaces (In-App)
   ========================================================================== */

function renderInstitutionCrest(inst) {
  const monogram = escapeHtml(inst.monogram || 'PTK');
  return `
    <span class="institution-crest" aria-hidden="true">
      <svg width="46" height="46" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
        <path d="M24 3L6 10v13c0 11.2 7.7 19.6 18 22 10.3-2.4 18-10.8 18-22V10L24 3z" fill="var(--brand-soft-bg)" stroke="var(--brand-primary)" stroke-width="2"/>
        <circle cx="24" cy="15" r="3" fill="var(--brand-primary)"/>
        <text x="24" y="31" text-anchor="middle" font-family="var(--font-heading)" font-size="11" font-weight="700" fill="var(--brand-primary)">${monogram}</text>
      </svg>
    </span>
  `;
}

export function openInstitutionsWorkspace({ openModal }) {
  openModal({ eyebrow: 'Pendidikan Kemenag', title: 'Direktori Lembaga Pendidikan Keagamaan', bodyHtml: '', wide: true });
  const bodyEl = document.getElementById('modal-body');
  if (!bodyEl) return;

  bodyEl.innerHTML = `
    <div style="display: flex; flex-wrap: wrap; gap: var(--space-2); margin-bottom: var(--space-4);">
      <input id="inst-search-input" class="form-input" type="search" placeholder="Cari nama madrasah, pesantren, UIN/IAKN/STAKIN, atau provinsi…" style="flex: 1 1 240px;">
      <select id="inst-faith-filter" class="form-input" style="max-width: 190px;" aria-label="Filter agama lembaga pendidikan">
        <option value="all">Semua Agama (6)</option>
        <option value="Islam">Islam</option>
        <option value="Kristen">Kristen</option>
        <option value="Katolik">Katolik</option>
        <option value="Hindu">Hindu</option>
        <option value="Buddha">Buddha</option>
        <option value="Khonghucu">Khonghucu</option>
      </select>
    </div>
    <ul id="inst-list" class="modal-feature-list"></ul>
  `;

  const renderList = () => {
    const q = document.getElementById('inst-search-input').value.trim().toLowerCase();
    const faith = document.getElementById('inst-faith-filter').value;
    const items = EDUCATION_INSTITUTIONS.filter((inst) => {
      const matchFaith = faith === 'all' || inst.faith === faith;
      const matchQ = !q || `${inst.name} ${inst.level} ${inst.city} ${inst.province} ${inst.faith}`.toLowerCase().includes(q);
      return matchFaith && matchQ;
    });
    document.getElementById('inst-list').innerHTML =
      items.length === 0
        ? `<li class="modal-feature-item">Tidak ada satuan pendidikan yang cocok dengan filter tersebut.</li>`
        : items
            .map(
              (inst) => `
              <li class="modal-feature-item">
                <div class="institution-row">
                  ${renderInstitutionCrest(inst)}
                  <div style="flex: 1 1 240px; min-width: 0; display: grid; gap: 3px;">
                    <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: var(--space-2);">
                      <strong style="font-family: var(--font-heading); color: var(--text-primary);">${escapeHtml(inst.name)}</strong>
                      <span class="badge">${escapeHtml(inst.accredited)}</span>
                    </div>
                    <span style="font-size: var(--text-xs); color: var(--brand-primary); font-weight: 600;">${escapeHtml(inst.level)} · Agama ${escapeHtml(inst.faith)}</span>
                    <span style="font-size: var(--text-xs); color: var(--text-muted);">${escapeHtml(inst.address)} · ${escapeHtml(inst.province)}</span>
                    <div style="margin-top: var(--space-2);">
                      <a href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(inst.mapsQuery || `${inst.name} ${inst.city}`)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary" style="min-height: 38px;">
                        Buka Lokasi di Google Maps
                      </a>
                    </div>
                  </div>
                </div>
              </li>
            `
            )
            .join('');
  };

  renderList();
  document.getElementById('inst-search-input')?.addEventListener('input', renderList);
  document.getElementById('inst-faith-filter')?.addEventListener('change', renderList);
}

export function openEmisWorkspace({ openModal }) {
  openModal({
    eyebrow: 'EMIS 4.0 Kemenag',
    title: 'Panduan & Akses Layanan EMIS',
    bodyHtml: `
      <p style="font-size: var(--text-base); color: var(--text-body); margin-bottom: var(--space-4);">
        Education Management Information System (EMIS 4.0) adalah portal pendataan pendidikan Islam dan pendidikan keagamaan di bawah Kementerian Agama RI.
      </p>
      <ul class="modal-feature-list" style="margin-bottom: var(--space-5);">
        <li class="modal-feature-item">
          <strong style="color: var(--text-primary);">1. Cakupan Pendataan</strong>
          <span style="font-size: var(--text-sm);">Mencakup data RA, Madrasah (MI/MTs/MA), Pondok Pesantren, Lembaga Pendidikan Al-Qur’an, serta PTKI.</span>
        </li>
        <li class="modal-feature-item">
          <strong style="color: var(--text-primary);">2. Manfaat Data EMIS</strong>
          <span style="font-size: var(--text-sm);">Menjadi rujukan verifikasi penyaluran BOS Madrasah, Program Indonesia Pintar (PIP), dan tunjangan profesi pendidik.</span>
        </li>
        <li class="modal-feature-item">
          <strong style="color: var(--text-primary);">3. Akses Portal Operator Resmi</strong>
          <span style="font-size: var(--text-sm);">Operator madrasah atau pesantren dapat masuk melalui dasbor EMIS resmi Kemenag jika membutuhkan input data langsung.</span>
        </li>
      </ul>
      <div style="display: flex; justify-content: flex-end;">
        <a href="https://emis.kemenag.go.id/emis-dashboard" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Buka Dasbor EMIS Resmi</a>
      </div>
    `,
    wide: false
  });
}

export function openDigitalLibraryWorkspace({ openModal }) {
  const booksHtml = DIGITAL_BOOKS.map(
    (b) => `
    <li class="modal-feature-item">
      <div style="display: flex; flex-wrap: wrap; justify-content: space-between; gap: var(--space-2);">
        <strong style="font-family: var(--font-heading); font-size: var(--text-base); color: var(--text-primary);">${escapeHtml(b.title)}</strong>
        <span class="badge">${escapeHtml(b.category)}</span>
      </div>
      <span style="font-size: var(--text-xs); color: var(--text-muted);">${escapeHtml(b.pages)}</span>
      <p style="font-size: var(--text-sm); color: var(--text-body); margin-block: var(--space-1);">${escapeHtml(b.summary)}</p>
      <ul class="pillar-list">
        ${b.chapters.map((ch) => `<li>${escapeHtml(ch)}</li>`).join('')}
      </ul>
    </li>
  `
  ).join('');

  openModal({
    eyebrow: 'Perpustakaan Digital',
    title: 'Koleksi Buku Keagamaan & Manasik',
    bodyHtml: `<ul class="modal-feature-list">${booksHtml}</ul>`,
    wide: true
  });
}

export function openNewsReaderModal(newsId, { openModal }) {
  const item = SERVICE_UPDATES.find((n) => n.id === newsId);
  if (!item) return;

  openModal({
    eyebrow: `${item.tag} · ${item.date}`,
    title: item.title,
    bodyHtml: `
      <p style="font-size: var(--text-xs); color: var(--text-muted); margin-bottom: var(--space-4);">Oleh: <strong>${escapeHtml(item.author)}</strong></p>
      <div class="form-grid">
        ${item.body.map((para) => `<p style="font-size: var(--text-base); color: var(--text-body);">${escapeHtml(para)}</p>`).join('')}
      </div>
    `,
    wide: false
  });
}
