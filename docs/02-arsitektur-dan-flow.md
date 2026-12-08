# 02 · Arsitektur Informasi & User Flow : Portal Pusaka Kemenag (`v2.1`)

Dokumen ini memetakan struktur navigasi (*Information Architecture / Sitemap*) dan alur penggunaan utama (*User Flow*) Portal Pusaka Kemenag berdasarkan implementasi kode aktual pada `index.html`, `style-guide/index.html`, `design-system.html`, `src/js/app.js`, `src/js/workspaces.js`, `src/js/prayer-times.js`, dan `src/js/qibla-compass.js`. Seluruh diagram ditulis dengan sintaks **Mermaid.js** agar langsung terbaca di Markdown previewer, GitHub, maupun disalin ke **FigJam**.

---

## 1. Struktur Rute & Navigasi Adaptif

| Rute / Berkas | Peran Halaman | Navigasi Desktop (`1440px`) | Navigasi Tablet (`768px-1239px`) & Mobile (`390px`) |
|---|---|---|---|
| `index.html` | Portal Layanan Utama Pusaka (6 seksi, ruang kerja modal in-app, Live Agent Chat, & Pengingat Adzan) | Sticky Top Navbar + Scroll-Spy Indicator (`Beranda`, `Sholat & Kiblat`, `Keagamaan`, `Pendidikan`, `Layanan`, `Kalender & Berita`) + Tema, Pengaturan, Masuk | Auto-Burger Menu + Drawer Slide (`< 1240px` atau saat ruang menyentuh tombol aksi) + Mobile Bottom Nav 5 tab (`< 768px`) |
| `style-guide/index.html` (`/style-guide/`) | Style Guide & UI Kit v2.1 siap impor ke Figma (`Tokens Studio JSON` + `html.to.design`) | Top Navbar 6 anchor (`Warna`, `Tipografi`, `Spasi & Grid`, `Komponen`, `Identitas`, `Ekspor Figma`) + Toggle `16px/18px` & Tema | Auto-Burger Menu + Drawer Slide |
| `design-system.html` | Dokumentasi Design System v2.0 & Verifikasi Kontras WCAG 2.1 | Top Navbar 4 anchor (`Token Warna`, `Tipografi`, `Komponen`, `Siluet 6 Rumah Ibadah`) + Toggle Tema | Auto-Burger Menu + Drawer Slide |

---

## 2. Information Architecture (Sitemap Portal Pusaka v2.1)

```mermaid
flowchart LR
    ROOT["Portal Pusaka Kemenag (index.html)"]

    ROOT --> SEC1["01. Beranda & Pencarian (#beranda)"]
    ROOT --> SEC2["02. Utilitas Ibadah (#jadwal-ibadah)"]
    ROOT --> SEC3["03. Keagamaan 6 Agama (#keagamaan)"]
    ROOT --> SEC4["04. Pendidikan & Video (#pendidikan)"]
    ROOT --> SEC5["05. Layanan Pusaka (#layanan)"]
    ROOT --> SEC6["06. Kalender & Berita (#kalender-info)"]
    ROOT --> GLOBAL["Kontrol & Widget Global"]
    ROOT --> DOCS["Dokumentasi Desain & Token"]

    SEC1 --> S1A["Global Live Search + 5 Quick Tags"]
    SEC1 --> S1B["Skyline SVG 6 Rumah Ibadah"]
    SEC1 --> S1C["Kartu Presensi ASN (#asn-presence-banner)"]

    SEC2 --> S2A["Jadwal Sholat (Kemenag RI / Muhammadiyah KHGT)"]
    SEC2 --> S2B["Pilih 12 Kota / Deteksi GPS"]
    SEC2 --> S2C["Bilah Pengingat Adzan (#prayer-reminder-bar)"]
    SEC2 --> S2D["Kompas Arah Kiblat (Android/iOS & Simulasi Desktop)"]

    SEC3 --> S3A["Islam, Kristen, Katolik, Hindu, Buddha, Khonghucu"]
    S3A --> S3B["Modal 5 Tab: Kitab Suci, 5 Doa, 8+ Rumah Ibadah + Maps, Khotbah/Ormas, Layanan Terkait"]

    SEC4 --> S4A["Filter 6 Agama + 14 Video YouTube Tersemat & Ringkasan"]
    SEC4 --> S4B["3 Pilar: Direktori 12 Lembaga, Panduan EMIS 4.0, Perpustakaan Digital"]

    SEC5 --> S5A["7 Kategori Tab ARIA + Filter Kata Kunci"]
    S5A --> S5B["Simulator: Estimasi Haji, Halal BPJPH, SIMKAH, Presensi ASN"]
    S5A --> S5C["Form Tiket (SEHATI, Nikah, BIB, PINTAR, Bantuan, DUMAS, PPID, SIM SDM)"]
    S5A --> S5D["Panduan Cek PPIU/PIHK & Shortcut Live Agent Chat"]

    SEC6 --> S6A["Kalender Multi-Tahun (2025-2028) + Tanggal Merah SKB 3 Menteri"]
    SEC6 --> S6B["Kabar & Pembaruan Layanan (Modal Pembaca Artikel)"]

    GLOBAL --> G1["Tombol Mengambang & Panel Chat Live Agent (#live-agent-fab)"]
    GLOBAL --> G2["Modal Pengaturan 4 Tab (#open-settings-btn)"]
    GLOBAL --> G3["Modal Akun & SSO ASN 3 Tab (#auth-header-btn)"]
    GLOBAL --> G4["Toast Notifikasi Adzan (#adzan-toast)"]

    DOCS --> D1["Style Guide (/style-guide/index.html)"]
    DOCS --> D2["Design System (design-system.html)"]
```

---

## 3. User Flow Utama

### Flow 1 : Pencarian Global & Eksekusi Layanan Publik In-App

```mermaid
flowchart TD
    A["Pengguna di Beranda (#beranda) atau Seksi Layanan (#layanan)"] --> B{"Pilih jalur masuk"}
    B -->|"Cari cepat di Hero"| C["Ketik kata kunci atau klik 1 dari 5 Quick Tags"]
    C --> D["Tampil 8 hasil teratas di #global-search-results"]
    D --> E["Klik hasil layanan tujuan"]

    B -->|"Telusuri Seksi Layanan"| F["Pilih 1 dari 7 Tab Kategori ARIA atau ketik di Filter Kata Kunci"]
    F --> G{"Ada hasil cocok?"}
    G -->|"Tidak"| G1["Tampil Empty State + tombol Reset Filter"] --> F
    G -->|"Ya"| H["Klik tombol aksi pada kartu layanan"]

    E --> I["Buka Modal Workspace Layanan"]
    H --> I

    I --> J{"Jenis mode layanan"}
    J -->|"Estimator / Checker (Haji, Halal, Nikah)"| K["Masukkan nomor/kata kunci atau klik Tombol Contoh"]
    K --> L{"Format valid?"}
    L -->|"Tidak"| L1["Tampil banner peringatan (.status-banner.is-warn)"] --> K
    L -->|"Ya"| M["Tampil kartu hasil estimasi atau verifikasi"]

    J -->|"Formulir Pengajuan (SEHATI, SIMKAH, BIB, DUMAS, dll)"| N["Isi kolom wajib lalu klik Kirim"]
    N --> O["Generate tiket PSK-XXXXXX & simpan ke localStorage"]
    O --> P["Tampil konfirmasi berhasil di modal & Riwayat Akun"]

    J -->|"Mode Live Agent"| Q["Tutup modal & langsung buka Panel Chat #live-agent-panel"]
```

---

### Flow 2 : Jadwal Sholat, Kompas Kiblat & Simulasi Pengingat Adzan

```mermaid
flowchart TD
    A["Pengguna masuk ke Seksi Jadwal Sholat & Kiblat (#jadwal-ibadah)"] --> B["Pilih Standar Hisab: Kemenag RI atau Muhammadiyah (KHGT)"]
    B --> C{"Pilih penentuan lokasi"}
    C -->|"Manual"| D["Pilih 1 dari 12 kota di #city-select"]
    C -->|"Otomatis"| E["Klik Deteksi Lokasi Saya (Geolocation)"]
    E --> F{"Izin GPS diberikan?"}
    F -->|"Ditolak / Gagal"| F1["Tampil pesan fallback & arahkan pilih kota manual"] --> D
    F -->|"Berhasil"| G["Inferensi WIB/WITA/WIT & kota terdekat"]

    D --> H["Render 7 waktu sholat + hitung mundur berikutnya + sudut & jarak Ka'bah"]
    G --> H

    H --> I{"Gunakan Kompas Kiblat"}
    I -->|"Ponsel (Android/iOS)"| I1["Klik Aktifkan Kompas Perangkat -> rotasi jarum real-time"]
    I -->|"Desktop / Tanpa Sensor"| I2["Buka Simulasi Desktop -> geser slider 0-359 derajat"]

    H --> J["Atur & Uji Pengingat Adzan"]
    J --> K["Buka Modal Pengaturan -> Tab Ibadah & Lokasi"]
    K --> L["Aktifkan Pengingat Waktu Adzan & Nada Penanda Web Audio"]
    L --> M["Muncul #prayer-reminder-bar di Kartu Jadwal Sholat"]

    M --> N{"Pemicu notifikasi"}
    N -->|"Klik Simulasikan Pengingat Adzan / Uji Notifikasi"| O["Jalankan triggerAdzanSimulation()"]
    N -->|"Jam lokal cocok waktu fardhu"| O2["Deteksi otomatis di updatePrayerCountdownOnly()"]

    O --> P["Tampil #adzan-toast di kanan atas + putar 3 nada chime Web Audio"]
    O2 --> P
    P --> Q["Pengguna bisa Putar Ulang Nada, Atur Pengingat, atau Tutup"]
```

---

### Flow 3 : Konsultasi Live Agent In-App (Tanpa Redirect WhatsApp)

```mermaid
flowchart TD
    A["Pengguna butuh bantuan dari posisi scroll mana pun"] --> B{"Titik akses Live Agent"}
    B -->|"Tombol mengambang kanan bawah"| C["Klik #live-agent-fab (selalu terlihat)"]
    B -->|"Kartu Layanan Pengaduan"| C
    B -->|"Menu Drawer Mobile / Footer"| C

    C --> D["Panel Chat #live-agent-panel terbuka & muat riwayat localStorage"]
    D --> E["Tampil sapaan petugas + 5 chip topik cepat"]
    E --> F{"Cara bertanya"}
    F -->|"Klik chip topik cepat"| G["Kirim pesan otomatis"]
    F -->|"Ketik pertanyaan & klik Kirim"| G

    G --> H["Tampil bubble pengguna + indikator Petugas Pusaka sedang mengetik"]
    H --> I["Keyword router (buildAgentReply) menyusun jawaban kontekstual"]
    I --> J["Tampil balasan petugas + tombol shortcut fitur terkait"]
    J --> K{"Tindakan pengguna"}
    K -->|"Klik tombol shortcut di balasan"| L["Panel chat menutup otomatis & langsung membuka modal/seksi tujuan"]
    K -->|"Klik ikon ulang percakapan"| M["Reset riwayat chat ke sapaan awal"]
    K -->|"Klik tombol Tutup merah atau Esc"| N["Panel menutup & tombol #live-agent-fab tampil kembali"]
```

---

### Flow 4 : Mode Ramah Lansia & Presensi SSO Pegawai ASN

```mermaid
flowchart TD
    A["Pengguna membuka header portal"] --> B{"Tujuan pengguna"}

    B -->|"Kenyamanan Baca & Tema"| C["Klik ikon Roda Gigi (#open-settings-btn) atau Toggle Tema"]
    C --> D["Di Tab Tampilan & Lansia: aktifkan Mode Gelap / Huruf Besar 18px / Kurangi Animasi"]
    D --> E["Atribut data-theme, data-font-scale, data-reduced-motion tersimpan ke localStorage"]
    E --> F["Layout header & grid otomatis menyesuaikan tanpa overflow"]

    B -->|"Akses Akun & Presensi ASN"| G["Klik tombol Masuk (#auth-header-btn)"]
    G --> H{"Pilih metode masuk di Modal Akun"}
    H -->|"Isi form Masuk / SSO Kemenag / Daftar"| I["Simpan sesi ke localStorage (pusaka-demo-session)"]
    H -->|"Uji Coba Cepat 1-Klik (Umum / ASN)"| I

    I --> J{"Role akun = ASN?"}
    J -->|"Masyarakat Umum"| K["Header menampilkan inisial + nama & riwayat pengajuan di modal profil"]
    J -->|"Pegawai ASN (SSO)"| L["Muncul Kartu #asn-presence-banner tepat di bawah Hero"]
    L --> M["Klik Catat Presensi Masuk (WFO) atau buka Riwayat & Layanan ASN"]
    M --> N["Simpan log presensi (pusaka-asn-attendance) & perbarui status beranda seketika"]
```

---

## 4. Panduan Menyalin Diagram ke FigJam / Laporan

1. **Preview Langsung:** Buka file ini di GitHub, VS Code (dengan ekstensi *Markdown Preview Mermaid Support*), atau Notion yang mendukung blok `mermaid`.
2. **Ekspor ke FigJam:**
   - Buka **FigJam** → klik menu **Widgets / Plugins** → jalankan plugin **Mermaid** (atau gunakan fitur *Diagram / Paste Mermaid*), lalu tempel blok kode di atas satu per satu.
   - Seluruh label simpul di atas sudah memakai tanda kutip ganda `"..."` agar aman dari karakter khusus seperti `/`, `()`, `&`, dan `:`.
