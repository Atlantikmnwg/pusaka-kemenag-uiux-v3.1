# 01 · Research & Define : Redesign UI/UX Portal Pusaka Kemenag (`v2.1`)

Dokumen ini merangkum landasan riset desain, perbandingan kondisi sebelum dan sesudah pembaruan (*Before vs After*), rumusan masalah (*Problem Statement*), profil pengguna (*User Personas*), serta peta perjalanan pengguna (*User Journey Map*) yang disusun secara konsisten dari implementasi final prototipe **Pusaka Kementerian Agama RI (`v2.1`)**.

---

## 1. Ringkasan Proyek & Latar Belakang

**Pusaka (Pusat Layanan Keagamaan)** adalah super-portal layanan publik dan keagamaan Kementerian Agama Republik Indonesia yang melayani masyarakat lintas 6 agama resmi (Islam, Kristen, Katolik, Hindu, Buddha, dan Khonghucu), jamaah ibadah, pelajar/tenaga pendidik, pelaku UMKM, serta Aparatur Sipil Negara (ASN) Kemenag.

Pembaruan antarmuka (`v2.1`) dirancang menggunakan pendekatan *calm civic-editorial* berdasarkan *Design Read*: **ENERGY 1 (Calm) / RHYTHM 2 (Balanced) / MOTION 1 (Subtle)**, yang ditopang oleh tiga fondasi utama:
1. **Identitas Brand Pusaka Teal:** Mengambil warna asli logo tetes air Pusaka (`#42D7BE` teal dan `#6470E7` indigo) yang dikalibrasi menjadi sistem token 3 lapis (*Primitive*, *Semantic Light/Dark*, *Component*) di `tokens/design-tokens.css` dengan aturan *zero-hex* pada `assets/css/styles.css`.
2. **Aksesibilitas Lintas Usia (WCAG 2.1 AA/AAA):** Kontras warna teruji (`5.30:1` hingga `17.13:1`), skala huruf **Ramah Lansia (`18px`)**, **Mode Gelap/Terang**, pengurangan gerak (`data-reduced-motion="true"`), target sentuh minimal `44x44 px`, serta tombol tutup merah `.btn-close-red` yang selalu menempel (*pinned*) di kanan atas dialog.
3. **Layanan In-App Mandiri:** Seluruh alur inti (pencarian global, jadwal sholat Kemenag & Muhammadiyah KHGT, kompas kiblat, pembaca kitab & doa 6 agama, simulator Haji/Halal/SIMKAH, presensi ASN, pengingat adzan, hingga konsultasi **Live Agent Chat**) berjalan langsung di dalam portal tanpa melempar pengguna keluar ke halaman pihak ketiga.

---

## 2. Analisis Pembaruan UI/UX (Before vs After)

Tabel berikut memetakan perubahan kunci antara kondisi portal Pusaka sebelumnya (*Before*) dan hasil implementasi final (`v2.1` *After*):

| Aspek UI/UX | Kondisi Sebelumnya (Before) | Implementasi Redesign Final (After · v2.1) | Dampak bagi Pengguna |
|---|---|---|---|
| **Responsivitas Desktop & Mobile** | Tata letak kurang adaptif pada lebar layar menengah dan mobile (`390px`), navigasi atas berisiko bertabrakan dengan tombol akun. | Header responsif otomatis beralih ke **menu burger + drawer** sebelum menyentuh tombol kanan (`< 1240px` atau deteksi ruang dinamis), **Scroll-Spy indicator** mulus di desktop (`1440px`), **Bottom Navigation Bar** 5 item (`< 768px`), serta grid ringkas 2-3 kolom di mobile. | Nol *horizontal overflow* dari `375px`/`390px` hingga `1440px`; navigasi satu jempol di ponsel dan bebas tabrakan elemen di desktop. |
| **Identitas Visual & Siluet 6 Rumah Ibadah** | Identitas warna belum terstandarisasi dan elemen grafis hero berisiko tertimpa kartu konten di atasnya. | Logo resmi `icon_pusaka.png` (`42x42 px`, `object-fit: contain`) di header + **Skyline SVG 6 Rumah Ibadah** (Pura, Kelenteng, Masjid, Stupa Candi Buddha, Gereja Kristen, Gereja Katolik + 2 merpati) ditempatkan utuh di kaki area Hero dan adaptif Light/Dark Mode. | Identitas inklusif 6 agama langsung terbaca pada pandangan pertama tanpa mengganggu keterbacaan teks maupun kartu. |
| **Sistem Warna & Kontras (WCAG 2.1)** | Nilai warna tersebar tanpa token terpusat dan belum mendukung Mode Gelap yang terverifikasi kontrasnya. | Token 3 lapis di `tokens/design-tokens.css` & `tokens/tokens-studio.json`: `#0C6F62` (Light) / `#42D7BE` (Dark) sebagai `--brand-primary`, seluruh pasangan utama lolos **WCAG 2.1 AA/AAA** (`5.30:1` s.d. `17.13:1`). | Nyaman dibaca pada siang hari maupun malam hari dengan konsistensi warna terjaga di seluruh komponen. |
| **Aksesibilitas & Ramah Lansia** | Pembesaran layar sempat terkunci (`maximum-scale=1`), ukuran teks statis, dan tombol tutup modal ikut tergulir. | `maximum-scale=1` dihapus, opsi **Ramah Lansia (`18px`)** & **Kurangi Animasi** di Pengaturan, cincin fokus keyboard `3px`, target sentuh `>= 44x44 px`, dan tombol tutup merah `.btn-close-red` selalu diam di kanan atas modal/drawer/chat/toast. | Jamaah lanjut usia dan pengguna pembaca layar (*screen reader*) atau keyboard dapat menavigasi portal tanpa kesulitan. |
| **Arsitektur Informasi & Pencarian Cepat** | Fitur keagamaan, pendidikan, dan layanan administrasi terasa bercampur sehingga pengguna baru bingung mencari tujuan. | Pemisahan tegas 6 seksi: **Hero + Global Live Search (5 Quick Tags)**, **Sholat & Kiblat**, **Keagamaan 6 Agama** (kitab, 5 doa, 8+ rumah ibadah + Maps, khotbah/ormas), **Pendidikan** (14 video tersemat + filter agama + 3 pilar), **Layanan Pusaka** (7 kategori tab ARIA + filter kata kunci), dan **Kalender & Berita**. | Pengguna langsung menemukan layanan atau materi keagamaan yang dicari dalam 1-2 klik dari beranda. |
| **Utilitas Ibadah & Pengingat Adzan** | Perhitungan sholat hanya satu standar, kompas belum mengakomodasi lintas OS/desktop, dan pengingat adzan belum bisa diuji. | Kalkulator astronomis **Kemenag RI** & **Muhammadiyah (KHGT)**, deteksi GPS + 12 kota, **Kompas Kiblat** (`deviceorientationabsolute` Android, iOS, & Simulasi Desktop), serta **Pengingat Adzan** aktif (bilah `#prayer-reminder-bar`, notifikasi `#adzan-toast`, chime 3 nada Web Audio API, & tombol **Simulasikan Pengingat Adzan**). | Memfasilitasi perbedaan metode hisab masyarakat secara transparan dan memungkinkan pengguna menguji notifikasi adzan secara langsung. |
| **Kalender Hari Besar Multi-Tahun** | Informasi hari besar kurang terstruktur, tanpa pembeda jelas tanggal merah maupun filter ketat per agama. | Kalender konvensional **`2025`-`2028`** dengan **Tanggal Merah** (Minggu, Libur Nasional, & Cuti Bersama SKB 3 Menteri) beserta keterangan alasan libur, dropdown chevron lega (`padding-right: 40px`), dan filter ketat per agama (`[aria-pressed="true"]`). | Jadwal libur nasional dan hari besar keagamaan lintas iman mudah dipindai tanpa tumpang tindih informasi agama lain. |
| **Bantuan Pengguna (Live Agent Chat)** | Tautan Live Agent tersembunyi di footer paling bawah dan melempar pengguna keluar ke WhatsApp (`wa.me`). | Tombol mengambang terhighlight (**`#live-agent-fab`**) di kanan bawah layar (di atas bottom nav mobile) dengan titik status online hijau, membuka **jendela chat Live Agent in-app** (`#live-agent-panel`) dengan chip topik cepat dan tombol shortcut langsung menuju layanan terkait (tanpa redirect WhatsApp). | Pengguna baru langsung menemukan bantuan di mana pun posisi scroll mereka, dan langsung diarahkan ke fitur tujuan tanpa meninggalkan portal. |

---

## 3. Problem Statement & How Might We

### Problem Statement
> **Masyarakat Indonesia lintas 6 agama, jamaah lanjut usia, dan pegawai ASN Kemenag** membutuhkan **satu portal layanan keagamaan dan publik yang terstruktur jelas, mudah dijangkau secara visual, responsif di ponsel maupun desktop, serta menyediakan bantuan langsung di tempat**, karena **antarmuka portal sebelumnya mencampurkan domain informasi, belum ramah terhadap keterbatasan penglihatan/usia lanjut, serta menyembunyikan saluran bantuan di bagian bawah halaman dan melempar pengguna keluar aplikasi**.

### How Might We (HMW)
1. **HMW** memisahkan domain *ibadah harian*, *informasi 6 agama*, *pendidikan*, dan *layanan publik/ASN* agar pengguna langsung memahami isi tiap bagian tanpa tersesat?
2. **HMW** menjadikan portal tetap nyaman dibaca dan dioperasikan oleh jamaah lanjut usia (`18px`, kontras tinggi, tombol tutup jelas, target sentuh `>= 44px`) tanpa mengurangi kerapian tata letak bagi pengguna umum?
3. **HMW** menghadirkan utilitas harian seperti jadwal sholat multi-metode (Kemenag & KHGT), kompas kiblat, kalender SKB 3 Menteri, dan pengingat adzan yang nyata serta dapat langsung diuji coba di browser?
4. **HMW** memastikan pengguna baru langsung melihat saluran bantuan **Live Agent** dan menyelesaikan konsultasinya langsung di dalam website tanpa terputus ke WhatsApp?

---

## 4. User Personas (3 Segmen Pengguna Utama)

### Persona 1 : H. Bambang Suryono (Jamaah & Pengguna Lansia)
| Atribut | Detail |
|---|---|
| **Usia & Pekerjaan** | 64 tahun · Pensiunan Guru SMA |
| **Domisili** | Kota Yogyakarta, DI Yogyakarta (WIB) |
| **Perangkat & Kemahiran Digital** | Smartphone Android layar 6,1 inci (`390px`) & sesekali laptop; kemahiran digital dasar-menengah |
| **Goals (Tujuan)** | 1. Mengecek jadwal sholat harian (metode Muhammadiyah/KHGT atau Kemenag) dan arah kiblat saat bepergian.<br>2. Mendapat pengingat waktu adzan yang jelas secara visual maupun suara.<br>3. Membaca panduan manasik haji dan mengecek perkiraan tahun keberangkatan porsi haji tanpa teks yang terlalu kecil. |
| **Pain Points (Kendala)** | 1. Ukuran huruf standar sering terlalu kecil dan melelahkan mata.<br>2. Kesulitan menutup jendela pop-up karena tombol tutup kecil atau ikut tergulir hilang.<br>3. Bingung mencari tombol bantuan jika lupa cara cek porsi haji. |
| **Fitur Kunci Pusaka v2.1** | Toggle **Ukuran Huruf Besar Ramah Lansia (`18px`)**, tombol tutup merah pinned (`.btn-close-red`), **Jadwal Sholat Kemenag/KHGT + Simulasi Pengingat Adzan**, **Buku Manasik Ramah Lansia**, dan **Live Agent FAB** di kanan bawah. |

---

### Persona 2 : Ardina Rasti Widiani, S.Pd. (Masyarakat Umum & Pelaku UMKM)
*(Selaras dengan profil akun simulasi masyarakat umum `ardina.rasti@contoh.id`)*

| Atribut | Detail |
|---|---|
| **Usia & Pekerjaan** | 29 tahun · Guru Honorer & Pemilik UMKM Makanan Kemasan |
| **Domisili** | Jakarta Pusat, DKI Jakarta (WIB) |
| **Perangkat & Kemahiran Digital** | Smartphone & laptop (`1440px`), terbiasa memakai layanan digital publik |
| **Goals (Tujuan)** | 1. Mengajukan Sertifikasi Halal Gratis (**SEHATI/SIHALAL**) dan memverifikasi sertifikat halal produk.<br>2. Mengecek layanan pendaftaran nikah **SIMKAH**, kalender tanggal merah, atau mencari informasi **Beasiswa Indonesia Bangkit (BIB)**.<br>3. Mendapat jawaban cepat bila bingung syarat layanan tanpa harus berpindah ke aplikasi chat lain. |
| **Pain Points (Kendala)** | 1. Layanan sering tersebar di banyak tautan eksternal sehingga alurnya terputus.<br>2. Sulit menemukan layanan spesifik di daftar yang panjang tanpa pencarian atau tab kategori.<br>3. Jika butuh bantuan admin, harus scroll ke footer lalu dilempar ke WhatsApp. |
| **Fitur Kunci Pusaka v2.1** | **Global Live Search + 5 Quick Tags** di Hero, tab kategori **Layanan Pusaka**, ruang kerja in-app **Daftar Halal SEHATI & Cek Produk BPJPH** (tiket `PSK-XXXXXX`), **Kalender `2025-2028`**, serta **Live Agent Chat In-App** dengan tombol aksi langsung ke layanan. |

---

### Persona 3 : Lintas Atlantik Mannawang, S.Kom. (Pegawai ASN Kemenag RI)
*(Selaras dengan profil akun simulasi pegawai ASN `NIP 198904122015031004` · Kanwil Kemenag DKI Jakarta)*

| Atribut | Detail |
|---|---|
| **Usia & Pekerjaan** | 37 tahun · Pranata Komputer / Pegawai ASN Kemenag |
| **Domisili** | DKI Jakarta (WIB) |
| **Perangkat & Kemahiran Digital** | Laptop kerja (`1440px`) & ponsel saat dinas luar (`390px`); kemahiran digital tinggi |
| **Goals (Tujuan)** | 1. Mencatat presensi harian (WFO, Dinas Luar, Diklat) dengan cepat segera setelah membuka portal.<br>2. Memantau riwayat presensi dan mengakses layanan **SIM SDM** serta **EMIS 4.0**.<br>3. Menggunakan portal dalam **Mode Gelap** saat bekerja lembur malam hari. |
| **Pain Points (Kendala)** | 1. Fitur internal ASN sering bercampur dengan layanan warga atau tersembunyi di submenu dalam.<br>2. Header di layar laptop ukuran menengah sering sempit atau memotong nama profil.<br>3. Tidak ada pemisahan cepat antara portal publik dan kartu status kerja ASN. |
| **Fitur Kunci Pusaka v2.1** | **SSO Kemenag (ASN)** di modal Masuk, kartu beranda dinamis **`#asn-presence-banner`** (1-klik catat presensi masuk), tab **Portal ASN Kemenag**, **Mode Gelap** teruji WCAG, dan header anti-overflow otomatis ke mode burger sebelum menyentuh tombol profil. |

---

## 5. User Journey Map (End-to-End di Portal Pusaka)

Peta perjalanan berikut menggambarkan pengalaman lintas persona sejak pertama kali membuka portal hingga menyelesaikan tugas dan menggunakan layanan secara berulang:

| Tahap | Aktivitas Pengguna | Touchpoint di Portal | Kondisi Emosi (Before -> After) | Pain Points Sebelumnya | Peluang & Solusi Terimplementasi (v2.1) |
|---|---|---|---|---|---|
| **1. Akses Awal & Orientasi** | Membuka beranda portal di desktop (`1440px`) atau ponsel (`390px`), memindai identitas lembaga dan menu utama. | Header (`icon_pusaka.png` + Scroll-Spy / Burger), Hero Skyline 6 Rumah Ibadah, Live Agent FAB kanan bawah. | Bingung & terbebani -> Tenang & langsung paham. | Sulit membedakan layanan agama, pendidikan, dan ASN; tidak langsung tahu tempat bertanya. | Hierarki 6 seksi terpisah jelas, Skyline 6 rumah ibadah rapi tanpa tertimpa kartu, dan tombol **Live Agent** langsung terlihat menonjol di kanan bawah. |
| **2. Penyesuaian Kenyamanan & Preferensi** | Mengaktifkan Mode Gelap, memperbesar huruf (lansia), atau mengatur metode jadwal sholat dan pengingat adzan. | Tombol Tema Header, Modal Pengaturan (`#open-settings-btn`), tab *Tampilan & Lansia* dan *Ibadah & Lokasi*. | Lelah membaca -> Nyaman & percaya diri. | Huruf terlalu kecil untuk lansia; pengaturan pengingat adzan hanya dummy tanpa bukti fungsi. | Skala **Ramah Lansia (`18px`)**, **Mode Gelap** WCAG AA/AAA, serta **Pengingat Adzan** dengan toggle nada Web Audio + tombol **Simulasikan Pengingat Adzan**. |
| **3. Pencarian Fitur & Informasi** | Mengetik kata kunci layanan (*Halal*, *Haji*, *Nikah*, *EMIS*), memilih agama, atau memfilter kalender tahun tertentu. | Global Search + Quick Tags, Grid 6 Agama, Filter Video Lintas Agama, Tab Layanan (7 kategori), Kalender `2025-2028`. | Frustrasi mencari -> Cepat & tepat sasaran. | Daftar panjang tanpa filter; agenda lintas agama di kalender tercampur saat memfilter satu agama. | Live Search instan (8 hasil teratas), filter video & kalender ketat per agama, serta penandaan **Tanggal Merah SKB 3 Menteri**. |
| **4. Eksekusi Tugas Utama** | Mengecek porsi haji (`1300482910`), verifikasi SIMKAH (`SIMKAH-2026-08421`), mengajukan form layanan, atau mencatat presensi ASN. | Modal Ruang Kerja Layanan, Kartu `#asn-presence-banner`, Pembaca Kitab/Doa/Direktori Maps. | Khawatir salah kirim / terlempar keluar -> Terkendali & jelas. | Pengguna dilempar ke banyak website terpisah tanpa umpan balik status pengajuan. | Seluruh simulator & formulir berjalan *in-app*, langsung menghasilkan ringkasan hasil atau nomor tiket `PSK-XXXXXX` dan riwayat lokal. |
| **5. Bantuan Cepat & Penggunaan Berulang** | Bertanya ke petugas saat ragu, menutup dialog dengan aman, lalu kembali memakai utilitas harian (sholat/kiblat/presensi). | Panel Chat `#live-agent-panel`, tombol tutup `.btn-close-red`, `#adzan-toast`, `#prayer-reminder-bar`. | Terputus (keluar ke WhatsApp) -> Lancar dalam satu portal. | Harus keluar ke aplikasi WhatsApp hanya untuk tanya lokasi fitur; riwayat chat & preferensi hilang. | Chat Live Agent berjalan di web lengkap dengan **tombol shortcut langsung ke fitur**, riwayat chat & preferensi tersimpan di `localStorage`, dan pengingat adzan otomatis memicu toast + nada lembut. |
