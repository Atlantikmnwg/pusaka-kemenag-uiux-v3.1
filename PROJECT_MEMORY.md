# Memori Proyek : Redesign UI/UX Pusaka Kemenag

Dokumen catatan kelanjutan proyek (*project checkpoint*) per **8 Desember 2026** (Conversation ID: `4b84cea6-e62b-4b69-ad85-0dea9bdbe6c9`, lanjutan dari `89fc3619-1d45-4a14-8cc5-2e811e475bb4`).

---

## 1. Informasi Proyek & Cara Menjalankan
- **Direktori Proyek:** `/Users/atlantik/Documents/PROJECTs with AGY/Project UI:UX Pusaka`
- **Arsitektur:** Static Web App tanpa bundler (`HTML5` + Three-Layer CSS Design Tokens + Modular Vanilla ES Modules), dipilih agar bebas dari error path berkarakter `:` maupun instalasi `node_modules`.
- **Mode Pengembangan:** Fokus **UI/UX frontend** tanpa backend/database (simulasi akun, presensi ASN, pengajuan layanan, riwayat chat Live Agent, dan preferensi disimpan lokal via `localStorage`).
- **Cara Menjalankan Live Preview:**
  - Terminal: `python3 -m http.server 8080 --directory "/Users/atlantik/Documents/PROJECTs with AGY/Project UI:UX Pusaka"` lalu buka:
    - Portal Utama: `http://localhost:8080/index.html` (mendukung `?capture=1`, `?theme=light|dark`, `?font=large|standard`)
    - Style Guide (Figma Ready): `http://localhost:8080/style-guide/` (mendukung `?capture=1`, `?theme=light|dark`, `?font=large|standard`)
    - Design System v2.0: `http://localhost:8080/design-system.html`
  - Atau jalankan ekstensi **Live Server** di VS Code.

---

## 2. Inventaris Berkas Proyek
| Berkas | Fungsi |
|---|---|
| `index.html` | Portal utama Pusaka Kemenag (Header, Hero + Skyline 6 Rumah Ibadah, Sholat & Kiblat + Bilah Pengingat Adzan, Keagamaan 6 Agama, Pendidikan, Layanan Pusaka, Kalender Multi-Tahun, Kabar, CTA Design System & Style Guide, Floating Live Agent FAB & Panel Chat In-App, Adzan Toast, Modal & Drawer). |
| `style-guide/index.html` | Rute khusus `/style-guide` (Style Guide & UI Kit v2.1 siap impor ke Figma via `html.to.design`, mencakup palet warna + Hex, tipografi, spasi/radius/grid, seluruh komponen utama, pratinjau statis Live Agent Chat & Toast Adzan, serta tombol unduh JSON). |
| `design-system.html` | Halaman dokumentasi Design System v2.0 interaktif (palet teal, kontras WCAG, tipografi, komponen, siluet 6 rumah ibadah, scroll-spy, navbar adaptif burger). |
| `icon_pusaka.png` | Aset logo resmi tetes air Pusaka (`#42D7BE` teal & `#6470E7` indigo), dipakai di header kiri atas dan favicon seluruh halaman. |
| `tokens/design-tokens.css` & `tokens/design-tokens.json` | Token desain 3 lapis (`v2.1.0`: Primitive, Semantic Light/Dark, Component, termasuk `--status-online`, `--fab-ring`, `--fab-highlight-border`). |
| `tokens/tokens-studio.json` | Ekspor token multi-set (`primitive`, `semantic/light`, `semantic/dark`, `component`, `$themes`) kompatibel plugin **Tokens Studio for Figma** (ramah akun Figma Gratis). |
| `DESIGN_SYSTEM.md` | Dokumentasi panduan sistem desain & tabel rasio kontras WCAG 2.1. |
| `docs/01-research-dan-define.md` | Dokumen UX Case Study Tahap 1: latar belakang, perbandingan *Before vs After*, Problem Statement, 3 User Persona, dan User Journey Map. |
| `docs/02-arsitektur-dan-flow.md` | Dokumen UX Case Study Tahap 2: Information Architecture (Sitemap) dan 4 User Flow utama dalam diagram Mermaid.js siap salin ke FigJam. |
| `docs/03-usability-testing.md` | Dokumen UX Case Study Tahap 3: Usability Test Plan, 5 Task Scenarios aktual, lembar observasi, dan kuesioner standar SUS + panduan hitung skor. |
| `assets/css/styles.css` | Stylesheet responsif berbasis token (`0` nilai hex/rgba hardcoded), termasuk layout `/style-guide`, floating Live Agent FAB/chat panel, dan Adzan toast. |
| `src/js/data.js` | Data 12 kota, 6 agama lengkap (kitab online, 5 doa, 8+ tempat ibadah + Google Maps, khotbah/ormas/tokoh), 14 video edukasi lintas agama, 12 institusi dengan crest SVG + Google Maps, layanan publik & ASN (`live-agent-pusaka` mode `live-agent` tanpa redirect WhatsApp), serta data kalender `2025` s.d. `2028` (SKB 3 Menteri). |
| `src/js/prayer-times.js` | Kalkulator astronomis waktu sholat metode **Kemenag RI** dan **Muhammadiyah (KHGT)**. |
| `src/js/qibla-compass.js` | Kompas kiblat lintas platform (`deviceorientationabsolute` Android, iOS compass heading, smoothing sudut, simulasi desktop). |
| `src/js/workspaces.js` | Seluruh ruang kerja modal (*in-app*): Login & SSO simulasi, Pengaturan & Mode Lansia (termasuk Pengingat Waktu Adzan, Nada Penanda Web Audio, & Uji Simulasi Pengingat Adzan), Portal 6 Agama, Simulator Layanan (Haji, Halal, SIMKAH, Presensi ASN, routing `live-agent`), Direktori Institusi, EMIS, Perpustakaan Digital, & Pembaca Berita. |
| `src/js/app.js` | Pengontrol utama UI, Scroll-Spy navbar, header responsif auto-burger, toggle tema SVG, video "Lihat Lebih Banyak", kalender konvensional multi-tahun, mesin chat Live Agent in-app (`#live-agent-fab` & `#live-agent-panel`), serta mesin notifikasi & Web Audio chime Pengingat Adzan (`#adzan-toast` & `#prayer-reminder-bar`). |

---

## 3. Aturan Desain & Fitur Final v2.1
1. **Identitas Brand Teal Pusaka & Logo:**
   - Logo `icon_pusaka.png` fit utuh di dalam `.brand-mark` (`42x42 px`, `padding: 5px`, `object-fit: contain`).
   - Warna primary mengambil warna **teal logo Pusaka**: `#0C6F62` (Light Mode) & `#42D7BE` (Dark Mode), ditemani `#6470E7` (indigo logo).
   - **Zero-hex rule:** `assets/css/styles.css` hanya memakai `var(--...)` dari `tokens/design-tokens.css` (`0` nilai hex atau `rgba` hardcoded).
   - **Zero em-dash (`—`):** Tidak menggunakan karakter em-dash pada teks HTML, CSS, JSON, JS, maupun memori proyek.
2. **Ramah Lansia & Aksesibilitas (WCAG 2.1 AA/AAA):**
   - Tombol keluar modal, drawer, panel chat Live Agent, & toast Adzan (`.btn-close-red`: `#B91C1C` Light / `#DC2626` Dark) **selalu diam/pinned** di kanan atas header.
   - Mendukung skala huruf **Ramah Lansia (`18px`)**, **Mode Gelap/Terang**, dan pengurangan gerak (`data-reduced-motion="true"` atau `?capture=1`), dengan target sentuh minimal `44x44 px`.
3. **Tata Letak Ringkas & Responsif:**
   - Navbar desktop dilengkapi Scroll-Spy indikator bergeser mulus dan otomatis berubah menjadi **menu burger + drawer** sebelum menyentuh tombol aksi/user di kanan atas (di `index.html`, `design-system.html`, dan `style-guide/index.html`).
   - Bagian video pembelajaran awalnya menampilkan **3 item** dengan tombol **`Lihat Lebih Banyak`** / **`Tampilkan Lebih Sedikit`**.
   - Tampilan mobile (`375px` / `390px`) menggunakan grid kartu ringkas menyamping **2-3 kolom** (Keagamaan 2 kolom, Video 2 kolom, 3 Pilar Pendidikan 3 kolom, Layanan 2 kolom, Berita 2 kolom).
4. **Live Agent In-App Chat (Tanpa WhatsApp Redirect):**
   - Tombol mengambang terhighlight (`#live-agent-fab`) di kanan bawah (di atas bottom nav mobile) dengan cincin sorot dan titik status online hijau (`--status-online`).
   - Panel chat in-app (`#live-agent-panel`) dengan chip topik cepat, tombol aksi langsung menuju layanan terkait, riwayat `localStorage` (`pusaka-live-agent-chat`), tombol mulai ulang percakapan, tombol tutup merah `.btn-close-red`, serta **0 tautan `wa.me`**.
5. **Pengingat Waktu Adzan Aktif & Simulasi Uji Coba:**
   - Toggle **Pengingat Waktu Adzan (Notifikasi Web)** + toggle **Nada Penanda Lembut (Web Audio)** + panel **Uji & Simulasikan Pengingat Adzan** di Pengaturan (tab *Ibadah & Lokasi*).
   - Bilah status aktif (`#prayer-reminder-bar`) di dalam kartu Jadwal Waktu Sholat dengan tombol **Uji Notifikasi**, toast notifikasi (`#adzan-toast`) dengan chime 3-nada Web Audio API, dan trigger otomatis saat jam lokal menyentuh waktu sholat fardhu.
6. **Kalender Konvensional Multi-Tahun (`2025`-`2028`):**
   - Menampilkan **Tanggal Merah** (Minggu, Libur Nasional, & Cuti Bersama SKB 3 Menteri 2025-2027, plus libur tetap 2028) lengkap dengan keterangan alasan tanggal merah.
   - Dropdown bulan & tahun memakai ruang chevron lega (`padding-right: 40px`).
   - Chip filter agama tersorot aktif (`[aria-pressed="true"]`) dan detail tanggal yang diklik tersaring ketat sesuai filter agama yang sedang aktif.
7. **Akun Dummy Uji Coba (Tanpa Database):**
   - **Pegawai ASN (SSO):** `Lintas Atlantik Mannawang, S.Kom.` (`NIP 198904122015031004`, `Kanwil Kemenag DKI Jakarta`).
   - **Masyarakat Umum:** `Ardina Rasti Widiani, S.Pd.` (`ardina.rasti@contoh.id`, `Akun Publik Warga`).

---

## 4. Progress Aset Figma & Rencana Dokumen UX Case Study
- **Langkah 1 (Aset Figma) : SELESAI**
  - Akun Figma pengguna: **Starter (Gratis)** di Figma Web (Chrome); Figma MCP tidak dipakai (`~/.gemini/config/mcp_config.json` kosong).
  - `tokens/tokens-studio.json` sudah diimpor via plugin **Tokens Studio for Figma** menjadi Local Styles (`Text styles`, `Color styles`, `Effect styles`).
  - 4 file `.h2d` sudah di-capture (`Style Guide` Light/Dark `1440px` + `High-Fidelity Screens` Desktop `1440px` & Mobile `390px`) untuk diimpor via plugin **`html.to.design`** (`Use Autolayout: ON`, `Create styles & variables: OFF`, `Use existing local styles: ON`, `HTML layer names: ON`) dalam 1 File Figma (`Pusaka Kemenag - UI/UX Redesign & Design System (v2.1)`) dengan 2 Page terpisah (`Style Guides` dan `High-Fidelity Screens`).
- **Langkah 2 (Dokumen Pendukung UX Case Study di `docs/`) : SELESAI**
  - `docs/01-research-dan-define.md`: Latar belakang & alasan pembaruan UI/UX (*Before vs After*), Problem Statement, 3 User Persona (demografi, goals, pain points), serta User Journey Map (tabel Markdown).
  - `docs/02-arsitektur-dan-flow.md`: Information Architecture (Sitemap) dan 4 User Flow utama dalam sintaks diagram **Mermaid.js**.
  - `docs/03-usability-testing.md`: Test Plan, 5 Task Scenarios berdasarkan fitur aktual di portal ini (Sholat/Kiblat/Adzan, Cek Haji, 6 Agama & Kalender, Live Agent Chat, dan SSO ASN), lembar observasi, serta kuesioner standar **SUS (System Usability Scale)** lengkap dengan rumus, contoh hitung, dan tabel interpretasi skor.
- **Langkah Lanjutan Pengguna (Menuju Laporan / Portofolio Final) : BERIKUTNYA**
  - Finalisasi file Figma (`Pusaka Kemenag - UI/UX Redesign & Design System (v2.1)`): impor 4 file `.h2d` ke 2 Page (`Style Guides` & `High-Fidelity Screens`), tambah Page `00 · Cover` (opsional), dan salin 5 diagram Mermaid `docs/02-arsitektur-dan-flow.md` ke FigJam.
  - Deploy prototipe statis (opsional, misalnya Cloudflare Pages / GitHub Pages) agar mudah diuji di ponsel responden tanpa `localhost:8080`.
  - Jalankan Usability Testing & kuesioner SUS ke 5-8 responden sesuai `docs/03-usability-testing.md`, lakukan iterasi minor bila ada temuan friksi, lalu kompilasi menjadi laporan / slide presentasi / portofolio UX Case Study akhir.

---

## 5. Cara Melanjutkan
- **Opsi 1:** Lanjutkan langsung di **percakapan ini** (`4b84cea6-e62b-4b69-ad85-0dea9bdbe6c9`).
- **Opsi 2:** Jika membuka chat baru di proyek `/Users/atlantik/Documents/PROJECTs with AGY/Project UI:UX Pusaka`, cukup ketik: *"Baca PROJECT_MEMORY.md lalu lanjutkan iterasi UI/UX Pusaka atau sinkronisasi Figma/docs."*
