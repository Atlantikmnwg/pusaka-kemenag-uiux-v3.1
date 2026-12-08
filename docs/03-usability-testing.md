# 03 · Usability Testing Plan & System Usability Scale (SUS) : Pusaka Kemenag (`v2.1`)

Dokumen ini disusun sebagai panduan lengkap untuk menguji kegunaan (*usability*) prototipe **Redesign UI/UX Pusaka Kemenag (`v2.1`)** bersama responden nyata, mencakup rencana pengujian (*Test Plan*), 5 skenario tugas (*Task Scenarios*) yang selaras 100% dengan fitur aktual di kode, lembar observasi, serta kuesioner standar **SUS (System Usability Scale)** lengkap dengan panduan perhitungan skornya.

---

## 1. Rencana Pengujian (Usability Test Plan)

| Komponen Rencana | Detail Pelaksanaan |
|---|---|
| **Tujuan Pengujian** | 1. Mengukur kemudahan penggunaan (*ease of use*) dan efektivitas pemisahan domain fitur (Sholat & Kiblat, 6 Agama, Pendidikan, Layanan, Kalender).<br>2. Memvalidasi aksesibilitas mode **Ramah Lansia (`18px`)**, keterlihatan tombol **Live Agent FAB** di kanan bawah, serta kejelasan fitur **Simulasi Pengingat Adzan**.<br>3. Mengukur skor kepuasan dan kegunaan keseluruhan menggunakan metode **SUS**. |
| **Metode Pengujian** | *Moderated Usability Testing* menggunakan teknik *Think-Aloud* (responden menyuarakan apa yang dipikirkan saat mencoba tugas) diikuti kuesioner **SUS** pasca-pengujian. |
| **Target Responden** | **5 sampai 8 responden** yang mewakili 3 segmen persona:<br>- **2-3 Masyarakat Umum** (usia 20-45 tahun, pengguna layanan publik/UMKM/keluarga).<br>- **2-3 Pengguna Lansia / Usia Lanjut** (usia >= 55 tahun, menguji keterbacaan `18px`, tombol tutup merah, dan Live Agent).<br>- **1-2 Pegawai ASN Kemenag** (menguji alur login SSO simulasi dan presensi harian). |
| **Perangkat & Viewport Uji** | - **Desktop:** Browser Chrome/Safari pada lebar `1440px` (`http://localhost:8080/index.html`).<br>- **Mobile:** Smartphone fisik atau Chrome DevTools ukuran `390x844 px` (menguji Bottom Nav, Burger Drawer, dan grid 2-3 kolom). |
| **Persiapan Lingkungan Uji** | 1. Jalankan server lokal: `python3 -m http.server 8080 --directory "/Users/atlantik/Documents/PROJECTs with AGY/Project UI:UX Pusaka"`<br>2. Sebelum setiap responden baru memulai, bersihkan `localStorage` di browser (`localStorage.clear()` di Console atau pakai mode Incognito/Private Window) agar kondisi awal bersih dan netral. |
| **Metrik Keberhasilan** | - **Task Completion Rate:** >= 85% tugas berhasil diselesaikan.<br>- **Error / Misclick Rate:** rata-rata <= 1 kesalahan alur per tugas.<br>- **SUS Score Rata-Rata:** >= 75 (Kategori *Good / Acceptable*, Grade B+). |

### Panduan Singkat Fasilitator Sebelum Mulai
- Jelaskan kepada responden bahwa **yang sedang diuji adalah antarmuka website-nya, bukan kemampuan responden**.
- Minta responden berpikir keras (*"Silakan ceritakan apa yang Bapak/Ibu cari atau rasakan sambil mengklik menu yang ada"*).
- Hindari memberi petunjuk letak tombol sebelum responden benar-benar buntu selama lebih dari 45-60 detik (catat jika diselesaikan *Dengan Bantuan*).

---

## 2. Skenario Tugas Pengujian (5 Task Scenarios)

### Task 1 : Utilitas Ibadah, Mode Ramah Lansia & Simulasi Pengingat Adzan
- **Konteks untuk Responden:**
  > *"Anda ingin melihat jadwal sholat untuk kota **Yogyakarta** menggunakan standar **Muhammadiyah (KHGT)**. Karena tulisan dirasa agak kecil, Anda ingin memperbesar huruf agar lebih nyaman dibaca, lalu mengaktifkan dan menguji apakah notifikasi pengingat adzan berjalan di website ini."*
- **Alur Ekspektasi (Expected Path):**
  1. Di bagian **Jadwal Sholat & Arah Kiblat** (`#jadwal-ibadah`), ubah metode ke **`Muhammadiyah (KHGT)`** dan pilih **`Yogyakarta (WIB)`** di dropdown kota.
  2. Klik ikon **Pengaturan** (roda gigi di kanan atas header) → di tab *Tampilan & Lansia*, nyalakan switch **`Ukuran Huruf Besar (Ramah Lansia)`**.
  3. Pindah ke tab *Ibadah & Lokasi* → nyalakan **`Pengingat Waktu Adzan (Notifikasi Web)`**, lalu klik **`Simulasikan Pengingat Adzan`** untuk mengecek toast notifikasi & nada penanda lembut.
- **Kriteria Berhasil:** Kota & metode sholat berubah, skala teks membesar (`18px`), dan toast pengingat adzan (`#adzan-toast`) berhasil dimunculkan oleh responden tanpa bingung mencari tombol tutup.
- **Target Waktu:** <= 90 detik.

---

### Task 2 : Pencarian Cepat & Cek Estimasi Keberangkatan Haji
- **Konteks untuk Responden:**
  > *"Anda ingin membantu orang tua mengecek perkiraan tahun berangkat haji dengan nomor porsi **`1300482910`**. Silakan cari layanannya dan lihat perkiraan tahun berangkatnya."*
- **Alur Ekspektasi (Expected Path):**
  1. Mengetik **`Haji`** pada kotak pencarian Hero (atau klik tag cepat **`Porsi & Manasik Haji`**), ATAU masuk ke bagian **Layanan Pusaka** (`#layanan`) → klik **`Cek Porsi Haji`**.
  2. Memasukkan `1300482910` (atau mencoba tombol contoh) lalu klik **`Cek Estimasi Berangkat`**.
  3. Membaca hasil estimasi tahun berangkat, lalu menutup jendela modal dengan tombol merah **`Tutup`**.
- **Kriteria Berhasil:** Responden menemukan ruang kerja *Cek Porsi Haji* tanpa tersesat dan berhasil melihat hasil estimasi tahun berangkat `2033 M`.
- **Target Waktu:** <= 60 detik.

---

### Task 3 : Membaca Doa Lintas Agama & Mengecek Tanggal Merah Kalender `2026`
- **Konteks untuk Responden:**
  > *"Pertama, buka ruang fitur **Agama Kristen** (atau agama pilihan Anda), buka daftar doanya, dan coba salin salah satu doa. Setelah itu, cek di **Kalender Hari Besar** kapan tanggal merah Cuti Bersama atau Libur Nasional untuk agama **Islam** pada bulan **Maret 2026**."*
- **Alur Ekspektasi (Expected Path):**
  1. Masuk ke bagian **Keagamaan 6 Agama** (`#keagamaan`), klik **`Buka Fitur Kristen`** (atau agama lain), pindah ke tab **`Pilihan Doa`**, klik **`Salin Doa`**, lalu tutup modal.
  2. Gulir ke bagian **Kalender Hari Besar & Kabar Layanan** (`#kalender-info`), pilih tahun **`2026`** dan bulan **`Maret`**, klik chip filter **`Islam`**, lalu klik kotak tanggal merah yang bertanda titik/label untuk melihat keterangannya.
- **Kriteria Berhasil:** Responden berhasil menyalin doa dan memastikan kotak detail kalender menampilkan agenda yang tersaring khusus agama Islam beserta keterangan tanggal merahnya.
- **Target Waktu:** <= 90 detik.

---

### Task 4 : Menemukan Live Agent di Kanan Bawah & Chat di Website
- **Konteks untuk Responden:**
  > *"Saat berada di tengah halaman, Anda butuh bertanya ke petugas tentang cara daftar sertifikasi halal gratis tanpa harus keluar ke aplikasi WhatsApp. Silakan temukan bantuan Live Agent, tanyakan topiknya di chat, dan buka layanannya langsung dari balasan petugas."*
- **Alur Ekspektasi (Expected Path):**
  1. Langsung menemukan tombol mengambang **`Live Agent · Chat Online`** di pojok kanan bawah layar (`#live-agent-fab`) tanpa perlu scroll ke footer.
  2. Klik tombol tersebut untuk membuka panel chat, lalu klik chip cepat **`Daftar sertifikat halal gratis`** atau ketik pertanyaan tentang *halal* dan kirim.
  3. Setelah balasan petugas muncul, klik tombol shortcut **`Buka Pendaftaran Halal SEHATI`** di dalam balon chat.
- **Kriteria Berhasil:** Responden menemukan `#live-agent-fab` dalam <= 10 detik, mengirim pesan di jendela chat web, dan berhasil berpindah ke formulir pendaftaran halal lewat tombol aksi balasan.
- **Target Waktu:** <= 60 detik.

---

### Task 5 : Masuk sebagai Pegawai ASN (Simulasi SSO) & Catat Presensi Harian
- **Konteks untuk Responden:**
  > *"Anda adalah seorang pegawai ASN Kemenag. Silakan masuk menggunakan akun simulasi ASN dan catat **Presensi Masuk** hari ini langsung dari beranda."*
- **Alur Ekspektasi (Expected Path):**
  1. Klik tombol **`Masuk`** di kanan atas header (atau di Drawer pada mobile).
  2. Klik tombol uji coba cepat **`Coba: Pegawai ASN (Lintas Atlantik)`** (atau isi tab *SSO Kemenag*).
  3. Melihat kartu **`Pegawai ASN Aktif`** (`#asn-presence-banner`) muncul di beranda, lalu klik **`Catat Presensi Masuk`** dan pastikan status waktu presensi tercatat.
- **Kriteria Berhasil:** Nama ASN tampil di header dan status presensi masuk berhasil tercatat di kartu beranda.
- **Target Waktu:** <= 60 detik.

---

## 3. Lembar Observasi Fasilitator (Template Pencatatan)

Gunakan tabel ini untuk mencatat performa setiap responden selama sesi berlangsung:

| Kode Resp. | Usia / Segmen | Perangkat (Desktop/Mobile) | T1 (Ibadah & Adzan) | T2 (Haji) | T3 (Agama & Kalender) | T4 (Live Agent) | T5 (SSO ASN) | Total Waktu | Jumlah Error | Catatan / Kutipan Responden |
|---|---|---|---|---|---|---|---|---|---|---|
| `R01` | ... | Desktop 1440px | Berhasil / Bantuan / Gagal | ... | ... | ... | ... | ... dtk | ... | "..." |
| `R02` | ... | Mobile 390px | ... | ... | ... | ... | ... | ... dtk | ... | "..." |
| `R03` | ... | Mobile 390px | ... | ... | ... | ... | ... | ... dtk | ... | "..." |
| `R04` | ... | Desktop 1440px | ... | ... | ... | ... | ... | ... dtk | ... | "..." |
| `R05` | ... | Mobile 390px | ... | ... | ... | ... | ... | ... dtk | ... | "..." |

---

## 4. Kuesioner Standar SUS (System Usability Scale)

Berikan 10 pernyataan berikut kepada responden **segera setelah seluruh 5 task selesai**, sebelum diskusi panjang dilakukan.

**Petunjuk untuk Responden:**
Pilih angka **`1` sampai `5`** sesuai kesan pertama Anda terhadap portal Pusaka ini:
- **`1`** = Sangat Tidak Setuju
- **`2`** = Tidak Setuju
- **`3`** = Netral / Ragu-ragu
- **`4`** = Setuju
- **`5`** = Sangat Setuju

| No | Pernyataan Kuesioner SUS (Bahasa Indonesia) | 1 | 2 | 3 | 4 | 5 |
|---:|---|:-:|:-:|:-:|:-:|:-:|
| **1** | Saya rasa saya akan sering menggunakan portal Pusaka ini di masa mendatang. | ○ | ○ | ○ | ○ | ○ |
| **2** | Saya merasa portal Pusaka ini terlalu rumit padahal seharusnya bisa dibuat lebih sederhana. | ○ | ○ | ○ | ○ | ○ |
| **3** | Saya merasa portal Pusaka ini mudah digunakan. | ○ | ○ | ○ | ○ | ○ |
| **4** | Saya rasa saya membutuhkan bantuan orang lain atau petugas teknis untuk dapat menggunakan portal ini. | ○ | ○ | ○ | ○ | ○ |
| **5** | Saya merasa berbagai fitur di portal Pusaka ini (jadwal ibadah, kanal agama, layanan, live agent) terintegrasi dengan baik. | ○ | ○ | ○ | ○ | ○ |
| **6** | Saya rasa terlalu banyak hal yang tidak konsisten atau membingungkan pada portal Pusaka ini. | ○ | ○ | ○ | ○ | ○ |
| **7** | Saya membayangkan sebagian besar orang akan cepat belajar cara menggunakan portal Pusaka ini. | ○ | ○ | ○ | ○ | ○ |
| **8** | Saya merasa portal Pusaka ini sangat merepotkan atau canggung saat digunakan. | ○ | ○ | ○ | ○ | ○ |
| **9** | Saya merasa sangat percaya diri saat menggunakan portal Pusaka ini. | ○ | ○ | ○ | ○ | ○ |
| **10** | Saya perlu mempelajari banyak hal terlebih dahulu sebelum dapat memakai portal Pusaka ini dengan lancar. | ○ | ○ | ○ | ○ | ○ |

---

## 5. Panduan Perhitungan Skor SUS & Interpretasi

### A. Rumus Baku Perhitungan Skor (Per Responden)
1. **Untuk pernyataan bernomor GANJIL (`1, 3, 5, 7, 9`) : Pernyataan Positif:**
   - Hitung kontribusi skor = **`Skor Jawaban (X) - 1`** *(rentang `0` s.d. `4`)*.
2. **Untuk pernyataan bernomor GENAP (`2, 4, 6, 8, 10`) : Pernyataan Negatif:**
   - Hitung kontribusi skor = **`5 - Skor Jawaban (X)`** *(rentang `0` s.d. `4`)*.
3. **Jumlahkan seluruh 10 nilai kontribusi tersebut** (total mentah berada di antara `0` s.d. `40`).
4. **Kalikan total mentah dengan `2,5`** untuk mendapatkan skor akhir skala **`0` sampai `100`**.
5. **Skor SUS Akhir Proyek** = rata-rata dari skor SUS seluruh responden.

$$\text{Skor SUS} = \left( \sum_{\text{ganjil}}(X_i - 1) + \sum_{\text{genap}}(5 - X_i) \right) \times 2{,}5$$

---

### B. Contoh Perhitungan Simulasi (1 Responden)

Misalkan Responden `R01` memberikan jawaban berikut:

| Item | Sifat | Jawaban Asli (`X`) | Rumus Kontribusi | Nilai Kontribusi |
|---|---|---:|---|---:|
| No. 1 | Ganjil (Positif) | `5` | `5 - 1` | `4` |
| No. 2 | Genap (Negatif) | `2` | `5 - 2` | `3` |
| No. 3 | Ganjil (Positif) | `4` | `4 - 1` | `3` |
| No. 4 | Genap (Negatif) | `1` | `5 - 1` | `4` |
| No. 5 | Ganjil (Positif) | `5` | `5 - 1` | `4` |
| No. 6 | Genap (Negatif) | `2` | `5 - 2` | `3` |
| No. 7 | Ganjil (Positif) | `4` | `4 - 1` | `3` |
| No. 8 | Genap (Negatif) | `2` | `5 - 2` | `3` |
| No. 9 | Ganjil (Positif) | `4` | `4 - 1` | `3` |
| No. 10 | Genap (Negatif) | `1` | `5 - 1` | `4` |
| **Total Mentah** | | | | **`34`** |
| **Skor SUS `R01`** | | | **`34 × 2,5`** | **`85,0`** |

---

### C. Panduan Interpretasi Skor SUS (Bangor, Kortum, & Miller)

| Rentang Skor SUS | Grade | Adjective Rating | Acceptability | Makna & Tindak Lanjut |
|---|---|---|---|---|
| **85 - 100** | `A` | *Best Imaginable / Excellent* | Acceptable | Sangat mudah dipakai; siap dipromosikan atau dilanjutkan ke tahap produksi. |
| **74 - 84,9** | `B` | *Good* | Acceptable | Sudah baik dan diterima pengguna; catat keluhan minor (*minor friction*) untuk penyempurnaan. |
| **68 - 73,9** | `C` | *OK / Fair* | Marginal High | Di atas ambang rata-rata industri (`68`), namun masih ada beberapa alur yang perlu diperjelas. |
| **51 - 67,9** | `D` | *OK / Poor* | Marginal Low | Banyak kebingungan navigasi atau label; wajib lakukan iterasi perbaikan UI/UX sebelum rilis. |
| **< 51** | `F` | *Awful / Worst Imaginable* | Not Acceptable | Pengguna gagal memahami alur utama; perlu perancangan ulang struktur informasi secara mendasar. |

---

### D. Template Tabel Rekap Skor Multi-Responden

Salin tabel ini untuk laporan hasil pengujian akhir Anda:

| Responden | Segmen | Q1 | Q2 | Q3 | Q4 | Q5 | Q6 | Q7 | Q8 | Q9 | Q10 | Total Mentah | Skor SUS (`× 2,5`) |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| `R01` | Masyarakat Umum | | | | | | | | | | | | |
| `R02` | Lansia (>= 55 thn) | | | | | | | | | | | | |
| `R03` | Lansia (>= 55 thn) | | | | | | | | | | | | |
| `R04` | Pegawai ASN | | | | | | | | | | | | |
| `R05` | Masyarakat Umum | | | | | | | | | | | | |
| **Rata-Rata** | **Semua Segmen** | | | | | | | | | | | | **... / 100** |
