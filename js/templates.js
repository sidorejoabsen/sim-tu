/* ============================================================================
   TEMPLATES ENGINE v3.1 — 16 Template Naskah Dinas & SPJ BOK UPTD Puskesmas
   Mengacu: Permendagri 1/2023, Permendagri 83/2022, UU 17/2023, KMK 165/2023, ILP
   Lisensi Resmi: Arraihan Academy (SWK: 085279117325 / developwebapp11@gmail.com)
   ============================================================================ */

const DOC_CATALOG = [
  { id: 'SPT',             badge: 'SPT',  color: 'emerald', title: 'Surat Tugas (SPT)',      sub: 'BOK / Posyandu / Dinkes',      cat: 'tugas',      arsipCode: '800.1.11.1' },
  { id: 'SPPD',            badge: 'SPD',  color: 'teal',    title: 'SPPD + Visum',           sub: 'Lembar 1 & 2 Belakang',        cat: 'tugas',      arsipCode: '000.1.2' },
  { id: 'RINCIAN_SPPD',    badge: 'RBP',  color: 'emerald', title: 'Rincian Biaya SPPD',     sub: 'SPJ BOK + Rampung Otomatis',   cat: 'spj',        arsipCode: '900.1.15' },
  { id: 'KWITANSI',        badge: 'KWT',  color: 'amber',   title: 'Kwitansi SPJ BOK',       sub: 'Terbilang & TTD 3 Pihak',      cat: 'spj',        arsipCode: '900.1.15' },
  { id: 'LAPORAN_PD',      badge: 'LPD',  color: 'teal',    title: 'Laporan Perjalanan',     sub: 'SPJ BOK + Foto Dokumentasi',   cat: 'spj',        arsipCode: '000.1.2' },
  { id: 'SK',              badge: 'SK',   color: 'indigo',  title: 'SK Kepala PKM',          sub: 'Konsiderans & Lampiran Tim',   cat: 'akreditasi', arsipCode: '400.7.22' },
  { id: 'SOP',             badge: 'SOP',  color: 'amber',   title: 'SOP Akreditasi',         sub: 'Bagan Alir & Rekaman Historis',cat: 'akreditasi', arsipCode: '400.7.22' },
  { id: 'UNDANGAN',        badge: 'UND',  color: 'blue',    title: 'Surat Undangan',         sub: 'Lokmin / Linsek / Rapat',      cat: 'rapat',      arsipCode: '000.1.5' },
  { id: 'DAFTAR_HADIR',    badge: 'ABS',  color: 'cyan',    title: 'Daftar Hadir',           sub: 'Auto Pegawai + TTD Zig-Zag',   cat: 'rapat',      arsipCode: '000.1.5' },
  { id: 'NOTULEN',         badge: 'NTL',  color: 'violet',  title: 'Notulen & RTL',          sub: 'Hasil Rapat & Tindak Lanjut',  cat: 'rapat',      arsipCode: '000.1.5' },
  { id: 'SURAT_KELUAR',    badge: 'SRT',  color: 'sky',     title: 'Surat Dinas Umum',       sub: 'Permohonan / Pemberitahuan',   cat: 'umum',       arsipCode: '400.7.1' },
  { id: 'SURAT_PENGANTAR', badge: 'PNG',  color: 'slate',   title: 'Surat Pengantar',        sub: 'Tabel Berkas + Tanda Terima',  cat: 'umum',       arsipCode: '000.5.1' },
  { id: 'DISPOSISI',       badge: 'DSP',  color: 'orange',  title: 'Lembar Disposisi',       sub: 'Kendali Surat Masuk TU',       cat: 'umum',       arsipCode: '000.5.1' },
  { id: 'BAST',            badge: 'BA',   color: 'fuchsia', title: 'Berita Acara (BAST)',    sub: 'Serah Terima / Alkes / BMD',   cat: 'umum',       arsipCode: '000.2.3.2' },
  { id: 'SKMT',            badge: 'KET',  color: 'rose',    title: 'Surat Keterangan',       sub: 'SKMT / Aktif / Rekomendasi',   cat: 'sdm',        arsipCode: '800.1.11.1' },
  { id: 'CUTI',            badge: 'CTI',  color: 'lime',    title: 'Izin Cuti Pegawai',      sub: 'Tahunan / Sakit / Melahirkan', cat: 'sdm',        arsipCode: '800.1.11.4' }
];

const COLOR_MAP = {
  emerald: 'bg-emerald-600', teal: 'bg-teal-600', indigo: 'bg-indigo-600', amber: 'bg-amber-600',
  blue: 'bg-blue-600', cyan: 'bg-cyan-600', violet: 'bg-violet-600', sky: 'bg-sky-600',
  orange: 'bg-orange-600', rose: 'bg-rose-600', fuchsia: 'bg-fuchsia-600', lime: 'bg-lime-600',
  slate: 'bg-slate-700'
};

function todayIdString() {
  try {
    return new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
  } catch (e) { return '1 November 2026'; }
}

function toRomanMonth(m) {
  return ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'][(m - 1) % 12] || 'I';
}

function formatRupiah(num) {
  const n = Math.round(Number(num) || 0);
  return 'Rp ' + n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ',-';
}

function _terbilangCore(n) {
  n = Math.floor(Math.abs(n));
  const satuan = ['', 'Satu', 'Dua', 'Tiga', 'Empat', 'Lima', 'Enam', 'Tujuh', 'Delapan', 'Sembilan', 'Sepuluh', 'Sebelas'];
  if (n < 12) return satuan[n];
  if (n < 20) return _terbilangCore(n - 10) + ' Belas';
  if (n < 100) return _terbilangCore(Math.floor(n / 10)) + ' Puluh' + (n % 10 ? ' ' + _terbilangCore(n % 10) : '');
  if (n < 200) return 'Seratus' + (n - 100 ? ' ' + _terbilangCore(n - 100) : '');
  if (n < 1000) return _terbilangCore(Math.floor(n / 100)) + ' Ratus' + (n % 100 ? ' ' + _terbilangCore(n % 100) : '');
  if (n < 2000) return 'Seribu' + (n - 1000 ? ' ' + _terbilangCore(n - 1000) : '');
  if (n < 1000000) return _terbilangCore(Math.floor(n / 1000)) + ' Ribu' + (n % 1000 ? ' ' + _terbilangCore(n % 1000) : '');
  if (n < 1000000000) return _terbilangCore(Math.floor(n / 1000000)) + ' Juta' + (n % 1000000 ? ' ' + _terbilangCore(n % 1000000) : '');
  if (n < 1000000000000) return _terbilangCore(Math.floor(n / 1000000000)) + ' Miliar' + (n % 1000000000 ? ' ' + _terbilangCore(n % 1000000000) : '');
  return String(n);
}

function terbilangRupiah(num) {
  const n = Math.round(Number(num) || 0);
  if (n <= 0) return 'Nol Rupiah';
  return _terbilangCore(n).replace(/\s+/g, ' ').trim() + ' Rupiah';
}

function parseRincianItems(text) {
  const lines = String(text || '').split('\n').map(l => l.trim()).filter(Boolean);
  let total = 0;
  const rows = lines.map((line, idx) => {
    const c = line.split('|').map(x => x.trim());
    const uraian = c[0] || '';
    const vol = parseFloat(String(c[1] || '1').replace(/[^0-9.,]/g, '').replace(',', '.')) || 1;
    const satuan = c[2] || 'OH';
    const harga = parseFloat(String(c[3] || '0').replace(/[^0-9]/g, '')) || 0;
    const ket = c[4] || '';
    const jumlah = Math.round(vol * harga);
    total += jumlah;
    return { no: idx + 1, uraian, vol, satuan, harga, jumlah, ket };
  });
  return { rows, total };
}

function generateAutoNumber(docType) {
  const meta = DOC_CATALOG.find(d => d.id === docType) || DOC_CATALOG[0];
  const now = new Date();
  const rom = toRomanMonth(now.getMonth() + 1);
  const yr = now.getFullYear();
  const seq = String((agendaList ? agendaList.length : 0) + 1).padStart(3, '0');
  const kode = (pkmConfig && pkmConfig.kode) || 'PKM';
  if (docType === 'SK') return `${meta.arsipCode}/${seq}/SK/${kode}/${rom}/${yr}`;
  if (docType === 'SOP') return `${meta.arsipCode}/SOP-${seq}/${kode}/${yr}`;
  if (docType === 'SPPD') return `${meta.arsipCode}/${seq}-SPD/${kode}/${rom}/${yr}`;
  if (docType === 'RINCIAN_SPPD') return `${meta.arsipCode}/${seq}/RBP-BOK/${kode}/${rom}/${yr}`;
  if (docType === 'KWITANSI') return `${seq}/KWT-BOK/${kode}/${rom}/${yr}`;
  if (docType === 'LAPORAN_PD') return `${meta.arsipCode}/${seq}/LPD/${kode}/${rom}/${yr}`;
  if (docType === 'SURAT_PENGANTAR') return `${meta.arsipCode}/${seq}/SP/${kode}/${rom}/${yr}`;
  if (docType === 'BAST') return `${meta.arsipCode}/${seq}/BA/${kode}/${rom}/${yr}`;
  return `${meta.arsipCode}/${seq}/${kode}/${rom}/${yr}`;
}

const defaultDocData = {
  SPT: {
    nomor: '800.1.11.1/145/PKM-MJ/XI/2026',
    dasar: '1. Dokumen Pelaksanaan Anggaran (DPA) Bantuan Operasional Kesehatan (BOK) Puskesmas Tahun Anggaran 2026;\n2. Rencana Pelaksanaan Kegiatan (RPK) Bulanan UPTD Puskesmas Bulan November 2026.',
    selectedPegawaiIds: ['p3', 'p5'],
    untuk: 'Melaksanakan Kegiatan Pendampingan Posyandu Integrasi Layanan Primer (ILP), Skrining Siklus Hidup, dan Kunjungan Rumah Balita Risiko Stunting.',
    lokasi: 'Desa Sukamaju dan Desa Mekarsari',
    tglMulai: '2 November 2026',
    lamaHari: '1 (Satu) Hari',
    bebanAnggaran: 'Dana BOK UPTD Puskesmas Tahun Anggaran 2026 (Kode Rekening: 5.1.02.04.01.0003)',
    tanggalSurat: todayIdString()
  },
  SPPD: {
    nomorSppd: '000.1.2/145-SPD/PKM-MJ/XI/2026',
    nomorSpt: '800.1.11.1/145/PKM-MJ/XI/2026',
    pegawaiId: 'p3',
    tingkatBiaya: 'Tingkat C (Perjalanan Dinas Dalam Daerah)',
    maksud: 'Melaksanakan Kegiatan Pendampingan Posyandu Integrasi Layanan Primer (ILP) dan Kunjungan Rumah Balita Stunting',
    alatAngkut: 'Kendaraan Dinas / Roda Dua',
    tempatBerangkat: 'UPTD Puskesmas Mekar Jaya',
    tempatTujuan: 'Desa Sukamaju',
    lamaHari: '1 (Satu) Hari',
    tglBerangkat: '2 November 2026',
    tglKembali: '2 November 2026',
    pengikut: '-',
    instansiAnggaran: 'Dinas Kesehatan / Dana BOK UPTD Puskesmas TA 2026',
    kodeRekening: '5.1.02.04.01.0003',
    tanggalSurat: todayIdString()
  },
  RINCIAN_SPPD: {
    nomor: '900.1.15/145/RBP-BOK/PKM-MJ/XI/2026',
    nomorSppd: '000.1.2/145-SPD/PKM-MJ/XI/2026',
    tglSppd: '1 November 2026',
    pegawaiId: 'p3',
    tujuanKegiatan: 'Pendampingan Posyandu Siklus Hidup (ILP) & Kunjungan Rumah Balita Stunting di Desa Sukamaju',
    sumberDana: 'Dana BOK Puskesmas TA 2026 — Kode Rekening: 5.1.02.04.01.0003',
    itemsText: 'Uang Transport Lokal Petugas Lapangan (Dalam Daerah) | 2 | OH | 75000 | Posyandu Melati 1 & 2\nUang Harian Perjalanan Dinas Dalam Daerah (> 8 Jam) | 1 | OH | 150000 | Sesuai SBM Daerah 2026',
    dibayarSemula: 300000,
    tanggalSurat: todayIdString()
  },
  KWITANSI: {
    tahunAnggaran: '2026',
    nomorBukti: '145/KWT-BOK/PKM-MJ/XI/2026',
    kodeRekening: '5.1.02.04.01.0003',
    kegiatan: 'Pelayanan Kesehatan Masyarakat — Bantuan Operasional Kesehatan (BOK) Puskesmas',
    sudahTerimaDari: 'Bendahara Pengeluaran Pembantu / BOK UPTD Puskesmas Mekar Jaya',
    jumlahUang: 300000,
    untukPembayaran: 'Belanja Perjalanan Dinas Dalam Daerah (Transport Lokal & Uang Harian) dalam rangka kegiatan Pendampingan Posyandu Integrasi Layanan Primer (ILP) di Desa Sukamaju sesuai SPT Nomor 800.1.11.1/145/PKM-MJ/XI/2026 tanggal 1 November 2026 (Rincian Terlampir).',
    penerimaNama: 'Bd. Ratna Dewi, S.Tr.Keb.',
    penerimaNip: '19881105 201403 2 001',
    penerimaJabatan: 'Bidan Ahli Muda (PJ Klaster 2)',
    pakaiMaterai: false,
    tanggalSurat: todayIdString()
  },
  LAPORAN_PD: {
    nomor: '000.1.2/145/LPD/PKM-MJ/XI/2026',
    nomorSpt: '800.1.11.1/145/PKM-MJ/XI/2026',
    nomorSppd: '000.1.2/145-SPD/PKM-MJ/XI/2026',
    judulKegiatan: 'PENDAMPINGAN POSYANDU SIKLUS HIDUP (ILP) DAN KUNJUNGAN RUMAH BALITA RISIKO STUNTING',
    selectedPegawaiIds: ['p3', 'p5'],
    hariTgl: 'Senin, 2 November 2026',
    waktu: '08.00 WIB s.d. 14.00 WIB',
    lokasi: 'Posyandu Melati 1 & 2, Desa Sukamaju',
    maksudTujuan: 'Memastikan pelaksanaan layanan 5 langkah Posyandu Integrasi Layanan Primer (ILP) berjalan sesuai standar Kemenkes, melakukan skrining seluruh siklus hidup (ibu hamil, balita, remaja, dewasa, lansia), serta kunjungan rumah balita dengan berat badan tidak naik (T).',
    hasilKegiatan: '1. Total sasaran hadir di Posyandu Melati 1 & 2 sebanyak 68 orang (42 balita, 9 ibu hamil, 17 usia produktif/lansia).\n2. Ditemukan 3 balita dengan status gizi kurang / BB tidak naik 2 bulan berturut-turut, telah dilakukan konseling PMT lokal berbahan pangan desa.\n3. Seluruh kader (10 orang) telah mendapat pendampingan pengisian buku bantu skrining siklus hidup dan pelaporan aplikasi ASIK.\n4. Kunjungan rumah dilakukan pada 2 rumah tangga sasaran dengan edukasi sanitasi dasar dan pemantauan minum TTD ibu hamil.',
    masalahSaran: 'Masalah: 2 balita belum datang ke posyandu karena orang tua bekerja ke ladang dan 1 alat ukur panjang badan perlu kalibrasi ulang.\nSaran / RTL: Dilakukan sweeping oleh bidan desa bersama kader pada H+2 serta pengajuan kalibrasi alat antropometri melalui Tim MFK Puskesmas.',
    photos: [],
    tanggalSurat: todayIdString()
  },
  SK: {
    nomor: '400.7.22/019/SK/PKM-MJ/XI/2026',
    tentang: 'PENETAPAN TIM PELAKSANA INTEGRASI PELAYANAN KESEHATAN PRIMER (ILP) DAN PENANGGUNG JAWAB KLASTER PADA UPTD PUSKESMAS',
    menimbang: 'a. bahwa dalam rangka meningkatkan akses dan mutu pelayanan kesehatan primer berdasarkan siklus hidup, perlu diselenggarakan Integrasi Pelayanan Kesehatan Primer (ILP) di Puskesmas;\nb. bahwa penyelenggaraan tata kelola Puskesmas berdasarkan Klaster membutuhkan penetapan struktur organisasi tim pelaksana dan uraian tugas yang jelas;\nc. bahwa berdasarkan pertimbangan sebagaimana dimaksud dalam huruf a dan huruf b, perlu menetapkan Keputusan Kepala UPTD Puskesmas;',
    mengingat: '1. Undang-Undang Nomor 17 Tahun 2023 tentang Kesehatan;\n2. Peraturan Pemerintah Nomor 28 Tahun 2024 tentang Peraturan Pelaksanaan UU Nomor 17 Tahun 2023 tentang Kesehatan;\n3. Peraturan Menteri Kesehatan Nomor 43 Tahun 2019 tentang Pusat Kesehatan Masyarakat;\n4. Peraturan Menteri Kesehatan Nomor 34 Tahun 2022 tentang Akreditasi Puskesmas;\n5. Keputusan Menteri Kesehatan Nomor HK.01.07/MENKES/165/2023 tentang Standar Akreditasi Puskesmas;\n6. Keputusan Menteri Kesehatan Nomor HK.01.07/MENKES/2015/2023 tentang Petunjuk Teknis Integrasi Pelayanan Kesehatan Primer;\n7. Peraturan Menteri Dalam Negeri Nomor 1 Tahun 2023 tentang Tata Naskah Dinas di Lingkungan Pemerintah Daerah;',
    kesatu: 'Menetapkan Tim Pelaksana Integrasi Pelayanan Kesehatan Primer (ILP) dan Penanggung Jawab Klaster (Klaster 1 Manajemen, Klaster 2 Ibu dan Anak, Klaster 3 Usia Dewasa dan Lansia, Klaster 4 Penanggulangan Penyakit Menular, serta Lintas Klaster) sebagaimana tercantum dalam Lampiran yang merupakan bagian tidak terpisahkan dari Keputusan ini.',
    kedua: 'Penanggung Jawab dan Anggota Klaster sebagaimana dimaksud dalam Diktum KESATU mempunyai tugas merencanakan, melaksanakan, memantau, dan mengevaluasi pelayanan kesehatan berbasis siklus hidup serta melaporkan hasilnya kepada Kepala Puskesmas.',
    ketiga: 'Segala biaya yang timbul sebagai akibat ditetapkannya Keputusan ini dibebankan pada Anggaran BLUD / BOK UPTD Puskesmas.',
    keempat: 'Keputusan ini mulai berlaku sejak tanggal ditetapkan dengan ketentuan apabila di kemudian hari terdapat kekeliruan dalam penetapan ini akan diadakan perbaikan sebagaimana mestinya.',
    tanggalSurat: todayIdString(),
    includeLampiran: true
  },
  SOP: {
    judul: 'PENGELOLAAN NASKAH DINAS, SURAT MASUK, DAN SURAT KELUAR TATA USAHA',
    nomorDok: '400.7.22/SOP-TU-001/PKM-MJ/2026',
    nomorRevisi: '01',
    tglTerbit: todayIdString(),
    halaman: '1/2',
    pengertian: 'Pengelolaan Naskah Dinas adalah rangkaian kegiatan ketatausahaan di Klaster 1 (Manajemen) yang meliputi penerimaan surat masuk, pencatatan buku agenda, pendisposisian, penyusunan konsep naskah dinas keluar (SK, SOP, SPT, SPPD, Undangan), penandatanganan, penomoran sesuai kode klasifikasi arsip, hingga penyimpanan arsip dinamis.',
    tujuan: 'Sebagai acuan penerapan langkah-langkah bagi petugas Tata Usaha dalam mengelola surat masuk dan surat keluar agar tertib administrasi, cepat, tepat, dan sesuai ketentuan Tata Naskah Dinas serta Standar Akreditasi Puskesmas.',
    kebijakan: 'Keputusan Kepala UPTD Puskesmas Nomor 400.7.22/002/SK/PKM-MJ/I/2026 tentang Pedoman Tata Naskah Dinas dan Pengelolaan Kearsipan.',
    referensi: '1. Permendagri Nomor 1 Tahun 2023 tentang Tata Naskah Dinas di Lingkungan Pemerintah Daerah;\n2. Permendagri Nomor 83 Tahun 2022 tentang Kode Klasifikasi Arsip;\n3. Keputusan Menteri Kesehatan Nomor HK.01.07/MENKES/165/2023 tentang Standar Akreditasi Puskesmas.',
    langkah: [
      'Petugas Tata Usaha menerima surat masuk atau permohonan pembuatan naskah dinas dari Penanggung Jawab Klaster.',
      'Petugas mencatat identitas surat pada Buku Agenda Digital SIM-TU dan melampirkan Lembar Disposisi untuk diajukan kepada Kasubbag Tata Usaha.',
      'Kasubbag Tata Usaha melakukan verifikasi kelengkapan administrasi dan meneruskan disposisi atau draf naskah dinas kepada Kepala Puskesmas.',
      'Kepala Puskesmas memberikan arahan disposisi atau menandatangani naskah dinas keluar.',
      'Petugas Tata Usaha memberikan nomor urut agenda, membubuhkan stempel dinas, mendistribusikan surat kepada tujuan, dan mengarsipkan salinan dokumen ke Google Drive.'
    ],
    showFlowchart: true,
    unitTerkait: 'Kepala Puskesmas, Kasubbag Tata Usaha (Klaster 1), Penanggung Jawab Klaster 2, 3, 4, dan Lintas Klaster.',
    dokumenTerkait: 'Buku Agenda Surat Masuk/Keluar, Lembar Disposisi, Buku Ekspedisi Surat, Register SK dan SOP.',
    rekamanHistoris: 'Penomoran Arsip | Penyesuaian kode klasifikasi Permendagri 83/2022 | ' + todayIdString()
  },
  UNDANGAN: {
    nomor: '000.1.5/218/PKM-MJ/XI/2026',
    sifat: 'Penting',
    lampiran: '1 (Satu) Berkas',
    perihal: 'Undangan Lokakarya Mini Bulanan & Evaluasi Capaian SPM Puskesmas',
    tanggalSurat: todayIdString(),
    kepada: 'Yth. 1. Penanggung Jawab Klaster 1, 2, 3, dan 4\n2. Koordinator Pelayanan Lintas Klaster\n3. Bidan Desa / Petugas Pustu se-Wilayah Kerja',
    tempatTujuan: 'Tempat',
    pembuka: 'Dalam rangka meningkatkan mutu pelayanan kesehatan serta melakukan pemantauan dan evaluasi capaian Standar Pelayanan Minimal (SPM) dan implementasi Integrasi Layanan Primer (ILP), bersama ini kami mengundang Bapak/Ibu/Saudara/i untuk hadir pada:',
    hariTgl: 'Senin, 2 November 2026',
    waktu: '08.30 WIB s.d. Selesai',
    tempatAcara: 'Aula Pertemuan UPTD Puskesmas',
    agendaAcara: 'Evaluasi Cakupan Program Klaster ILP, Realisasi BOK, dan Penyusunan RPK Bulanan',
    pakaian: 'Pakaian Dinas Harian (PDH) yang berlaku',
    penutup: 'Mengingat pentingnya acara tersebut, dimohon kehadiran Bapak/Ibu/Saudara/i tepat pada waktunya serta membawa laporan capaian indikator program masing-masing klaster. Demikian undangan ini disampaikan, atas perhatian dan kerjasamanya diucapkan terima kasih.',
    tembusan: '1. Kepala Dinas Kesehatan Kabupaten (sebagai laporan);\n2. Arsip Tata Usaha.'
  },
  DAFTAR_HADIR: {
    judulKegiatan: 'LOKAKARYA MINI BULANAN & EVALUASI CAPAIAN PROGRAM KLASTER ILP',
    nomor: '000.1.5/DH-012/PKM-MJ/XI/2026',
    hariTgl: 'Senin, 2 November 2026',
    waktu: '08.30 WIB s.d. Selesai',
    tempat: 'Aula Pertemuan UPTD Puskesmas',
    pimpinanRapat: 'Kepala UPTD Puskesmas',
    isiDariPegawai: true,
    jumlahBarisKosong: 10,
    kolomHp: true,
    tanggalSurat: todayIdString()
  },
  NOTULEN: {
    judulRapat: 'LOKAKARYA MINI BULANAN INTERNAL PUSKESMAS',
    nomor: '000.1.5/NTL-012/PKM-MJ/XI/2026',
    hariTgl: 'Senin, 2 November 2026',
    waktu: '08.30 WIB s.d. 11.30 WIB',
    tempat: 'Aula Pertemuan UPTD Puskesmas',
    pimpinanRapat: 'dr. H. Hendra Wijaya, M.K.M. (Kepala Puskesmas)',
    notulis: 'Siti Aminah, S.K.M., M.Kes. (Kasubbag Tata Usaha)',
    jumlahPeserta: '32 Orang (Hadir: 30, Izin/Tugas Luar: 2)',
    agenda: '1. Pembukaan & Arahan Kepala Puskesmas;\n2. Pemaparan Capaian SPM & Indikator Klaster 1–4;\n3. Evaluasi Realisasi Anggaran BOK & BLUD;\n4. Penyusunan Rencana Tindak Lanjut (RTL) Bulan Berikutnya.',
    pembahasan: '1. Kepala Puskesmas menekankan percepatan entri data Cek Kesehatan Gratis (CKG) dan kepatuhan standar akreditasi.\n2. Klaster 2 (Ibu & Anak) melaporkan capaian kunjungan K4 dan penimbangan balita mencapai 88%, perlu sweeping pada 2 desa.\n3. Klaster 4 (P2P) mengusulkan jadwal PE dan PSN serentak bersama kader jumantik pada minggu kedua.\n4. Bagian Tata Usaha mengingatkan ketertiban SPJ BOK maksimal tanggal 25 setiap bulan.',
    rtlRows: 'Sweeping balita tidak datang posyandu | PJ Klaster 2 & Bidan Desa | 10 November 2026 | Terlaksana 100%\nVerifikasi kelengkapan SPJ BOK & SPT | Bendahara BOK & TU | 25 November 2026 | SPJ Lengkap\nPelaksanaan PSN 3M Plus & PE DBD | PJ Klaster 4 & Sanitarian | 14 November 2026 | ABJ > 95%',
    tanggalSurat: todayIdString()
  },
  SURAT_KELUAR: {
    nomor: '400.7.1/230/PKM-MJ/XI/2026',
    sifat: 'Biasa',
    lampiran: '1 (Satu) Berkas',
    perihal: 'Usulan Permintaan Logistik Obat, BMHP, dan Reagen Laboratorium',
    tanggalSurat: todayIdString(),
    kepada: 'Yth. Kepala Dinas Kesehatan Kabupaten\ncq. Kepala Instalasi Farmasi Kabupaten (IFK)',
    tempatTujuan: 'Tempat',
    isiSurat: 'Dengan hormat,\n\nSehubungan dengan meningkatnya kunjungan pelayanan rawat jalan, skrining Cek Kesehatan Gratis (CKG), serta pelaksanaan kegiatan Posyandu Siklus Hidup (ILP) di wilayah kerja kami, bersama ini kami sampaikan Usulan Permintaan Tambahan Obat Esensial, Bahan Medis Habis Pakai (BMHP), dan Reagen Laboratorium untuk kebutuhan triwulan berjalan.\n\nSebagai bahan pertimbangan, bersama surat ini kami lampirkan Laporan Pemakaian dan Lembar Permintaan Obat (LPLPO) bulan terakhir yang telah diverifikasi oleh Apoteker Penanggung Jawab.\n\nDemikian permohonan ini kami sampaikan. Atas perhatian, dukungan, dan kerja sama yang baik, kami ucapkan terima kasih.',
    tembusan: '1. Sekretaris Dinas Kesehatan Kabupaten;\n2. Arsip Tata Usaha.'
  },
  SURAT_PENGANTAR: {
    nomor: '000.5.1/235/SP/PKM-MJ/XI/2026',
    kepada: 'Yth. Kepala Dinas Kesehatan Kabupaten\ncq. Subbagian Keuangan & Program',
    tempatTujuan: 'Tempat',
    berkasText: 'Laporan Realisasi SPJ Dana BOK Puskesmas Bulan Oktober 2026 | 1 (Satu) Bundel | Disampaikan dengan hormat untuk verifikasi\nLaporan Capaian SPM & Cek Kesehatan Gratis (CKG) Bulanan | 1 (Satu) Berkas | Sebagai bahan laporan dan evaluasi\nLaporan Pemakaian & Lembar Permintaan Obat (LPLPO) | 1 (Satu) Berkas | Untuk diteruskan ke Instalasi Farmasi (IFK)',
    catatan: 'Mohon tanda terima di bawah ini ditandatangani dan dikembalikan kepada petugas pengantar sebagai bukti arsip Tata Usaha.',
    tanggalSurat: todayIdString()
  },
  DISPOSISI: {
    nomorAgenda: 'SM-089/TU/XI/2026',
    tglTerima: todayIdString(),
    suratDari: 'Dinas Kesehatan Kabupaten — Bidang Pelayanan Kesehatan',
    nomorSurat: '400.7.22/1024/DINKES/XI/2026',
    tglSurat: todayIdString(),
    sifat: 'Segera',
    perihal: 'Pemberitahuan Jadwal Monitoring & Evaluasi Implementasi ILP serta Validasi Data ASPAK Triwulan IV',
    diteruskanKe: ['Kasubbag Tata Usaha (Klaster 1)', 'PJ Klaster 2 (Ibu & Anak)', 'PJ Klaster 3 (Dewasa & Lansia)'],
    instruksi: ['Tanggapan dan Saran', 'Proses Lebih Lanjut', 'Koordinasikan / Konfirmasikan'],
    catatan: 'Mohon segera disiapkan berkas profil ILP, capaian SPM, serta pemutakhiran data ASPAK paling lambat H-2 sebelum tim Dinkes berkunjung. Laporkan progresnya kepada saya.',
    tanggalSurat: todayIdString()
  },
  SKMT: {
    jenisSub: 'SURAT KETERANGAN MELAKSANAKAN TUGAS (SKMT)',
    nomor: '800.1.11.1/224/PKM-MJ/XI/2026',
    pegawaiId: 'p4',
    isiKeterangan: 'Telah nyata dan aktif melaksanakan tugas sebagai Perawat Ahli Pertama / Penanggung Jawab Klaster 3 (Usia Dewasa dan Lansia) pada UPTD Puskesmas terhitung mulai tanggal 02 Januari 2020 sampai dengan saat ini dengan predikat kinerja BAIK serta mematuhi seluruh ketentuan disiplin Aparatur Sipil Negara.',
    keperluan: 'Kelengkapan Administrasi Usulan Kenaikan Pangkat / Pengajuan Insentif Tenaga Kesehatan dan Verifikasi Kepegawaian Dinas Kesehatan',
    tanggalSurat: todayIdString()
  },
  BAST: {
    judul: 'BERITA ACARA SERAH TERIMA BARANG MILIK DAERAH (BAST)',
    nomor: '000.2.3.2/015/BAST/PKM-MJ/XI/2026',
    hariTglText: 'hari ini Senin tanggal Dua bulan November tahun Dua Ribu Dua Puluh Enam',
    pihak1Nama: 'Siti Aminah, S.K.M., M.Kes.',
    pihak1Nip: '19830921 200902 2 003',
    pihak1Jabatan: 'Pengurus Barang / Kasubbag Tata Usaha UPTD Puskesmas',
    pihak2Nama: 'Bd. Ratna Dewi, S.Tr.Keb.',
    pihak2Nip: '19881105 201403 2 001',
    pihak2Jabatan: 'Penanggung Jawab Klaster 2 (Ibu dan Anak)',
    uraian: 'PIHAK KESATU menyerahkan kepada PIHAK KEDUA, dan PIHAK KEDUA menyatakan telah menerima barang inventaris / alat kesehatan penunjang pelayanan dalam keadaan baik dan lengkap dengan rincian sebagai berikut:',
    itemsText: 'Antropometri Kit Standar Kemenkes | 2 Set | Baik & Terkalibrasi | Ruang KIA / Posyandu\nDoppler Janin Digital | 1 Unit | Baik & Lengkap | Ruang KIA\nTensimeter Digital Dewasa | 2 Unit | Baik | Ruang Pemeriksaan Klaster 2',
    penutup: 'Demikian Berita Acara Serah Terima ini dibuat dalam rangkap 2 (dua) untuk dipergunakan sebagaimana mestinya dan menjadi dasar pencatatan inventaris ruangan serta pemutakhiran data ASPAK.',
    tanggalSurat: todayIdString()
  },
  CUTI: {
    nomor: '800.1.11.4/032/PKM-MJ/XI/2026',
    pegawaiId: 'p3',
    jenisCuti: 'Cuti Tahunan',
    alasan: 'Keperluan keluarga / menghadiri acara pernikahan keluarga inti di luar kota',
    lamaCuti: '3 (Tiga) Hari Kerja',
    tglMulai: '10 November 2026',
    tglSelesai: '12 November 2026',
    alamatCuti: 'Jl. Merdeka No. 18, Bandar Lampung (HP: 081355556666)',
    sisaCutiN: '9 Hari',
    catatanKatu: 'Disetujui, tugas pelayanan sementara dilimpahkan kepada Bidan pelaksana piket.',
    keputusanKapus: 'DISETUJUI',
    tanggalSurat: todayIdString()
  }
};

const scenarioPresets = {
  SPT: [
    { label: 'SPT Posyandu Siklus Hidup (ILP) & Stunting (BOK)', data: { untuk: 'Melaksanakan Kegiatan Pendampingan Posyandu Integrasi Layanan Primer (ILP), Skrining Siklus Hidup, dan Kunjungan Rumah Balita Risiko Stunting.', lokasi: 'Desa Sukamaju dan Desa Mekarsari', bebanAnggaran: 'Dana BOK UPTD Puskesmas TA 2026 (5.1.02.04.01.0003)' } },
    { label: 'SPT Penyelidikan Epidemiologi (PE) & Fogging DBD', data: { untuk: 'Melaksanakan Penyelidikan Epidemiologi (PE) Kasus Demam Berdarah Dengue (DBD), Pemeriksaan Jentik Berkala, dan Penyuluhan PSN 3M Plus.', lokasi: 'RW 04 Desa Harapan Baru', bebanAnggaran: 'Dana BOK Deteksi Dini & Respon KLB TA 2026' } },
    { label: 'SPT Konsultasi & Rekonsiliasi ke Dinas Kesehatan', data: { untuk: 'Melaksanakan Konsultasi Kepegawaian (SI-SDMK), Rekonsiliasi Laporan Keuangan BOK/BLUD, dan Verifikasi Data ASPAK.', lokasi: 'Kantor Dinas Kesehatan Kabupaten', bebanAnggaran: 'Anggaran Operasional BLUD / JKN Kapitasi' } }
  ],
  SPPD: [
    { label: 'SPPD Dalam Daerah — Kegiatan Lapangan Desa (BOK)', data: { maksud: 'Melaksanakan Pendampingan Posyandu Siklus Hidup (ILP) dan Kunjungan Rumah Balita Stunting', tempatTujuan: 'Desa Sukamaju', tingkatBiaya: 'Tingkat C (Perjalanan Dinas Dalam Daerah)' } },
    { label: 'SPPD ke Dinas Kesehatan Kabupaten', data: { maksud: 'Menghadiri Rapat Koordinasi Ketatausahaan, Kepegawaian, dan Rekonsiliasi SPJ BOK', tempatTujuan: 'Dinas Kesehatan Kabupaten', tingkatBiaya: 'Tingkat C (Perjalanan Dinas Dalam Daerah)' } }
  ],
  RINCIAN_SPPD: [
    { label: 'Rincian Transport Lokal + Uang Harian BOK (Dalam Daerah)', data: { tujuanKegiatan: 'Pendampingan Posyandu Siklus Hidup (ILP) di Desa Sukamaju', itemsText: 'Uang Transport Lokal Petugas Lapangan (Dalam Daerah) | 2 | OH | 75000 | Posyandu Melati 1 & 2\nUang Harian Perjalanan Dinas Dalam Daerah (> 8 Jam) | 1 | OH | 150000 | Sesuai SBM 2026', dibayarSemula: 300000 } },
    { label: 'Rincian Biaya Perjalanan Dinas ke Dinas Kesehatan / Provinsi', data: { tujuanKegiatan: 'Rapat Koordinasi Akreditasi & Rekonsiliasi Keuangan di Dinas Kesehatan', itemsText: 'Uang Harian Perjalanan Dinas | 2 | OH | 170000 | 2 Hari Kegiatan\nBiaya Transportasi / BBM Kendaraan | 1 | PP | 200000 | Bukti Struk Terlampir\nBiaya Penginapan (At Cost / 30%) | 1 | Malam | 350000 | Sesuai SBM', dibayarSemula: 890000 } }
  ],
  KWITANSI: [
    { label: 'Kwitansi Transport Lokal & Uang Harian BOK', data: { kodeRekening: '5.1.02.04.01.0003', jumlahUang: 300000, untukPembayaran: 'Belanja Perjalanan Dinas Dalam Daerah (Transport Lokal & Uang Harian) kegiatan Pendampingan Posyandu ILP sesuai SPT & SPPD terlampir.', pakaiMaterai: false } },
    { label: 'Kwitansi Belanja Makanan & Minuman Rapat Lokmin (BLUD/BOK)', data: { kodeRekening: '5.1.02.01.01.0052', jumlahUang: 1250000, untukPembayaran: 'Belanja Makanan dan Minuman Rapat Lokakarya Mini Bulanan / Lintas Sektor UPTD Puskesmas sebanyak 50 Kotak @ Rp 25.000,- sesuai Nota & Daftar Hadir terlampir.', pakaiMaterai: true } },
    { label: 'Kwitansi Belanja ATK & Penggandaan Dokumen Akreditasi', data: { kodeRekening: '5.1.02.01.01.0024', jumlahUang: 850000, untukPembayaran: 'Belanja Alat Tulis Kantor (ATK), Kertas HVS A4/F4, dan Penggandaan Dokumen SK/SOP Akreditasi Puskesmas sesuai Faktur terlampir.', pakaiMaterai: true } }
  ],
  LAPORAN_PD: [
    { label: 'Laporan Pendampingan Posyandu ILP & Kunjungan Stunting', data: { judulKegiatan: 'PENDAMPINGAN POSYANDU SIKLUS HIDUP (ILP) DAN KUNJUNGAN RUMAH BALITA STUNTING', lokasi: 'Posyandu Melati 1 & 2, Desa Sukamaju' } },
    { label: 'Laporan Penyelidikan Epidemiologi (PE) Kasus DBD / Malaria', data: { judulKegiatan: 'PENYELIDIKAN EPIDEMIOLOGI (PE) KASUS SUSPEK DBD DAN PEMERIKSAAN JENTIK BERKALA', lokasi: 'Dusun II RW 04 Desa Harapan Baru', maksudTujuan: 'Melakukan verifikasi kasus suspek DBD, pelacakan penderita demam radius 100 meter, pemeriksaan Angka Bebas Jentik (ABJ), dan edukasi PSN 3M Plus.', hasilKegiatan: '1. Telah diperiksa 20 rumah di sekitar rumah penderita (radius 100 m).\n2. Ditemukan jentik Aedes aegypti di 3 rumah (ABJ = 85%), langsung dilakukan larvasidasi (abate) dan pengurasan penampungan air.\n3. Ditemukan 1 kontak serumah mengalami demam hari ke-2, dirujuk untuk pemeriksaan RDT NS1 di Puskesmas.' } }
  ],
  SK: [
    { label: 'SK Tim Pelaksana Integrasi Layanan Primer (ILP)', data: { tentang: 'PENETAPAN TIM PELAKSANA INTEGRASI PELAYANAN KESEHATAN PRIMER (ILP) DAN PENANGGUNG JAWAB KLASTER' } },
    { label: 'SK Tim Mutu, Keselamatan Pasien, PPI & Audit Internal', data: { tentang: 'PENETAPAN TIM MANAJEMEN MUTU, KESELAMATAN PASIEN, PPI, DAN AUDIT INTERNAL PUSKESMAS' } },
    { label: 'SK Pengelola Pengadaan Barang/Jasa & Tim MFK', data: { tentang: 'PENETAPAN PENGELOLA PENGADAAN BARANG/JASA DAN TIM MANAJEMEN FASILITAS KESELAMATAN (MFK)' } }
  ],
  SOP: [
    { label: 'SOP Pengelolaan Naskah Dinas & Kearsipan TU', data: { judul: 'PENGELOLAAN NASKAH DINAS, SURAT MASUK, DAN SURAT KELUAR TATA USAHA' } },
    { label: 'SOP Pemeliharaan & Kalibrasi Alat Kesehatan (ASPAK)', data: { judul: 'PEMELIHARAAN SARANA PRASARANA DAN KALIBRASI ALAT KESEHATAN (ASPAK)', pengertian: 'Pemeliharaan dan kalibrasi alat kesehatan adalah kegiatan terencana oleh pengurus barang/tim MFK untuk memastikan seluruh alat medis berfungsi akurat, aman, dan terdata pada ASPAK Kemenkes.' } },
    { label: 'SOP Pelayanan Pendaftaran & Rekam Medis Elektronik', data: { judul: 'PELAYANAN PENDAFTARAN PASIEN DAN PENGELOLAAN REKAM MEDIS ELEKTRONIK (RME)' } }
  ],
  UNDANGAN: [
    { label: 'Undangan Lokakarya Mini Bulanan Internal', data: { perihal: 'Undangan Lokakarya Mini Bulanan & Evaluasi Capaian SPM Puskesmas', agendaAcara: 'Evaluasi Cakupan Program Klaster ILP, Realisasi BOK, dan Penyusunan RPK Bulanan' } },
    { label: 'Undangan Lokakarya Mini Tribulanan Lintas Sektor', data: { perihal: 'Undangan Lokakarya Mini Tribulanan Lintas Sektor Kecamatan', kepada: 'Yth. 1. Camat\n2. Kapolsek & Danramil\n3. Kepala Desa / Lurah se-Wilayah Kerja\n4. Ketua TP-PKK Kecamatan', agendaAcara: 'Penggalangan Komitmen Lintas Sektor dalam Percepatan Penurunan Stunting dan Posyandu ILP' } }
  ],
  DAFTAR_HADIR: [
    { label: 'Daftar Hadir Lokmin Bulanan (Auto-Isi Pegawai)', data: { judulKegiatan: 'LOKAKARYA MINI BULANAN INTERNAL PUSKESMAS', isiDariPegawai: true, jumlahBarisKosong: 8 } },
    { label: 'Daftar Hadir Lokmin Linsek (20 Baris Kosong)', data: { judulKegiatan: 'LOKAKARYA MINI TRIBULANAN LINTAS SEKTOR KECAMATAN', isiDariPegawai: false, jumlahBarisKosong: 20 } },
    { label: 'Daftar Hadir Kegiatan Posyandu / Penyuluhan', data: { judulKegiatan: 'KEGIATAN POSYANDU SIKLUS HIDUP (ILP) & PENYULUHAN KESEHATAN', isiDariPegawai: false, jumlahBarisKosong: 15 } }
  ],
  NOTULEN: [
    { label: 'Notulen Lokakarya Mini Bulanan + Tabel RTL', data: { judulRapat: 'LOKAKARYA MINI BULANAN INTERNAL PUSKESMAS' } },
    { label: 'Notulen Rapat Tinjauan Manajemen (RTM) Akreditasi', data: { judulRapat: 'RAPAT TINJAUAN MANAJEMEN (RTM) & EVALUASI MUTU PUSKESMAS', agenda: '1. Pembahasan Hasil Audit Internal;\n2. Capaian Indikator Nasional Mutu (INM) & IMPP;\n3. Survei Kepuasan Masyarakat (SKM) & Penanganan Keluhan;\n4. Rencana Tindak Lanjut Perbaikan Mutu.' } }
  ],
  SURAT_KELUAR: [
    { label: 'Surat Usulan Permintaan Obat / BMHP ke IFK', data: { perihal: 'Usulan Permintaan Logistik Obat, BMHP, dan Reagen Laboratorium' } },
    { label: 'Surat Pemberitahuan Jadwal Imunisasi / CKG ke Desa', data: { perihal: 'Pemberitahuan Jadwal Pelaksanaan Cek Kesehatan Gratis (CKG) & Imunisasi Rutin', kepada: 'Yth. Kepala Desa / Lurah se-Wilayah Kerja\nUPTD Puskesmas', isiSurat: 'Dengan hormat,\n\nDalam rangka menyukseskan program Cek Kesehatan Gratis (CKG) dan pelayanan Imunisasi Rutin Lengkap di seluruh desa wilayah kerja kami, bersama ini kami sampaikan jadwal kunjungan tim kesehatan Puskesmas sebagaimana terlampir.\n\nMohon bantuan Bapak/Ibu Kepala Desa beserta Kader Posyandu untuk menginformasikan dan memobilisasi masyarakat sasaran sesuai jadwal.\n\nDemikian disampaikan, atas perhatian dan kerja samanya diucapkan terima kasih.' } }
  ],
  SURAT_PENGANTAR: [
    { label: 'Pengantar Laporan Bulanan SPJ BOK, SPM & LPLPO ke Dinkes', data: { kepada: 'Yth. Kepala Dinas Kesehatan Kabupaten\ncq. Subbagian Keuangan & Program', berkasText: 'Laporan Realisasi SPJ Dana BOK Puskesmas Bulan Berjalan | 1 (Satu) Bundel | Disampaikan untuk verifikasi\nLaporan Capaian SPM & Cek Kesehatan Gratis (CKG) | 1 (Satu) Berkas | Sebagai bahan laporan dan evaluasi\nLaporan Pemakaian & Lembar Permintaan Obat (LPLPO) | 1 (Satu) Berkas | Diteruskan ke Instalasi Farmasi (IFK)' } },
    { label: 'Pengantar Usulan Kenaikan Pangkat / Berkala / SIP Pegawai', data: { kepada: 'Yth. Kepala Dinas Kesehatan Kabupaten\ncq. Subbagian Umum & Kepegawaian', berkasText: 'Berkas Usulan Kenaikan Gaji Berkala (KGB) ASN Puskesmas | 2 (Dua) Berkas | Mohon diproses sesuai ketentuan\nUsulan Penerbitan Rekomendasi SIP Tenaga Kesehatan | 3 (Tiga) Berkas | Lengkap dengan STR aktif & SKMT' } }
  ],
  DISPOSISI: [
    { label: 'Disposisi Undangan / Monev Dinas Kesehatan', data: { sifat: 'Segera', perihal: 'Pemberitahuan Jadwal Monitoring & Evaluasi Implementasi ILP serta Validasi Data ASPAK' } },
    { label: 'Disposisi Laporan KLB / Surat Sangat Segera', data: { sifat: 'Sangat Segera', perihal: 'Tindak Lanjut Laporan Kasus Suspek DBD / Penyakit Potensi KLB di Wilayah Kerja', catatan: 'Tim Gerak Cepat (TGC) dan PJ Klaster 4 segera lakukan PE maksimal 1x24 jam dan laporkan hasilnya.' } }
  ],
  SKMT: [
    { label: 'Surat Keterangan Melaksanakan Tugas (SKMT)', data: { jenisSub: 'SURAT KETERANGAN MELAKSANAKAN TUGAS (SKMT)', keperluan: 'Kelengkapan Administrasi Usulan Kenaikan Pangkat / Pengajuan Insentif Nakes' } },
    { label: 'Surat Keterangan Aktif Bekerja (Pengurusan SIP/STR)', data: { jenisSub: 'SURAT KETERANGAN AKTIF BEKERJA', keperluan: 'Persyaratan Penerbitan / Perpanjangan Surat Izin Praktik (SIP) Tenaga Kesehatan' } }
  ],
  BAST: [
    { label: 'BAST Alat Kesehatan / Barang Milik Daerah (BMD)', data: { judul: 'BERITA ACARA SERAH TERIMA BARANG MILIK DAERAH (BAST)' } },
    { label: 'Berita Acara Pemusnahan Obat / BMHP Kedaluwarsa', data: { judul: 'BERITA ACARA PEMUSNAHAN OBAT DAN BMHP KEDALUWARSA', uraian: 'Telah dilaksanakan pemeriksaan dan pemusnahan obat/BMHP kedaluwarsa sesuai ketentuan kefarmasian dan pengelolaan limbah medis B3 dengan rincian sebagai berikut:', itemsText: 'Paracetamol 500mg Tab (Exp. 08/2026) | 3 Box | Kedaluwarsa | Diserahkan ke Pihak Ke-3 Limbah B3\nAmoxicillin Sirup (Exp. 09/2026) | 5 Botol | Kedaluwarsa | Diserahkan ke Pihak Ke-3 Limbah B3' } }
  ],
  CUTI: [
    { label: 'Permohonan & Izin Cuti Tahunan ASN/PPPK', data: { jenisCuti: 'Cuti Tahunan', lamaCuti: '3 (Tiga) Hari Kerja' } },
    { label: 'Permohonan & Izin Cuti Melahirkan', data: { jenisCuti: 'Cuti Melahirkan', alasan: 'Persiapan persalinan dan pemulihan pasca melahirkan (melampirkan surat keterangan dokter/bidan)', lamaCuti: '3 (Tiga) Bulan' } }
  ]
};

// ============================================================================
// KOMPONEN BERSAMA: KOP SURAT & BLOK TANDA TANGAN
// ============================================================================
function buildKopHeaderHtml() {
  const sz = pageSetup.logoSize || 64;
  const showKab = pageSetup.showLogoKab !== false;
  const showPkm = pageSetup.showLogoPkm !== false;
  const borderStyle = pageSetup.kopBorder === 'single'
    ? 'border-bottom: 2px solid #000;'
    : (pageSetup.kopBorder === 'thick-thin'
      ? 'border-bottom: 3.5px solid #000; box-shadow: 0 2px 0 #fff, 0 3.5px 0 #000;'
      : 'border-bottom: 4px double #000;');

  const leftCell = showKab
    ? `<td style="width:16%; text-align:center; vertical-align:middle; padding-bottom:6px;">${getLogoKabElement(sz)}</td>`
    : `<td style="width:4%;"></td>`;
  const rightCell = showPkm
    ? `<td style="width:16%; text-align:center; vertical-align:middle; padding-bottom:6px;">${getLogoPkmElement(sz)}</td>`
    : `<td style="width:4%;"></td>`;

  const baseFs = parseFloat(pageSetup.fontSize) || 11;
  return `
    <table style="width:100%; border-collapse:collapse; ${borderStyle} margin-bottom:16px;">
      <tr>
        ${leftCell}
        <td style="text-align:center; vertical-align:middle; line-height:1.22; padding-bottom:8px;">
          <div style="font-size:${(baseFs + 0.5).toFixed(1)}pt; font-weight:bold; letter-spacing:0.3px;">${escapeHtml(pkmConfig.pemda)}</div>
          <div style="font-size:${(baseFs + 0.5).toFixed(1)}pt; font-weight:bold; letter-spacing:0.3px;">${escapeHtml(pkmConfig.dinkes)}</div>
          <div style="font-size:${(baseFs + 2.5).toFixed(1)}pt; font-weight:bold; text-transform:uppercase; margin-top:1px;">${escapeHtml(pkmConfig.pkm)}</div>
          <div style="font-size:${Math.max(8, baseFs - 2.5).toFixed(1)}pt; font-weight:normal; margin-top:3px;">${escapeHtml(pkmConfig.alamat)}</div>
        </td>
        ${rightCell}
      </tr>
    </table>
  `;
}

function buildSignVisualHtml() {
  if (pageSetup.signatureMode === 'tte') {
    return `
      <div style="margin:6px auto; width:70px; height:70px; border:1.5px solid #000; padding:4px; display:flex; align-items:center; justify-content:center;">
        <svg viewBox="0 0 36 36" style="width:60px;height:60px;"><rect width="36" height="36" fill="#fff"/>
          <path fill="#000" d="M2 2h10v10H2zm2 2v6h6V4zm2 2h2v2H6zm18-4h10v10H24zm2 2v6h6V4zm2 2h2v2h-2zM2 24h10v10H2zm2 2v6h6v-6zm2 2h2v2H6zm9-24h2v4h-2zm4 2h3v2h-3zm-5 6h4v2h-4zm6 0h2v4h-2zm-14 4h4v2H4zm6 0h6v2h-6zm8 0h2v6h-2zm4 2h4v2h-4zm6 0h4v4h-4zm-24 4h2v2H6zm4 0h4v2h-4zm8 2h4v2h-4zm6 0h4v4h-4zm-10 4h4v4h-4zm6 2h2v6h-2zm4 2h6v2h-6zm-8 4h4v2h-4zm8 0h4v2h-4z"/>
        </svg>
      </div>
      <div style="font-size:7pt; font-style:italic; margin-bottom:2px;">Ditandatangani secara elektronik (BSrE)</div>
    `;
  }
  if (pageSetup.signatureMode === 'scan' && pkmConfig.ttdScan) {
    return `<div style="height:60px; display:flex; align-items:center; justify-content:center; margin:4px 0;"><img src="${escapeHtml(pkmConfig.ttdScan)}" alt="TTD" style="max-height:58px; max-width:165px; object-fit:contain;" /></div>`;
  }
  return `<div style="height:58px;"></div>`;
}

function buildSignatureBlockHtml(customDate) {
  const tgl = customDate || docData[currentDocType]?.tanggalSurat || docData[currentDocType]?.tglTerbit || todayIdString();
  const role = pageSetup.signatoryRole || 'kapus';
  let jabatanLines = `Kepala ${escapeHtml(pkmConfig.pkm)}`;
  let nama = pkmConfig.kapusNama;
  let nip = pkmConfig.kapusNip;

  if (role === 'plt') jabatanLines = `Plt. Kepala ${escapeHtml(pkmConfig.pkm)}`;
  else if (role === 'plh') jabatanLines = `Plh. Kepala ${escapeHtml(pkmConfig.pkm)}`;
  else if (role === 'an_katu') {
    jabatanLines = `a.n. Kepala ${escapeHtml(pkmConfig.pkm)}<br/>Kepala Subbagian Tata Usaha`;
    nama = pkmConfig.katuNama || pkmConfig.kapusNama;
    nip = pkmConfig.katuNip || pkmConfig.kapusNip;
  }

  return `
    <table style="width:100%; margin-top:22px; break-inside:avoid;">
      <tr>
        <td style="width:52%;"></td>
        <td style="width:48%; text-align:center; vertical-align:top;">
          <div>${escapeHtml(pkmConfig.kota)}, ${escapeHtml(tgl)}</div>
          <div>${jabatanLines}</div>
          ${buildSignVisualHtml()}
          <strong style="text-decoration:underline; display:block;">${escapeHtml(nama)}</strong>
          <div>NIP. ${escapeHtml(nip)}</div>
        </td>
      </tr>
    </table>
  `;
}

function buildSopFlowchartHtml(steps) {
  if (!Array.isArray(steps) || steps.length === 0) return '';
  let html = `<div style="display:flex; flex-direction:column; align-items:center; gap:3px; padding:8px 4px; font-size:8.5pt;">`;
  html += `<div style="border:1.5px solid #000; border-radius:999px; padding:3px 20px; font-weight:bold;">MULAI</div>`;
  html += `<div style="font-size:10pt; line-height:1;">↓</div>`;
  steps.forEach((stepText, idx) => {
    const shortText = stepText.length > 105 ? stepText.slice(0, 102) + '...' : stepText;
    html += `<div style="border:1.3px solid #000; padding:5px 8px; text-align:center; width:92%;"><strong>${idx + 1}.</strong> ${escapeHtml(shortText)}</div>`;
    html += `<div style="font-size:10pt; line-height:1;">↓</div>`;
  });
  html += `<div style="border:1.5px solid #000; border-radius:999px; padding:3px 20px; font-weight:bold;">SELESAI</div>`;
  html += `</div>`;
  return html;
}

// ============================================================================
// RENDERER UTAMA 16 TEMPLATE KE KERTAS PRATINJAU
// ============================================================================
function buildDocumentHtml(type) {
  const kop = buildKopHeaderHtml();
  const baseFs = parseFloat(pageSetup.fontSize) || 11;
  const bendNama = pkmConfig.bendaharaNama || pkmConfig.katuNama || 'Bendahara BOK';
  const bendNip = pkmConfig.bendaharaNip || pkmConfig.katuNip || '-';

  if (type === 'SPT') {
    const d = docData.SPT;
    const selectedPegs = pegawaiList.filter(p => (d.selectedPegawaiIds || []).includes(p.id));
    const rows = selectedPegs.length > 0 ? selectedPegs.map((p, i) => `
      <tr>
        <td style="border:1px solid #000; text-align:center; padding:5px; vertical-align:middle;">${i + 1}</td>
        <td style="border:1px solid #000; padding:5px 7px; vertical-align:middle;"><strong>${escapeHtml(p.nama)}</strong><br/>NIP. ${escapeHtml(p.nip)}</td>
        <td style="border:1px solid #000; padding:5px 7px; vertical-align:middle;">${escapeHtml(p.pangkat)}</td>
        <td style="border:1px solid #000; padding:5px 7px; vertical-align:middle;">${escapeHtml(p.jabatan)}</td>
      </tr>
    `).join('') : `<tr><td colspan="4" style="border:1px solid #000; text-align:center; padding:8px;">Belum ada pegawai dipilih</td></tr>`;

    return `
      ${kop}
      <div style="text-align:center; margin-bottom:16px;">
        <strong style="font-size:${(baseFs + 1).toFixed(1)}pt; text-decoration:underline; display:block;">SURAT PERINTAH TUGAS</strong>
        <span>Nomor: ${escapeHtml(d.nomor)}</span>
      </div>
      <table style="width:100%; border-collapse:collapse;">
        <tr><td style="width:16%; vertical-align:top; font-weight:bold;">DASAR</td><td style="width:3%; vertical-align:top;">:</td><td style="width:81%; vertical-align:top; white-space:pre-line; text-align:justify;">${escapeHtml(d.dasar)}</td></tr>
        <tr><td colspan="3" style="text-align:center; font-weight:bold; padding:12px 0 8px 0; letter-spacing:2px;">MEMERINTAHKAN :</td></tr>
        <tr><td style="vertical-align:top; font-weight:bold;">KEPADA</td><td style="vertical-align:top;">:</td><td style="vertical-align:top;">
          <table style="width:100%; border-collapse:collapse; margin-top:2px; font-size:${Math.max(8.5, baseFs - 0.5).toFixed(1)}pt;">
            <thead><tr style="background:#f1f5f9;">
              <th style="border:1px solid #000; width:7%; text-align:center; padding:5px;">No</th>
              <th style="border:1px solid #000; width:38%; padding:5px 7px; text-align:left;">Nama / NIP</th>
              <th style="border:1px solid #000; width:23%; padding:5px 7px; text-align:left;">Pangkat / Gol.</th>
              <th style="border:1px solid #000; width:32%; padding:5px 7px; text-align:left;">Jabatan</th>
            </tr></thead>
            <tbody>${rows}</tbody>
          </table>
        </td></tr>
        <tr><td colspan="3" style="height:10px;"></td></tr>
        <tr><td style="vertical-align:top; font-weight:bold;">UNTUK</td><td style="vertical-align:top;">:</td><td style="vertical-align:top; text-align:justify;">${escapeHtml(d.untuk)} bertempat di <strong>${escapeHtml(d.lokasi)}</strong> pada tanggal <strong>${escapeHtml(d.tglMulai)}</strong> selama <strong>${escapeHtml(d.lamaHari)}</strong>.</td></tr>
        <tr><td style="vertical-align:top; padding-top:8px; font-weight:bold;">KETERANGAN</td><td style="vertical-align:top; padding-top:8px;">:</td><td style="vertical-align:top; padding-top:8px; text-align:justify;">Setelah melaksanakan tugas, pegawai yang bersangkutan wajib menyampaikan laporan tertulis hasil kegiatan kepada Kepala Puskesmas.<br/>Beban Anggaran: <em>${escapeHtml(d.bebanAnggaran)}</em>.</td></tr>
      </table>
      ${buildSignatureBlockHtml(d.tanggalSurat)}
    `;
  }

  if (type === 'SPPD') {
    const d = docData.SPPD;
    const p = pegawaiList.find(x => x.id === d.pegawaiId) || pegawaiList[0] || { nama: '-', nip: '-', pangkat: '-', jabatan: '-' };
    return `
      ${kop}
      <div style="text-align:right; font-size:${Math.max(8.5, baseFs - 1).toFixed(1)}pt; margin-bottom:8px;">
        <table style="margin-left:auto; border-collapse:collapse;">
          <tr><td>Lembar Ke</td><td style="padding:0 5px;">:</td><td>1 (Satu)</td></tr>
          <tr><td>Kode No.</td><td style="padding:0 5px;">:</td><td>000.1.2</td></tr>
          <tr><td>Nomor SPPD</td><td style="padding:0 5px;">:</td><td><strong>${escapeHtml(d.nomorSppd)}</strong></td></tr>
        </table>
      </div>
      <div style="text-align:center; margin-bottom:14px;">
        <strong style="font-size:${(baseFs + 1).toFixed(1)}pt; text-decoration:underline;">SURAT PERJALANAN DINAS (SPPD)</strong>
      </div>
      <table style="width:100%; border-collapse:collapse; border:1px solid #000; font-size:${Math.max(8.5, baseFs - 0.5).toFixed(1)}pt;">
        <tr><td style="border:1px solid #000; width:5%; text-align:center; padding:5px; vertical-align:top;">1.</td><td style="border:1px solid #000; width:37%; padding:5px 7px; vertical-align:top;">Pejabat Pembuat Komitmen / KPA</td><td style="border:1px solid #000; width:58%; padding:5px 7px; vertical-align:top;">Kepala ${escapeHtml(pkmConfig.pkm)}</td></tr>
        <tr><td style="border:1px solid #000; text-align:center; padding:5px; vertical-align:top;">2.</td><td style="border:1px solid #000; padding:5px 7px; vertical-align:top;">Nama / NIP Pegawai yang melaksanakan perjalanan dinas</td><td style="border:1px solid #000; padding:5px 7px; vertical-align:top;"><strong>${escapeHtml(p.nama)}</strong><br/>NIP. ${escapeHtml(p.nip)}</td></tr>
        <tr><td style="border:1px solid #000; text-align:center; padding:5px; vertical-align:top;">3.</td><td style="border:1px solid #000; padding:5px 7px; vertical-align:top;">a. Pangkat dan Golongan<br/>b. Jabatan / Instansi<br/>c. Tingkat Biaya Perjalanan Dinas</td><td style="border:1px solid #000; padding:5px 7px; vertical-align:top;">a. ${escapeHtml(p.pangkat)}<br/>b. ${escapeHtml(p.jabatan)}<br/>c. ${escapeHtml(d.tingkatBiaya)}</td></tr>
        <tr><td style="border:1px solid #000; text-align:center; padding:5px; vertical-align:top;">4.</td><td style="border:1px solid #000; padding:5px 7px; vertical-align:top;">Maksud Perjalanan Dinas</td><td style="border:1px solid #000; padding:5px 7px; vertical-align:top; text-align:justify;">${escapeHtml(d.maksud)}</td></tr>
        <tr><td style="border:1px solid #000; text-align:center; padding:5px; vertical-align:top;">5.</td><td style="border:1px solid #000; padding:5px 7px; vertical-align:top;">Alat Angkut yang dipergunakan</td><td style="border:1px solid #000; padding:5px 7px; vertical-align:top;">${escapeHtml(d.alatAngkut)}</td></tr>
        <tr><td style="border:1px solid #000; text-align:center; padding:5px; vertical-align:top;">6.</td><td style="border:1px solid #000; padding:5px 7px; vertical-align:top;">a. Tempat Berangkat<br/>b. Tempat Tujuan</td><td style="border:1px solid #000; padding:5px 7px; vertical-align:top;">a. ${escapeHtml(d.tempatBerangkat)}<br/>b. ${escapeHtml(d.tempatTujuan)}</td></tr>
        <tr><td style="border:1px solid #000; text-align:center; padding:5px; vertical-align:top;">7.</td><td style="border:1px solid #000; padding:5px 7px; vertical-align:top;">a. Lamanya Perjalanan Dinas<br/>b. Tanggal Berangkat<br/>c. Tanggal Harus Kembali</td><td style="border:1px solid #000; padding:5px 7px; vertical-align:top;">a. ${escapeHtml(d.lamaHari)}<br/>b. ${escapeHtml(d.tglBerangkat)}<br/>c. ${escapeHtml(d.tglKembali)}</td></tr>
        <tr><td style="border:1px solid #000; text-align:center; padding:5px; vertical-align:top;">8.</td><td style="border:1px solid #000; padding:5px 7px; vertical-align:top;">Pengikut : Nama / Tgl Lahir / Keterangan</td><td style="border:1px solid #000; padding:5px 7px; vertical-align:top;">${escapeHtml(d.pengikut)}</td></tr>
        <tr><td style="border:1px solid #000; text-align:center; padding:5px; vertical-align:top;">9.</td><td style="border:1px solid #000; padding:5px 7px; vertical-align:top;">Pembebanan Anggaran:<br/>a. Instansi<br/>b. Kode Rekening / Akun</td><td style="border:1px solid #000; padding:5px 7px; vertical-align:top;">a. ${escapeHtml(d.instansiAnggaran)}<br/>b. ${escapeHtml(d.kodeRekening)}</td></tr>
        <tr><td style="border:1px solid #000; text-align:center; padding:5px; vertical-align:top;">10.</td><td style="border:1px solid #000; padding:5px 7px; vertical-align:top;">Keterangan Lain-lain</td><td style="border:1px solid #000; padding:5px 7px; vertical-align:top;">Berdasarkan SPT Nomor: ${escapeHtml(d.nomorSpt)}</td></tr>
      </table>
      ${buildSignatureBlockHtml(d.tanggalSurat)}
      <div class="page-break-before"></div>
      <div style="font-size:${Math.max(8.5, baseFs - 1).toFixed(1)}pt; margin-top:8px;">
        <div style="text-align:center; font-weight:bold; margin-bottom:10px;">LEMBAR VISUM PERJALANAN DINAS (HALAMAN BELAKANG SPPD)</div>
        <table style="width:100%; border-collapse:collapse; border:1px solid #000;">
          <tr>
            <td style="width:50%; border:1px solid #000; padding:8px; vertical-align:top;">
              <div><strong>I. Berangkat dari</strong> : ${escapeHtml(d.tempatBerangkat)}</div>
              <div>Ke : ${escapeHtml(d.tempatTujuan)}</div>
              <div>Pada tanggal : ${escapeHtml(d.tglBerangkat)}</div>
              <div style="text-align:center; margin-top:14px;">Kepala ${escapeHtml(pkmConfig.pkm)}<div style="height:46px;"></div><strong><u>${escapeHtml(pkmConfig.kapusNama)}</u></strong><br/>NIP. ${escapeHtml(pkmConfig.kapusNip)}</div>
            </td>
            <td style="width:50%; border:1px solid #000; padding:8px; vertical-align:top;">
              <div><strong>II. Tiba di</strong> : ${escapeHtml(d.tempatTujuan)}</div>
              <div>Pada tanggal : ${escapeHtml(d.tglBerangkat)}</div>
              <div style="text-align:center; margin-top:28px;">Pejabat Setempat / Kepala Desa<div style="height:46px;"></div><strong>( .................................................... )</strong><br/>NIP. ........................................</div>
            </td>
          </tr>
          <tr>
            <td style="border:1px solid #000; padding:8px; vertical-align:top;">
              <div><strong>III. Berangkat dari</strong> : ${escapeHtml(d.tempatTujuan)}</div>
              <div>Ke : ${escapeHtml(d.tempatBerangkat)}</div>
              <div>Pada tanggal : ${escapeHtml(d.tglKembali)}</div>
              <div style="text-align:center; margin-top:14px;">Pejabat Setempat / Kepala Desa<div style="height:46px;"></div><strong>( .................................................... )</strong><br/>NIP. ........................................</div>
            </td>
            <td style="border:1px solid #000; padding:8px; vertical-align:top;">
              <div><strong>IV. Tiba kembali di</strong> : ${escapeHtml(d.tempatBerangkat)}</div>
              <div>Pada tanggal : ${escapeHtml(d.tglKembali)}</div>
              <div style="text-align:center; margin-top:28px;">Kepala ${escapeHtml(pkmConfig.pkm)}<div style="height:46px;"></div><strong><u>${escapeHtml(pkmConfig.kapusNama)}</u></strong><br/>NIP. ${escapeHtml(pkmConfig.kapusNip)}</div>
            </td>
          </tr>
        </table>
        <div style="margin-top:10px; border:1px solid #000; padding:8px 10px;">
          <strong>V. CATATAN LAIN-LAIN / PERHATIAN :</strong>
          <p style="margin:4px 0 0 0; text-align:justify;">Telah diperiksa dengan keterangan bahwa perjalanan tersebut atas perintah pejabat yang berwenang dan semata-mata untuk kepentingan jabatan dalam waktu yang sesingkat-singkatnya.</p>
        </div>
      </div>
    `;
  }

  if (type === 'RINCIAN_SPPD') {
    const d = docData.RINCIAN_SPPD;
    const p = pegawaiList.find(x => x.id === d.pegawaiId) || pegawaiList[0] || { nama: '-', nip: '-', pangkat: '-', jabatan: '-' };
    const parsed = parseRincianItems(d.itemsText);
    const semula = Math.round(Number(d.dibayarSemula) || 0);
    const selisih = parsed.total - semula;
    const itemRows = parsed.rows.length > 0 ? parsed.rows.map(r => `
      <tr>
        <td style="border:1px solid #000; text-align:center; padding:5px;">${r.no}</td>
        <td style="border:1px solid #000; padding:5px 7px;">${escapeHtml(r.uraian)}</td>
        <td style="border:1px solid #000; text-align:center; padding:5px;">${r.vol} ${escapeHtml(r.satuan)}</td>
        <td style="border:1px solid #000; text-align:right; padding:5px 7px;">${formatRupiah(r.harga)}</td>
        <td style="border:1px solid #000; text-align:right; padding:5px 7px; font-weight:bold;">${formatRupiah(r.jumlah)}</td>
        <td style="border:1px solid #000; padding:5px 7px;">${escapeHtml(r.ket)}</td>
      </tr>
    `).join('') : `<tr><td colspan="6" style="border:1px solid #000; text-align:center; padding:8px;">Belum ada rincian biaya</td></tr>`;

    return `
      ${kop}
      <div style="text-align:center; margin-bottom:12px;">
        <strong style="font-size:${(baseFs + 1).toFixed(1)}pt; text-decoration:underline; display:block;">RINCIAN BIAYA PERJALANAN DINAS</strong>
        <span>Nomor: ${escapeHtml(d.nomor)}</span>
      </div>
      <table style="width:100%; border-collapse:collapse; margin-bottom:10px; font-size:${Math.max(8.5, baseFs - 0.5).toFixed(1)}pt;">
        <tr><td style="width:26%; padding:2px 0;">Lampiran SPPD Nomor</td><td style="width:3%;">:</td><td><strong>${escapeHtml(d.nomorSppd)}</strong> (Tanggal: ${escapeHtml(d.tglSppd)})</td></tr>
        <tr><td style="padding:2px 0;">Nama / NIP Pelaksana</td><td>:</td><td><strong>${escapeHtml(p.nama)}</strong> / NIP. ${escapeHtml(p.nip)}</td></tr>
        <tr><td style="padding:2px 0;">Pangkat / Jabatan</td><td>:</td><td>${escapeHtml(p.pangkat)} — ${escapeHtml(p.jabatan)}</td></tr>
        <tr><td style="padding:2px 0; vertical-align:top;">Kegiatan / Tujuan</td><td style="vertical-align:top;">:</td><td>${escapeHtml(d.tujuanKegiatan)}</td></tr>
        <tr><td style="padding:2px 0;">Sumber Dana / Rekening</td><td>:</td><td><em>${escapeHtml(d.sumberDana)}</em></td></tr>
      </table>

      <table style="width:100%; border-collapse:collapse; border:1px solid #000; font-size:${Math.max(8.5, baseFs - 1).toFixed(1)}pt;">
        <thead>
          <tr style="background:#f1f5f9;">
            <th style="border:1px solid #000; width:6%; padding:6px;">No</th>
            <th style="border:1px solid #000; width:34%; padding:6px 7px; text-align:left;">Perincian Biaya</th>
            <th style="border:1px solid #000; width:12%; padding:6px;">Vol / Sat</th>
            <th style="border:1px solid #000; width:15%; padding:6px 7px; text-align:right;">Harga Satuan</th>
            <th style="border:1px solid #000; width:16%; padding:6px 7px; text-align:right;">Jumlah</th>
            <th style="border:1px solid #000; width:17%; padding:6px 7px; text-align:left;">Keterangan</th>
          </tr>
        </thead>
        <tbody>
          ${itemRows}
          <tr style="background:#f8fafc;">
            <td colspan="4" style="border:1px solid #000; padding:6px 8px; text-align:right; font-weight:bold;">JUMLAH TOTAL</td>
            <td style="border:1px solid #000; padding:6px 7px; text-align:right; font-weight:bold;">${formatRupiah(parsed.total)}</td>
            <td style="border:1px solid #000; padding:6px 7px;"></td>
          </tr>
          <tr>
            <td colspan="6" style="border:1px solid #000; padding:6px 8px;"><strong>Terbilang :</strong> <em>${escapeHtml(terbilangRupiah(parsed.total))}</em></td>
          </tr>
        </tbody>
      </table>

      <table style="width:100%; margin-top:14px; font-size:${Math.max(8.5, baseFs - 0.5).toFixed(1)}pt; break-inside:avoid;">
        <tr>
          <td style="width:50%; vertical-align:top; text-align:center; padding-right:10px;">
            <div>Telah dibayar sejumlah</div>
            <div><strong>${formatRupiah(parsed.total)}</strong></div>
            <div style="margin-top:4px;">Bendahara Pengeluaran Pembantu / BOK,</div>
            <div style="height:50px;"></div>
            <strong style="text-decoration:underline;">${escapeHtml(bendNama)}</strong><br/>
            <span>NIP. ${escapeHtml(bendNip)}</span>
          </td>
          <td style="width:50%; vertical-align:top; text-align:center; padding-left:10px;">
            <div>${escapeHtml(pkmConfig.kota)}, ${escapeHtml(d.tanggalSurat)}</div>
            <div>Telah menerima jumlah uang sebesar <strong>${formatRupiah(parsed.total)}</strong></div>
            <div style="margin-top:4px;">Yang Menerima,</div>
            <div style="height:50px;"></div>
            <strong style="text-decoration:underline;">${escapeHtml(p.nama)}</strong><br/>
            <span>NIP. ${escapeHtml(p.nip)}</span>
          </td>
        </tr>
      </table>

      <div style="margin-top:14px; border-top:2px solid #000; padding-top:10px; font-size:${Math.max(8.5, baseFs - 0.5).toFixed(1)}pt; break-inside:avoid;">
        <div style="text-align:center; font-weight:bold; text-decoration:underline; margin-bottom:8px;">PERHITUNGAN SPPD RAMPUNG</div>
        <table style="width:72%; margin:0 auto 10px auto; border-collapse:collapse;">
          <tr><td style="width:60%; padding:2px 0;">Ditetapkan sejumlah</td><td style="width:4%;">:</td><td style="text-align:right; font-weight:bold;">${formatRupiah(parsed.total)}</td></tr>
          <tr><td style="padding:2px 0;">Yang telah dibayar semula</td><td>:</td><td style="text-align:right;">${formatRupiah(semula)}</td></tr>
          <tr style="border-top:1px solid #000;"><td style="padding:4px 0; font-weight:bold;">Sisa kurang / lebih</td><td>:</td><td style="text-align:right; font-weight:bold;">${selisih === 0 ? 'Rp 0,- (NIHIL)' : formatRupiah(Math.abs(selisih)) + (selisih > 0 ? ' (Kurang)' : ' (Lebih)')}</td></tr>
        </table>
        <table style="width:100%;">
          <tr>
            <td style="width:52%;"></td>
            <td style="width:48%; text-align:center;">
              <div>Kuasa Pengguna Anggaran / Kepala ${escapeHtml(pkmConfig.pkm)}</div>
              ${buildSignVisualHtml()}
              <strong style="text-decoration:underline;">${escapeHtml(pkmConfig.kapusNama)}</strong><br/>
              <span>NIP. ${escapeHtml(pkmConfig.kapusNip)}</span>
            </td>
          </tr>
        </table>
      </div>
    `;
  }

  if (type === 'KWITANSI') {
    const d = docData.KWITANSI;
    const nominal = Math.round(Number(d.jumlahUang) || 0);
    return `
      ${kop}
      <div style="border:2px solid #000; padding:14px 16px;">
        <table style="width:100%; border-collapse:collapse; margin-bottom:10px; font-size:${Math.max(8.5, baseFs - 1).toFixed(1)}pt;">
          <tr>
            <td style="width:55%; vertical-align:top;">
              <strong>TANDA BUKTI PEMBAYARAN / KWITANSI</strong><br/>
              <span>Kegiatan: ${escapeHtml(d.kegiatan)}</span>
            </td>
            <td style="width:45%; vertical-align:top;">
              <table style="width:100%; border-collapse:collapse;">
                <tr><td style="width:42%;">Tahun Anggaran</td><td style="width:5%;">:</td><td><strong>${escapeHtml(d.tahunAnggaran)}</strong></td></tr>
                <tr><td>Nomor Bukti</td><td>:</td><td><strong>${escapeHtml(d.nomorBukti)}</strong></td></tr>
                <tr><td>Kode Rekening</td><td>:</td><td><strong>${escapeHtml(d.kodeRekening)}</strong></td></tr>
              </table>
            </td>
          </tr>
        </table>

        <div style="text-align:center; border-top:1.5px solid #000; border-bottom:1.5px solid #000; padding:5px 0; margin-bottom:12px;">
          <strong style="font-size:${(baseFs + 2).toFixed(1)}pt; letter-spacing:3px;">K W I T A N S I</strong>
        </div>

        <table style="width:100%; border-collapse:collapse; margin-bottom:12px;">
          <tr>
            <td style="width:24%; padding:5px 0; vertical-align:top; font-weight:bold;">Sudah Terima Dari</td>
            <td style="width:3%; padding:5px 0; vertical-align:top;">:</td>
            <td style="width:73%; padding:5px 0; vertical-align:top;"><strong>${escapeHtml(d.sudahTerimaDari)}</strong></td>
          </tr>
          <tr>
            <td style="padding:6px 0; vertical-align:top; font-weight:bold;">Uang Sejumlah</td>
            <td style="padding:6px 0; vertical-align:top;">:</td>
            <td style="padding:6px 8px; vertical-align:top; background:#f1f5f9; border:1px solid #000; font-style:italic; font-weight:bold;"># ${escapeHtml(terbilangRupiah(nominal))} #</td>
          </tr>
          <tr>
            <td style="padding:8px 0 5px 0; vertical-align:top; font-weight:bold;">Untuk Pembayaran</td>
            <td style="padding:8px 0 5px 0; vertical-align:top;">:</td>
            <td style="padding:8px 0 5px 0; vertical-align:top; text-align:justify;">${escapeHtml(d.untukPembayaran)}</td>
          </tr>
        </table>

        <div style="margin:12px 0 18px 0; display:flex; align-items:center; justify-content:space-between;">
          <div style="border:2px solid #000; padding:8px 18px; background:#f8fafc; font-size:${(baseFs + 2).toFixed(1)}pt; font-weight:bold;">
            TERBILANG : ${formatRupiah(nominal)}
          </div>
          <div style="font-size:${Math.max(8.5, baseFs - 0.5).toFixed(1)}pt; text-align:right;">
            ${escapeHtml(pkmConfig.kota)}, ${escapeHtml(d.tanggalSurat)}
          </div>
        </div>

        <table style="width:100%; border-collapse:collapse; font-size:${Math.max(8.5, baseFs - 1).toFixed(1)}pt; break-inside:avoid;">
          <tr>
            <td style="width:34%; text-align:center; vertical-align:top; padding:4px;">
              <div>Setuju Dibayar,</div>
              <div>Kuasa Pengguna Anggaran /</div>
              <div>Kepala ${escapeHtml(pkmConfig.pkm)}</div>
              ${buildSignVisualHtml()}
              <strong style="text-decoration:underline;">${escapeHtml(pkmConfig.kapusNama)}</strong><br/>
              <span>NIP. ${escapeHtml(pkmConfig.kapusNip)}</span>
            </td>
            <td style="width:33%; text-align:center; vertical-align:top; padding:4px;">
              <div>Lunas Dibayar,</div>
              <div>Tgl. ..................................</div>
              <div>Bendahara BOK / Pengeluaran</div>
              <div style="height:58px;"></div>
              <strong style="text-decoration:underline;">${escapeHtml(bendNama)}</strong><br/>
              <span>NIP. ${escapeHtml(bendNip)}</span>
            </td>
            <td style="width:33%; text-align:center; vertical-align:top; padding:4px;">
              <div>&nbsp;</div>
              <div>Yang Menerima,</div>
              <div>${escapeHtml(d.penerimaJabatan)}</div>
              <div style="height:58px; display:flex; align-items:center; justify-content:center;">
                ${d.pakaiMaterai ? '<div style="border:1px dashed #64748b; padding:6px 10px; font-size:7.5pt; color:#475569;">Materai<br/>Rp 10.000</div>' : ''}
              </div>
              <strong style="text-decoration:underline;">${escapeHtml(d.penerimaNama)}</strong><br/>
              <span>${d.penerimaNip && d.penerimaNip !== '-' ? 'NIP. ' + escapeHtml(d.penerimaNip) : ''}</span>
            </td>
          </tr>
        </table>
      </div>
    `;
  }

  if (type === 'LAPORAN_PD') {
    const d = docData.LAPORAN_PD;
    const selectedPegs = pegawaiList.filter(p => (d.selectedPegawaiIds || []).includes(p.id));
    const pelaksanaList = selectedPegs.length > 0
      ? selectedPegs.map((p, i) => `${i + 1}. <strong>${escapeHtml(p.nama)}</strong> (NIP. ${escapeHtml(p.nip)}) — ${escapeHtml(p.jabatan)}`).join('<br/>')
      : '-';
    const pelapor = selectedPegs[0] || pegawaiList[0] || { nama: '-', nip: '-' };
    const photos = Array.isArray(d.photos) ? d.photos : [];
    const photoSection = photos.length > 0 ? `
      <div style="margin-top:14px; break-inside:avoid;">
        <strong>VII. DOKUMENTASI KEGIATAN</strong>
        <table style="width:100%; border-collapse:separate; border-spacing:8px; margin-top:6px;">
          ${(() => {
            let rowsHtml = '';
            for (let i = 0; i < photos.length; i += 2) {
              const p1 = photos[i], p2 = photos[i + 1];
              rowsHtml += `<tr>
                <td style="width:50%; border:1px solid #000; padding:6px; text-align:center; vertical-align:top;">
                  <img src="${escapeHtml(p1.src)}" style="max-width:100%; max-height:175px; object-fit:contain; display:block; margin:0 auto;" />
                  <div style="font-size:8.5pt; margin-top:4px; font-style:italic;">${escapeHtml(p1.caption || 'Foto Kegiatan ' + (i + 1))}</div>
                </td>
                ${p2 ? `<td style="width:50%; border:1px solid #000; padding:6px; text-align:center; vertical-align:top;">
                  <img src="${escapeHtml(p2.src)}" style="max-width:100%; max-height:175px; object-fit:contain; display:block; margin:0 auto;" />
                  <div style="font-size:8.5pt; margin-top:4px; font-style:italic;">${escapeHtml(p2.caption || 'Foto Kegiatan ' + (i + 2))}</div>
                </td>` : '<td style="width:50%;"></td>'}
              </tr>`;
            }
            return rowsHtml;
          })()}
        </table>
      </div>
    ` : '';

    return `
      ${kop}
      <div style="text-align:center; margin-bottom:14px;">
        <strong style="font-size:${(baseFs + 1).toFixed(1)}pt; text-decoration:underline; display:block;">LAPORAN HASIL PERJALANAN DINAS / KEGIATAN LAPANGAN</strong>
        <strong style="display:block; margin-top:3px; text-transform:uppercase;">${escapeHtml(d.judulKegiatan)}</strong>
        <span style="font-size:${Math.max(8.5, baseFs - 0.5).toFixed(1)}pt;">Nomor: ${escapeHtml(d.nomor)}</span>
      </div>
      <div style="text-align:justify;">
        <div style="margin-bottom:8px;">
          <strong>I. DASAR PELAKSANAAN</strong>
          <div style="padding-left:18px; margin-top:3px;">
            1. Surat Perintah Tugas (SPT) Nomor: <strong>${escapeHtml(d.nomorSpt)}</strong>;<br/>
            2. Surat Perjalanan Dinas (SPPD) Nomor: <strong>${escapeHtml(d.nomorSppd)}</strong>.
          </div>
        </div>
        <div style="margin-bottom:8px;">
          <strong>II. MAKSUD DAN TUJUAN</strong>
          <div style="padding-left:18px; margin-top:3px;">${escapeHtml(d.maksudTujuan)}</div>
        </div>
        <div style="margin-bottom:8px;">
          <strong>III. WAKTU DAN LOKASI PELAKSANAAN</strong>
          <table style="width:94%; margin:3px 0 0 18px; border-collapse:collapse;">
            <tr><td style="width:22%;">Hari / Tanggal</td><td style="width:3%;">:</td><td>${escapeHtml(d.hariTgl)}</td></tr>
            <tr><td>Waktu</td><td>:</td><td>${escapeHtml(d.waktu)}</td></tr>
            <tr><td>Tempat / Lokasi</td><td>:</td><td><strong>${escapeHtml(d.lokasi)}</strong></td></tr>
          </table>
        </div>
        <div style="margin-bottom:8px;">
          <strong>IV. PETUGAS PELAKSANA</strong>
          <div style="padding-left:18px; margin-top:3px;">${pelaksanaList}</div>
        </div>
        <div style="margin-bottom:8px;">
          <strong>V. HASIL PELAKSANAAN KEGIATAN</strong>
          <div style="padding-left:18px; margin-top:3px; white-space:pre-line;">${escapeHtml(d.hasilKegiatan)}</div>
        </div>
        <div style="margin-bottom:10px;">
          <strong>VI. PERMASALAHAN DAN RENCANA TINDAK LANJUT (RTL)</strong>
          <div style="padding-left:18px; margin-top:3px; white-space:pre-line;">${escapeHtml(d.masalahSaran)}</div>
        </div>
        ${photoSection}
      </div>

      <table style="width:100%; margin-top:20px; break-inside:avoid;">
        <tr>
          <td style="width:50%; text-align:center; vertical-align:top;">
            <div>Mengetahui,</div>
            <div>Kepala ${escapeHtml(pkmConfig.pkm)}</div>
            ${buildSignVisualHtml()}
            <strong style="text-decoration:underline;">${escapeHtml(pkmConfig.kapusNama)}</strong><br/>
            <span>NIP. ${escapeHtml(pkmConfig.kapusNip)}</span>
          </td>
          <td style="width:50%; text-align:center; vertical-align:top;">
            <div>${escapeHtml(pkmConfig.kota)}, ${escapeHtml(d.tanggalSurat)}</div>
            <div>Pelapor / Koordinator Pelaksana,</div>
            <div style="height:58px;"></div>
            <strong style="text-decoration:underline;">${escapeHtml(pelapor.nama)}</strong><br/>
            <span>NIP. ${escapeHtml(pelapor.nip)}</span>
          </td>
        </tr>
      </table>
    `;
  }

  if (type === 'SURAT_PENGANTAR') {
    const d = docData.SURAT_PENGANTAR;
    const rows = (d.berkasText || '').split('\n').filter(Boolean).map((line, i) => {
      const c = line.split('|').map(x => x.trim());
      return `<tr>
        <td style="border:1px solid #000; text-align:center; padding:6px;">${i + 1}</td>
        <td style="border:1px solid #000; padding:6px 8px;">${escapeHtml(c[0] || '')}</td>
        <td style="border:1px solid #000; text-align:center; padding:6px 8px;">${escapeHtml(c[1] || '')}</td>
        <td style="border:1px solid #000; padding:6px 8px;">${escapeHtml(c[2] || '')}</td>
      </tr>`;
    }).join('');

    return `
      ${kop}
      <table style="width:100%; margin-bottom:14px;">
        <tr>
          <td style="width:52%; vertical-align:top;"></td>
          <td style="width:48%; vertical-align:top;">
            <div>${escapeHtml(pkmConfig.kota)}, ${escapeHtml(d.tanggalSurat)}</div><br/>
            <div>Kepada</div>
            <strong>${escapeHtml(d.kepada).replace(/\n/g, '<br/>')}</strong><br/>
            <div>di —</div>
            <div style="padding-left:22px;"><strong>${escapeHtml(d.tempatTujuan)}</strong></div>
          </td>
        </tr>
      </table>
      <div style="text-align:center; margin-bottom:14px;">
        <strong style="font-size:${(baseFs + 1).toFixed(1)}pt; text-decoration:underline; display:block; letter-spacing:1px;">SURAT PENGANTAR</strong>
        <span>Nomor: ${escapeHtml(d.nomor)}</span>
      </div>
      <table style="width:100%; border-collapse:collapse; border:1px solid #000; font-size:${Math.max(8.5, baseFs - 0.5).toFixed(1)}pt;">
        <thead><tr style="background:#f1f5f9;">
          <th style="border:1px solid #000; width:7%; padding:7px 4px; text-align:center;">No</th>
          <th style="border:1px solid #000; width:43%; padding:7px 8px; text-align:left;">Naskah Dinas / Berkas yang Dikirim</th>
          <th style="border:1px solid #000; width:18%; padding:7px 8px; text-align:center;">Banyaknya</th>
          <th style="border:1px solid #000; width:32%; padding:7px 8px; text-align:left;">Keterangan</th>
        </tr></thead>
        <tbody>${rows}</tbody>
      </table>
      ${d.catatan ? `<p style="margin-top:10px; font-size:${Math.max(8.5, baseFs - 1).toFixed(1)}pt; font-style:italic;">Catatan: ${escapeHtml(d.catatan)}</p>` : ''}

      <table style="width:100%; margin-top:24px; break-inside:avoid;">
        <tr>
          <td style="width:50%; vertical-align:top; padding-right:14px;">
            <div>Diterima tanggal : ........................................</div>
            <div style="text-align:center; margin-top:8px;">
              <div>Yang Menerima,</div>
              <div style="height:56px;"></div>
              <strong>( .................................................... )</strong><br/>
              <div style="text-align:left; padding-left:18px; margin-top:4px; font-size:${Math.max(8.5, baseFs - 1).toFixed(1)}pt;">
                NIP. ..................................................<br/>
                No. HP : ...........................................
              </div>
            </div>
          </td>
          <td style="width:50%; text-align:center; vertical-align:top; padding-left:14px;">
            <div>&nbsp;</div>
            <div style="margin-top:8px;">Pengirim,</div>
            <div>Kepala ${escapeHtml(pkmConfig.pkm)}</div>
            ${buildSignVisualHtml()}
            <strong style="text-decoration:underline;">${escapeHtml(pkmConfig.kapusNama)}</strong><br/>
            <span>NIP. ${escapeHtml(pkmConfig.kapusNip)}</span>
          </td>
        </tr>
      </table>
    `;
  }

  if (type === 'SK') {
    const d = docData.SK;
    const lampiran = d.includeLampiran ? `
      <div class="page-break-before"></div>
      <div style="margin-top:6px;">
        <div style="margin-left:44%; margin-bottom:14px; line-height:1.3; font-size:${Math.max(8.5, baseFs - 0.5).toFixed(1)}pt;">
          <strong>LAMPIRAN KEPUTUSAN KEPALA ${escapeHtml(pkmConfig.pkm.toUpperCase())}</strong><br/>
          NOMOR : ${escapeHtml(d.nomor)}<br/>
          TANGGAL : ${escapeHtml(d.tanggalSurat)}<br/>
          TENTANG : ${escapeHtml(d.tentang)}
        </div>
        <div style="text-align:center; font-weight:bold; margin-bottom:10px; text-transform:uppercase;">SUSUNAN TIM PELAKSANA / PENANGGUNG JAWAB<br/>${escapeHtml(pkmConfig.pkm)}</div>
        <table style="width:100%; border-collapse:collapse; border:1px solid #000; font-size:${Math.max(8.5, baseFs - 1).toFixed(1)}pt;">
          <thead><tr style="background:#f1f5f9;">
            <th style="border:1px solid #000; width:6%; padding:6px; text-align:center;">No</th>
            <th style="border:1px solid #000; width:34%; padding:6px 8px; text-align:left;">Nama Lengkap / NIP</th>
            <th style="border:1px solid #000; width:22%; padding:6px 8px; text-align:left;">Pangkat / Gol.</th>
            <th style="border:1px solid #000; width:38%; padding:6px 8px; text-align:left;">Jabatan / Kedudukan dalam Tim</th>
          </tr></thead>
          <tbody>
            ${pegawaiList.map((p, idx) => `
              <tr>
                <td style="border:1px solid #000; text-align:center; padding:5px;">${idx + 1}</td>
                <td style="border:1px solid #000; padding:5px 8px;"><strong>${escapeHtml(p.nama)}</strong><br/>NIP. ${escapeHtml(p.nip)}</td>
                <td style="border:1px solid #000; padding:5px 8px;">${escapeHtml(p.pangkat)}</td>
                <td style="border:1px solid #000; padding:5px 8px;">${escapeHtml(p.jabatan)}<br/><em>(${escapeHtml(p.klaster)})</em></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
        ${buildSignatureBlockHtml(d.tanggalSurat)}
      </div>
    ` : '';

    return `
      ${kop}
      <div style="text-align:center; margin-bottom:14px;">
        <strong style="display:block; text-transform:uppercase;">KEPUTUSAN KEPALA ${escapeHtml(pkmConfig.pkm)}</strong>
        <div>NOMOR : ${escapeHtml(d.nomor)}</div>
        <div style="margin-top:8px; font-weight:bold;">TENTANG</div>
        <strong style="display:block; text-transform:uppercase; margin-top:4px;">${escapeHtml(d.tentang)}</strong>
        <div style="margin-top:8px; font-weight:bold; text-transform:uppercase;">KEPALA ${escapeHtml(pkmConfig.pkm)},</div>
      </div>
      <table style="width:100%; border-collapse:collapse; text-align:justify;">
        <tr><td style="width:18%; vertical-align:top; font-weight:bold;">Menimbang</td><td style="width:3%; vertical-align:top;">:</td><td style="width:79%; vertical-align:top; white-space:pre-line;">${escapeHtml(d.menimbang)}</td></tr>
        <tr><td colspan="3" style="height:8px;"></td></tr>
        <tr><td style="vertical-align:top; font-weight:bold;">Mengingat</td><td style="vertical-align:top;">:</td><td style="vertical-align:top; white-space:pre-line;">${escapeHtml(d.mengingat)}</td></tr>
        <tr><td colspan="3" style="text-align:center; font-weight:bold; padding:12px 0 8px 0; letter-spacing:1.5px;">MEMUTUSKAN :</td></tr>
        <tr><td style="vertical-align:top; font-weight:bold;">Menetapkan</td><td style="vertical-align:top;">:</td><td style="vertical-align:top; font-weight:bold; text-transform:uppercase;">KEPUTUSAN KEPALA ${escapeHtml(pkmConfig.pkm)} TENTANG ${escapeHtml(d.tentang)}.</td></tr>
        <tr><td colspan="3" style="height:6px;"></td></tr>
        <tr><td style="vertical-align:top; font-weight:bold;">KESATU</td><td style="vertical-align:top;">:</td><td style="vertical-align:top; white-space:pre-line;">${escapeHtml(d.kesatu)}</td></tr>
        <tr><td colspan="3" style="height:6px;"></td></tr>
        <tr><td style="vertical-align:top; font-weight:bold;">KEDUA</td><td style="vertical-align:top;">:</td><td style="vertical-align:top; white-space:pre-line;">${escapeHtml(d.kedua)}</td></tr>
        <tr><td colspan="3" style="height:6px;"></td></tr>
        <tr><td style="vertical-align:top; font-weight:bold;">KETIGA</td><td style="vertical-align:top;">:</td><td style="vertical-align:top; white-space:pre-line;">${escapeHtml(d.ketiga)}</td></tr>
        <tr><td colspan="3" style="height:6px;"></td></tr>
        <tr><td style="vertical-align:top; font-weight:bold;">KEEMPAT</td><td style="vertical-align:top;">:</td><td style="vertical-align:top; white-space:pre-line;">${escapeHtml(d.keempat)}</td></tr>
      </table>
      ${buildSignatureBlockHtml(d.tanggalSurat)}
      ${lampiran}
    `;
  }

  if (type === 'SOP') {
    const d = docData.SOP;
    const sz = Math.min(pageSetup.logoSize || 62, 72);
    const langkahRows = (d.langkah || []).map((l, i) => `
      <tr>
        <td style="border:1px solid #000; width:7%; text-align:center; padding:5px; vertical-align:top;">${i + 1}.</td>
        <td style="border:1px solid #000; padding:5px 8px; vertical-align:top; text-align:justify;">${escapeHtml(l)}</td>
      </tr>
    `).join('');
    const histRows = (d.rekamanHistoris || '').split('\n').filter(Boolean).map((line, i) => {
      const p = line.split('|').map(x => x.trim());
      return `<tr><td style="border:1px solid #000; text-align:center; padding:4px;">${i + 1}</td><td style="border:1px solid #000; padding:4px 6px;">${escapeHtml(p[0] || '')}</td><td style="border:1px solid #000; padding:4px 6px;">${escapeHtml(p[1] || '')}</td><td style="border:1px solid #000; padding:4px 6px;">${escapeHtml(p[2] || '')}</td></tr>`;
    }).join('');

    return `
      <table style="width:100%; border-collapse:collapse; border:2px solid #000; font-size:${Math.max(8.5, baseFs - 1).toFixed(1)}pt; margin-bottom:12px;">
        <tr>
          <td rowspan="5" style="width:16%; border:1px solid #000; text-align:center; vertical-align:middle; padding:6px;">${pageSetup.showLogoKab !== false ? getLogoKabElement(sz) : ''}</td>
          <td colspan="2" style="width:68%; border:1px solid #000; text-align:center; vertical-align:middle; padding:6px; font-weight:bold; font-size:${baseFs.toFixed(1)}pt; text-transform:uppercase;">${escapeHtml(d.judul)}</td>
          <td rowspan="5" style="width:16%; border:1px solid #000; text-align:center; vertical-align:middle; padding:6px;">${pageSetup.showLogoPkm !== false ? getLogoPkmElement(sz) : ''}</td>
        </tr>
        <tr><td style="border:1px solid #000; width:22%; padding:3px 6px;">No. Dokumen</td><td style="border:1px solid #000; width:46%; padding:3px 6px; font-weight:bold;">: ${escapeHtml(d.nomorDok)}</td></tr>
        <tr><td style="border:1px solid #000; padding:3px 6px;">No. Revisi</td><td style="border:1px solid #000; padding:3px 6px;">: ${escapeHtml(d.nomorRevisi)}</td></tr>
        <tr><td style="border:1px solid #000; padding:3px 6px;">Tanggal Terbit</td><td style="border:1px solid #000; padding:3px 6px;">: ${escapeHtml(d.tglTerbit)}</td></tr>
        <tr><td style="border:1px solid #000; padding:3px 6px;">Halaman</td><td style="border:1px solid #000; padding:3px 6px;">: ${escapeHtml(d.halaman || '1/1')}</td></tr>
        <tr>
          <td colspan="2" style="border:1px solid #000; padding:6px 8px; font-weight:bold; text-align:center; text-transform:uppercase;">${escapeHtml(pkmConfig.pkm)}</td>
          <td colspan="2" style="border:1px solid #000; padding:6px 8px; text-align:center;"><strong><u>${escapeHtml(pkmConfig.kapusNama)}</u></strong><br/><span style="font-size:8.5pt;">NIP. ${escapeHtml(pkmConfig.kapusNip)}</span></td>
        </tr>
      </table>

      <table style="width:100%; border-collapse:collapse; border:1px solid #000; font-size:${Math.max(8.5, baseFs - 0.5).toFixed(1)}pt;">
        <tr><td style="border:1px solid #000; width:23%; font-weight:bold; padding:6px 8px; vertical-align:top; background:#f8fafc;">1. Pengertian</td><td style="border:1px solid #000; width:77%; padding:6px 9px; text-align:justify;">${escapeHtml(d.pengertian)}</td></tr>
        <tr><td style="border:1px solid #000; font-weight:bold; padding:6px 8px; vertical-align:top; background:#f8fafc;">2. Tujuan</td><td style="border:1px solid #000; padding:6px 9px; text-align:justify;">${escapeHtml(d.tujuan)}</td></tr>
        <tr><td style="border:1px solid #000; font-weight:bold; padding:6px 8px; vertical-align:top; background:#f8fafc;">3. Kebijakan</td><td style="border:1px solid #000; padding:6px 9px; text-align:justify;">${escapeHtml(d.kebijakan)}</td></tr>
        <tr><td style="border:1px solid #000; font-weight:bold; padding:6px 8px; vertical-align:top; background:#f8fafc;">4. Referensi</td><td style="border:1px solid #000; padding:6px 9px; text-align:justify; white-space:pre-line;">${escapeHtml(d.referensi)}</td></tr>
        <tr><td style="border:1px solid #000; font-weight:bold; padding:6px 8px; vertical-align:top; background:#f8fafc;">5. Prosedur / Langkah-Langkah</td><td style="border:1px solid #000; padding:0;"><table style="width:100%; border-collapse:collapse;"><tbody>${langkahRows}</tbody></table></td></tr>
        ${d.showFlowchart !== false ? `<tr><td style="border:1px solid #000; font-weight:bold; padding:6px 8px; vertical-align:top; background:#f8fafc;">6. Bagan Alir</td><td style="border:1px solid #000; padding:6px 8px;">${buildSopFlowchartHtml(d.langkah)}</td></tr>` : ''}
        <tr><td style="border:1px solid #000; font-weight:bold; padding:6px 8px; vertical-align:top; background:#f8fafc;">7. Unit Terkait</td><td style="border:1px solid #000; padding:6px 9px; text-align:justify;">${escapeHtml(d.unitTerkait)}</td></tr>
        <tr><td style="border:1px solid #000; font-weight:bold; padding:6px 8px; vertical-align:top; background:#f8fafc;">8. Dokumen Terkait</td><td style="border:1px solid #000; padding:6px 9px; text-align:justify;">${escapeHtml(d.dokumenTerkait)}</td></tr>
        <tr><td style="border:1px solid #000; font-weight:bold; padding:6px 8px; vertical-align:top; background:#f8fafc;">9. Rekaman Historis Perubahan</td><td style="border:1px solid #000; padding:0;">
          <table style="width:100%; border-collapse:collapse; font-size:8.5pt;">
            <thead><tr style="background:#f1f5f9;"><th style="border:1px solid #000; width:8%; padding:4px;">No</th><th style="border:1px solid #000; width:28%; padding:4px;">Yang Diubah</th><th style="border:1px solid #000; width:38%; padding:4px;">Isi Perubahan</th><th style="border:1px solid #000; width:26%; padding:4px;">Tgl. Mulai Diberlakukan</th></tr></thead>
            <tbody>${histRows || '<tr><td colspan="4" style="border:1px solid #000; padding:5px; text-align:center;">-</td></tr>'}</tbody>
          </table>
        </td></tr>
      </table>
    `;
  }

  if (type === 'UNDANGAN') {
    const d = docData.UNDANGAN;
    return `
      ${kop}
      <table style="width:100%; margin-bottom:14px;">
        <tr>
          <td style="width:55%; vertical-align:top;">
            <table style="border-collapse:collapse;">
              <tr><td style="width:78px; vertical-align:top;">Nomor</td><td style="vertical-align:top;">: ${escapeHtml(d.nomor)}</td></tr>
              <tr><td style="vertical-align:top;">Sifat</td><td style="vertical-align:top;">: ${escapeHtml(d.sifat)}</td></tr>
              <tr><td style="vertical-align:top;">Lampiran</td><td style="vertical-align:top;">: ${escapeHtml(d.lampiran)}</td></tr>
              <tr><td style="vertical-align:top;">Perihal</td><td style="vertical-align:top;">: <strong>${escapeHtml(d.perihal)}</strong></td></tr>
            </table>
          </td>
          <td style="width:45%; vertical-align:top; padding-left:16px;">
            <div>${escapeHtml(pkmConfig.kota)}, ${escapeHtml(d.tanggalSurat)}</div><br/>
            <div>Kepada</div>
            <strong>${escapeHtml(d.kepada).replace(/\n/g, '<br/>')}</strong><br/>
            <div>di —</div>
            <div style="padding-left:22px;"><strong>${escapeHtml(d.tempatTujuan)}</strong></div>
          </td>
        </tr>
      </table>
      <div style="text-align:justify;">
        <p style="margin:0 0 10px 0; text-indent:36px;">${escapeHtml(d.pembuka)}</p>
        <table style="width:92%; margin:10px auto; border-collapse:collapse;">
          <tr><td style="width:28%; font-weight:bold; padding:3px 0; vertical-align:top;">Hari / Tanggal</td><td style="width:3%; vertical-align:top;">:</td><td style="width:69%;">${escapeHtml(d.hariTgl)}</td></tr>
          <tr><td style="font-weight:bold; padding:3px 0; vertical-align:top;">Waktu</td><td style="vertical-align:top;">:</td><td>${escapeHtml(d.waktu)}</td></tr>
          <tr><td style="font-weight:bold; padding:3px 0; vertical-align:top;">Tempat</td><td style="vertical-align:top;">:</td><td>${escapeHtml(d.tempatAcara)}</td></tr>
          <tr><td style="font-weight:bold; padding:3px 0; vertical-align:top;">Agenda Acara</td><td style="vertical-align:top;">:</td><td><strong>${escapeHtml(d.agendaAcara)}</strong></td></tr>
          ${d.pakaian ? `<tr><td style="font-weight:bold; padding:3px 0; vertical-align:top;">Pakaian</td><td style="vertical-align:top;">:</td><td>${escapeHtml(d.pakaian)}</td></tr>` : ''}
        </table>
        <p style="margin:10px 0 0 0; text-indent:36px;">${escapeHtml(d.penutup)}</p>
      </div>
      ${buildSignatureBlockHtml(d.tanggalSurat)}
      ${d.tembusan ? `<div style="font-size:${Math.max(8.5, baseFs - 1).toFixed(1)}pt; margin-top:18px;"><strong>Tembusan Yth:</strong><div style="white-space:pre-line; margin-top:3px;">${escapeHtml(d.tembusan)}</div></div>` : ''}
    `;
  }

  if (type === 'DAFTAR_HADIR') {
    const d = docData.DAFTAR_HADIR;
    const rows = [];
    let no = 1;
    if (d.isiDariPegawai) {
      pegawaiList.forEach(p => {
        const isOdd = (no % 2 === 1);
        rows.push(`
          <tr>
            <td style="border:1px solid #000; text-align:center; padding:6px 4px;">${no}</td>
            <td style="border:1px solid #000; padding:6px 8px;"><strong>${escapeHtml(p.nama)}</strong></td>
            <td style="border:1px solid #000; padding:6px 8px;">${escapeHtml(p.jabatan)}</td>
            ${d.kolomHp ? `<td style="border:1px solid #000; padding:6px 6px; font-size:9pt;">${escapeHtml(p.wa || '')}</td>` : ''}
            <td style="border:1px solid #000; padding:6px 8px; vertical-align:top; text-align:${isOdd ? 'left' : 'center'}; width:22%;">${no}. ...............</td>
          </tr>
        `);
        no++;
      });
    }
    const extraCount = Math.max(0, Math.min(60, parseInt(d.jumlahBarisKosong, 10) || 0));
    for (let i = 0; i < extraCount; i++) {
      const isOdd = (no % 2 === 1);
      rows.push(`
        <tr>
          <td style="border:1px solid #000; text-align:center; padding:10px 4px;">${no}</td>
          <td style="border:1px solid #000; padding:10px 8px;">&nbsp;</td>
          <td style="border:1px solid #000; padding:10px 8px;">&nbsp;</td>
          ${d.kolomHp ? `<td style="border:1px solid #000; padding:10px 6px;">&nbsp;</td>` : ''}
          <td style="border:1px solid #000; padding:10px 8px; vertical-align:top; text-align:${isOdd ? 'left' : 'center'};">${no}. ...............</td>
        </tr>
      `);
      no++;
    }

    return `
      ${kop}
      <div style="text-align:center; margin-bottom:14px;">
        <strong style="font-size:${(baseFs + 1).toFixed(1)}pt; text-decoration:underline; display:block;">DAFTAR HADIR PESERTA</strong>
        <strong style="display:block; margin-top:3px; text-transform:uppercase;">${escapeHtml(d.judulKegiatan)}</strong>
      </div>
      <table style="width:100%; margin-bottom:12px; font-size:${Math.max(8.5, baseFs - 0.5).toFixed(1)}pt;">
        <tr><td style="width:20%; font-weight:bold;">Hari / Tanggal</td><td style="width:3%;">:</td><td style="width:32%;">${escapeHtml(d.hariTgl)}</td><td style="width:16%; font-weight:bold;">Tempat</td><td style="width:3%;">:</td><td style="width:26%;">${escapeHtml(d.tempat)}</td></tr>
        <tr><td style="font-weight:bold;">Waktu</td><td>:</td><td>${escapeHtml(d.waktu)}</td><td style="font-weight:bold;">Pimpinan</td><td>:</td><td>${escapeHtml(d.pimpinanRapat)}</td></tr>
      </table>
      <table style="width:100%; border-collapse:collapse; border:1px solid #000; font-size:${Math.max(8.5, baseFs - 1).toFixed(1)}pt;">
        <thead><tr style="background:#f1f5f9;">
          <th style="border:1px solid #000; width:6%; padding:7px 4px; text-align:center;">No</th>
          <th style="border:1px solid #000; width:${d.kolomHp ? '30%' : '36%'}; padding:7px 8px; text-align:left;">Nama Lengkap</th>
          <th style="border:1px solid #000; width:${d.kolomHp ? '26%' : '34%'}; padding:7px 8px; text-align:left;">Jabatan / Unit / Instansi</th>
          ${d.kolomHp ? `<th style="border:1px solid #000; width:16%; padding:7px 6px; text-align:left;">No. HP / WA</th>` : ''}
          <th style="border:1px solid #000; width:22%; padding:7px 8px; text-align:center;">Tanda Tangan</th>
        </tr></thead>
        <tbody>${rows.join('')}</tbody>
      </table>
      ${buildSignatureBlockHtml(d.tanggalSurat)}
    `;
  }

  if (type === 'NOTULEN') {
    const d = docData.NOTULEN;
    const rtlHtml = (d.rtlRows || '').split('\n').filter(Boolean).map((line, i) => {
      const c = line.split('|').map(s => s.trim());
      return `<tr>
        <td style="border:1px solid #000; text-align:center; padding:5px;">${i + 1}</td>
        <td style="border:1px solid #000; padding:5px 7px;">${escapeHtml(c[0] || '')}</td>
        <td style="border:1px solid #000; padding:5px 7px;">${escapeHtml(c[1] || '')}</td>
        <td style="border:1px solid #000; padding:5px 7px; text-align:center;">${escapeHtml(c[2] || '')}</td>
        <td style="border:1px solid #000; padding:5px 7px;">${escapeHtml(c[3] || '')}</td>
      </tr>`;
    }).join('');

    return `
      ${kop}
      <div style="text-align:center; margin-bottom:14px;">
        <strong style="font-size:${(baseFs + 1).toFixed(1)}pt; text-decoration:underline; display:block;">NOTULEN RAPAT / PERTEMUAN</strong>
        <span>Nomor: ${escapeHtml(d.nomor)}</span>
      </div>
      <table style="width:100%; border-collapse:collapse; margin-bottom:12px;">
        <tr><td style="width:24%; font-weight:bold; padding:2px 0;">Kegiatan / Rapat</td><td style="width:3%;">:</td><td><strong>${escapeHtml(d.judulRapat)}</strong></td></tr>
        <tr><td style="font-weight:bold; padding:2px 0;">Hari / Tanggal</td><td>:</td><td>${escapeHtml(d.hariTgl)}</td></tr>
        <tr><td style="font-weight:bold; padding:2px 0;">Waktu / Tempat</td><td>:</td><td>${escapeHtml(d.waktu)} • ${escapeHtml(d.tempat)}</td></tr>
        <tr><td style="font-weight:bold; padding:2px 0;">Pimpinan Rapat</td><td>:</td><td>${escapeHtml(d.pimpinanRapat)}</td></tr>
        <tr><td style="font-weight:bold; padding:2px 0;">Notulis</td><td>:</td><td>${escapeHtml(d.notulis)}</td></tr>
        <tr><td style="font-weight:bold; padding:2px 0;">Peserta Hadir</td><td>:</td><td>${escapeHtml(d.jumlahPeserta)} (Daftar Hadir Terlampir)</td></tr>
      </table>
      <div style="margin-bottom:10px;">
        <strong>A. SUSUNAN ACARA / AGENDA</strong>
        <div style="white-space:pre-line; padding-left:16px; margin-top:4px; text-align:justify;">${escapeHtml(d.agenda)}</div>
      </div>
      <div style="margin-bottom:12px;">
        <strong>B. JALANNYA RAPAT &amp; PEMBAHASAN</strong>
        <div style="white-space:pre-line; padding-left:16px; margin-top:4px; text-align:justify;">${escapeHtml(d.pembahasan)}</div>
      </div>
      <div style="margin-bottom:16px;">
        <strong>C. KESIMPULAN &amp; RENCANA TINDAK LANJUT (RTL)</strong>
        <table style="width:100%; border-collapse:collapse; border:1px solid #000; margin-top:6px; font-size:${Math.max(8.5, baseFs - 1).toFixed(1)}pt;">
          <thead><tr style="background:#f1f5f9;">
            <th style="border:1px solid #000; width:6%; padding:5px;">No</th>
            <th style="border:1px solid #000; width:36%; padding:5px 7px; text-align:left;">Kegiatan / Rencana Tindak Lanjut</th>
            <th style="border:1px solid #000; width:22%; padding:5px 7px; text-align:left;">Penanggung Jawab</th>
            <th style="border:1px solid #000; width:16%; padding:5px 7px; text-align:center;">Target Waktu</th>
            <th style="border:1px solid #000; width:20%; padding:5px 7px; text-align:left;">Indikator / Ket.</th>
          </tr></thead>
          <tbody>${rtlHtml}</tbody>
        </table>
      </div>
      <table style="width:100%; margin-top:20px; break-inside:avoid;">
        <tr>
          <td style="width:50%; text-align:center; vertical-align:top;">
            <div>Mengetahui,</div>
            <div>Kepala ${escapeHtml(pkmConfig.pkm)}</div>
            ${buildSignVisualHtml()}
            <strong style="text-decoration:underline;">${escapeHtml(pkmConfig.kapusNama)}</strong><br/>
            <span>NIP. ${escapeHtml(pkmConfig.kapusNip)}</span>
          </td>
          <td style="width:50%; text-align:center; vertical-align:top;">
            <div>${escapeHtml(pkmConfig.kota)}, ${escapeHtml(d.tanggalSurat)}</div>
            <div>Notulis,</div>
            <div style="height:58px;"></div>
            <strong style="text-decoration:underline;">${escapeHtml(pkmConfig.katuNama)}</strong><br/>
            <span>NIP. ${escapeHtml(pkmConfig.katuNip)}</span>
          </td>
        </tr>
      </table>
    `;
  }

  if (type === 'SURAT_KELUAR') {
    const d = docData.SURAT_KELUAR;
    return `
      ${kop}
      <table style="width:100%; margin-bottom:14px;">
        <tr>
          <td style="width:55%; vertical-align:top;">
            <table style="border-collapse:collapse;">
              <tr><td style="width:78px; vertical-align:top;">Nomor</td><td style="vertical-align:top;">: ${escapeHtml(d.nomor)}</td></tr>
              <tr><td style="vertical-align:top;">Sifat</td><td style="vertical-align:top;">: ${escapeHtml(d.sifat)}</td></tr>
              <tr><td style="vertical-align:top;">Lampiran</td><td style="vertical-align:top;">: ${escapeHtml(d.lampiran)}</td></tr>
              <tr><td style="vertical-align:top;">Perihal</td><td style="vertical-align:top;">: <strong>${escapeHtml(d.perihal)}</strong></td></tr>
            </table>
          </td>
          <td style="width:45%; vertical-align:top; padding-left:16px;">
            <div>${escapeHtml(pkmConfig.kota)}, ${escapeHtml(d.tanggalSurat)}</div><br/>
            <div>Kepada</div>
            <strong>${escapeHtml(d.kepada).replace(/\n/g, '<br/>')}</strong><br/>
            <div>di —</div>
            <div style="padding-left:22px;"><strong>${escapeHtml(d.tempatTujuan)}</strong></div>
          </td>
        </tr>
      </table>
      <div style="text-align:justify; white-space:pre-line; margin-bottom:14px;">${escapeHtml(d.isiSurat)}</div>
      ${buildSignatureBlockHtml(d.tanggalSurat)}
      ${d.tembusan ? `<div style="font-size:${Math.max(8.5, baseFs - 1).toFixed(1)}pt; margin-top:18px;"><strong>Tembusan Yth:</strong><div style="white-space:pre-line; margin-top:3px;">${escapeHtml(d.tembusan)}</div></div>` : ''}
    `;
  }

  if (type === 'DISPOSISI') {
    const d = docData.DISPOSISI;
    const sifatOpts = ['Sangat Segera', 'Segera', 'Rahasia', 'Biasa'];
    const unitOpts = [
      'Kasubbag Tata Usaha (Klaster 1)',
      'PJ Klaster 2 (Ibu & Anak)',
      'PJ Klaster 3 (Dewasa & Lansia)',
      'PJ Klaster 4 (P2P & Kesling)',
      'Koordinator Lintas Klaster (IGD/Farmasi/Lab)',
      'Bendahara BOK / BLUD / Pengurus Barang'
    ];
    const instrOpts = [
      'Tanggapan dan Saran', 'Proses Lebih Lanjut', 'Koordinasikan / Konfirmasikan',
      'Jadwalkan / Hadiri Mewakili', 'Buat Konsep Jawaban', 'Untuk Diketahui / Arsipkan'
    ];
    const chk = (arr, val) => (Array.isArray(arr) && arr.includes(val)) ? '☑' : '☐';

    return `
      ${kop}
      <div style="text-align:center; font-weight:bold; font-size:${(baseFs + 1).toFixed(1)}pt; margin-bottom:10px; letter-spacing:1px;">LEMBAR DISPOSISI</div>
      <table style="width:100%; border-collapse:collapse; border:2px solid #000; font-size:${Math.max(8.5, baseFs - 0.5).toFixed(1)}pt;">
        <tr>
          <td style="width:52%; border:1px solid #000; padding:7px 9px; vertical-align:top;">
            <div><strong>Surat Dari :</strong> ${escapeHtml(d.suratDari)}</div>
            <div style="margin-top:4px;"><strong>No. Surat :</strong> ${escapeHtml(d.nomorSurat)}</div>
            <div style="margin-top:4px;"><strong>Tgl. Surat :</strong> ${escapeHtml(d.tglSurat)}</div>
          </td>
          <td style="width:48%; border:1px solid #000; padding:7px 9px; vertical-align:top;">
            <div><strong>Diterima Tgl :</strong> ${escapeHtml(d.tglTerima)}</div>
            <div style="margin-top:4px;"><strong>No. Agenda :</strong> ${escapeHtml(d.nomorAgenda)}</div>
            <div style="margin-top:6px;"><strong>Sifat :</strong><br/>
              ${sifatOpts.map(s => `<span style="margin-right:8px;">${d.sifat === s ? '☑' : '☐'} ${s}</span>`).join('')}
            </div>
          </td>
        </tr>
        <tr><td colspan="2" style="border:1px solid #000; padding:8px 9px;"><strong>Perihal :</strong><br/>${escapeHtml(d.perihal)}</td></tr>
        <tr>
          <td style="border:1px solid #000; padding:8px 9px; vertical-align:top;">
            <strong>Diteruskan Kepada Sdr. :</strong>
            <div style="margin-top:6px; line-height:1.55;">${unitOpts.map(u => `<div>${chk(d.diteruskanKe, u)} ${escapeHtml(u)}</div>`).join('')}</div>
          </td>
          <td style="border:1px solid #000; padding:8px 9px; vertical-align:top;">
            <strong>Dengan Hormat Harap :</strong>
            <div style="margin-top:6px; line-height:1.55;">${instrOpts.map(ins => `<div>${chk(d.instruksi, ins)} ${escapeHtml(ins)}</div>`).join('')}</div>
          </td>
        </tr>
        <tr>
          <td colspan="2" style="border:1px solid #000; padding:10px 10px 14px 10px; vertical-align:top;">
            <strong>Catatan / Arahan Kepala Puskesmas :</strong>
            <p style="margin:8px 0 18px 0; white-space:pre-line;">${escapeHtml(d.catatan)}</p>
            <div style="text-align:right; margin-top:14px;">
              <div>Paraf / Tanda Tangan Kepala Puskesmas</div>
              <div style="height:46px;"></div>
              <strong><u>${escapeHtml(pkmConfig.kapusNama)}</u></strong><br/>
              <span>NIP. ${escapeHtml(pkmConfig.kapusNip)}</span>
            </div>
          </td>
        </tr>
      </table>
    `;
  }

  if (type === 'SKMT') {
    const d = docData.SKMT;
    const p = pegawaiList.find(x => x.id === d.pegawaiId) || pegawaiList[0] || { nama: '-', nip: '-', pangkat: '-', jabatan: '-' };
    return `
      ${kop}
      <div style="text-align:center; margin-bottom:18px;">
        <strong style="font-size:${(baseFs + 1).toFixed(1)}pt; text-decoration:underline; display:block;">${escapeHtml((d.jenisSub || '').toUpperCase())}</strong>
        <span>Nomor: ${escapeHtml(d.nomor)}</span>
      </div>
      <div style="text-align:justify;">
        <p style="margin:0 0 10px 0;">Yang bertanda tangan di bawah ini Kepala ${escapeHtml(pkmConfig.pkm)} ${escapeHtml(pkmConfig.dinkes)} ${escapeHtml(pkmConfig.pemda)}, menerangkan dengan sesungguhnya bahwa:</p>
        <table style="width:90%; margin:8px auto; border-collapse:collapse;">
          <tr><td style="width:32%; padding:3px 0;">Nama Pejabat</td><td style="width:4%;">:</td><td style="width:64%; font-weight:bold;">${escapeHtml(pkmConfig.kapusNama)}</td></tr>
          <tr><td style="padding:3px 0;">NIP</td><td>:</td><td>${escapeHtml(pkmConfig.kapusNip)}</td></tr>
          <tr><td style="padding:3px 0;">Pangkat / Golongan</td><td>:</td><td>${escapeHtml(pkmConfig.kapusPangkat)}</td></tr>
          <tr><td style="padding:3px 0;">Jabatan</td><td>:</td><td>Kepala ${escapeHtml(pkmConfig.pkm)}</td></tr>
        </table>
        <p style="margin:10px 0;">Dengan ini menyatakan / menerangkan bahwa pegawai tersebut di bawah ini:</p>
        <table style="width:90%; margin:8px auto; border-collapse:collapse;">
          <tr><td style="width:32%; padding:3px 0;">Nama Lengkap</td><td style="width:4%;">:</td><td style="width:64%; font-weight:bold;">${escapeHtml(p.nama)}</td></tr>
          <tr><td style="padding:3px 0;">NIP / NI PPPK</td><td>:</td><td>${escapeHtml(p.nip)}</td></tr>
          <tr><td style="padding:3px 0;">Pangkat / Golongan</td><td>:</td><td>${escapeHtml(p.pangkat)}</td></tr>
          <tr><td style="padding:3px 0;">Jabatan / Klaster ILP</td><td>:</td><td>${escapeHtml(p.jabatan)}</td></tr>
        </table>
        <p style="margin:12px 0 10px 0; text-indent:36px;">${escapeHtml(d.isiKeterangan)}</p>
        <p style="margin:0; text-indent:36px;">Demikian surat keterangan ini dibuat dengan sebenarnya untuk dipergunakan sebagaimana mestinya dalam rangka: <strong>${escapeHtml(d.keperluan)}</strong>.</p>
      </div>
      ${buildSignatureBlockHtml(d.tanggalSurat)}
    `;
  }

  if (type === 'BAST') {
    const d = docData.BAST;
    const itemRows = (d.itemsText || '').split('\n').filter(Boolean).map((line, i) => {
      const c = line.split('|').map(x => x.trim());
      return `<tr>
        <td style="border:1px solid #000; text-align:center; padding:5px;">${i + 1}</td>
        <td style="border:1px solid #000; padding:5px 7px;">${escapeHtml(c[0] || '')}</td>
        <td style="border:1px solid #000; text-align:center; padding:5px;">${escapeHtml(c[1] || '')}</td>
        <td style="border:1px solid #000; text-align:center; padding:5px;">${escapeHtml(c[2] || '')}</td>
        <td style="border:1px solid #000; padding:5px 7px;">${escapeHtml(c[3] || '')}</td>
      </tr>`;
    }).join('');

    return `
      ${kop}
      <div style="text-align:center; margin-bottom:14px;">
        <strong style="font-size:${(baseFs + 1).toFixed(1)}pt; text-decoration:underline; display:block;">${escapeHtml(d.judul)}</strong>
        <span>Nomor: ${escapeHtml(d.nomor)}</span>
      </div>
      <div style="text-align:justify;">
        <p style="margin:0 0 10px 0;">Pada ${escapeHtml(d.hariTglText)}, kami yang bertanda tangan di bawah ini:</p>
        <table style="width:94%; margin:6px auto 10px auto; border-collapse:collapse;">
          <tr><td style="width:5%; vertical-align:top; font-weight:bold;">1.</td><td style="width:24%;">Nama</td><td style="width:3%;">:</td><td><strong>${escapeHtml(d.pihak1Nama)}</strong></td></tr>
          <tr><td></td><td>NIP</td><td>:</td><td>${escapeHtml(d.pihak1Nip)}</td></tr>
          <tr><td></td><td>Jabatan</td><td>:</td><td>${escapeHtml(d.pihak1Jabatan)}<br/>Selanjutnya disebut <strong>PIHAK KESATU</strong>.</td></tr>
          <tr><td colspan="4" style="height:6px;"></td></tr>
          <tr><td style="vertical-align:top; font-weight:bold;">2.</td><td>Nama</td><td>:</td><td><strong>${escapeHtml(d.pihak2Nama)}</strong></td></tr>
          <tr><td></td><td>NIP</td><td>:</td><td>${escapeHtml(d.pihak2Nip)}</td></tr>
          <tr><td></td><td>Jabatan</td><td>:</td><td>${escapeHtml(d.pihak2Jabatan)}<br/>Selanjutnya disebut <strong>PIHAK KEDUA</strong>.</td></tr>
        </table>
        <p style="margin:8px 0;">${escapeHtml(d.uraian)}</p>
        <table style="width:100%; border-collapse:collapse; border:1px solid #000; margin:8px 0 12px 0; font-size:${Math.max(8.5, baseFs - 1).toFixed(1)}pt;">
          <thead><tr style="background:#f1f5f9;">
            <th style="border:1px solid #000; width:6%; padding:5px;">No</th>
            <th style="border:1px solid #000; width:36%; padding:5px 7px; text-align:left;">Nama Barang / Uraian</th>
            <th style="border:1px solid #000; width:14%; padding:5px;">Jumlah</th>
            <th style="border:1px solid #000; width:18%; padding:5px;">Kondisi</th>
            <th style="border:1px solid #000; width:26%; padding:5px 7px; text-align:left;">Lokasi / Keterangan</th>
          </tr></thead>
          <tbody>${itemRows}</tbody>
        </table>
        <p style="margin:0;">${escapeHtml(d.penutup)}</p>
      </div>
      <table style="width:100%; margin-top:20px; break-inside:avoid;">
        <tr>
          <td style="width:50%; text-align:center; vertical-align:top;">
            <div>PIHAK KEDUA (Yang Menerima),</div>
            <div style="height:56px;"></div>
            <strong style="text-decoration:underline;">${escapeHtml(d.pihak2Nama)}</strong><br/>
            <span>NIP. ${escapeHtml(d.pihak2Nip)}</span>
          </td>
          <td style="width:50%; text-align:center; vertical-align:top;">
            <div>PIHAK KESATU (Yang Menyerahkan),</div>
            <div style="height:56px;"></div>
            <strong style="text-decoration:underline;">${escapeHtml(d.pihak1Nama)}</strong><br/>
            <span>NIP. ${escapeHtml(d.pihak1Nip)}</span>
          </td>
        </tr>
        <tr>
          <td colspan="2" style="text-align:center; padding-top:18px;">
            <div>Mengetahui,</div>
            <div>Kepala ${escapeHtml(pkmConfig.pkm)}</div>
            ${buildSignVisualHtml()}
            <strong style="text-decoration:underline;">${escapeHtml(pkmConfig.kapusNama)}</strong><br/>
            <span>NIP. ${escapeHtml(pkmConfig.kapusNip)}</span>
          </td>
        </tr>
      </table>
    `;
  }

  // CUTI
  const d = docData.CUTI;
  const p = pegawaiList.find(x => x.id === d.pegawaiId) || pegawaiList[0] || { nama: '-', nip: '-', pangkat: '-', jabatan: '-' };
  return `
    ${kop}
    <div style="text-align:center; margin-bottom:14px;">
      <strong style="font-size:${(baseFs + 1).toFixed(1)}pt; text-decoration:underline; display:block;">FORMULIR PERMINTAAN DAN PEMBERIAN CUTI PEGAWAI</strong>
      <span>Nomor: ${escapeHtml(d.nomor)}</span>
    </div>
    <table style="width:100%; border-collapse:collapse; border:1px solid #000; font-size:${Math.max(8.5, baseFs - 0.5).toFixed(1)}pt;">
      <tr style="background:#f1f5f9;"><td colspan="4" style="border:1px solid #000; padding:5px 8px; font-weight:bold;">I. DATA PEGAWAI</td></tr>
      <tr><td style="border:1px solid #000; padding:5px 7px; width:20%;">Nama</td><td style="border:1px solid #000; padding:5px 7px; width:30%;"><strong>${escapeHtml(p.nama)}</strong></td><td style="border:1px solid #000; padding:5px 7px; width:18%;">NIP / NI PPPK</td><td style="border:1px solid #000; padding:5px 7px; width:32%;">${escapeHtml(p.nip)}</td></tr>
      <tr><td style="border:1px solid #000; padding:5px 7px;">Jabatan</td><td style="border:1px solid #000; padding:5px 7px;">${escapeHtml(p.jabatan)}</td><td style="border:1px solid #000; padding:5px 7px;">Pangkat / Gol.</td><td style="border:1px solid #000; padding:5px 7px;">${escapeHtml(p.pangkat)}</td></tr>
      <tr><td style="border:1px solid #000; padding:5px 7px;">Unit Kerja</td><td colspan="3" style="border:1px solid #000; padding:5px 7px;">${escapeHtml(pkmConfig.pkm)} — ${escapeHtml(p.klaster || '')}</td></tr>

      <tr style="background:#f1f5f9;"><td colspan="4" style="border:1px solid #000; padding:5px 8px; font-weight:bold;">II. JENIS CUTI YANG DIAMBIL &amp; ALASAN</td></tr>
      <tr><td style="border:1px solid #000; padding:5px 7px;">Jenis Cuti</td><td colspan="3" style="border:1px solid #000; padding:5px 7px;"><strong>${escapeHtml(d.jenisCuti)}</strong> (Sisa Cuti Tahun Berjalan: ${escapeHtml(d.sisaCutiN)})</td></tr>
      <tr><td style="border:1px solid #000; padding:5px 7px;">Alasan Cuti</td><td colspan="3" style="border:1px solid #000; padding:5px 7px;">${escapeHtml(d.alasan)}</td></tr>

      <tr style="background:#f1f5f9;"><td colspan="4" style="border:1px solid #000; padding:5px 8px; font-weight:bold;">III. LAMANYA CUTI &amp; ALAMAT SELAMA MENJALANKAN CUTI</td></tr>
      <tr><td style="border:1px solid #000; padding:5px 7px;">Selama</td><td style="border:1px solid #000; padding:5px 7px;"><strong>${escapeHtml(d.lamaCuti)}</strong></td><td style="border:1px solid #000; padding:5px 7px;">Mulai s.d.</td><td style="border:1px solid #000; padding:5px 7px;">${escapeHtml(d.tglMulai)} s.d. ${escapeHtml(d.tglSelesai)}</td></tr>
      <tr><td style="border:1px solid #000; padding:5px 7px;">Alamat &amp; HP</td><td colspan="3" style="border:1px solid #000; padding:5px 7px;">${escapeHtml(d.alamatCuti)}</td></tr>

      <tr style="background:#f1f5f9;"><td colspan="2" style="border:1px solid #000; padding:5px 8px; font-weight:bold;">IV. PERTIMBANGAN KASUBBAG TATA USAHA</td><td colspan="2" style="border:1px solid #000; padding:5px 8px; font-weight:bold;">V. KEPUTUSAN PEJABAT BERWENANG</td></tr>
      <tr>
        <td colspan="2" style="border:1px solid #000; padding:8px; vertical-align:top; text-align:center;">
          <div style="text-align:left; margin-bottom:10px;">Catatan: ${escapeHtml(d.catatanKatu)}</div>
          <div>Kasubbag Tata Usaha</div>
          <div style="height:46px;"></div>
          <strong><u>${escapeHtml(pkmConfig.katuNama)}</u></strong><br/>NIP. ${escapeHtml(pkmConfig.katuNip)}
        </td>
        <td colspan="2" style="border:1px solid #000; padding:8px; vertical-align:top; text-align:center;">
          <div style="font-weight:bold; margin-bottom:10px;">Status: [ ${escapeHtml(d.keputusanKapus)} ]</div>
          <div>Kepala ${escapeHtml(pkmConfig.pkm)}</div>
          ${buildSignVisualHtml()}
          <strong><u>${escapeHtml(pkmConfig.kapusNama)}</u></strong><br/>NIP. ${escapeHtml(pkmConfig.kapusNip)}
        </td>
      </tr>
    </table>
    <div style="margin-top:14px; text-align:right; font-size:${Math.max(8.5, baseFs - 0.5).toFixed(1)}pt;">
      ${escapeHtml(pkmConfig.kota)}, ${escapeHtml(d.tanggalSurat)} — Pemohon: <strong>${escapeHtml(p.nama)}</strong>
    </div>
  `;
}
