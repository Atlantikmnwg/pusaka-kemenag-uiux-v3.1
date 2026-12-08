/**
 * Complete self-contained data module for Pusaka Kemenag redesign prototype:
 * - 12 Indonesian cities
 * - 6 Official Religions (verified online scriptures, 5 prayers, 8 places + Google Maps, discourses/orgs/figures)
 * - 14 oEmbed-verified YouTube videos across all 6 faiths & general moderation
 * - 12 Religious Education Institutions with crest monograms & Google Maps
 * - Full 2026 Conventional Calendar (Religious + National General Holidays)
 * - Interactive Service Simulators & News Articles
 */

export const INDONESIAN_CITIES = [
  { id: 'jakarta', name: 'DKI Jakarta', province: 'DKI Jakarta', lat: -6.1751, lng: 106.8650, tz: 7, tzLabel: 'WIB' },
  { id: 'bandung', name: 'Bandung', province: 'Jawa Barat', lat: -6.9175, lng: 107.6191, tz: 7, tzLabel: 'WIB' },
  { id: 'semarang', name: 'Semarang', province: 'Jawa Tengah', lat: -6.9667, lng: 110.4167, tz: 7, tzLabel: 'WIB' },
  { id: 'yogyakarta', name: 'Yogyakarta', province: 'DI Yogyakarta', lat: -7.7956, lng: 110.3695, tz: 7, tzLabel: 'WIB' },
  { id: 'surabaya', name: 'Surabaya', province: 'Jawa Timur', lat: -7.2575, lng: 112.7521, tz: 7, tzLabel: 'WIB' },
  { id: 'medan', name: 'Medan', province: 'Sumatera Utara', lat: 3.5952, lng: 98.6722, tz: 7, tzLabel: 'WIB' },
  { id: 'padang', name: 'Padang', province: 'Sumatera Barat', lat: -0.9471, lng: 100.4172, tz: 7, tzLabel: 'WIB' },
  { id: 'palembang', name: 'Palembang', province: 'Sumatera Selatan', lat: -2.9761, lng: 104.7754, tz: 7, tzLabel: 'WIB' },
  { id: 'denpasar', name: 'Denpasar', province: 'Bali', lat: -8.6705, lng: 115.2126, tz: 8, tzLabel: 'WITA' },
  { id: 'makassar', name: 'Makassar', province: 'Sulawesi Selatan', lat: -5.1477, lng: 119.4327, tz: 8, tzLabel: 'WITA' },
  { id: 'balikpapan', name: 'Balikpapan', province: 'Kalimantan Timur', lat: -1.2379, lng: 116.8529, tz: 8, tzLabel: 'WITA' },
  { id: 'jayapura', name: 'Jayapura', province: 'Papua', lat: -2.5916, lng: 140.6690, tz: 9, tzLabel: 'WIT' }
];

export const RELIGIONS = [
  {
    id: 'islam',
    name: 'Islam',
    tagline: 'Al-Qur’an, Masjid & KUA, Doa, Khutbah & Layanan Umat',
    summary: 'Lengkap seperti kanal Islam Pusaka: bacaan Al-Qur’an (terhubung ke quran.nu.or.id), pilihan doa harian & manasik, direktori masjid/KUA dengan Google Maps, materi khutbah, tokoh & ormas, serta layanan Haji, Halal, dan Nikah.',
    iconKey: 'islam',
    highlights: ['Al-Qur’an NU Online', '8+ Masjid & Google Maps', 'Doa, Khutbah & Ormas'],
    scriptureLabel: 'Al-Qur’an Al-Karim (Terjemahan Kemenag RI)',
    scriptureUrl: 'https://quran.nu.or.id/',
    scriptureSiteLabel: 'Buka Al-Qur’an Digital Lengkap (quran.nu.or.id)',
    scriptureSamples: [
      {
        reference: 'QS. Al-Baqarah [2]: 185',
        original: 'شَهْرُ رَمَضَانَ الَّذِي أُنْزِلَ فِيهِ الْقُرْآنُ هُدًى لِلنَّاسِ',
        translation: 'Bulan Ramadan adalah (bulan) yang di dalamnya diturunkan Al-Qur’an sebagai petunjuk bagi manusia dan penjelasan-penjelasan mengenai petunjuk itu serta pembeda (antara yang hak dan yang batil).'
      },
      {
        reference: 'QS. Al-Hujurat [49]: 13',
        original: 'يَا أَيُّهَا النَّاسُ إِنَّا خَلَقْنَاكُمْ مِنْ ذَكَرٍ وَأُنْثَىٰ وَجَعَلْنَاكُمْ شُعُوبًا وَقَبَائِلَ لِتَعَارَفُوا',
        translation: 'Wahai manusia, sesungguhnya Kami telah menciptakan kamu dari seorang laki-laki dan seorang perempuan, kemudian Kami jadikan kamu berbangsa-bangsa dan bersuku-suku agar kamu saling mengenal.'
      }
    ],
    prayers: [
      {
        title: 'Doa Memohon Ilmu yang Bermanfaat & Rezeki Halal',
        text: 'Allahumma inni as-aluka ‘ilman nafi’an, wa rizqan thayyiban, wa ‘amalan mutaqabbalan.',
        meaning: 'Ya Allah, sesungguhnya aku memohon kepada-Mu ilmu yang bermanfaat, rezeki yang baik (halal), dan amal yang diterima.'
      },
      {
        title: 'Doa Kebaikan Dunia dan Akhirat',
        text: 'Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina ‘adzaban-nar.',
        meaning: 'Ya Tuhan kami, berilah kami kebaikan di dunia dan kebaikan di akhirat, serta lindungilah kami dari azab neraka.'
      },
      {
        title: 'Doa Keluar Rumah & Memohon Perlindungan',
        text: 'Bismillahi tawakkaltu ‘alallahi, la haula wa la quwwata illa billah.',
        meaning: 'Dengan menyebut nama Allah, aku bertawakal kepada Allah; tiada daya dan kekuatan melainkan dengan pertolongan Allah.'
      },
      {
        title: 'Doa untuk Kedua Orang Tua',
        text: 'Rabbighfir li wa liwalidayya warhamhuma kama rabbayani shaghira.',
        meaning: 'Ya Tuhanku, ampunilah dosaku dan dosa kedua orang tuaku, serta sayangilah keduanya sebagaimana mereka menyayangiku di waktu kecil.'
      },
      {
        title: 'Doa Perjalanan (Safar & Ibadah Haji/Umrah)',
        text: 'Subhanalladzi sakhkhara lana hadza wa ma kunna lahu muqrinin, wa inna ila rabbina lamunqalibun.',
        meaning: 'Mahasuci Tuhan yang telah menundukkan kendaraan ini bagi kami, padahal sebelumnya kami tidak mampu menguasainya, dan sesungguhnya kami akan kembali kepada Tuhan kami.'
      }
    ],
    places: [
      { name: 'Masjid Istiqlal', type: 'Masjid Negara', city: 'Jakarta Pusat', address: 'Jl. Taman Wijaya Kusuma, Pasar Baru, Jakarta Pusat', mapsQuery: 'Masjid Istiqlal Jakarta Pusat' },
      { name: 'Masjid Raya Baiturrahman', type: 'Masjid Raya', city: 'Banda Aceh', address: 'Jl. Moh. Jam No.1, Kp. Baru, Banda Aceh', mapsQuery: 'Masjid Raya Baiturrahman Banda Aceh' },
      { name: 'Masjid Nasional Al-Akbar', type: 'Masjid Nasional', city: 'Surabaya', address: 'Jl. Masjid Al-Akbar Timur No.1, Surabaya', mapsQuery: 'Masjid Nasional Al-Akbar Surabaya' },
      { name: 'Masjid Agung Jawa Tengah (MAJT)', type: 'Masjid Agung', city: 'Semarang', address: 'Jl. Gajah Raya, Sambirejo, Gayamsari, Semarang', mapsQuery: 'Masjid Agung Jawa Tengah Semarang' },
      { name: 'Masjid Raya Al Jabbar', type: 'Masjid Raya', city: 'Bandung', address: 'Jl. Cimencrang No.14, Gedebage, Bandung', mapsQuery: 'Masjid Raya Al Jabbar Bandung' },
      { name: 'Masjid Agung Sumatera Barat', type: 'Masjid Raya', city: 'Padang', address: 'Jl. Chatib Sulaiman, Padang Utara, Padang', mapsQuery: 'Masjid Raya Sumatera Barat Padang' },
      { name: 'Masjid 99 Kubah', type: 'Masjid Raya', city: 'Makassar', address: 'Kawasan CPI Jl. Penghibur, Mariso, Makassar', mapsQuery: 'Masjid 99 Kubah Makassar' },
      { name: 'KUA Kecamatan Gambir', type: 'Kantor Urusan Agama', city: 'Jakarta Pusat', address: 'Jl. Cideng Timur No.18, Jakarta Pusat', mapsQuery: 'KUA Kecamatan Gambir Jakarta Pusat' }
    ],
    teachingsAndOrgs: {
      discourseTitle: 'Materi Khutbah & Bimbingan Umat',
      discourseItems: [
        'Khutbah Jumat: Merawat Ukhuwah Islamiyah dan Persaudaraan Kebangsaan',
        'Khutbah: Etika Bermedia Sosial dan Tabayyun di Era Digital',
        'Panduan Prosedur Nikah, Bimbingan Perkawinan, dan Asrama Haji'
      ],
      orgs: [
        'Nahdlatul Ulama (PBNU)',
        'PP Muhammadiyah',
        'Majelis Ulama Indonesia (MUI)',
        'Persatuan Islam (PERSIS)',
        'Al-Irsyad Al-Islamiyyah'
      ],
      figures: [
        'KH. Hasyim Asy’ari (Pendiri Nahdlatul Ulama & Pahlawan Nasional)',
        'KH. Ahmad Dahlan (Pendiri Muhammadiyah & Pelopor Pendidikan Modern)',
        'Prof. Dr. Hamka (Ulama, Sastrawan & Ketua MUI Pertama)'
      ]
    },
    relatedServiceIds: ['estimasi-haji', 'daftar-sehati-halal', 'cek-produk-halal', 'simkah-nikah', 'cek-buku-nikah']
  },
  {
    id: 'kristen',
    name: 'Kristen',
    tagline: 'Alkitab Online, Gereja, Doa, Khotbah, Sinode & Rohani',
    summary: 'Lengkap seperti kanal Kristen Pusaka: bacaan Alkitab online (alkitab.sabda.org), 5 pilihan doa harian, direktori gereja & sinode + Google Maps, materi khotbah, daftar ormas/aras nasional, dan layanan keagamaan.',
    iconKey: 'kristen',
    highlights: ['Alkitab Online SABDA', '8+ Gereja & Google Maps', 'Doa, Khotbah & Sinode'],
    scriptureLabel: 'Alkitab (Perjanjian Lama & Perjanjian Baru)',
    scriptureUrl: 'https://alkitab.sabda.org/',
    scriptureSiteLabel: 'Buka Alkitab Online Lengkap (alkitab.sabda.org)',
    scriptureSamples: [
      {
        reference: 'Mazmur 119:105',
        original: 'Firman-Mu itu pelita bagi kakiku dan terang bagi jalanku.',
        translation: 'Refleksi iman agar setiap langkah kehidupan senantiasa berlandaskan kasih, kebenaran, dan kebijaksanaan.'
      },
      {
        reference: 'Galatia 5:22-23',
        original: 'Tetapi buah Roh ialah: kasih, sukacita, damai sejahtera, kesabaran, kemurahan, kebaikan, kesetiaan, kelemahlembutan, penguasaan diri.',
        translation: 'Panggilan hidup beriman dalam membangun relasi sosial yang damai, penuh kasih, dan menghargai sesama.'
      }
    ],
    prayers: [
      {
        title: 'Doa Syukur & Penyerahan Aktivitas Harian',
        text: 'Tuhan yang Maha Kasih, kami bersyukur atas penyertaan-Mu sepanjang hari ini. Bimbinglah pikiran, perkataan, dan karya kami agar membawa damai sejahtera bagi keluarga dan bangsa Indonesia. Amin.',
        meaning: 'Doa pagi sebelum memulai pekerjaan agar diberi ketenangan hati dan hikmat.'
      },
      {
        title: 'Doa bagi Kerukunan & Kesejahteraan Bangsa',
        text: 'Bapa di surga, berkati para pemimpin, pendidik, dan seluruh masyarakat Indonesia dari Sabang sampai Merauke agar hidup rukun, adil, dan saling menopang dalam kasih-Mu. Amin.',
        meaning: 'Doa syafaat untuk perdamaian dan persatuan masyarakat majemuk.'
      },
      {
        title: 'Doa Keluarga & Anak-Anak',
        text: 'Tuhan Yesus, lindungilah rumah tangga kami, tumbuhkan saling pengertian antaranggota keluarga, dan sertailah anak-anak kami dalam belajar serta bertumbuh dalam iman. Amin.',
        meaning: 'Doa pemeliharaan keharmonisan keluarga Kristen.'
      },
      {
        title: 'Doa Memohon Kekuatan Saat Sakit atau Kesulitan',
        text: 'Ya Tuhan sumber pengharapan, kuatkanlah tubuh dan jiwa kami di tengah ujian ini. Berilah penghiburan dan kesembuhan menurut kehendak-Mu yang sempurna. Amin.',
        meaning: 'Doa penghiburan bagi jemaat atau keluarga yang sedang berjuang.'
      },
      {
        title: 'Doa Malam Sebelum Beristirahat',
        text: 'Terima kasih Tuhan atas berkat dan perlindungan sepanjang hari ini. Ampuni segala kelemahan kami dan berilah istirahat yang tenang malam ini. Amin.',
        meaning: 'Refleksi syukur sebelum tidur.'
      }
    ],
    places: [
      { name: 'Gereja Immanuel (GPIB)', type: 'Gereja Bersejarah', city: 'Jakarta Pusat', address: 'Jl. Medan Merdeka Timur No.10, Gambir, Jakarta Pusat', mapsQuery: 'GPIB Immanuel Jakarta Pusat' },
      { name: 'HKBP Menteng', type: 'Gereja Sinode', city: 'Jakarta Pusat', address: 'Jl. Jambu No.46, Gondangdia, Menteng, Jakarta Pusat', mapsQuery: 'HKBP Menteng Jakarta Pusat' },
      { name: 'Gereja Blenduk (GPIB Immanuel Semarang)', type: 'Gereja Bersejarah', city: 'Semarang', address: 'Jl. Letjen Suprapto No.32, Kota Lama, Semarang', mapsQuery: 'Gereja Blenduk Semarang' },
      { name: 'GPIB Maranatha Denpasar', type: 'Gereja Terdaftar', city: 'Denpasar', address: 'Jl. Surapati No.11, Dangin Puri, Denpasar', mapsQuery: 'GPIB Maranatha Denpasar' },
      { name: 'Gereja Toraja Jemaat Makassar', type: 'Gereja Sinode', city: 'Makassar', address: 'Jl. Gunung Bawakaraeng, Makassar', mapsQuery: 'Gereja Toraja Jemaat Makassar' },
      { name: 'GKI Maulana Yusuf', type: 'Gereja Terdaftar', city: 'Bandung', address: 'Jl. Maulana Yusuf No.20, Citarum, Bandung', mapsQuery: 'GKI Maulana Yusuf Bandung' },
      { name: 'GMIM Sentrum Manado', type: 'Gereja Sinode', city: 'Manado', address: 'Jl. Sam Ratulangi, Wenang, Manado', mapsQuery: 'GMIM Sentrum Manado' },
      { name: 'GKI Tanah Papua Jemaat Harapan Jayapura', type: 'Gereja Sinode', city: 'Jayapura', address: 'Kawasan Abepura, Kota Jayapura, Papua', mapsQuery: 'GKI Harapan Abepura Jayapura' }
    ],
    teachingsAndOrgs: {
      discourseTitle: 'Khotbah & Pembinaan Jemaat',
      discourseItems: [
        'Khotbah Minggu: Kasih yang Melampaui Sekat Perbedaan di Masyarakat',
        'Renungan: Menjadi Garam dan Terang di Dunia Kerja dan Sekolah',
        'Panduan Pendaftaran Sinode, Tempat Ibadah & Rohaniawan Bimas Kristen'
      ],
      orgs: [
        'Persekutuan Gereja-Gereja di Indonesia (PGI)',
        'Persekutuan Gereja-Gereja Pentakosta Indonesia (PGPI)',
        'Persekutuan Gereja-Gereja dan Lembaga-Lembaga Injili Indonesia (PGLII)',
        'Sinode HKBP, GPIB, GKI, GMIM, dan Gereja Toraja'
      ],
      figures: [
        'Dr. T.B. Simatupang (Tokoh Nasional & Pemikir Oikumene)',
        'Dr. Johannes Leimena (Pahlawan Nasional & Tokoh Gereja)',
        'Pdt. Dr. Eka Darmaputera (Teolog & Penggerak Etika Publik)'
      ]
    },
    relatedServiceIds: ['bantuan-keagamaan', 'beasiswa-bib', 'pelatihan-pintar', 'ppid-kerukunan']
  },
  {
    id: 'katolik',
    name: 'Katolik',
    tagline: 'Alkitab Katolik, Paroki, Doa Devosi, Renungan & Bimas Katolik',
    summary: 'Lengkap seperti kanal Katolik Pusaka: tautan Alkitab Deuterokanonika (imankatolik.or.id), 5 doa devosi & tata liturgi, direktori gereja Katedral/Paroki + Google Maps, renungan, tokoh & ormas Katolik.',
    iconKey: 'katolik',
    highlights: ['Alkitab ImanKatolik.or.id', '8+ Paroki & Google Maps', 'Doa Devosi, Renungan & Ormas'],
    scriptureLabel: 'Kitab Suci Katolik (Deuterokanonika)',
    scriptureUrl: 'https://www.imankatolik.or.id/alkitab.php',
    scriptureSiteLabel: 'Buka Alkitab Katolik Online (imankatolik.or.id)',
    scriptureSamples: [
      {
        reference: 'Matius 5:9',
        original: 'Berbahagialah orang yang membawa damai, karena mereka akan disebut anak-anak Allah.',
        translation: 'Pesan Injil tentang keutamaan menjadi pembawa damai dan merawat persaudaraan sejati di tengah masyarakat.'
      },
      {
        reference: '1 Korintus 13:13',
        original: 'Demikianlah tinggal ketiga hal ini, yaitu iman, pengharapan dan kasih, dan yang paling besar di antaranya ialah kasih.',
        translation: 'Fondasi hidup menggereja dan bermasyarakat yang menempatkan kasih di atas segala tindakan.'
      }
    ],
    prayers: [
      {
        title: 'Doa Bapa Kami & Doa Santo Fransiskus Pembawa Damai',
        text: 'Tuhan, jadikanlah aku pembawa damai-Mu. Di mana ada kebencian, biarlah aku membawa cinta kasih; di mana ada perselisihan, biarlah aku membawa kerukunan.',
        meaning: 'Doa devosi harian untuk menumbuhkan ketulusan pelayanan kepada sesama.'
      },
      {
        title: 'Doa Salam Maria (Ave Maria)',
        text: 'Salam Maria penuh rahmat, Tuhan sertamu. Terpujilah engkau di antara wanita, dan terpujilah buah tubuhmu, Yesus. Santa Maria, Bunda Allah, doakanlah kami yang berdosa ini sekarang dan waktu kami mati. Amin.',
        meaning: 'Doa dasar devosi Maria dalam tradisi Katolik.'
      },
      {
        title: 'Doa Malaikat Tuhan (Angelus)',
        text: 'Maria diberi kabar oleh Malaikat Tuhan, bahwa ia akan mengandung dari Roh Kudus. Aku ini hamba Tuhan, terjadilah padaku menurut perkataan-Mu.',
        meaning: 'Doa syukur pagi, siang, dan petang mengenang inkarnasi Kristus.'
      },
      {
        title: 'Doa Sebelum Memulai Karya dan Belajar',
        text: 'Allah Bapa yang Mahabaik, terangi akal budi kami dengan Roh Kudus-Mu agar setiap tugas hari ini terlaksana dengan jujur, tekun, dan penuh kasih.',
        meaning: 'Dibaca oleh pelajar, pendidik, dan pekerja sebelum memulai kegiatan.'
      },
      {
        title: 'Doa Tobat',
        text: 'Allah yang maharahim, aku menyesal atas dosa-dosaku. Sungguh patut aku Engkau hukum, terutama sebab aku telah tidak setia kepada-Mu yang mahapengasih. Amin.',
        meaning: 'Doa penyesalan sebelum pengakuan dosa atau doa malam.'
      }
    ],
    places: [
      { name: 'Gereja Katedral Jakarta (Santa Maria Diangkat ke Surga)', type: 'Katedral Keuskupan Agung', city: 'Jakarta Pusat', address: 'Jl. Katedral No.7B, Pasar Baru, Jakarta Pusat', mapsQuery: 'Gereja Katedral Jakarta Pusat' },
      { name: 'Gereja Katedral Santo Petrus', type: 'Katedral Keuskupan', city: 'Bandung', address: 'Jl. Merdeka No.14, Babakan Ciamis, Bandung', mapsQuery: 'Gereja Katedral Santo Petrus Bandung' },
      { name: 'Gereja Katedral Hati Kudus Yesus', type: 'Katedral Keuskupan', city: 'Surabaya', address: 'Jl. Polisi Istimewa No.15, Keputran, Surabaya', mapsQuery: 'Gereja Katedral Hati Kudus Yesus Surabaya' },
      { name: 'Gereja Paroki Roh Kudus', type: 'Gereja Paroki', city: 'Denpasar', address: 'Jl. Tukad Yeh Aya No.11, Renon, Denpasar', mapsQuery: 'Gereja Katolik Roh Kudus Katedral Denpasar' },
      { name: 'Gereja Katedral Santa Perawan Maria Ratu Rosario Suci', type: 'Katedral Keuskupan Agung', city: 'Semarang', address: 'Jl. Pandanaran No.9, Randusari, Semarang', mapsQuery: 'Katedral Semarang Randusari' },
      { name: 'Gereja Katedral Hati Yesus Yang Mahakudus', type: 'Katedral Keuskupan Agung', city: 'Makassar', address: 'Jl. Kajaolalido No.14, Ujung Pandang, Makassar', mapsQuery: 'Gereja Katedral Makassar' },
      { name: 'Gua Maria Lourdes Puhsarang', type: 'Tempat Ziarah Katolik', city: 'Kediri', address: 'Desa Puhsarang, Kecamatan Semen, Kediri', mapsQuery: 'Gua Maria Puhsarang Kediri' },
      { name: 'Gereja Santa Theresia Menteng', type: 'Gereja Paroki', city: 'Jakarta Pusat', address: 'Jl. Gereja Theresia No.2, Gondangdia, Jakarta Pusat', mapsQuery: 'Gereja Katolik Santa Theresia Jakarta' }
    ],
    teachingsAndOrgs: {
      discourseTitle: 'Renungan & Ajaran Sosial Gereja',
      discourseItems: [
        'Renungan Harian: Belarasa dan Kepedulian kepada Saudara yang Rentan',
        'Ajaran Sosial Gereja: Merawat Bumi Sebagai Rumah Bersama',
        'Layanan Bimas Katolik: E-Registrasi Rumah Ibadat, SIBANDOKAT & PAK Dosen'
      ],
      orgs: [
        'Konferensi Waligereja Indonesia (KWI)',
        'Pemuda Katolik',
        'Perhimpunan Mahasiswa Katolik Republik Indonesia (PMKRI)',
        'Wanita Katolik Republik Indonesia (WKRI)'
      ],
      figures: [
        'Mgr. Albertus Soegijapranata, SJ (Uskup Pribumi Pertama & Pahlawan Nasional)',
        'I.J. Kasimo (Pejuang Kemerdekaan & Tokoh Politik Katolik)',
        'Y.B. Mangunwijaya (Romo Mangun, Arsitek, Penulis & Pendidik)'
      ]
    },
    relatedServiceIds: ['bantuan-keagamaan', 'pelatihan-pintar', 'beasiswa-bib', 'ppid-kerukunan']
  },
  {
    id: 'hindu',
    name: 'Hindu',
    tagline: 'Pustaka Weda, Pura Nusantara, Trisandya, Dharma Wacana & Pasraman',
    summary: 'Lengkap seperti kanal Hindu Pusaka: tautan pustaka suci online (vedabase.io), 5 mantra & Puja Trisandya, direktori 8+ Pura Agung Nusantara dengan Google Maps, Dharma Wacana, tokoh, ormas & pasraman.',
    iconKey: 'hindu',
    highlights: ['Pustaka Bhagavad Gita Online', '8+ Pura & Google Maps', 'Trisandya & Dharma Wacana'],
    scriptureLabel: 'Pustaka Suci Weda & Bhagavad Gita',
    scriptureUrl: 'https://vedabase.io/en/library/bg/',
    scriptureSiteLabel: 'Buka Bhagavad Gita & Pustaka Weda Online (vedabase.io)',
    scriptureSamples: [
      {
        reference: 'Reg Weda X.191.2',
        original: 'Sam gacchadhvam sam vadadhvam sam vo manamsi janatam',
        translation: 'Bergeraklah bersama, berbicaralah dengan selaras, dan satukan pikiran kalian dalam kebajikan untuk keharmonisan bersama.'
      },
      {
        reference: 'Bhagavad Gita II.47',
        original: 'Karmanye vadhikaraste ma phalesu kadacana',
        translation: 'Kewajibanmu hanyalah melaksanakan tugas dengan tulus, bukan terikat pada pamrih hasil semata.'
      }
    ],
    prayers: [
      {
        title: 'Puja Trisandya (Bait 1 - Gayatri Mantra)',
        text: 'Om Bhur Bhuvah Svah, Tat Savitur Varenyam, Bhargo Devasya Dhimahi, Dhiyo Yo Nah Pracodayat.',
        meaning: 'Ya Hyang Widhi Wasa penguasa tiga alam, kami memuja kecemerlangan cahaya suci-Mu, semoga Engkau menganugerahkan kecerdasan budi kepada kami.'
      },
      {
        title: 'Puja Trisandya (Bait 6 - Mohon Pengampunan)',
        text: 'Om Ksamasva Mam Mahadeva, Sarvaprani Hitankara, Mam Moca Sarva Papebhyah, Palayasva Sadasiva.',
        meaning: 'Ya Tuhan Yang Maha Agung, sumber kebaikan semua makhluk, ampunilah kekhilafan kami dan lindungilah kami selalu.'
      },
      {
        title: 'Mantra Kedamaian (Shanti Patha)',
        text: 'Om Shanti, Shanti, Shanti, Om.',
        meaning: 'Semoga damai di hati, damai di dunia, dan damai selalu senantiasa menyertai semua makhluk.'
      },
      {
        title: 'Mantra Sebelum Makan (Bhojana Mantra)',
        text: 'Om Anugraha Amertadi Sanjiwani Ya Namah Svaha.',
        meaning: 'Ya Hyang Widhi, semoga makanan ini menjadi anugerah pemberi kehidupan dan kesehatan.'
      },
      {
        title: 'Mantra Memulai Belajar (Saraswati Puja)',
        text: 'Om Sarasvati Namostubhyam, Varade Kamarupini, Siddharambham Karisyami, Siddhir Bhavatu Me Sada.',
        meaning: 'Hormat kepada Dewi Saraswati sumber ilmu pengetahuan, semoga pembelajaran kami membuahkan kebijaksanaan.'
      }
    ],
    places: [
      { name: 'Pura Agung Besakih', type: 'Pura Kahyangan Jagat', city: 'Karangasem, Bali', address: 'Desa Besakih, Kecamatan Rendang, Karangasem', mapsQuery: 'Pura Agung Besakih Bali' },
      { name: 'Pura Aditya Jaya Rawamangun', type: 'Pura Wilayah', city: 'Jakarta Timur', address: 'Jl. Daksinapati Raya No.10, Rawamangun, Jakarta Timur', mapsQuery: 'Pura Aditya Jaya Rawamangun Jakarta' },
      { name: 'Pura Agung Jagatnatha', type: 'Pura Agung', city: 'Denpasar', address: 'Jl. Surapati, Dangin Puri, Denpasar', mapsQuery: 'Pura Agung Jagatnatha Denpasar' },
      { name: 'Pura Agung Girinatha', type: 'Pura Wilayah', city: 'Semarang', address: 'Jl. Sumbing No.12, Bendungan, Semarang', mapsQuery: 'Pura Agung Girinatha Semarang' },
      { name: 'Pura Luhur Poten Bromo', type: 'Pura Luhur', city: 'Probolinggo', address: 'Kawasan Kaldera Tengger, Gunung Bromo, Probolinggo', mapsQuery: 'Pura Luhur Poten Gunung Bromo' },
      { name: 'Pura Parahyangan Agung Jagatkartta', type: 'Pura Agung', city: 'Bogor', address: 'Desa Tamansari, Kaki Gunung Salak, Bogor', mapsQuery: 'Pura Parahyangan Agung Jagatkartta Bogor' },
      { name: 'Pura Jagad Natha Yogyakarta', type: 'Pura Wilayah', city: 'Sleman, DIY', address: 'Banguntapan / Jombor, Sleman, DI Yogyakarta', mapsQuery: 'Pura Jagatnatha Banguntapan Yogyakarta' },
      { name: 'Pura Agung Giri Natha Makassar', type: 'Pura Wilayah', city: 'Makassar', address: 'Jl. Perintis Kemerdekaan, Makassar', mapsQuery: 'Pura Giri Natha Makassar' }
    ],
    teachingsAndOrgs: {
      discourseTitle: 'Dharma Wacana & Pembinaan Pasraman',
      discourseItems: [
        'Dharma Wacana: Tri Hita Karana sebagai Etika Harmoni dengan Tuhan, Sesama, dan Alam',
        'Kajian Filosofis Catur Purusa Artha dan Pengendalian Diri (Sad Ripu)',
        'Panduan Pendaftaran Lembaga Agama, Keagamaan & Pasraman Bimas Hindu'
      ],
      orgs: [
        'Parisada Hindu Dharma Indonesia (PHDI)',
        'Perhimpunan Pemuda Hindu Indonesia (Peradah)',
        'Kesatuan Mahasiswa Hindu Dharma Indonesia (KMHDI)',
        'Wanita Hindu Dharma Indonesia (WHDI)'
      ],
      figures: [
        'Ida Bagus Mantra (Budayawan, Pendidik & Tokoh Pemikir Hindu Bali)',
        'Tjokorda Raka Sukawati (Insinyur Konstruksi Sosrobahu & Tokoh Hindu)',
        'Prof. Dr. I Gusti Ngurah Bagus (Antropolog & Tokoh Pendidikan Hindu)'
      ]
    },
    relatedServiceIds: ['bantuan-keagamaan', 'beasiswa-bib', 'pelatihan-pintar', 'ppid-kerukunan']
  },
  {
    id: 'buddha',
    name: 'Buddha',
    tagline: 'Tipitaka Online, Vihara, Paritta, Pesan Dharma & Majelis Buddhis',
    summary: 'Lengkap seperti kanal Buddha Pusaka: bacaan Tipitaka Bahasa Indonesia (suttacentral.net), 5 teks Paritta & Sutta, direktori 8+ Vihara/Candi + Google Maps, Pesan Dharma, ormas & layanan Bimas Buddha.',
    iconKey: 'buddha',
    highlights: ['Tipitaka SuttaCentral ID', '8+ Vihara & Google Maps', 'Paritta, Pesan Dharma & Majelis'],
    scriptureLabel: 'Tipitaka & Dhammapada Bahasa Indonesia',
    scriptureUrl: 'https://suttacentral.net/?lang=id',
    scriptureSiteLabel: 'Buka Tipitaka Bahasa Indonesia (suttacentral.net)',
    scriptureSamples: [
      {
        reference: 'Dhammapada Syair 5',
        original: 'Na hi verena verani sammantidha kudacanam, averena ca sammanti esa dhammo sanantano.',
        translation: 'Kebencian tidak akan pernah berakhir jika dibalas dengan kebencian; kebencian hanya berakhir melalui cinta kasih. Inilah hukum abadi.'
      },
      {
        reference: 'Dhammapada Syair 183',
        original: 'Sabbapapassa akaranam, kusalassa upasampada, sacittapariyodapanam, etam buddhana sasanam.',
        translation: 'Tidak melakukan segala kejahatan, senantiasa mengembangkan kebajikan, dan menyucikan batin; inilah ajaran para Buddha.'
      }
    ],
    prayers: [
      {
        title: 'Vandana & Tisarana (Perlindungan Mulia)',
        text: 'Namo Tassa Bhagavato Arahato Sammasambuddhassa. Buddham saranam gacchami, Dhammam saranam gacchami, Sangham saranam gacchami.',
        meaning: 'Terpujilah Sang Bhagava Yang Maha Suci. Aku berlindung kepada Buddha, Dhamma (ajaran kebenaran), dan Sangha.'
      },
      {
        title: 'Pancasila Buddhis (Lima Latihan Kemoralan)',
        text: 'Panatipata, Adinnadana, Kamesu micchacara, Musavada, Surameraya-majjapamadatthana veramani sikkhapadam samadiyami.',
        meaning: 'Bertekad melatih diri menghindari pembunuhan, pencurian, asusila, kebohongan, dan minuman memabukkan.'
      },
      {
        title: 'Karaniya Metta (Cinta Kasih Universal)',
        text: 'Sabbe satta bhavantu sukhitatta.',
        meaning: 'Semoga semua makhluk hidup berbahagia, bebas dari kebencian dan penderitaan.'
      },
      {
        title: 'Brahmavihara (Empat Sifat Luhur Batin)',
        text: 'Semoga hatiku dipenuhi Metta (cinta kasih), Karuna (welas asih), Mudita (simpati dalam kebahagiaan sesama), dan Upekkha (keseimbangan batin).',
        meaning: 'Renungan meditasi harian untuk menjaga ketenangan pikiran.'
      },
      {
        title: 'Pelimpahan Jasa (Pattidana)',
        text: 'Idam me natinam hotu, sukhita hontu natayo. Sadhu, sadhu, sadhu.',
        meaning: 'Semoga kebajikan yang kami lakukan turut membahagiakan para leluhur dan sanak keluarga.'
      }
    ],
    places: [
      { name: 'Vihara Jakarta Dhammacakka Jaya', type: 'Vihara Terdaftar', city: 'Jakarta Utara', address: 'Jl. Agung Permai XV Blok C No.12, Sunter, Jakarta Utara', mapsQuery: 'Vihara Jakarta Dhammacakka Jaya Sunter' },
      { name: 'Vihara Ekayana Arama', type: 'Vihara Terdaftar', city: 'Jakarta Barat', address: 'Jl. Mangga II No.8, Duri Kepa, Jakarta Barat', mapsQuery: 'Vihara Ekayana Arama Jakarta Barat' },
      { name: 'Candi Borobudur & Taman Lumbini', type: 'Pusat Ibadah Buddhis Dunia', city: 'Magelang', address: 'Jl. Badrawati, Borobudur, Magelang, Jawa Tengah', mapsQuery: 'Candi Borobudur Magelang' },
      { name: 'Candi Mendut & Vihara Mendut', type: 'Vihara Bersejarah', city: 'Magelang', address: 'Jl. Mayor Kusen, Mungkid, Magelang', mapsQuery: 'Vihara Mendut Magelang' },
      { name: 'Vihara Mahavira Graha', type: 'Vihara Terdaftar', city: 'Semarang', address: 'Jl. Marina Raya, Tawangsari, Semarang', mapsQuery: 'Vihara Mahavira Graha Semarang' },
      { name: 'Vihara Buddhagaya Watugong', type: 'Vihara Terdaftar', city: 'Semarang', address: 'Jl. Perintis Kemerdekaan, Pudakpayung, Semarang', mapsQuery: 'Vihara Buddhagaya Watugong Semarang' },
      { name: 'Vihara Dharma Bhakti', type: 'Vihara Bersejarah', city: 'Jakarta Barat', address: 'Jl. Kemenangan III No.13, Glodok, Jakarta Barat', mapsQuery: 'Vihara Dharma Bhakti Glodok Jakarta' },
      { name: 'Maha Vihara Maitreya Cemara Asri', type: 'Vihara Terdaftar', city: 'Deli Serdang / Medan', address: 'Kompleks Cemara Asri, Deli Serdang, Sumatera Utara', mapsQuery: 'Maha Vihara Maitreya Cemara Asri Medan' }
    ],
    teachingsAndOrgs: {
      discourseTitle: 'Pesan Dharma & Pembinaan Umat',
      discourseItems: [
        'Pesan Dharma: Melatih Kesadaran Penuh (Sati) di Tengah Kesibukan Kerja',
        'Mengenal Jalan Tengah (Majjhima Patipada) untuk Keharmonisan Sosial',
        'Layanan Bimas Buddha: Pendaftaran Vihara, Majelis, Yayasan & Sanggar Seni'
      ],
      orgs: [
        'Perwakilan Umat Buddha Indonesia (WALUBI)',
        'Persatuan Umat Buddha Indonesia (PERMABUDHI)',
        'Sangha Theravada Indonesia, Sangha Agung Indonesia & Sangha Mahayana',
        'Generasi Muda Buddhis Indonesia (GEMABUDHI) & HIKMAHBUDHI'
      ],
      figures: [
        'Bhikkhu Ashin Jinarakkhita (Pelopor Kebangkitan Buddhisme Modern Indonesia)',
        'Bhikkhu Girirakkhito Mahathera (Pendiri Vihara & Penggerak Pendidikan Buddhis)',
        'Dr. Cornelis Wowor (Tokoh Akademisi & Pembina Umat Buddha Indonesia)'
      ]
    },
    relatedServiceIds: ['bantuan-keagamaan', 'pelatihan-pintar', 'beasiswa-bib', 'ppid-kerukunan']
  },
  {
    id: 'khonghucu',
    name: 'Khonghucu',
    tagline: 'Kitab Si Shu Online, Kelenteng & Litang, Doa, Jiangdao & MATAKIN',
    summary: 'Lengkap seperti kanal Khonghucu Pusaka: tautan Kitab Si Shu (ctext.org/analects), 5 doa syukur & bakti, direktori 8+ Kelenteng/Litang + Google Maps, materi Jiangdao, Dewan Rohaniawan, ormas & layanan penyuluh.',
    iconKey: 'khonghucu',
    highlights: ['Kitab Si Shu Online', '8+ Kelenteng & Google Maps', 'Doa, Jiangdao & MATAKIN'],
    scriptureLabel: 'Kitab Suci Si Shu & Wu Jing',
    scriptureUrl: 'https://ctext.org/analects',
    scriptureSiteLabel: 'Buka Kitab Suci Si Shu / Lun Yu Online (ctext.org)',
    scriptureSamples: [
      {
        reference: 'Lun Yu (Sabda Suci) XV: 24',
        original: 'Ji suo bu yu, wu shi yu ren.',
        translation: 'Apa yang diri sendiri tiada inginkan, janganlah diberikan kepada orang lain. (Prinsip Tepasarira / Shu).'
      },
      {
        reference: 'Zhong Yong (Tengah Sempurna) Bab Utama',
        original: 'Tian ming zhi wei xing, shuai xing zhi wei dao, xiu dao zhi wei jiao.',
        translation: 'Firman Tuhan Yang Maha Esa itulah Watak Sejati; hidup mengikuti Watak Sejati itulah Jalan Suci (Dao); membina Jalan Suci itulah Agama.'
      }
    ],
    prayers: [
      {
        title: 'Doa Syukur Kehadirat Tian (Tuhan Yang Maha Esa)',
        text: 'Wei Tian You De, Xian You Yi De. Ke Hadirat Tian Yang Maha Kuasa, bimbinglah kami dalam Cinta Kasih (Ren), Kebenaran (Yi), Kesusilaan (Li), Kebijaksanaan (Zhi), dan Dapat Dipercaya (Xin). Shanzai.',
        meaning: 'Doa harian memohon keteguhan budi pekerti luhur Wu Chang.'
      },
      {
        title: 'Doa Sebelum Memulai Belajar (Da Xue)',
        text: 'Ya Tian, terangilah hati dan pikiran kami agar senantiasa menggemilangkan kebajikan, mengasihi rakyat dan sesama, serta berhenti pada puncak kebaikan.',
        meaning: 'Doa pembuka pembelajaran berdasarkan nilai Kitab Ajaran Besar (Da Xue).'
      },
      {
        title: 'Doa Bakti Leluhur & Keharmonisan Keluarga',
        text: 'Semoga arwah para leluhur beroleh tempat yang damai di sisi Tian, dan keluarga yang ditinggalkan senantiasa rukun, berbakti (Xiao), serta membawa kebajikan bagi sesama.',
        meaning: 'Dibaca saat sembahyang keluarga atau peringatan hari Qing Ming.'
      },
      {
        title: 'Doa Syukur Atas Rezeki dan Santapan',
        text: 'Berkat kasih karunia Tian serta jerih payah para petani dan pekerja, kami menerima hidangan ini dengan penuh rasa syukur. Shanzai.',
        meaning: 'Ungkapan syukur sebelum bersantap.'
      },
      {
        title: 'Doa Ketenangan & Perlindungan Masyarakat',
        text: 'Tian Yang Maha Kuasa, berkatilah bangsa Indonesia dengan kerukunan, keadilan, dan kesejahteraan bagi seluruh umat manusia di empat penjuru lautan adalah saudara.',
        meaning: 'Doa kebangsaan dan persaudaraan universal.'
      }
    ],
    places: [
      { name: 'Kelenteng Kong Miao TMII', type: 'Litang / Kelenteng', city: 'Jakarta Timur', address: 'Kompleks Taman Mini Indonesia Indah, Jakarta Timur', mapsQuery: 'Kelenteng Kong Miao TMII Jakarta' },
      { name: 'Boen Bio Surabaya', type: 'Kelenteng / Litang Bersejarah', city: 'Surabaya', address: 'Jl. Kapasan No.131, Simokerto, Surabaya', mapsQuery: 'Boen Bio Kapasan Surabaya' },
      { name: 'Kelenteng Boen Tek Bio', type: 'Kelenteng Bersejarah', city: 'Tangerang', address: 'Jl. Bhakti No.14, Pasar Lama, Tangerang', mapsQuery: 'Kelenteng Boen Tek Bio Tangerang' },
      { name: 'Kelenteng Sam Poo Kong', type: 'Kelenteng Bersejarah', city: 'Semarang', address: 'Jl. Simongan No.129, Bongsari, Semarang', mapsQuery: 'Klenteng Sam Poo Kong Semarang' },
      { name: 'Kelenteng Tay Kak Sie', type: 'Kelenteng Bersejarah', city: 'Semarang', address: 'Jl. Gang Lombok No.62, Purwodinatan, Semarang', mapsQuery: 'Klenteng Tay Kak Sie Semarang' },
      { name: 'Vihara / Kelenteng Satya Dharma', type: 'Kelenteng', city: 'Denpasar', address: 'Jl. Raya Pelabuhan Benoa, Pedungan, Denpasar', mapsQuery: 'Klenteng Satya Dharma Benoa Bali' },
      { name: 'Kelenteng Xiang Ma Makassar', type: 'Kelenteng Bersejarah', city: 'Makassar', address: 'Jl. Sulawesi No.52, Pattunuang, Makassar', mapsQuery: 'Klenteng Xiang Ma Makassar' },
      { name: 'Kelenteng Kwan Sing Bio', type: 'Kelenteng Terdaftar', city: 'Tuban', address: 'Jl. RE Martadinata No.1, Tuban, Jawa Timur', mapsQuery: 'Klenteng Kwan Sing Bio Tuban' }
    ],
    teachingsAndOrgs: {
      discourseTitle: 'Jiangdao (Khotbah) & Pembinaan Rohaniawan',
      discourseItems: [
        'Jiangdao: Makna Ren (Cinta Kasih) dan Tepasarira dalam Hidup Bertetangga',
        'Nilai Xiao (Bakti kepada Orang Tua) dan Tata Ibadah Sembahyang Kepada Tian',
        'Layanan Khonghucu: Dewan Rohaniawan, Yayasan, & Pendaftaran Penyuluh Khonghucu'
      ],
      orgs: [
        'Majelis Tinggi Agama Khonghucu Indonesia (MATAKIN)',
        'Generasi Muda Khonghucu Indonesia (GEMAKU)',
        'Persatuan Wanita Khonghucu Indonesia (PERWAKHI)',
        'Pusat Bimbingan dan Pendidikan Khonghucu Kemenag RI'
      ],
      figures: [
        'Xs. Tjhie Tjay Ing (Tokoh Rohaniawan & Penggerak MATAKIN)',
        'Ws. Budi Santoso Tanuwibowo (Tokoh Pendidikan & Dialog Lintas Iman)',
        'Yap Tjwan Bing (Anggota PPKI & Tokoh Kemerdekaan Indonesia)'
      ]
    },
    relatedServiceIds: ['bantuan-keagamaan', 'beasiswa-bib', 'pelatihan-pintar', 'ppid-kerukunan']
  }
];

export const VIDEO_FAITH_FILTERS = [
  { id: 'all', label: 'Semua Agama' },
  { id: 'islam', label: 'Islam' },
  { id: 'kristen', label: 'Kristen' },
  { id: 'katolik', label: 'Katolik' },
  { id: 'hindu', label: 'Hindu' },
  { id: 'buddha', label: 'Buddha' },
  { id: 'khonghucu', label: 'Khonghucu' },
  { id: 'umum', label: 'Moderasi & Umum' }
];

/**
 * 14 oEmbed-verified official YouTube videos across all 6 faiths & general moderation.
 */
export const EDUCATION_VIDEOS = [
  {
    id: 'iAM4K1Ch4-s',
    faithId: 'islam',
    title: 'MANASIK HAJI ONLINE KEMENAG || : Pengantar',
    channel: 'Kemenag RI',
    category: 'Agama Islam · Manasik',
    summary: 'Video pengantar resmi Direktorat Jenderal Penyelenggaraan Haji dan Umrah Kementerian Agama RI untuk mempersiapkan calon jemaah memahami pengertian dasar haji, syarat wajib, rukun, dan alur ibadah sebelum berangkat.',
    keyTakeaways: [
      'Memahami perbedaan rukun haji (tidak boleh ditinggalkan) dan wajib haji dalam pelaksanaan di Tanah Suci.',
      'Mengetahui persiapan fisik, mental, serta administrasi dasar bagi jemaah reguler maupun lansia.',
      'Menjadi gerbang awal rangkaian seri Manasik Haji Online yang bisa dipelajari mandiri dari rumah.'
    ]
  },
  {
    id: 'iihDhC6MMyk',
    faithId: 'islam',
    title: 'Moderasi Manasik Haji : APA dan BAGAIMANA?',
    channel: 'Kemenag RI',
    category: 'Agama Islam · Moderasi',
    summary: 'Membahas konsep moderasi dalam manasik haji, yaitu bagaimana syariat memberikan kemudahan (rukhsah) dan alternatif cara pelaksanaan ibadah bagi jemaah lanjut usia, sakit, atau memiliki keterbatasan fisik agar tetap sah dan khusyuk.',
    keyTakeaways: [
      'Mengenal prinsip kemudahan beribadah (taisir) tanpa mengurangi keabsahan syarat dan rukun haji.',
      'Panduan praktis badal melempar jumrah, penggunaan kursi roda saat thawaf/sa’i, dan penyesuaian mabit.',
      'Mencegah kelelahan ekstrem dengan menyesuaikan ritme ibadah sesuai kemampuan fisik masing-masing.'
    ]
  },
  {
    id: 'x8RTXSuEaVA',
    faithId: 'kristen',
    title: 'Testimoni Gereja atas Program PRRP Sumatra Bimas Kristen',
    channel: 'Bimas Kristen Kemenag RI',
    category: 'Agama Kristen · Bimas Kristen',
    summary: 'Dokumentasi resmi Direktorat Jenderal Bimas Kristen mengenai program pemulihan dan pendampingan rumah ibadah gereja-gereja di Sumatra serta penguatan pelayanan jemaat secara langsung.',
    keyTakeaways: [
      'Melihat peran aktif Ditjen Bimas Kristen dalam mendampingi gereja dan jemaat di daerah.',
      'Memahami sinergi antara majelis gereja, sinode, dan Kementerian Agama untuk bantuan sarana ibadah.',
      'Contoh nyata pelayanan publik keagamaan Kristen yang inklusif dan responsif.'
    ]
  },
  {
    id: 'KYqc-fdBwgc',
    faithId: 'kristen',
    title: 'Waspada Hoaks! Pastikan Informasi dari Sumber Resmi Bimas Kristen',
    channel: 'Bimas Kristen Kemenag RI',
    category: 'Agama Kristen · Literasi Digital',
    summary: 'Edukasi literasi digital dari Ditjen Bimas Kristen Kemenag RI untuk membantu umat Kristen memeriksa keaslian informasi bantuan, rohaniawan, dan pengumuman resmi agar terhindar dari hoaks atau penipuan.',
    keyTakeaways: [
      'Cara memverifikasi pengumuman bantuan dan pendaftaran resmi melalui kanal Kementerian Agama.',
      'Mengenali ciri-ciri pesan berantai palsu yang mengatasnamakan pejabat atau lembaga keagamaan.',
      'Mendorong jemaat menyaring informasi sebelum menyebarkannya di grup komunitas.'
    ]
  },
  {
    id: 'hr0JauFYFus',
    faithId: 'katolik',
    title: 'Pendidikan Katolik: Karakter Kuat dan Didikan Kasih',
    channel: 'Kemenag Kota Bitung',
    category: 'Agama Katolik · Pendidikan',
    summary: 'Materi edukasi pendidikan agama Katolik mengenai pembentukan karakter pelajar yang kuat, berintegritas, dan berlandaskan kasih pelayanan mengikuti teladan Santo Yohanes Bosco.',
    keyTakeaways: [
      'Menanamkan pendekatan pendidikan berbasis akal budi, iman, dan cinta kasih dalam keluarga maupun sekolah.',
      'Membentuk karakter generasi muda Katolik yang tangguh, jujur, dan peduli sesama.',
      'Referensi pengajaran bagi guru pendidikan agama Katolik dan pembina orang muda Katolik.'
    ]
  },
  {
    id: 'WuXQl-2vCFw',
    faithId: 'katolik',
    title: 'Capaian Pembelajaran Pendidikan Agama Katolik 2026',
    channel: 'Edukasi Agama Katolik',
    category: 'Agama Katolik · Kurikulum',
    summary: 'Pembahasan capaian pembelajaran mata pelajaran Pendidikan Agama Katolik dan Budi Pekerti tahun 2026 sebagai bahan pengayaan bagi guru dan pendamping iman anak.',
    keyTakeaways: [
      'Memahami penyesuaian capaian pembelajaran Agama Katolik pada kurikulum terbaru.',
      'Menyelaraskan materi kitab suci, ajaran gereja, dan praktik toleransi di lingkungan sekolah.',
      'Membantu pendidik menyusun modul ajar yang kontekstual bagi siswa.'
    ]
  },
  {
    id: 'cey7rqtsNbE',
    faithId: 'hindu',
    title: 'Jnana Vidya Mahotsava: Cipta Baca Puisi Pendidikan Hindu',
    channel: 'Bimas Hindu RI',
    category: 'Agama Hindu · Bimas Hindu',
    summary: 'Karya kreatif peserta didik agama Hindu dalam ajang Jnana Vidya Mahotsava oleh Ditjen Bimas Hindu Kemenag RI yang mengekspresikan nilai Dharma, cinta alam, dan kebijaksanaan melalui sastra.',
    keyTakeaways: [
      'Menumbuhkan kecintaan pelajar Hindu terhadap seni sastra dan nilai-nilai luhur Weda.',
      'Mengenal program pembinaan bakat dan kreativitas pasraman serta sekolah di bawah Bimas Hindu.',
      'Inspirasi pembelajaran karakter berbasis Tri Hita Karana bagi siswa Hindu.'
    ]
  },
  {
    id: 'rtL8OYyI-EE',
    faithId: 'buddha',
    title: 'Tutorial dan Demo LMS Pendidikan Agama Buddha',
    channel: 'Bimas Buddha Kemenag RI',
    category: 'Agama Buddha · Pembelajaran Digital',
    summary: 'Panduan resmi dari Ditjen Bimas Buddha mengenai penggunaan Learning Management System (LMS) untuk guru, mahasiswa, dan peserta didik Pendidikan Agama Buddha secara daring.',
    keyTakeaways: [
      'Langkah mudah masuk, mengakses modul ajar, dan mengikuti kuis di LMS Pendidikan Agama Buddha.',
      'Mendukung pembelajaran jarak jauh bagi sekolah dan perguruan tinggi keagamaan Buddha.',
      'Memudahkan guru agama Buddha berbagi materi Dhamma secara terstruktur.'
    ]
  },
  {
    id: '-KzfPzZ48L8',
    faithId: 'buddha',
    title: 'Mengenal Institut Agama Buddha Negeri Pertama di Indonesia',
    channel: 'Bimas Buddha Kemenag RI',
    category: 'Agama Buddha · Perguruan Tinggi',
    summary: 'Profil pengembangan pendidikan tinggi keagamaan Buddha negeri di Indonesia oleh Ditjen Bimas Buddha Kemenag RI sebagai pusat kajian Dhamma, penelitian, dan pencetak pendidik profesional.',
    keyTakeaways: [
      'Mengetahui peran perguruan tinggi keagamaan Buddha negeri dalam memperluas akses kuliah bermutu.',
      'Melihat peluang program studi keguruan, dharma acariya, dan kepenyuluhan Buddha.',
      'Informasi penting bagi lulusan SMA/SMK yang ingin melanjutkan studi ke PTK Buddha.'
    ]
  },
  {
    id: 'WynJdexduRQ',
    faithId: 'khonghucu',
    title: 'Mimbar Agama Khonghucu: Sejarah Lembaga & MATAKIN',
    channel: 'TVRI Sulawesi Utara',
    category: 'Agama Khonghucu · Mimbar Agama',
    summary: 'Tayangan Mimbar Agama Khonghucu yang membahas sejarah kelembagaan umat Khonghucu di Indonesia, peran MATAKIN, serta nilai-nilai kebajikan Nabi Kongzi dalam kehidupan berbangsa.',
    keyTakeaways: [
      'Memahami perjalanan sejarah pengakuan dan pembinaan lembaga agama Khonghucu di Nusantara.',
      'Mengenal ajaran cinta kasih (Ren) dan tata krama (Li) dalam kehidupan bermasyarakat.',
      'Referensi wawasan lintas iman mengenai tradisi dan organisasi umat Khonghucu.'
    ]
  },
  {
    id: 'eG2iFSi9PlY',
    faithId: 'khonghucu',
    title: 'Peresmian Sekolah Tinggi Agama Khonghucu Negeri Pertama',
    channel: 'Bangka Pos Official',
    category: 'Agama Khonghucu · Pendidikan Tinggi',
    summary: 'Liputan peresmian Sekolah Tinggi Agama Khonghucu Indonesia Negeri (STAKIN) pertama oleh Menteri Agama RI di Bangka Belitung sebagai tonggak baru pendidikan tinggi Khonghucu.',
    keyTakeaways: [
      'Tonggak bersejarah berdirinya perguruan tinggi negeri keagamaan Khonghucu pertama di Indonesia.',
      'Memperkuat ketersediaan guru, penyuluh, dan akademisi Khonghucu yang terakreditasi.',
      'Bukti komitmen layanan pendidikan yang setara bagi seluruh 6 agama resmi di Indonesia.'
    ]
  },
  {
    id: 'mzTNQ1bl0kA',
    faithId: 'umum',
    title: 'Indonesia Jadi Model Moderasi Beragama',
    channel: 'Kemenag RI',
    category: 'Moderasi Beragama',
    summary: 'Mengulas praktik baik kehidupan beragama di Indonesia yang menempatkan nilai toleransi, penghormatan terhadap tradisi lokal, dan komitmen kebangsaan sebagai fondasi hidup rukun di tengah keberagaman 6 agama.',
    keyTakeaways: [
      'Memahami empat indikator moderasi beragama: komitmen kebangsaan, toleransi, anti-kekerasan, dan ramah tradisi.',
      'Melihat peran dialog lintas iman dan rumah ibadah sebagai ruang publik pemersatu masyarakat.',
      'Menjadi referensi edukasi bagi guru, penyuluh agama, pelajar, dan mahasiswa.'
    ]
  },
  {
    id: 'pAO4HTFURpo',
    faithId: 'umum',
    title: 'SEHATI (Sertifikasi Halal Gratis)',
    channel: 'Kemenag RI',
    category: 'Literasi Halal & UMKM',
    summary: 'Sosialisasi program Sertifikasi Halal Gratis (SEHATI) dari BPJPH untuk pelaku Usaha Mikro dan Kecil (UMK) melalui mekanisme pernyataan pelaku usaha (self-declare) bersama Pendamping PPH.',
    keyTakeaways: [
      'Mengetahui kriteria produk makanan dan minuman UMK yang berhak mengikuti skema SEHATI gratis.',
      'Memahami alur pendaftaran digital melalui sistem SIHALAL hingga terbitnya sertifikat halal resmi.',
      'Mengenal peran Pendamping Proses Produk Halal (PPH) dalam membantu UMKM menyiapkan dokumen.'
    ]
  },
  {
    id: 'OFNKHW_RiRA',
    faithId: 'umum',
    title: 'LANTERA: Kisah Kantor yang Berlayar Menghampiri Kepulauan',
    channel: 'Kemenag RI',
    category: 'Layanan Publik & Inklusi',
    summary: 'Dokumenter inspiratif mengenai inovasi layanan jemput bola Kementerian Agama yang menjangkau masyarakat di wilayah kepulauan dan daerah 3T untuk menghadirkan layanan pencatatan nikah dan edukasi keagamaan.',
    keyTakeaways: [
      'Memahami bagaimana layanan keagamaan hadir langsung bagi warga di pulau terluar tanpa hambatan jarak.',
      'Melihat kolaborasi petugas KUA, penyuluh agama, dan pemerintah daerah dalam melayani masyarakat.',
      'Menunjukkan pentingnya akses layanan sipil dan keagamaan yang setara di seluruh pelosok Indonesia.'
    ]
  }
];

export const EDUCATION_INSTITUTIONS = [
  { id: 'man-ic', monogram: 'MAN', crestStyle: 'islam', name: 'MAN Insan Cendekia Serpong', level: 'Madrasah Aliyah Unggulan', faith: 'Islam', city: 'Tangerang Selatan', province: 'Banten', address: 'Jl. Cendekia Sektor XI BSD, Serpong, Tangerang Selatan', accredited: 'A (Unggul)', mapsQuery: 'MAN Insan Cendekia Serpong' },
  { id: 'uin-jkt', monogram: 'UIN', crestStyle: 'islam', name: 'UIN Syarif Hidayatullah Jakarta', level: 'Perguruan Tinggi (PTKN)', faith: 'Islam', city: 'Tangerang Selatan', province: 'DKI Jakarta / Banten', address: 'Jl. Ir. H. Juanda No.95, Ciputat, Tangerang Selatan', accredited: 'Unggul', mapsQuery: 'UIN Syarif Hidayatullah Jakarta' },
  { id: 'pp-tebuireng', monogram: 'PPT', crestStyle: 'islam', name: 'Pondok Pesantren Tebuireng', level: 'Pesantren', faith: 'Islam', city: 'Jombang', province: 'Jawa Timur', address: 'Jl. Irian Jaya No.10, Cukir, Diwek, Kabupaten Jombang', accredited: 'Terdaftar EMIS', mapsQuery: 'Pondok Pesantren Tebuireng Jombang' },
  { id: 'iakn-ambon', monogram: 'IAKN', crestStyle: 'kristen', name: 'Institut Agama Kristen Negeri (IAKN) Ambon', level: 'Perguruan Tinggi (PTKN)', faith: 'Kristen', city: 'Ambon', province: 'Maluku', address: 'Jl. Dolog Halong Atas, Baguala, Kota Ambon', accredited: 'Baik Sekali', mapsQuery: 'IAKN Ambon Maluku' },
  { id: 'iakn-tarutung', monogram: 'IAKT', crestStyle: 'kristen', name: 'Institut Agama Kristen Negeri (IAKN) Tarutung', level: 'Perguruan Tinggi (PTKN)', faith: 'Kristen', city: 'Tapanuli Utara', province: 'Sumatera Utara', address: 'Jl. Raya Tarutung-Siborongborong KM 11, Tapanuli Utara', accredited: 'Baik Sekali', mapsQuery: 'IAKN Tarutung Tapanuli Utara' },
  { id: 'stpkat-smg', monogram: 'STPK', crestStyle: 'katolik', name: 'STPKat Santo Fransiskus Asisi Semarang', level: 'Sekolah Tinggi Pastoral Katolik', faith: 'Katolik', city: 'Semarang', province: 'Jawa Tengah', address: 'Jl. Ronggowarsito No.8, Semarang', accredited: 'Baik Sekali', mapsQuery: 'STPKat Santo Fransiskus Asisi Semarang' },
  { id: 'stakat-ptk', monogram: 'STAK', crestStyle: 'katolik', name: 'Sekolah Tinggi Agama Katolik Negeri Pontianak', level: 'Perguruan Tinggi (PTKN)', faith: 'Katolik', city: 'Kubu Raya', province: 'Kalimantan Barat', address: 'Jl. Arteri Supadio, Sungai Raya, Kubu Raya', accredited: 'Baik', mapsQuery: 'STAKat Negeri Pontianak' },
  { id: 'uhni-bali', monogram: 'UHN', crestStyle: 'hindu', name: 'UHN I Gusti Bagus Sugriwa Denpasar', level: 'Universitas Hindu Negeri', faith: 'Hindu', city: 'Denpasar', province: 'Bali', address: 'Jl. Ratna No.51, Tonja, Denpasar Utara, Bali', accredited: 'Baik Sekali', mapsQuery: 'UHN I Gusti Bagus Sugriwa Denpasar' },
  { id: 'iahn-tp', monogram: 'IAHN', crestStyle: 'hindu', name: 'IAHN Tampung Penyang Palangka Raya', level: 'Institut Agama Hindu Negeri', faith: 'Hindu', city: 'Palangka Raya', province: 'Kalimantan Tengah', address: 'Jl. G. Obos X, Menteng, Jekan Raya, Palangka Raya', accredited: 'Baik', mapsQuery: 'IAHN Tampung Penyang Palangka Raya' },
  { id: 'stabn-jawa', monogram: 'STAB', crestStyle: 'buddha', name: 'STABN Sriwijaya Tangerang', level: 'Perguruan Tinggi (PTKN)', faith: 'Buddha', city: 'Tangerang', province: 'Banten', address: 'Jl. Edutown BSD City, Pagedangan, Kabupaten Tangerang', accredited: 'Baik', mapsQuery: 'STABN Sriwijaya BSD Tangerang' },
  { id: 'stabn-wonogiri', monogram: 'SRW', crestStyle: 'buddha', name: 'STABN Raden Wijaya Wonogiri', level: 'Perguruan Tinggi (PTKN)', faith: 'Buddha', city: 'Wonogiri', province: 'Jawa Tengah', address: 'Jl. Kantil, Bulusulur, Kecamatan Wonogiri', accredited: 'Baik', mapsQuery: 'STABN Raden Wijaya Wonogiri' },
  { id: 'stakin-babel', monogram: 'STKN', crestStyle: 'khonghucu', name: 'STAKIN (Sekolah Tinggi Agama Khonghucu Negeri)', level: 'Perguruan Tinggi (PTKN)', faith: 'Khonghucu', city: 'Bangka', province: 'Kep. Bangka Belitung', address: 'Kawasan Pendidikan Terpadu Air Ruai, Bangka', accredited: 'Negeri Pertama', mapsQuery: 'Sekolah Tinggi Agama Khonghucu Negeri Bangka' }
];

export const DIGITAL_BOOKS = [
  {
    id: 'buku-manasik-lansia',
    title: 'Buku Manasik Haji dan Umrah Ramah Lansia',
    category: 'Ibadah & Haji',
    pages: '112 halaman · Edisi Ringkas',
    summary: 'Panduan lengkap ibadah haji dengan penekanan pada kemudahan syariat (rukhsah), kesehatan fisik lansia, dan tata cara badal atau penggunaan kursi roda.',
    chapters: [
      'Bab 1: Niat, Ihram, dan Kesiapan Fisik Jemaah Lansia',
      'Bab 2: Thawaf, Sa’i, dan Alternatif Pendampingan Kursi Roda',
      'Bab 3: Wukuf di Arafah, Mabit Muzdalifah, dan Badal Lontar Jumrah',
      'Bab 4: Kumpulan Doa Pendek Mudah Dihafal'
    ]
  },
  {
    id: 'buku-moderasi',
    title: 'Moderasi Beragama: Merawat Kerukunan Indonesia',
    category: 'Lintas Iman',
    pages: '96 halaman · Referensi Umum',
    summary: 'Memaparkan konsep jalan tengah dalam beragama serta panduan dialog antarumat beragama bagi pelajar, mahasiswa, dan penyuluh.',
    chapters: [
      'Bab 1: Mengapa Moderasi Beragama Penting bagi Indonesia',
      'Bab 2: Empat Pilar Indikator Moderasi Beragama',
      'Bab 3: Studi Kasus Kolaborasi Sosial Rumah Ibadah'
    ]
  },
  {
    id: 'buku-bimwin',
    title: 'Fondasi Keluarga Sakinah & Bimbingan Perkawinan',
    category: 'Keluarga',
    pages: '84 halaman · Calon Pengantin',
    summary: 'Pegangan calon pengantin dan keluarga muda mengenai komunikasi sehat, pengelolaan ekonomi keluarga, serta persiapan pengasuhan anak.',
    chapters: [
      'Bab 1: Kesiapan Mental dan Komitmen Pernikahan',
      'Bab 2: Mengelola Konflik dan Keuangan Rumah Tangga',
      'Bab 3: Kesehatan Reproduksi dan Tumbuh Kembang Keluarga'
    ]
  }
];

export const EDUCATION_PILLARS = [
  {
    id: 'lembaga-pendidikan',
    mode: 'institutions',
    title: 'Lembaga Pendidikan Kemenag',
    subtitle: 'Direktori Madrasah, Pesantren & PTKN',
    description: 'Telusuri satuan pendidikan keagamaan lintas 6 agama lengkap dengan logo institusi, akreditasi, filter agama, dan tombol lokasi Google Maps.',
    highlights: [
      'Menampilkan 12 contoh kampus & sekolah dari 6 agama resmi',
      'Dilengkapi lambang institusi serta tombol Google Maps langsung',
      'Terintegrasi dengan basis data pendidikan nasional'
    ],
    ctaLabel: 'Buka Direktori Lembaga'
  },
  {
    id: 'layanan-emis',
    mode: 'emis-info',
    title: 'Layanan EMIS 4.0',
    subtitle: 'Education Management Information System',
    description: 'Sistem pendataan terpadu Kementerian Agama untuk pengelolaan data kelembagaan, siswa/santri, guru dan tenaga kependidikan, serta sarana prasarana pendidikan keagamaan.',
    highlights: [
      'Pemutakhiran data lembaga, rombongan belajar, dan peserta didik',
      'Dasar penyaluran BOS Madrasah, PIP, dan tunjangan profesi guru',
      'Cek panduan operator dan status sinkronisasi EMIS di sini'
    ],
    ctaLabel: 'Buka Panduan & Cek EMIS'
  },
  {
    id: 'perpustakaan-beasiswa',
    mode: 'library',
    title: 'Perpustakaan Digital & PINTAR',
    subtitle: 'Buku Keagamaan, Jurnal & Pelatihan Daring',
    description: 'Baca ringkasan buku manasik digital ramah lansia, literatur moderasi beragama, kitab pendidikan agama, serta akses pelatihan mandiri gratis (MOOC PINTAR).',
    highlights: [
      'Baca daftar bab e-book Manasik Haji dan Moderasi Beragama di aplikasi',
      'Akses info Pelatihan Jarak Jauh (PJJ) bagi guru & penyuluh',
      'Jadwal serta syarat Beasiswa Indonesia Bangkit (BIB)'
    ],
    ctaLabel: 'Buka Perpustakaan Digital'
  }
];

export const SAMPLE_HALAL_PRODUCTS = [
  { name: 'Kopi Susu Nusantara Kemasan 250ml', producer: 'UMKM Kopi Jaya Mandiri', certNo: 'ID31110001829410224', status: 'Halal Resmi BPJPH (SEHATI)', validUntil: '2028-02-14' },
  { name: 'Keripik Tempe Renyah Rasa Original', producer: 'Dapur Sehat Bu Sari', certNo: 'ID33110002458190524', status: 'Halal Resmi BPJPH (SEHATI)', validUntil: '2028-05-20' },
  { name: 'Sambal Roa Khas Manado Botol 150g', producer: 'Cita Rasa Minahasa', certNo: 'ID71110000948120825', status: 'Halal Resmi BPJPH', validUntil: '2029-08-11' },
  { name: 'Teh Hijau Melati Celup Isi 25', producer: 'PT Kebun Teh Sejahtera', certNo: 'ID32110000129481123', status: 'Halal Resmi BPJPH', validUntil: '2027-11-30' },
  { name: 'Roti Gandum Segar Tanpa Pengawet', producer: 'Roti Amanah Bakery', certNo: 'ID35110003190420125', status: 'Halal Resmi BPJPH', validUntil: '2029-01-19' }
];

export const SAMPLE_HAJI_PORSI = {
  '1300482910': { name: 'Haji Reguler (Contoh Jawa Barat)', province: 'Jawa Barat', regYear: 2018, estDeparture: 2033, waitYears: '± 15 tahun dari pendaftaran', status: 'Terdaftar · Menunggu Porsi Berangkat' },
  '0900114522': { name: 'Haji Reguler (Contoh DKI Jakarta)', province: 'DKI Jakarta', regYear: 2020, estDeparture: 2037, waitYears: '± 17 tahun dari pendaftaran', status: 'Terdaftar · Menunggu Porsi Berangkat' }
};

export const SAMPLE_NIKAH_CODES = {
  'SIMKAH-2026-08421': { groom: 'Ahmad Fauzan', bride: 'Siti Nurhaliza', kua: 'KUA Kec. Gambir, Jakarta Pusat', date: '14 Juni 2026', status: 'Tercatat Sah · Buku Nikah Terbit' },
  'SIMKAH-2025-19304': { groom: 'Dimas Pratama', bride: 'Ayu Lestari', kua: 'KUA Kec. Coblong, Bandung', date: '22 November 2025', status: 'Tercatat Sah · Kartu Nikah Digital Aktif' }
};

export const SERVICE_CATEGORIES = [
  { id: 'populer', label: 'Populer' },
  { id: 'haji', label: 'Haji & Umrah' },
  { id: 'halal', label: 'Sertifikasi Halal' },
  { id: 'nikah', label: 'Nikah & Keluarga' },
  { id: 'beasiswa', label: 'Beasiswa & Pelatihan' },
  { id: 'pengaduan', label: 'Pengaduan & Transparansi' },
  { id: 'asn', label: 'Portal ASN Kemenag' }
];

export const PUSAKA_SERVICES = [
  {
    id: 'estimasi-haji',
    title: 'Cek Estimasi Keberangkatan & Porsi Haji',
    category: 'haji',
    popular: true,
    mode: 'haji-estimator',
    badge: 'Layanan Publik',
    shortDesc: 'Periksa perkiraan tahun keberangkatan dan status nomor porsi haji reguler langsung di halaman ini.',
    details: 'Memudahkan calon jemaah haji dan keluarga memantau estimasi keberangkatan berdasarkan nomor porsi 10 digit tanpa harus datang ke kantor.',
    requirements: ['Nomor porsi pendaftaran haji (10 digit)', 'Dapat dicoba dengan nomor contoh di ruang kerja'],
    ctaLabel: 'Cek Porsi Haji'
  },
  {
    id: 'manasik-lansia',
    title: 'Buku Manasik Digital & Ramah Lansia',
    category: 'haji',
    popular: false,
    mode: 'library',
    badge: 'Ramah Lansia',
    shortDesc: 'Panduan manasik haji dan umrah dengan huruf lega, doa terstruktur, serta ringkasan bab mudah dipahami.',
    details: 'Dirancang agar mudah dibaca oleh jemaah lanjut usia dan pendampingnya, mencakup tata cara ihram, thawaf, sa’i, wukuf di Arafah, hingga rukhsah ibadah.',
    requirements: ['Dapat diakses langsung tanpa login'],
    ctaLabel: 'Baca Panduan Manasik'
  },
  {
    id: 'cek-ppiu-pihk',
    title: 'Verifikasi Travel Umrah & Haji Khusus Resmi',
    category: 'haji',
    popular: false,
    mode: 'guide',
    badge: 'Perlindungan Jemaah',
    shortDesc: 'Pastikan biro perjalanan umrah (PPIU) dan haji khusus (PIHK) memiliki izin resmi Kemenag.',
    details: 'Sebelum mendaftar umrah atau haji khusus, masyarakat dapat mengecek legalitas izin penyelenggara, kantor cabang, dan status akreditasi untuk menghindari penipuan.',
    checklist: [
      'Pastikan biro memiliki SK PPIU/PIHK aktif dari Kementerian Agama RI.',
      'Pastikan jadwal keberangkatan, maskapai, dan hotel tercantum jelas tertulis.',
      'Lakukan pembayaran hanya ke rekening resmi atas nama perusahaan travel (bukan pribadi).'
    ],
    requirements: ['Nama biro perjalanan atau nomor SK izin'],
    ctaLabel: 'Buka Panduan Cek Travel'
  },
  {
    id: 'daftar-sehati-halal',
    title: 'Pendaftaran Sertifikasi Halal (SIHALAL / SEHATI)',
    category: 'halal',
    popular: true,
    mode: 'form',
    badge: 'UMKM Gratis',
    shortDesc: 'Ajukan permohonan sertifikat halal untuk produk makanan, minuman, dan UMKM jalur SEHATI.',
    details: 'Pengajuan sertifikat halal pelaku usaha mikro dan kecil (SEHATI) melalui skema pernyataan pelaku usaha (self-declare) yang didampingi Pendamping PPH.',
    requirements: ['NIB (Nomor Induk Berusaha)', 'Nama produk & daftar bahan baku', 'Foto tempat produksi bersih'],
    formFields: [
      { name: 'businessName', label: 'Nama Usaha / UMKM', placeholder: 'Contoh: Dapur Sehat Nusantara', required: true },
      { name: 'nib', label: 'Nomor Induk Berusaha (NIB)', placeholder: '13 digit angka NIB', required: true },
      { name: 'productList', label: 'Daftar Produk yang Diajukan', placeholder: 'Contoh: Keripik pisang, kue kering', required: true }
    ],
    ctaLabel: 'Ajukan Sertifikasi Halal'
  },
  {
    id: 'cek-produk-halal',
    title: 'Cek Produk & Sertifikat Halal BPJPH',
    category: 'halal',
    popular: true,
    mode: 'halal-checker',
    badge: 'Layanan Publik',
    shortDesc: 'Cari kehalalan produk pangan, minuman, dan restoran berdasarkan nama merek atau nomor sertifikat.',
    details: 'Membantu konsumen memverifikasi keaslian label dan masa berlaku sertifikat halal yang diterbitkan oleh BPJPH Kementerian Agama.',
    requirements: ['Nama produk, nama pelaku usaha, atau nomor sertifikat halal'],
    ctaLabel: 'Cari Produk Halal'
  },
  {
    id: 'simkah-nikah',
    title: 'Pendaftaran Nikah Online (SIMKAH)',
    category: 'nikah',
    popular: true,
    mode: 'form',
    badge: 'Layanan Publik',
    shortDesc: 'Ajukan jadwal pernikahan di KUA kecamatan pilihan dan pantau tiket pengajuan Anda.',
    details: 'Layanan Sistem Informasi Manajemen Nikah (SIMKAH) memudahkan calon pengantin memilih jadwal akad, lokasi KUA, serta mengunggah kelengkapan dokumen secara daring.',
    requirements: ['NIK calon suami & istri', 'Surat pengantar nikah (N1-N4)', 'Pilihan tanggal & KUA kecamatan'],
    formFields: [
      { name: 'coupleNames', label: 'Nama Calon Mempelai', placeholder: 'Contoh: Budi Santoso & Ratna Dewi', required: true },
      { name: 'kuaTarget', label: 'KUA Kecamatan Tujuan', placeholder: 'Contoh: KUA Kec. Menteng, Jakarta Pusat', required: true },
      { name: 'planDate', label: 'Rencana Tanggal Akad', placeholder: 'Contoh: 20 Agustus 2027', required: true }
    ],
    ctaLabel: 'Daftar Nikah Online'
  },
  {
    id: 'cek-buku-nikah',
    title: 'Cek Keabsahan Buku & Kartu Nikah',
    category: 'nikah',
    popular: false,
    mode: 'nikah-check',
    badge: 'Verifikasi QR',
    shortDesc: 'Verifikasi keaslian akta nikah dan kartu nikah digital menggunakan kode registrasi SIMKAH.',
    details: 'Berguna bagi masyarakat maupun instansi yang membutuhkan konfirmasi pencatatan pernikahan resmi di KUA secara cepat dan transparan.',
    requirements: ['Nomor registrasi SIMKAH atau kode seri buku nikah'],
    ctaLabel: 'Cek Keabsahan Nikah'
  },
  {
    id: 'beasiswa-bib',
    title: 'Beasiswa Indonesia Bangkit (BIB)',
    category: 'beasiswa',
    popular: true,
    mode: 'form',
    badge: 'Pendidikan',
    shortDesc: 'Program beasiswa gelar S1, S2, dan S3 dalam dan luar negeri untuk insan Kemenag dan umum.',
    details: 'Beasiswa kolaborasi Kementerian Agama dan LPDP bagi santri, mahasiswa, guru, dosen, serta tenaga kependidikan untuk studi lanjut di perguruan tinggi terbaik.',
    requirements: ['Ijazah/transkrip terakhir', 'Sertifikat bahasa sesuai jenjang', 'Rencana studi singkat'],
    formFields: [
      { name: 'applicantName', label: 'Nama Lengkap Pendaftar', placeholder: 'Nama sesuai KTP', required: true },
      { name: 'degree', label: 'Jenjang & Tujuan Studi', placeholder: 'Contoh: S2 Pendidikan Islam Dalam Negeri', required: true },
      { name: 'origin', label: 'Asal Madrasah / Pesantren / PTKN', placeholder: 'Contoh: UIN Sunan Kalijaga', required: true }
    ],
    ctaLabel: 'Simulasi Daftar Beasiswa'
  },
  {
    id: 'pelatihan-pintar',
    title: 'Pelatihan Jarak Jauh (MOOC PINTAR)',
    category: 'beasiswa',
    popular: false,
    mode: 'form',
    badge: 'Pengembangan Diri',
    shortDesc: 'Daftar pelatihan daring mandiri bersertifikat untuk guru, penyuluh, penghulu, dan masyarakat.',
    details: 'Pelatihan fleksibel tanpa biaya meliputi literasi digital madrasah, moderasi beragama, manajemen rumah ibadah, dan metodologi pembelajaran terkini.',
    requirements: ['Akun peserta pelatihan / NIP bagi ASN'],
    formFields: [
      { name: 'participantName', label: 'Nama Peserta', placeholder: 'Nama lengkap untuk sertifikat', required: true },
      { name: 'topic', label: 'Topik Pelatihan Pilihan', placeholder: 'Contoh: Implementasi Kurikulum Merdeka Madrasah', required: true }
    ],
    ctaLabel: 'Daftar Pelatihan Daring'
  },
  {
    id: 'bantuan-keagamaan',
    title: 'Bantuan Operasional & Rumah Ibadah',
    category: 'beasiswa',
    popular: false,
    mode: 'form',
    badge: 'Layanan Terpadu',
    shortDesc: 'Pengajuan dan pemantauan bantuan sarana prasarana lembaga keagamaan dan rumah ibadah.',
    details: 'Portal satu pintu pengajuan proposal bantuan masjid, gereja, pura, vihara, kelenteng, madrasah, dan pesantren dengan pelacakan status transparan.',
    requirements: ['Profil lembaga terdaftar', 'Ringkasan kebutuhan sarana prasarana'],
    formFields: [
      { name: 'orgName', label: 'Nama Rumah Ibadah / Lembaga', placeholder: 'Contoh: Masjid Al-Ikhlas / Pura Dharma', required: true },
      { name: 'city', label: 'Kabupaten / Kota', placeholder: 'Contoh: Kabupaten Sleman, DIY', required: true },
      { name: 'purpose', label: 'Kebutuhan Bantuan', placeholder: 'Contoh: Rehabilitasi atap dan akses ramah lansia', required: true }
    ],
    ctaLabel: 'Ajukan Bantuan Lembaga'
  },
  {
    id: 'dumas-pengaduan',
    title: 'Pengaduan Masyarakat (DUMAS)',
    category: 'pengaduan',
    popular: true,
    mode: 'form',
    badge: 'Transparansi',
    shortDesc: 'Laporkan kendala layanan, pungutan liar, atau masukan langsung ke Inspektorat Jenderal Kemenag.',
    details: 'Saluran pengaduan resmi yang menjamin kerahasiaan pelapor serta memberikan nomor tiket pelacakan agar setiap laporan ditindaklanjuti secara akuntabel.',
    requirements: ['Kronologi singkat kejadian', 'Unit kerja / lokasi layanan terkait'],
    formFields: [
      { name: 'unit', label: 'Unit / Lokasi Layanan Terkait', placeholder: 'Contoh: Layanan KUA Kecamatan atau Kanwil', required: true },
      { name: 'summary', label: 'Ringkasan Laporan / Masukan', placeholder: 'Tuliskan kronologi atau saran perbaikan layanan', required: true }
    ],
    ctaLabel: 'Buat Laporan Dumas'
  },
  {
    id: 'ppid-kerukunan',
    title: 'PPID & Layanan Rawat Kerukunan',
    category: 'pengaduan',
    popular: false,
    mode: 'form',
    badge: 'Informasi Publik',
    shortDesc: 'Permohonan informasi publik resmi (PPID) dan pelaporan layanan dialog kerukunan umat.',
    details: 'Menjamin keterbukaan informasi publik sesuai UU KIP serta memfasilitasi mediasi dan penguatan kerukunan antarumat beragama di daerah.',
    requirements: ['Nama pemohon & rincian informasi yang dibutuhkan'],
    formFields: [
      { name: 'requester', label: 'Nama Pemohon / Organisasi', placeholder: 'Nama lengkap atau lembaga', required: true },
      { name: 'infoNeed', label: 'Informasi / Fasilitasi yang Diajukan', placeholder: 'Contoh: Data rumah ibadah atau permohonan dialog FKUB', required: true }
    ],
    ctaLabel: 'Ajukan Permohonan PPID'
  },
  {
    id: 'live-agent-pusaka',
    title: 'Live Agent Pusaka (Chat Langsung di Web)',
    category: 'pengaduan',
    popular: true,
    mode: 'live-agent',
    badge: 'Bantuan Langsung',
    shortDesc: 'Tanya jawab langsung dengan petugas layanan informasi Kemenag langsung di halaman web Pusaka tanpa berpindah aplikasi.',
    details: 'Membantu masyarakat yang mengalami kendala akun, pencarian layanan, jadwal ibadah, maupun panduan fitur Pusaka langsung melalui jendela chat di website ini.',
    requirements: ['Dapat digunakan langsung tanpa login maupun tanpa aplikasi tambahan'],
    ctaLabel: 'Buka Chat Live Agent'
  },
  {
    id: 'presensi-asn',
    title: 'Presensi & Laporan Kinerja Pegawai ASN',
    category: 'asn',
    popular: false,
    mode: 'asn-presence',
    badge: 'Khusus ASN',
    shortDesc: 'Catat kehadiran kerja berbasis lokasi (WFO/Dinas Luar) dan pantau rekap absensi bulanan pegawai.',
    details: 'Portal internal khusus Aparatur Sipil Negara Kementerian Agama untuk presensi harian, pengajuan izin kerja, dan riwayat kehadiran lokal.',
    requirements: ['Login menggunakan akun SSO Pegawai ASN (tersedia mode uji coba di menu Masuk)'],
    ctaLabel: 'Buka Presensi ASN'
  },
  {
    id: 'sim-sdm-asn',
    title: 'SIM SDM & Layanan Kepegawaian Terpadu',
    category: 'asn',
    popular: false,
    mode: 'form',
    badge: 'Khusus ASN',
    shortDesc: 'Pemutakhiran profil kepegawaian, riwayat jabatan, kenaikan pangkat, dan layanan SIM SDM.',
    details: 'Memudahkan ASN Kemenag pusat maupun daerah mengelola usulan pembaruan data kepegawaian dan dokumen administrasi internal.',
    requirements: ['Akun pegawai Kemenag (SSO ASN)'],
    formFields: [
      { name: 'nip', label: 'NIP Pegawai', placeholder: '18 digit NIP ASN', required: true },
      { name: 'updateType', label: 'Jenis Pemutakhiran Data', placeholder: 'Contoh: Pembaruan SK Jabatan Fungsional / PAK', required: true }
    ],
    ctaLabel: 'Ajukan Pembaruan SIM SDM'
  }
];

export const MONTH_NAMES_ID = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
];

export const CALENDAR_YEARS = [2025, 2026, 2027, 2028];

export const CALENDAR_YEAR_NOTES = {
  2025: 'Memuat 17 Hari Libur Nasional & 10 Cuti Bersama SKB 3 Menteri tahun 2025 serta hari besar 6 agama dan nasional.',
  2026: 'Memuat 17 Hari Libur Nasional & 8 Cuti Bersama SKB 3 Menteri tahun 2026 serta hari besar 6 agama dan nasional.',
  2027: 'Memuat 17 Hari Libur Nasional & 8 Cuti Bersama SKB 3 Menteri tahun 2027 serta hari besar 6 agama dan nasional.',
  2028: 'Memuat tanggal merah nasional tetap dan peringatan tahunan 2028 (jadwal Cuti Bersama & tanggal Hijriah menunggu penetapan resmi SKB 3 Menteri).'
};

function makeCalEvent(
  id,
  date,
  shortLabel,
  title,
  scope,
  faithIds,
  faithLabel,
  description,
  holidayKind = 'peringatan',
  redDateReason = ''
) {
  const [year, monthOneBased, day] = date.split('-').map(Number);
  return {
    id,
    year,
    date,
    month: monthOneBased - 1,
    day,
    shortLabel,
    title,
    scope,
    faithIds,
    faithId: faithIds[0] || 'nasional',
    faithLabel,
    isRedDate: holidayKind === 'libur-nasional' || holidayKind === 'cuti-bersama',
    holidayKind,
    redDateReason,
    description
  };
}

/**
 * Multi-year Indonesian Calendar Events (2025-2028):
 * Real SKB 3 Menteri Tanggal Merah (Libur Nasional & Cuti Bersama) + Religious & General Observances.
 */
export const CALENDAR_EVENTS_BY_YEAR = {
  2025: [
    makeCalEvent('2025-thn-baru', '2025-01-01', 'Thn Baru', 'Tahun Baru 2025 Masehi', 'umum', ['nasional'], 'Hari Besar Umum', 'Hari libur nasional menandai pergantian tahun kalender Masehi 2025.', 'libur-nasional', 'Libur Nasional: Tahun Baru 2025 Masehi'),
    makeCalEvent('2025-isra-mikraj', '2025-01-27', 'Isra Mikraj', 'Isra Mikraj Nabi Muhammad SAW 1446 H', 'keagamaan', ['islam'], 'Islam', 'Memperingati perjalanan malam Nabi Muhammad SAW dan turunnya perintah sholat lima waktu.', 'libur-nasional', 'Libur Nasional: Isra Mikraj Nabi Muhammad SAW'),
    makeCalEvent('2025-cuti-imlek', '2025-01-28', 'Cuti Imlek', 'Cuti Bersama Tahun Baru Imlek 2576', 'keagamaan', ['khonghucu'], 'Khonghucu', 'Hari cuti bersama resmi pemerintah menjelang perayaan Tahun Baru Imlek 2576 Kongzili.', 'cuti-bersama', 'Cuti Bersama: Tahun Baru Imlek 2576 Kongzili'),
    makeCalEvent('2025-imlek', '2025-01-29', 'Imlek 2576', 'Tahun Baru Imlek 2576 Kongzili', 'keagamaan', ['khonghucu'], 'Khonghucu', 'Perayaan pergantian tahun kalender Kongzili sebagai momentum syukur kepada Tian dan bakti keluarga.', 'libur-nasional', 'Libur Nasional: Tahun Baru Imlek 2576 Kongzili'),
    makeCalEvent('2025-ramadan', '2025-03-01', 'Ramadan', 'Awal Bulan Suci Ramadan 1446 H', 'keagamaan', ['islam'], 'Islam', 'Permulaan bulan puasa Ramadan umat Islam berdasarkan penetapan resmi pemerintah.', 'peringatan'),
    makeCalEvent('2025-rabu-abu', '2025-03-05', 'Rabu Abu', 'Rabu Abu (Awal Masa Prapaskah)', 'keagamaan', ['katolik'], 'Katolik', 'Hari pertama masa tobat 40 hari umat Katolik yang ditandai dengan penerimaan abu di dahi.', 'peringatan'),
    makeCalEvent('2025-cuti-nyepi', '2025-03-28', 'Cuti Nyepi', 'Cuti Bersama Hari Suci Nyepi 1947', 'keagamaan', ['hindu'], 'Hindu', 'Cuti bersama resmi menjelang Hari Suci Nyepi Tahun Baru Saka 1947.', 'cuti-bersama', 'Cuti Bersama: Hari Suci Nyepi Tahun Baru Saka 1947'),
    makeCalEvent('2025-nyepi', '2025-03-29', 'Nyepi 1947', 'Hari Suci Nyepi (Tahun Baru Saka 1947)', 'keagamaan', ['hindu'], 'Hindu', 'Hari penyucian alam dan diri umat Hindu melalui Catur Brata Penyepian.', 'libur-nasional', 'Libur Nasional: Hari Suci Nyepi Tahun Baru Saka 1947'),
    makeCalEvent('2025-idulfitri-1', '2025-03-31', 'Idulfitri H1', 'Hari Raya Idulfitri 1446 H (Hari Pertama)', 'keagamaan', ['islam'], 'Islam', 'Hari kemenangan umat Islam setelah menunaikan puasa Ramadan sebulan penuh.', 'libur-nasional', 'Libur Nasional: Hari Raya Idulfitri 1446 Hijriah'),
    makeCalEvent('2025-idulfitri-2', '2025-04-01', 'Idulfitri H2', 'Hari Raya Idulfitri 1446 H (Hari Kedua)', 'keagamaan', ['islam'], 'Islam', 'Hari kedua libur nasional perayaan Hari Raya Idulfitri 1446 Hijriah dan silaturahmi keluarga.', 'libur-nasional', 'Libur Nasional: Hari Raya Idulfitri 1446 Hijriah'),
    makeCalEvent('2025-cuti-lebaran-1', '2025-04-02', 'Cuti Fitri', 'Cuti Bersama Idulfitri 1446 H (Hari 1)', 'keagamaan', ['islam'], 'Islam', 'Cuti bersama resmi SKB 3 Menteri untuk masa mudik dan silaturahmi Idulfitri 1446 H.', 'cuti-bersama', 'Cuti Bersama: Hari Raya Idulfitri 1446 Hijriah'),
    makeCalEvent('2025-cuti-lebaran-2', '2025-04-03', 'Cuti Fitri', 'Cuti Bersama Idulfitri 1446 H (Hari 2)', 'keagamaan', ['islam'], 'Islam', 'Rangkaian cuti bersama Idulfitri 1446 H bagi ASN dan pekerja nasional.', 'cuti-bersama', 'Cuti Bersama: Hari Raya Idulfitri 1446 Hijriah'),
    makeCalEvent('2025-cuti-lebaran-3', '2025-04-04', 'Cuti Fitri', 'Cuti Bersama Idulfitri 1446 H (Hari 3)', 'keagamaan', ['islam'], 'Islam', 'Hari ketiga cuti bersama Hari Raya Idulfitri 1446 Hijriah.', 'cuti-bersama', 'Cuti Bersama: Hari Raya Idulfitri 1446 Hijriah'),
    makeCalEvent('2025-cuti-lebaran-4', '2025-04-07', 'Cuti Fitri', 'Cuti Bersama Idulfitri 1446 H (Hari 4)', 'keagamaan', ['islam'], 'Islam', 'Hari terakhir cuti bersama Idulfitri 1446 H sebelum kembali beraktivitas.', 'cuti-bersama', 'Cuti Bersama: Hari Raya Idulfitri 1446 Hijriah'),
    makeCalEvent('2025-wafat-yesus', '2025-04-18', 'Jumat Agung', 'Wafat Yesus Kristus (Jumat Agung)', 'keagamaan', ['kristen', 'katolik'], 'Kristen & Katolik', 'Hari peringatan pengorbanan dan wafat Yesus Kristus di kayu salib.', 'libur-nasional', 'Libur Nasional: Wafat Yesus Kristus'),
    makeCalEvent('2025-paskah', '2025-04-20', 'Paskah', 'Kebangkitan Yesus Kristus (Paskah)', 'keagamaan', ['kristen', 'katolik'], 'Kristen & Katolik', 'Perayaan utama umat Kristen dan Katolik atas kebangkitan Yesus Kristus.', 'libur-nasional', 'Libur Nasional: Kebangkitan Yesus Kristus (Paskah)'),
    makeCalEvent('2025-buruh', '2025-05-01', 'Hari Buruh', 'Hari Buruh Internasional', 'umum', ['nasional'], 'Hari Besar Umum', 'Penghargaan bagi seluruh pekerja dan buruh di Indonesia.', 'libur-nasional', 'Libur Nasional: Hari Buruh Internasional'),
    makeCalEvent('2025-hardiknas', '2025-05-02', 'Hardiknas', 'Hari Pendidikan Nasional', 'umum', ['nasional'], 'Hari Besar Umum', 'Memperingati hari lahir Ki Hajar Dewantara dan kemajuan pendidikan Indonesia.', 'peringatan'),
    makeCalEvent('2025-waisak', '2025-05-12', 'Waisak 2569', 'Hari Raya Tri Suci Waisak 2569 BE', 'keagamaan', ['buddha'], 'Buddha', 'Memperingati kelahiran, pencapaian penerangan sempurna, dan Parinibbana Buddha Gotama.', 'libur-nasional', 'Libur Nasional: Hari Raya Waisak 2569 BE'),
    makeCalEvent('2025-cuti-waisak', '2025-05-13', 'Cuti Waisak', 'Cuti Bersama Hari Raya Waisak 2569 BE', 'keagamaan', ['buddha'], 'Buddha', 'Cuti bersama resmi pemerintah setelah peringatan Hari Raya Waisak 2569 BE.', 'cuti-bersama', 'Cuti Bersama: Hari Raya Waisak 2569 BE'),
    makeCalEvent('2025-harkitnas', '2025-05-20', 'Harkitnas', 'Hari Kebangkitan Nasional', 'umum', ['nasional'], 'Hari Besar Umum', 'Mengenang lahirnya organisasi Boedi Oetomo tahun 1908 sebagai tonggak persatuan bangsa.', 'peringatan'),
    makeCalEvent('2025-kenaikan', '2025-05-29', 'Kenaikan', 'Kenaikan Yesus Kristus', 'keagamaan', ['kristen', 'katolik'], 'Kristen & Katolik', 'Peringatan kenaikan Yesus Kristus ke surga empat puluh hari sesudah Paskah.', 'libur-nasional', 'Libur Nasional: Kenaikan Yesus Kristus'),
    makeCalEvent('2025-cuti-kenaikan', '2025-05-30', 'Cuti Kenaikan', 'Cuti Bersama Kenaikan Yesus Kristus', 'keagamaan', ['kristen', 'katolik'], 'Kristen & Katolik', 'Hari cuti bersama yang ditetapkan pemerintah mengiringi peringatan Kenaikan Yesus Kristus.', 'cuti-bersama', 'Cuti Bersama: Kenaikan Yesus Kristus'),
    makeCalEvent('2025-pancasila', '2025-06-01', 'Pancasila', 'Hari Lahir Pancasila', 'umum', ['nasional'], 'Hari Besar Umum', 'Memperingati pidato dasar negara 1 Juni 1945 yang menegaskan persatuan Indonesia.', 'libur-nasional', 'Libur Nasional: Hari Lahir Pancasila'),
    makeCalEvent('2025-iduladha', '2025-06-06', 'Iduladha', 'Hari Raya Iduladha 1446 H', 'keagamaan', ['islam'], 'Islam', 'Hari raya kurban bertepatan dengan rangkaian ibadah haji di Tanah Suci.', 'libur-nasional', 'Libur Nasional: Hari Raya Iduladha 1446 Hijriah'),
    makeCalEvent('2025-cuti-iduladha', '2025-06-09', 'Cuti Kurban', 'Cuti Bersama Hari Raya Iduladha 1446 H', 'keagamaan', ['islam'], 'Islam', 'Cuti bersama resmi Hari Raya Iduladha 1446 Hijriah sesuai SKB 3 Menteri.', 'cuti-bersama', 'Cuti Bersama: Hari Raya Iduladha 1446 Hijriah'),
    makeCalEvent('2025-1muharam', '2025-06-27', '1 Muharam', '1 Muharam Tahun Baru Islam 1447 H', 'keagamaan', ['islam'], 'Islam', 'Pergantian tahun baru kalender Hijriah 1447 H untuk memperbarui niat dan amal kebajikan.', 'libur-nasional', 'Libur Nasional: Tahun Baru Islam 1447 Hijriah'),
    makeCalEvent('2025-hut-ri', '2025-08-17', 'HUT RI 80', 'Hari Kemerdekaan RI ke-80', 'umum', ['nasional'], 'Hari Besar Umum', 'Peringatan Proklamasi Kemerdekaan Republik Indonesia 17 Agustus 1945.', 'libur-nasional', 'Libur Nasional: Proklamasi Kemerdekaan RI'),
    makeCalEvent('2025-maulid', '2025-09-05', 'Maulid Nabi', 'Maulid Nabi Muhammad SAW 1447 H', 'keagamaan', ['islam'], 'Islam', 'Peringatan hari kelahiran Nabi Muhammad SAW sebagai teladan akhlak mulia.', 'libur-nasional', 'Libur Nasional: Maulid Nabi Muhammad SAW'),
    makeCalEvent('2025-kesaktian', '2025-10-01', 'Kesaktian', 'Hari Kesaktian Pancasila', 'umum', ['nasional'], 'Hari Besar Umum', 'Peringatan nasional untuk meneguhkan kesetiaan terhadap ideologi Pancasila.', 'peringatan'),
    makeCalEvent('2025-santri', '2025-10-22', 'Hari Santri', 'Hari Santri Nasional', 'keagamaan', ['islam'], 'Islam', 'Mengenang Resolusi Jihad 22 Oktober 1945 serta kontribusi pesantren bagi Indonesia.', 'peringatan'),
    makeCalEvent('2025-sumpah-pemuda', '2025-10-28', 'Sumpah Pmd', 'Hari Sumpah Pemuda', 'umum', ['nasional'], 'Hari Besar Umum', 'Mengenang ikrar persatuan pemuda Indonesia 28 Oktober 1928.', 'peringatan'),
    makeCalEvent('2025-pahlawan', '2025-11-10', 'Pahlawan', 'Hari Pahlawan Nasional', 'umum', ['nasional'], 'Hari Besar Umum', 'Menghormati jasa para pahlawan kemerdekaan Republik Indonesia.', 'peringatan'),
    makeCalEvent('2025-hari-guru', '2025-11-25', 'Hari Guru', 'Hari Guru Nasional', 'umum', ['nasional'], 'Hari Besar Umum', 'Apresiasi bagi seluruh pendidik di sekolah, madrasah, dan lembaga pendidikan agama.', 'peringatan'),
    makeCalEvent('2025-hari-ibu', '2025-12-22', 'Hari Ibu', 'Hari Ibu Nasional', 'umum', ['nasional'], 'Hari Besar Umum', 'Memperingati Kongres Perempuan Indonesia 1928 dan peran perempuan dalam keluarga.', 'peringatan'),
    makeCalEvent('2025-natal', '2025-12-25', 'Hari Natal', 'Kelahiran Yesus Kristus (Natal)', 'keagamaan', ['kristen', 'katolik'], 'Kristen & Katolik', 'Perayaan kelahiran Yesus Kristus bagi umat Kristen dan Katolik di seluruh Indonesia.', 'libur-nasional', 'Libur Nasional: Kelahiran Yesus Kristus (Natal)'),
    makeCalEvent('2025-cuti-natal', '2025-12-26', 'Cuti Natal', 'Cuti Bersama Kelahiran Yesus Kristus (Natal)', 'keagamaan', ['kristen', 'katolik'], 'Kristen & Katolik', 'Cuti bersama resmi setelah Hari Raya Natal untuk perayaan keluarga.', 'cuti-bersama', 'Cuti Bersama: Kelahiran Yesus Kristus (Natal)')
  ],

  2026: [
    // Januari 2026
    makeCalEvent('2026-thn-baru', '2026-01-01', 'Thn Baru', 'Tahun Baru 2026 Masehi', 'umum', ['nasional'], 'Hari Besar Umum', 'Hari libur nasional menandai pergantian tahun kalender Masehi dan awal agenda kerja tahun 2026.', 'libur-nasional', 'Libur Nasional: Tahun Baru 2026 Masehi'),
    makeCalEvent('2026-isra-mikraj', '2026-01-16', 'Isra Mikraj', 'Isra Mikraj Nabi Muhammad SAW (1447 H)', 'keagamaan', ['islam'], 'Islam', 'Memperingati perjalanan malam Nabi Muhammad SAW dari Masjidil Haram ke Masjidil Aqsa hingga Sidratul Muntaha dan diterimanya perintah sholat lima waktu.', 'libur-nasional', 'Libur Nasional: Isra Mikraj Nabi Muhammad SAW'),
    makeCalEvent('2026-siwaratri', '2026-01-17', 'Siwaratri', 'Hari Suci Siwaratri', 'keagamaan', ['hindu'], 'Hindu', 'Malam perenungan suci umat Hindu untuk mengendalikan pikiran, jagra, dan memohon penyucian batin kepada Ida Sang Hyang Widhi Wasa.', 'peringatan'),

    // Februari 2026
    makeCalEvent('2026-cuti-imlek', '2026-02-16', 'Cuti Imlek', 'Cuti Bersama Tahun Baru Imlek 2577', 'keagamaan', ['khonghucu'], 'Khonghucu', 'Hari cuti bersama SKB 3 Menteri sehari sebelum perayaan Tahun Baru Imlek 2577 Kongzili.', 'cuti-bersama', 'Cuti Bersama: Tahun Baru Imlek 2577 Kongzili'),
    makeCalEvent('2026-imlek', '2026-02-17', 'Imlek 2577', 'Tahun Baru Imlek 2577 Kongzili', 'keagamaan', ['khonghucu'], 'Khonghucu', 'Perayaan tahun baru kalender Kongzili sebagai momentum syukur kepada Tian, mempererat bakti keluarga, dan mendoakan keharmonisan bersama.', 'libur-nasional', 'Libur Nasional: Tahun Baru Imlek 2577 Kongzili'),
    makeCalEvent('2026-ramadan', '2026-02-18', 'Ramadan', 'Awal Bulan Suci Ramadan 1447 H (Perkiraan)', 'keagamaan', ['islam'], 'Islam', 'Dimulainya ibadah puasa Ramadan sebulan penuh yang ditandai dengan penetapan sidang isbat Kemenag RI serta rujukan hisab Muhammadiyah.', 'peringatan'),
    makeCalEvent('2026-rabu-abu', '2026-02-18', 'Rabu Abu', 'Rabu Abu (Awal Masa Prapaskah)', 'keagamaan', ['katolik'], 'Katolik', 'Hari pertama masa pertobatan 40 hari (Prapaskah) umat Katolik yang ditandai dengan penerimaan abu di dahi sebagai simbol kerendahan hati.', 'peringatan'),

    // Maret 2026
    makeCalEvent('2026-magha', '2026-03-03', 'Magha Puja', 'Hari Suci Magha Puja', 'keagamaan', ['buddha'], 'Buddha', 'Mengenang berkumpulnya 1.250 bhikkhu secara spontan di hadapan Buddha Gotama dan disampaikannya Ovada Patimokkha sebagai inti ajaran moral Buddhis.', 'peringatan'),
    makeCalEvent('2026-capgomeh', '2026-03-03', 'Cap Go Meh', 'Cap Go Meh (Hari Raya Yuan Xiao)', 'keagamaan', ['khonghucu'], 'Khonghucu', 'Malam bulan purnama pertama tanggal 15 bulan Zheng Yue yang menutup rangkaian perayaan Tahun Baru Imlek dengan doa kedamaian.', 'peringatan'),
    makeCalEvent('2026-cuti-nyepi', '2026-03-18', 'Cuti Nyepi', 'Cuti Bersama Hari Suci Nyepi 1948', 'keagamaan', ['hindu'], 'Hindu', 'Hari cuti bersama SKB 3 Menteri menjelang pelaksanaan Catur Brata Penyepian Nyepi 1948.', 'cuti-bersama', 'Cuti Bersama: Hari Suci Nyepi Tahun Baru Saka 1948'),
    makeCalEvent('2026-nyepi', '2026-03-19', 'Nyepi 1948', 'Hari Suci Nyepi (Tahun Baru Saka 1948)', 'keagamaan', ['hindu'], 'Hindu', 'Hari penyucian alam semesta dan diri melalui Catur Brata Penyepian: tidak menyalakan api, tidak bekerja, tidak bepergian, dan tidak bersenang-senang.', 'libur-nasional', 'Libur Nasional: Hari Suci Nyepi Tahun Baru Saka 1948'),
    makeCalEvent('2026-cuti-fitri-1', '2026-03-20', 'Cuti Fitri', 'Cuti Bersama Idulfitri 1447 H (Hari 1)', 'keagamaan', ['islam'], 'Islam', 'Cuti bersama resmi menjelang Hari Raya Idulfitri 1447 Hijriah untuk persiapan mudik dan malam takbiran.', 'cuti-bersama', 'Cuti Bersama: Hari Raya Idulfitri 1447 Hijriah'),
    makeCalEvent('2026-idulfitri-1', '2026-03-21', 'Idulfitri H1', 'Hari Raya Idulfitri 1447 H (Hari Pertama)', 'keagamaan', ['islam'], 'Islam', 'Hari kemenangan umat Islam setelah menunaikan puasa Ramadan, dirayakan dengan sholat Id, zakat fitrah, dan saling bermaafan.', 'libur-nasional', 'Libur Nasional: Hari Raya Idulfitri 1447 Hijriah'),
    makeCalEvent('2026-idulfitri-2', '2026-03-22', 'Idulfitri H2', 'Hari Raya Idulfitri 1447 H (Hari Kedua)', 'keagamaan', ['islam'], 'Islam', 'Hari kedua libur nasional Hari Raya Idulfitri 1447 H yang dimaknai dengan silaturahmi keluarga.', 'libur-nasional', 'Libur Nasional: Hari Raya Idulfitri 1447 Hijriah'),
    makeCalEvent('2026-cuti-fitri-2', '2026-03-23', 'Cuti Fitri', 'Cuti Bersama Idulfitri 1447 H (Hari 2)', 'keagamaan', ['islam'], 'Islam', 'Cuti bersama resmi pemerintah setelah Hari Raya Idulfitri 1447 Hijriah.', 'cuti-bersama', 'Cuti Bersama: Hari Raya Idulfitri 1447 Hijriah'),
    makeCalEvent('2026-cuti-fitri-3', '2026-03-24', 'Cuti Fitri', 'Cuti Bersama Idulfitri 1447 H (Hari 3)', 'keagamaan', ['islam'], 'Islam', 'Hari terakhir rangkaian cuti bersama Hari Raya Idulfitri 1447 Hijriah sesuai SKB 3 Menteri.', 'cuti-bersama', 'Cuti Bersama: Hari Raya Idulfitri 1447 Hijriah'),

    // April 2026
    makeCalEvent('2026-jumat-agung', '2026-04-03', 'Jumat Agung', 'Wafat Yesus Kristus (Jumat Agung)', 'keagamaan', ['kristen', 'katolik'], 'Kristen & Katolik', 'Hari peringatan pengorbanan dan wafat Yesus Kristus di kayu salib untuk menebus umat manusia; umat Kristen dan Katolik menggelar ibadah penghayatan sengsara.', 'libur-nasional', 'Libur Nasional: Wafat Yesus Kristus'),
    makeCalEvent('2026-paskah', '2026-04-05', 'Paskah', 'Kebangkitan Yesus Kristus (Paskah)', 'keagamaan', ['kristen', 'katolik'], 'Kristen & Katolik', 'Perayaan utama iman Kristen dan Katolik atas kebangkitan Yesus Kristus sebagai tanda kemenangan kasih dan pengharapan baru.', 'libur-nasional', 'Libur Nasional: Kebangkitan Yesus Kristus (Paskah)'),
    makeCalEvent('2026-qingming', '2026-04-05', 'Qing Ming', 'Hari Raya Qing Ming (Ziarah Leluhur)', 'keagamaan', ['khonghucu'], 'Khonghucu', 'Hari bakti umat Khonghucu untuk membersihkan makam leluhur, memanjatkan doa syukur, dan meneguhkan nilai hormat kepada orang tua.', 'peringatan'),

    // Mei 2026
    makeCalEvent('2026-buruh', '2026-05-01', 'Hari Buruh', 'Hari Buruh Internasional', 'umum', ['nasional'], 'Hari Besar Umum', 'Penghargaan nasional atas dedikasi pekerja, buruh, dan penggerak ekonomi di Indonesia.', 'libur-nasional', 'Libur Nasional: Hari Buruh Internasional'),
    makeCalEvent('2026-hardiknas', '2026-05-02', 'Hardiknas', 'Hari Pendidikan Nasional', 'umum', ['nasional'], 'Hari Besar Umum', 'Memperingati hari lahir Ki Hajar Dewantara sebagai Bapak Pendidikan Nasional dan penguatan mutu sekolah, madrasah, dan pesantren.', 'peringatan'),
    makeCalEvent('2026-kenaikan', '2026-05-14', 'Kenaikan', 'Kenaikan Yesus Kristus', 'keagamaan', ['kristen', 'katolik'], 'Kristen & Katolik', 'Peringatan kenaikan Yesus Kristus ke surga empat puluh hari setelah Paskah yang dirayakan dengan ibadah khusus oleh umat Kristen dan Katolik.', 'libur-nasional', 'Libur Nasional: Kenaikan Yesus Kristus'),
    makeCalEvent('2026-cuti-kenaikan', '2026-05-15', 'Cuti Kenaikan', 'Cuti Bersama Kenaikan Yesus Kristus', 'keagamaan', ['kristen', 'katolik'], 'Kristen & Katolik', 'Cuti bersama resmi pemerintah setelah hari libur nasional Kenaikan Yesus Kristus.', 'cuti-bersama', 'Cuti Bersama: Kenaikan Yesus Kristus'),
    makeCalEvent('2026-harkitnas', '2026-05-20', 'Harkitnas', 'Hari Kebangkitan Nasional', 'umum', ['nasional'], 'Hari Besar Umum', 'Mengenang berdirinya Boedi Oetomo tahun 1908 sebagai tonggak kesadaran persatuan dan kebangkitan bangsa Indonesia.', 'peringatan'),
    makeCalEvent('2026-pentakosta', '2026-05-24', 'Pentakosta', 'Hari Raya Pentakosta', 'keagamaan', ['kristen', 'katolik'], 'Katolik & Kristen', 'Memperingati turunnya Roh Kudus atas para rasul lima puluh hari setelah Paskah sekaligus lahirnya gereja yang hidup dan bersaksi.', 'peringatan'),
    makeCalEvent('2026-iduladha', '2026-05-27', 'Iduladha', 'Hari Raya Iduladha 1447 H', 'keagamaan', ['islam'], 'Islam', 'Hari raya kurban bertepatan dengan puncak ibadah haji di Tanah Suci yang mengajarkan keteladanan keikhlasan dan kepedulian sosial.', 'libur-nasional', 'Libur Nasional: Hari Raya Iduladha 1447 Hijriah'),
    makeCalEvent('2026-cuti-iduladha', '2026-05-28', 'Cuti Kurban', 'Cuti Bersama Hari Raya Iduladha 1447 H', 'keagamaan', ['islam'], 'Islam', 'Cuti bersama resmi SKB 3 Menteri mengiringi perayaan Hari Raya Iduladha 1447 H.', 'cuti-bersama', 'Cuti Bersama: Hari Raya Iduladha 1447 Hijriah'),
    makeCalEvent('2026-waisak', '2026-05-31', 'Waisak 2570', 'Hari Raya Tri Suci Waisak 2570 BE', 'keagamaan', ['buddha'], 'Buddha', 'Memperingati tiga peristiwa agung Buddha Gotama: kelahiran Pangeran Siddharta, pencapaian penerangan sempurna, dan mangkatnya (Parinibbana).', 'libur-nasional', 'Libur Nasional: Hari Raya Waisak 2570 BE'),

    // Juni 2026
    makeCalEvent('2026-pancasila', '2026-06-01', 'Pancasila', 'Hari Lahir Pancasila', 'umum', ['nasional'], 'Hari Besar Umum', 'Memperingati pidato dasar negara 1 Juni 1945 yang merumuskan Pancasila sebagai titik temu keberagaman suku, budaya, dan agama Indonesia.', 'libur-nasional', 'Libur Nasional: Hari Lahir Pancasila'),
    makeCalEvent('2026-tahun-baru-islam', '2026-06-16', '1 Muharam', 'Tahun Baru Islam 1448 H (1 Muharam)', 'keagamaan', ['islam'], 'Islam', 'Menandai pergantian tahun kalender Hijriah yang terinspirasi dari peristiwa hijrah Nabi Muhammad SAW menuju Madinah.', 'libur-nasional', 'Libur Nasional: Tahun Baru Islam 1448 Hijriah'),
    makeCalEvent('2026-galungan', '2026-06-17', 'Galungan', 'Hari Raya Galungan', 'keagamaan', ['hindu'], 'Hindu', 'Hari kemenangan Dharma (kebenaran) melawan Adharma (kejahatan) yang dirayakan umat Hindu dengan memasang penjor dan sembahyang bersama.', 'peringatan'),
    makeCalEvent('2026-kuningan', '2026-06-27', 'Kuningan', 'Hari Raya Kuningan', 'keagamaan', ['hindu'], 'Hindu', 'Rangkaian penutup perayaan Galungan sepuluh hari setelahnya untuk memohon keselamatan, perlindungan, dan berkah kepada Hyang Widhi.', 'peringatan'),

    // Juli 2026
    makeCalEvent('2026-asadha', '2026-07-29', 'Asadha Puja', 'Hari Suci Asadha Puja 2570 BE', 'keagamaan', ['buddha'], 'Buddha', 'Mengenang khotbah pertama Sang Buddha (Dhammacakkappavattana Sutta) tentang Empat Kebenaran Mulia dan Jalan Tengah kepada lima pertapa.', 'peringatan'),

    // Agustus 2026
    makeCalEvent('2026-hut-ri', '2026-08-17', 'HUT RI 81', 'Proklamasi Kemerdekaan RI ke-81', 'umum', ['nasional'], 'Hari Besar Umum', 'Peringatan Proklamasi Kemerdekaan Indonesia 17 Agustus 1945 melalui upacara bendera, doa syukur lintas iman, dan kegiatan masyarakat.', 'libur-nasional', 'Libur Nasional: Proklamasi Kemerdekaan Republik Indonesia'),
    makeCalEvent('2026-maulid', '2026-08-25', 'Maulid Nabi', 'Maulid Nabi Muhammad SAW (1448 H)', 'keagamaan', ['islam'], 'Islam', 'Memperingati hari kelahiran Nabi Muhammad SAW 12 Rabiulawal sebagai teladan akhlak mulia, kasih sayang, dan rahmat bagi semesta alam.', 'libur-nasional', 'Libur Nasional: Maulid Nabi Muhammad SAW'),

    // September 2026
    makeCalEvent('2026-saraswati', '2026-09-19', 'Saraswati', 'Hari Suci Saraswati', 'keagamaan', ['hindu'], 'Hindu', 'Hari turunnya ilmu pengetahuan suci bagi umat Hindu untuk menghormati pustaka, buku pelajaran, serta memohon kebijaksanaan budi.', 'peringatan'),

    // Oktober 2026
    makeCalEvent('2026-kesaktian', '2026-10-01', 'Kesaktian', 'Hari Kesaktian Pancasila', 'umum', ['nasional'], 'Hari Besar Umum', 'Peringatan nasional untuk mengenang keteguhan bangsa menjaga keutuhan ideologi Pancasila dan persatuan Indonesia.', 'peringatan'),
    makeCalEvent('2026-kongzi', '2026-10-07', 'Lahir Kongzi', 'Hari Lahir Nabi Kongzi (Zhisheng Dan)', 'keagamaan', ['khonghucu'], 'Khonghucu', 'Peringatan hari kelahiran Nabi Kongzi (27 bulan 8 Imlek) sebagai guru agung kebajikan yang mengajarkan Cinta Kasih (Ren) dan Kesusilaan (Li).', 'peringatan'),
    makeCalEvent('2026-santri', '2026-10-22', 'Hari Santri', 'Hari Santri Nasional', 'keagamaan', ['islam'], 'Islam', 'Mengenang Resolusi Jihad 22 Oktober 1945 dan kontribusi besar kalangan pesantren serta santri dalam mempertahankan kemerdekaan dan membangun bangsa.', 'peringatan'),
    makeCalEvent('2026-kathina', '2026-10-25', 'Kathina', 'Hari Raya Kathina Puja', 'keagamaan', ['buddha'], 'Buddha', 'Masa berdana umat Buddha kepada anggota Sangha seusai masa Vassa sebagai wujud bakti, syukur, dan dukungan terhadap pelestarian Dhamma.', 'peringatan'),
    makeCalEvent('2026-sumpah-pemuda', '2026-10-28', 'Sumpah Pmd', 'Hari Sumpah Pemuda', 'umum', ['nasional'], 'Hari Besar Umum', 'Mengenang ikrar pemuda Indonesia 28 Oktober 1928 tentang satu tanah air, satu bangsa, dan menjunjung bahasa persatuan bahasa Indonesia.', 'peringatan'),

    // November 2026
    makeCalEvent('2026-pahlawan', '2026-11-10', 'Pahlawan', 'Hari Pahlawan Nasional', 'umum', ['nasional'], 'Hari Besar Umum', 'Mengenang pertempuran 10 November 1945 di Surabaya serta menghormati jasa para pahlawan bangsa dari berbagai latar belakang agama dan daerah.', 'peringatan'),
    makeCalEvent('2026-hari-guru', '2026-11-25', 'Hari Guru', 'Hari Guru Nasional', 'umum', ['nasional'], 'Hari Besar Umum', 'Apresiasi bagi seluruh guru, ustaz, pendidik madrasah, sekolah keagamaan lintas iman, dan tenaga kependidikan Indonesia.', 'peringatan'),

    // Desember 2026
    makeCalEvent('2026-rajab', '2026-12-11', '1 Rajab', 'Awal Bulan Rajab 1448 H', 'keagamaan', ['islam'], 'Islam', 'Memasuki bulan mulia Rajab dalam kalender Hijriah, momentum memperbanyak doa, ibadah sunnah, dan persiapan menyambut Ramadan.', 'peringatan'),
    makeCalEvent('2026-hari-ibu', '2026-12-22', 'Hari Ibu', 'Hari Ibu Nasional', 'umum', ['nasional'], 'Hari Besar Umum', 'Memperingati Kongres Perempuan Indonesia 1928 sekaligus menghormati peran ibu dan perempuan dalam keluarga serta pembangunan bangsa.', 'peringatan'),
    makeCalEvent('2026-cuti-natal', '2026-12-24', 'Cuti Natal', 'Cuti Bersama Natal (Kelahiran Yesus Kristus)', 'keagamaan', ['kristen', 'katolik'], 'Kristen & Katolik', 'Hari cuti bersama resmi pemerintah menjelang Hari Raya Natal sehingga keluarga dapat mempersiapkan ibadah Malam Natal bersama.', 'cuti-bersama', 'Cuti Bersama: Kelahiran Yesus Kristus (Natal)'),
    makeCalEvent('2026-natal', '2026-12-25', 'Hari Natal', 'Hari Raya Natal (Kelahiran Yesus Kristus)', 'keagamaan', ['kristen', 'katolik'], 'Kristen & Katolik', 'Perayaan kelahiran Yesus Kristus oleh umat Kristen dan Katolik di seluruh Indonesia dengan misa malam Natal, ibadah syukur, dan pesan damai.', 'libur-nasional', 'Libur Nasional: Kelahiran Yesus Kristus (Natal)')
  ],

  2027: [
    makeCalEvent('2027-thn-baru', '2027-01-01', 'Thn Baru', 'Tahun Baru 2027 Masehi', 'umum', ['nasional'], 'Hari Besar Umum', 'Hari libur nasional menandai pergantian tahun kalender Masehi 2027.', 'libur-nasional', 'Libur Nasional: Tahun Baru 2027 Masehi'),
    makeCalEvent('2027-isra-mikraj-1', '2027-01-05', 'Isra Mikraj', 'Isra Mikraj Nabi Muhammad SAW 1448 H', 'keagamaan', ['islam'], 'Islam', 'Peringatan perjalanan malam Nabi Muhammad SAW dan diterimanya perintah sholat lima waktu.', 'libur-nasional', 'Libur Nasional: Isra Mikraj Nabi Muhammad SAW 1448 H'),
    makeCalEvent('2027-cuti-imlek', '2027-02-05', 'Cuti Imlek', 'Cuti Bersama Tahun Baru Imlek 2578', 'keagamaan', ['khonghucu'], 'Khonghucu', 'Cuti bersama resmi menjelang Tahun Baru Imlek 2578 Kongzili.', 'cuti-bersama', 'Cuti Bersama: Tahun Baru Imlek 2578 Kongzili'),
    makeCalEvent('2027-imlek', '2027-02-06', 'Imlek 2578', 'Tahun Baru Imlek 2578 Kongzili', 'keagamaan', ['khonghucu'], 'Khonghucu', 'Perayaan tahun baru Kongzili umat Khonghucu dengan doa syukur kepada Tian.', 'libur-nasional', 'Libur Nasional: Tahun Baru Imlek 2578 Kongzili'),
    makeCalEvent('2027-ramadan', '2027-02-08', 'Ramadan', 'Awal Bulan Suci Ramadan 1448 H (Perkiraan)', 'keagamaan', ['islam'], 'Islam', 'Permulaan ibadah puasa Ramadan 1448 Hijriah menunggu sidang isbat resmi Kemenag RI.', 'peringatan'),
    makeCalEvent('2027-rabu-abu', '2027-02-10', 'Rabu Abu', 'Rabu Abu (Awal Masa Prapaskah)', 'keagamaan', ['katolik'], 'Katolik', 'Hari pembuka masa pertobatan 40 hari umat Katolik menuju Paskah.', 'peringatan'),
    makeCalEvent('2027-nyepi', '2027-03-08', 'Nyepi 1949', 'Hari Suci Nyepi (Tahun Baru Saka 1949)', 'keagamaan', ['hindu'], 'Hindu', 'Hari penyucian batin dan alam semesta melalui Catur Brata Penyepian.', 'libur-nasional', 'Libur Nasional: Hari Suci Nyepi Tahun Baru Saka 1949'),
    makeCalEvent('2027-cuti-fitri-1', '2027-03-09', 'Cuti Fitri', 'Cuti Bersama Idulfitri 1448 H (Hari 1)', 'keagamaan', ['islam'], 'Islam', 'Cuti bersama resmi sebelum Hari Raya Idulfitri 1448 Hijriah.', 'cuti-bersama', 'Cuti Bersama: Hari Raya Idulfitri 1448 Hijriah'),
    makeCalEvent('2027-idulfitri-1', '2027-03-10', 'Idulfitri H1', 'Hari Raya Idulfitri 1448 H (Hari Pertama)', 'keagamaan', ['islam'], 'Islam', 'Hari Raya Idulfitri 1448 H menandai kemenangan setelah puasa Ramadan.', 'libur-nasional', 'Libur Nasional: Hari Raya Idulfitri 1448 Hijriah'),
    makeCalEvent('2027-idulfitri-2', '2027-03-11', 'Idulfitri H2', 'Hari Raya Idulfitri 1448 H (Hari Kedua)', 'keagamaan', ['islam'], 'Islam', 'Hari kedua libur nasional Hari Raya Idulfitri 1448 Hijriah.', 'libur-nasional', 'Libur Nasional: Hari Raya Idulfitri 1448 Hijriah'),
    makeCalEvent('2027-cuti-fitri-2', '2027-03-12', 'Cuti Fitri', 'Cuti Bersama Idulfitri 1448 H (Hari 2)', 'keagamaan', ['islam'], 'Islam', 'Cuti bersama setelah Hari Raya Idulfitri 1448 Hijriah.', 'cuti-bersama', 'Cuti Bersama: Hari Raya Idulfitri 1448 Hijriah'),
    makeCalEvent('2027-cuti-fitri-3', '2027-03-15', 'Cuti Fitri', 'Cuti Bersama Idulfitri 1448 H (Hari 3)', 'keagamaan', ['islam'], 'Islam', 'Penutup rangkaian cuti bersama Hari Raya Idulfitri 1448 Hijriah.', 'cuti-bersama', 'Cuti Bersama: Hari Raya Idulfitri 1448 Hijriah'),
    makeCalEvent('2027-cuti-jumat-agung', '2027-03-25', 'Cuti Trihari', 'Cuti Bersama Wafat Yesus Kristus', 'keagamaan', ['kristen', 'katolik'], 'Kristen & Katolik', 'Cuti bersama pemerintah sehari sebelum peringatan Wafat Yesus Kristus.', 'cuti-bersama', 'Cuti Bersama: Wafat Yesus Kristus'),
    makeCalEvent('2027-wafat-yesus', '2027-03-26', 'Jumat Agung', 'Wafat Yesus Kristus (Jumat Agung)', 'keagamaan', ['kristen', 'katolik'], 'Kristen & Katolik', 'Peringatan pengorbanan dan wafat Yesus Kristus di kayu salib.', 'libur-nasional', 'Libur Nasional: Wafat Yesus Kristus'),
    makeCalEvent('2027-paskah', '2027-03-28', 'Paskah', 'Kebangkitan Yesus Kristus (Paskah)', 'keagamaan', ['kristen', 'katolik'], 'Kristen & Katolik', 'Perayaan kebangkitan Yesus Kristus bagi umat Kristen dan Katolik.', 'libur-nasional', 'Libur Nasional: Kebangkitan Yesus Kristus (Paskah)'),
    makeCalEvent('2027-buruh', '2027-05-01', 'Hari Buruh', 'Hari Buruh Internasional', 'umum', ['nasional'], 'Hari Besar Umum', 'Penghargaan atas peran pekerja dan buruh di Indonesia.', 'libur-nasional', 'Libur Nasional: Hari Buruh Internasional'),
    makeCalEvent('2027-hardiknas', '2027-05-02', 'Hardiknas', 'Hari Pendidikan Nasional', 'umum', ['nasional'], 'Hari Besar Umum', 'Memperingati hari lahir Ki Hajar Dewantara dan penguatan pendidikan nasional.', 'peringatan'),
    makeCalEvent('2027-kenaikan', '2027-05-06', 'Kenaikan', 'Kenaikan Yesus Kristus', 'keagamaan', ['kristen', 'katolik'], 'Kristen & Katolik', 'Peringatan kenaikan Yesus Kristus ke surga empat puluh hari sesudah Paskah.', 'libur-nasional', 'Libur Nasional: Kenaikan Yesus Kristus'),
    makeCalEvent('2027-iduladha', '2027-05-17', 'Iduladha', 'Hari Raya Iduladha 1448 H', 'keagamaan', ['islam'], 'Islam', 'Hari raya kurban umat Islam yang bertepatan dengan ibadah wukuf dan penyembelihan hewan kurban.', 'libur-nasional', 'Libur Nasional: Hari Raya Iduladha 1448 Hijriah'),
    makeCalEvent('2027-cuti-iduladha', '2027-05-18', 'Cuti Kurban', 'Cuti Bersama Hari Raya Iduladha 1448 H', 'keagamaan', ['islam'], 'Islam', 'Cuti bersama resmi setelah Hari Raya Iduladha 1448 Hijriah.', 'cuti-bersama', 'Cuti Bersama: Hari Raya Iduladha 1448 Hijriah'),
    makeCalEvent('2027-cuti-waisak', '2027-05-19', 'Cuti Waisak', 'Cuti Bersama Hari Raya Waisak 2571 BE', 'keagamaan', ['buddha'], 'Buddha', 'Cuti bersama menjelang perayaan Tri Suci Waisak 2571 BE.', 'cuti-bersama', 'Cuti Bersama: Hari Raya Waisak 2571 BE'),
    makeCalEvent('2027-waisak', '2027-05-20', 'Waisak 2571', 'Hari Raya Waisak 2571 BE', 'keagamaan', ['buddha'], 'Buddha', 'Peringatan tiga peristiwa suci Buddha Gotama bagi seluruh umat Buddha.', 'libur-nasional', 'Libur Nasional: Hari Raya Waisak 2571 BE'),
    makeCalEvent('2027-harkitnas', '2027-05-20', 'Harkitnas', 'Hari Kebangkitan Nasional', 'umum', ['nasional'], 'Hari Besar Umum', 'Mengenang kebangkitan persatuan nasional 20 Mei 1908.', 'peringatan'),
    makeCalEvent('2027-pancasila', '2027-06-01', 'Pancasila', 'Hari Lahir Pancasila', 'umum', ['nasional'], 'Hari Besar Umum', 'Peringatan lahirnya Pancasila sebagai dasar dan pemersatu bangsa Indonesia.', 'libur-nasional', 'Libur Nasional: Hari Lahir Pancasila'),
    makeCalEvent('2027-1muharam', '2027-06-06', '1 Muharam', 'Tahun Baru Islam 1449 H (1 Muharam)', 'keagamaan', ['islam'], 'Islam', 'Tahun Baru kalender Hijriah 1449 H sebagai momentum hijrah spiritual.', 'libur-nasional', 'Libur Nasional: Tahun Baru Islam 1449 Hijriah'),
    makeCalEvent('2027-maulid', '2027-08-15', 'Maulid Nabi', 'Maulid Nabi Muhammad SAW 1449 H', 'keagamaan', ['islam'], 'Islam', 'Peringatan kelahiran Nabi Muhammad SAW 12 Rabiulawal 1449 H.', 'libur-nasional', 'Libur Nasional: Maulid Nabi Muhammad SAW'),
    makeCalEvent('2027-hut-ri', '2027-08-17', 'HUT RI 82', 'Proklamasi Kemerdekaan RI ke-82', 'umum', ['nasional'], 'Hari Besar Umum', 'Peringatan Hari Kemerdekaan Republik Indonesia 17 Agustus 1945.', 'libur-nasional', 'Libur Nasional: Proklamasi Kemerdekaan RI'),
    makeCalEvent('2027-kesaktian', '2027-10-01', 'Kesaktian', 'Hari Kesaktian Pancasila', 'umum', ['nasional'], 'Hari Besar Umum', 'Peringatan keteguhan bangsa menjaga keutuhan ideologi Pancasila.', 'peringatan'),
    makeCalEvent('2027-santri', '2027-10-22', 'Hari Santri', 'Hari Santri Nasional', 'keagamaan', ['islam'], 'Islam', 'Mengenang Resolusi Jihad 22 Oktober 1945 dan peran pesantren membangun bangsa.', 'peringatan'),
    makeCalEvent('2027-sumpah-pemuda', '2027-10-28', 'Sumpah Pmd', 'Hari Sumpah Pemuda', 'umum', ['nasional'], 'Hari Besar Umum', 'Mengenang ikrar persatuan pemuda Indonesia 28 Oktober 1928.', 'peringatan'),
    makeCalEvent('2027-pahlawan', '2027-11-10', 'Pahlawan', 'Hari Pahlawan Nasional', 'umum', ['nasional'], 'Hari Besar Umum', 'Menghormati jasa para pahlawan kemerdekaan Republik Indonesia.', 'peringatan'),
    makeCalEvent('2027-hari-guru', '2027-11-25', 'Hari Guru', 'Hari Guru Nasional', 'umum', ['nasional'], 'Hari Besar Umum', 'Apresiasi bagi seluruh pendidik dan tenaga kependidikan Indonesia.', 'peringatan'),
    makeCalEvent('2027-hari-ibu', '2027-12-22', 'Hari Ibu', 'Hari Ibu Nasional', 'umum', ['nasional'], 'Hari Besar Umum', 'Memperingati Kongres Perempuan Indonesia 1928 dan peran perempuan bangsa.', 'peringatan'),
    makeCalEvent('2027-cuti-natal', '2027-12-24', 'Cuti Natal', 'Cuti Bersama Kelahiran Yesus Kristus (Natal)', 'keagamaan', ['kristen', 'katolik'], 'Kristen & Katolik', 'Cuti bersama resmi pemerintah menjelang Hari Raya Natal 2027.', 'cuti-bersama', 'Cuti Bersama: Kelahiran Yesus Kristus (Natal)'),
    makeCalEvent('2027-natal', '2027-12-25', 'Hari Natal', 'Kelahiran Yesus Kristus (Natal)', 'keagamaan', ['kristen', 'katolik'], 'Kristen & Katolik', 'Perayaan kelahiran Yesus Kristus oleh umat Kristen dan Katolik.', 'libur-nasional', 'Libur Nasional: Kelahiran Yesus Kristus (Natal)'),
    makeCalEvent('2027-isra-mikraj-2', '2027-12-26', 'Isra Mikraj', 'Isra Mikraj Nabi Muhammad SAW 1449 H', 'keagamaan', ['islam'], 'Islam', 'Pada kalender Masehi 2027 terjadi dua kali Isra Mikraj karena pergeseran siklus 354 hari tahun Hijriah.', 'libur-nasional', 'Libur Nasional: Isra Mikraj Nabi Muhammad SAW 1449 H')
  ],

  2028: [
    makeCalEvent('2028-thn-baru', '2028-01-01', 'Thn Baru', 'Tahun Baru 2028 Masehi', 'umum', ['nasional'], 'Hari Besar Umum', 'Hari libur nasional menandai pergantian tahun kalender Masehi 2028.', 'libur-nasional', 'Libur Nasional: Tahun Baru 2028 Masehi'),
    makeCalEvent('2028-buruh', '2028-05-01', 'Hari Buruh', 'Hari Buruh Internasional', 'umum', ['nasional'], 'Hari Besar Umum', 'Penghargaan nasional bagi pekerja dan buruh di Indonesia.', 'libur-nasional', 'Libur Nasional: Hari Buruh Internasional'),
    makeCalEvent('2028-hardiknas', '2028-05-02', 'Hardiknas', 'Hari Pendidikan Nasional', 'umum', ['nasional'], 'Hari Besar Umum', 'Memperingati hari lahir Ki Hajar Dewantara dan penguatan pendidikan nasional.', 'peringatan'),
    makeCalEvent('2028-harkitnas', '2028-05-20', 'Harkitnas', 'Hari Kebangkitan Nasional', 'umum', ['nasional'], 'Hari Besar Umum', 'Mengenang berdirinya Boedi Oetomo tahun 1908.', 'peringatan'),
    makeCalEvent('2028-pancasila', '2028-06-01', 'Pancasila', 'Hari Lahir Pancasila', 'umum', ['nasional'], 'Hari Besar Umum', 'Peringatan lahirnya Pancasila sebagai dasar negara Republik Indonesia.', 'libur-nasional', 'Libur Nasional: Hari Lahir Pancasila'),
    makeCalEvent('2028-hut-ri', '2028-08-17', 'HUT RI 83', 'Proklamasi Kemerdekaan RI ke-83', 'umum', ['nasional'], 'Hari Besar Umum', 'Peringatan Proklamasi Kemerdekaan Republik Indonesia 17 Agustus 1945.', 'libur-nasional', 'Libur Nasional: Proklamasi Kemerdekaan RI'),
    makeCalEvent('2028-kesaktian', '2028-10-01', 'Kesaktian', 'Hari Kesaktian Pancasila', 'umum', ['nasional'], 'Hari Besar Umum', 'Peringatan nasional untuk menjaga keutuhan ideologi Pancasila.', 'peringatan'),
    makeCalEvent('2028-santri', '2028-10-22', 'Hari Santri', 'Hari Santri Nasional', 'keagamaan', ['islam'], 'Islam', 'Mengenang Resolusi Jihad 22 Oktober 1945 dan kontribusi pesantren bagi Indonesia.', 'peringatan'),
    makeCalEvent('2028-sumpah-pemuda', '2028-10-28', 'Sumpah Pmd', 'Hari Sumpah Pemuda', 'umum', ['nasional'], 'Hari Besar Umum', 'Mengenang ikrar persatuan pemuda Indonesia 28 Oktober 1928.', 'peringatan'),
    makeCalEvent('2028-pahlawan', '2028-11-10', 'Pahlawan', 'Hari Pahlawan Nasional', 'umum', ['nasional'], 'Hari Besar Umum', 'Menghormati jasa para pahlawan kemerdekaan Republik Indonesia.', 'peringatan'),
    makeCalEvent('2028-hari-guru', '2028-11-25', 'Hari Guru', 'Hari Guru Nasional', 'umum', ['nasional'], 'Hari Besar Umum', 'Apresiasi bagi seluruh pendidik dan tenaga kependidikan Indonesia.', 'peringatan'),
    makeCalEvent('2028-hari-ibu', '2028-12-22', 'Hari Ibu', 'Hari Ibu Nasional', 'umum', ['nasional'], 'Hari Besar Umum', 'Memperingati Kongres Perempuan Indonesia 1928 dan peran perempuan.', 'peringatan'),
    makeCalEvent('2028-natal', '2028-12-25', 'Hari Natal', 'Kelahiran Yesus Kristus (Natal)', 'keagamaan', ['kristen', 'katolik'], 'Kristen & Katolik', 'Perayaan kelahiran Yesus Kristus oleh umat Kristen dan Katolik di seluruh Indonesia.', 'libur-nasional', 'Libur Nasional: Kelahiran Yesus Kristus (Natal)')
  ]
};

export const CALENDAR_EVENTS_2026 = CALENDAR_EVENTS_BY_YEAR[2026];

export const SERVICE_UPDATES = [
  {
    id: 'news-jadwal-khgt',
    tag: 'Jadwal & Kiblat',
    date: '2 Desember 2026',
    author: 'Tim Layanan Digital Pusaka',
    title: 'Dua Pilihan Metode Jadwal Sholat & Kompas Kiblat Android/iOS',
    description: 'Masyarakat kini dapat memilih jadwal sholat standar Kemenag RI (Subuh 20°) atau Muhammadiyah KHGT (Subuh 18°), lengkap dengan kompas kiblat stabil di Android & iOS.',
    body: [
      'Pembaruan Pusaka menghadirkan fleksibilitas penuh bagi umat Islam di Indonesia untuk melihat jadwal sholat sesuai rujukan Kementerian Agama RI (Subuh 20 derajat, Isya 18 derajat) maupun Muhammadiyah / Kalender Hijriah Global Tunggal (Subuh 18 derajat).',
      'Selain itu, fitur Kompas Arah Kiblat kini membaca sensor magnetik absolut pada Android (deviceorientationabsolute) serta izin kompas Safari pada iOS secara terpisah agar penunjuk arah Ka’bah stabil tanpa loncatan sudut.',
      'Bagi pengguna desktop atau perangkat tanpa magnetometer, tersedia penggeser simulasi arah hadap agar tetap dapat memahami arah kiblat dari posisi tempat tinggalnya.'
    ]
  },
  {
    id: 'news-sehati-umkm',
    tag: 'UMKM Halal',
    date: '28 November 2026',
    author: 'BPJPH Kementerian Agama RI',
    title: 'Pendampingan Program SEHATI Sertifikasi Halal Gratis',
    description: 'Pelaku usaha mikro dan kecil dapat mempelajari syarat produk, menonton video resmi, dan menyimulasikan pengajuan sertifikat halal langsung dari portal ini.',
    body: [
      'Program SEHATI (Sertifikasi Halal Gratis) terus dibuka untuk membantu pelaku Usaha Mikro dan Kecil meningkatkan daya saing produk pangan dan minuman di pasar nasional maupun ekspor.',
      'Melalui portal Pusaka yang diperbarui, pelaku UMKM dapat langsung memeriksa contoh status produk halal di menu Layanan, menonton video sosialisasi resmi BPJPH lengkap dengan poin ringkasannya, serta mencoba simulasi alur pendaftaran self-declare.'
    ]
  },
  {
    id: 'news-aksesibilitas',
    tag: 'Aksesibilitas',
    date: '25 November 2026',
    author: 'Unit Pengalaman Pengguna Pusaka',
    title: 'Tampilan Lega, Pengaturan Huruf Ramah Lansia & Mode Gelap',
    description: 'Pengaturan tampilan kini tersedia langsung di portal: ubah ukuran teks menjadi Besar (Ramah Lansia), aktifkan Mode Gelap, atau kurangi animasi sesuai kenyamanan.',
    body: [
      'Salah satu fokus utama pembaruan UI/UX Pusaka adalah memastikan warga lanjut usia dan penyandang gangguan penglihatan ringan tetap nyaman membaca jadwal ibadah, doa, maupun persyaratan layanan.',
      'Melalui menu Pengaturan di bagian atas halaman, pengguna dapat mengaktifkan ukuran huruf Besar (Ramah Lansia), beralih ke Mode Gelap berkontras tinggi (teruji WCAG AA/AAA), dan menyimpan preferensi tersebut secara otomatis di browser.'
    ]
  }
];
