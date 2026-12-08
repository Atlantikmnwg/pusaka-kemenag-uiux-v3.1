# Design System : Pusaka Kemenag (v2.0 Pusaka Teal)

Dokumen ini menjadi sumber kebenaran (*single source of truth*) untuk perancangan ulang antarmuka **Pusaka Kementerian Agama RI** agar bersih, tenang, responsif penuh (Desktop hingga Mobile), serta mudah dipakai oleh masyarakat umum lintas 6 agama, jamaah lansia, maupun pegawai ASN Kemenag.

---

## 1. Design Read & Arah Visual

> **Design Read:** *Public religious & civic super-portal for Indonesian citizens across 6 faiths and Kemenag civil servants, in a calm, clean, high-contrast civic-editorial style anchored in Pusaka Logo Teal (`#42D7BE`), dial **ENERGY 1 / RHYTHM 2 / MOTION 1**.*

| Dial | Nilai | Keputusan Visual |
|---|---|---|
| **ENERGY** | `1 (Calm)` | Ruang kosong lega, palet teal logo Pusaka (`#0C6F62` di Light Mode, `#42D7BE` di Dark Mode) + aksen indigo `#6470E7` + netral slate berkontras tinggi, bebas dekorasi berlebihan. |
| **RHYTHM** | `2 (Balanced)` | Komposisi berganti sesuai fungsi konten: Hero panoramik, Grid asimetris 7:5 (Sholat & Kiblat), Grid 3 kolom (6 Agama), Split editorial 7:5 + 3 pilar (Pendidikan), Tab berorientasi tugas (Layanan Pusaka), serta Kalender Konvensional Multi-Tahun. |
| **MOTION** | `1 (Subtle)` | Transisi singkat (`150ms` hingga `200ms`) pada hover/focus/modal, indikator scroll-spy navbar, dan rotasi jarum kompas kiblat; tidak ada animasi berulang yang mengganggu. Menghormati `prefers-reduced-motion` dan pengaturan internal. |

### Perbaikan Kunci Dibandingkan Pusaka v3 Lama
1. **Desktop Responsif Penuh:** Top Navbar responsif yang otomatis beralih ke tombol menu burger + drawer saat lebar layar menyusut (`< 1240px` atau saat ruang navigasi menyentuh tombol aksi) serta Bottom Navigation Bar khusus mobile (`< 768px`).
2. **Identitas Logo Pusaka (`icon_pusaka.png`) & Warna Teal:** Menggunakan ikon tetes air Pusaka dengan warna utama teal logo (`#42D7BE` dan turunannya yang teruji WCAG 2.1).
3. **Siluet 6 Rumah Ibadah Tidak Tertimpa Kartu:** Ilustrasi vektor SVG tajam (Pura, Kelenteng, Masjid, Stupa Candi Buddha, Gereja Kristen, Gereja Katolik + 2 merpati) ditempatkan utuh di kaki area Hero dan adaptif untuk Light Mode maupun Dark Mode.
4. **Pemisahan Domain Informasi & Kalender Multi-Tahun:** Keagamaan 6 agama, Pendidikan lintas agama, Layanan Publik + Portal ASN, serta Kalender Multi-Tahun (`2025` sampai `2028`) yang menampilkan Tanggal Merah (Libur Nasional, Cuti Bersama SKB 3 Menteri, dan Minggu) dengan filter per agama yang akurat.
5. **Aksesibilitas Nyata (WCAG 2.1/2.2):** Menghapus `maximum-scale=1`, memakai `<html lang="id">`, target sentuh minimal `44x44 px`, indikator fokus `3px`, ukuran huruf Ramah Lansia (`18px`), dan dukungan Light / Dark Mode.

---

## 2. Arsitektur Token 3 Lapis

Token didefinisikan di [`tokens/design-tokens.json`](tokens/design-tokens.json) dan diimplementasikan sebagai CSS custom properties di [`tokens/design-tokens.css`](tokens/design-tokens.css).

1. **Primitive (`--p-*`):** Nilai mentah warna (`teal`, `indigo`, `slate`, `deep`, `amber`, `red`), ukuran font, spasi (`4px`/`8px`), dan radius.
2. **Semantic (`--surface-*`, `--text-*`, `--brand-*`, `--calendar-red-*`, `--border-*`):** Alias berdasarkan tujuan dan tema (`:root` untuk Light Mode dan `[data-theme="dark"]` untuk Dark Mode).
3. **Component (`--btn-*`, `--card-*`, `--input-*`, `--modal-*`):** Token khusus komponen yang merujuk ke semantic/primitive. Komponen di `assets/css/styles.css` hanya menggunakan `var(--...)` tanpa nilai hex langsung.

### Tabel Verifikasi Kontras (WCAG 2.1 AA/AAA)

Seluruh pasangan warna utama telah diverifikasi menggunakan `contrast-check.py` (ambang minimum teks normal `4.5:1`):

| Pasangan Elemen | Light Mode | Rasio Light | Dark Mode | Rasio Dark | Status |
|---|---|---|---|---|---|
| Judul Utama di Halaman | `#0F172A` / `#F6FAF9` | `16.97:1` | `#F1F5F9` / `#0B1316` | `17.13:1` | PASS (AAA) |
| Teks Isi di Kartu | `#334155` / `#FFFFFF` | `10.35:1` | `#CBD5E1` / `#132026` | `11.21:1` | PASS (AAA) |
| Teks Sekunder / Label | `#475569` / `#FFFFFF` | `7.58:1` | `#94A3B8` / `#132026` | `6.49:1` | PASS (AA+) |
| Aksen Brand Teal di Kartu | `#0C6F62` / `#FFFFFF` | `6.06:1` | `#42D7BE` / `#132026` | `9.27:1` | PASS (AA+) |
| Tombol Primer | `#FFFFFF` / `#0C6F62` | `6.06:1` | `#042B27` / `#42D7BE` | `8.47:1` | PASS (AA+/AAA) |
| Teks di Latar Hero | `#0F172A` / `#E9F8F5` | `16.33:1` | `#F1F5F9` / `#0E2125` | `15.18:1` | PASS (AAA) |
| Badge Hangat (Waktu Sholat Aktif) | `#92400E` / `#FEF3C7` | `6.37:1` | `#FBBF24` / `#132026` | `9.97:1` | PASS (AA+) |
| Tanggal Merah (Kalender & Badge) | `#B91C1C` / `#FEE2E2` | `5.30:1` | `#FCA5A5` / `#3B1214` | `8.63:1` | PASS (AA+) |

---

## 3. Tipografi, Spasi & Grid Responsif

- **Pasangan Font (Corporate Trust):**
  - **Heading:** `Lexend` (`500`, `600`, `700`) dengan keterbacaan tinggi lintas usia.
  - **Body & UI:** `Source Sans 3` (`400`, `500`, `600`) jelas pada ukuran `16px`, mendukung `tabular-nums` untuk jam sholat, kalender, dan derajat kompas.
- **Skala Radius (Bervariasi Sesuai Peran):**
  - Badge / Tag: `6px` (`--radius-sm`)
  - Button & Input: `8px` (`--radius-md`)
  - Card & Prayer Tile: `12px` (`--radius-lg`)
  - Modal / Sheet: `16px` (`--radius-xl`)
- **Breakpoints:**
  - **Mobile (`< 768px`):** 1 kolom utama, grid 2 kolom jadwal sholat, bottom navigation bar tetap dengan `safe-area-inset-bottom`.
  - **Tablet / Menengah (`768px` sampai `1239px`):** Navbar otomatis masuk mode burger + drawer sebelum tautan menyentuh tombol aksi kanan; grid adaptif 2 kolom.
  - **Desktop Lebar (`>= 1240px`):** Top navbar lengkap dengan indikator scroll-spy, kontainer maksimal `1200px`, grid asimetris 12 kolom (`7fr / 5fr`).

---

## 4. Spesifikasi Komponen & States

Setiap kontrol interaktif wajib mendefinisikan 5 kondisi berikut:
1. **Default:** Warna dan border token standar, ukuran minimal `44x44 px`, `cursor: pointer`, serta dropdown `<select>` dengan ruang panah chevron yang lega (`padding-right: 40px`).
2. **Hover:** Perubahan warna latar halus (`150ms`) atau elevasi border `--border-strong`.
3. **Active / Selected:** Menggunakan `--brand-primary` dengan teks `--brand-on-primary` pada `[aria-selected="true"]` maupun `[aria-pressed="true"]`.
4. **Focus-Visible:** Garis tepi `3px solid var(--focus-ring)` dengan `outline-offset: 2px` pada semua tombol, link, input, dan tab.
5. **Empty / Error State:** Pencarian kosong, tanggal tanpa agenda pada filter agama tertentu, atau izin lokasi/kompas ditolak menjelaskan penyebab dan menyediakan aksi lanjutan langsung.
