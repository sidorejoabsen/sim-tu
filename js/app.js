/* ============================================================================
   APP CORE v3.0 — State, Page Studio (Kertas/Huruf/Margin/Logo), Form 12 Template,
   SDM Pegawai, Buku Agenda, Ekspor Word (.doc) Presisi
   Lisensi Resmi: Arraihan Academy
   ============================================================================ */

var pkmConfig = window.pkmConfig = {
  pemda: 'PEMERINTAH KABUPATEN NUSANTARA',
  dinkes: 'DINAS KESEHATAN',
  pkm: 'UPTD PUSKESMAS MEKAR JAYA',
  kode: 'PKM-MJ',
  kota: 'Mekar Jaya',
  alamat: 'Jl. Raya Kesehatan No. 45, Kec. Mekar Jaya, Kode Pos 40123 • Telp. (021) 5550192 • Email: pkm.mekarjaya@nusantarakab.go.id',
  kapusNama: 'dr. H. Hendra Wijaya, M.K.M.',
  kapusNip: '19780514 200604 1 009',
  kapusPangkat: 'Pembina / IV.a',
  katuNama: 'Siti Aminah, S.K.M., M.Kes.',
  katuNip: '19830921 200902 2 003',
  bendaharaNama: 'Siti Aminah, S.K.M., M.Kes.',
  bendaharaNip: '19830921 200902 2 003',
  logoKab: '',
  logoPkm: '',
  ttdScan: ''
};

const PAPER_PRESETS = {
  A4:     { w: 210,   h: 297,   label: 'A4 (210 × 297 mm)' },
  F4:     { w: 215,   h: 330,   label: 'F4 / Folio (215 × 330 mm)' },
  LETTER: { w: 215.9, h: 279.4, label: 'Letter / Kuarto (216 × 279 mm)' },
  LEGAL:  { w: 215.9, h: 355.6, label: 'Legal (216 × 356 mm)' },
  A5:     { w: 148,   h: 210,   label: 'A5 (148 × 210 mm)' },
  CUSTOM: { w: 210,   h: 297,   label: 'Ukuran Kustom (mm)' }
};

var pageSetup = window.pageSetup = {
  paper: 'A4',
  orientation: 'portrait', // 'portrait' | 'landscape'
  customW: 210,
  customH: 297,
  fontFamily: '"Bookman Old Style", Georgia, serif',
  fontSize: 11,
  lineHeight: 1.35,
  marginTop: 2.0,
  marginRight: 2.0,
  marginBottom: 2.0,
  marginLeft: 2.5,
  logoSize: 64,
  showLogoKab: true,
  showLogoPkm: true,
  kopBorder: 'double',      // 'double' | 'thick-thin' | 'single'
  signatureMode: 'basah',   // 'basah' | 'tte' | 'scan'
  signatoryRole: 'kapus'    // 'kapus' | 'plt' | 'plh' | 'an_katu'
};

var pegawaiList = [
  { id: 'p1', nama: 'dr. H. Hendra Wijaya, M.K.M.', nip: '19780514 200604 1 009', pangkat: 'Pembina / IV.a', jabatan: 'Kepala UPTD Puskesmas', klaster: 'Klaster 1 (Manajemen/TU)', wa: '081211112222' },
  { id: 'p2', nama: 'Siti Aminah, S.K.M., M.Kes.', nip: '19830921 200902 2 003', pangkat: 'Penata Tk. I / III.d', jabatan: 'Kepala Subbagian Tata Usaha (PJ Klaster 1)', klaster: 'Klaster 1 (Manajemen/TU)', wa: '081233334444' },
  { id: 'p3', nama: 'Bd. Ratna Dewi, S.Tr.Keb.', nip: '19881105 201403 2 001', pangkat: 'Penata / III.c', jabatan: 'Bidan Ahli Muda (PJ Klaster 2 Ibu & Anak)', klaster: 'Klaster 2 (Ibu & Anak)', wa: '081355556666' },
  { id: 'p4', nama: 'Ns. Budi Santoso, S.Kep.', nip: '19910218 201903 1 005', pangkat: 'Penata Muda Tk. I / III.b', jabatan: 'Perawat Ahli Pertama (PJ Klaster 3)', klaster: 'Klaster 3 (Usia Dewasa & Lansia)', wa: '081377778888' },
  { id: 'p5', nama: 'Rizky Pratama, S.K.M.', nip: '19940710 202203 1 002', pangkat: 'PPPK Gol. IX', jabatan: 'Epidemiolog Kesehatan (PJ Klaster 4)', klaster: 'Klaster 4 (Penanggulangan P2P & Kesling)', wa: '081399990000' }
];

var agendaList = [
  { id: 'AG-001', tanggal: '2026-10-28', jenis: 'SPT', nomor: '800.1.11.1/142/PKM-MJ/X/2026', perihal: 'Pelaksanaan Posyandu Siklus Hidup (ILP) & Pemantauan Tumbuh Kembang Balita', tujuan: 'Desa Sukamaju (Posyandu Melati 1 & 2)' },
  { id: 'AG-002', tanggal: '2026-10-25', jenis: 'SK', nomor: '400.7.22/018/SK/PKM-MJ/X/2026', perihal: 'Penetapan Tim Pelaksana Integrasi Pelayanan Kesehatan Primer (ILP)', tujuan: 'Seluruh Pegawai UPTD Puskesmas' },
  { id: 'AG-003', tanggal: '2026-10-22', jenis: 'SOP', nomor: '400.7.22/SOP-045/PKM-MJ/2026', perihal: 'SOP Pengelolaan Surat Masuk, Surat Keluar, dan Kearsipan Dinamis Tata Usaha', tujuan: 'Klaster 1 (Manajemen Ketatausahaan)' },
  { id: 'AG-004', tanggal: '2026-10-19', jenis: 'UNDANGAN', nomor: '000.1.5/210/PKM-MJ/X/2026', perihal: 'Undangan Lokakarya Mini Tribulanan Lintas Sektor Kecamatan', tujuan: 'Camat, Kapolsek, Danramil, Kepala Desa' }
];

var currentDocType = 'SPT';
var activeDocCategory = 'ALL';
var isMobileFitZoom = true;
var docData = JSON.parse(JSON.stringify(defaultDocData));

// Debounced instant paper render (zero lag while typing)
let _renderRaf = null;
function schedulePaperRender() {
  if (_renderRaf) cancelAnimationFrame(_renderRaf);
  _renderRaf = requestAnimationFrame(() => {
    renderDocumentPaper();
    _renderRaf = null;
  });
}

// ============================================================================
// PAGE & TYPOGRAPHY STUDIO (Kertas, Ukuran, Huruf, Margin, Logo)
// ============================================================================
function getEffectivePaperDimensions() {
  const base = pageSetup.paper === 'CUSTOM'
    ? { w: Math.max(80, Math.min(450, parseFloat(pageSetup.customW) || 210)), h: Math.max(100, Math.min(600, parseFloat(pageSetup.customH) || 297)) }
    : (PAPER_PRESETS[pageSetup.paper] || PAPER_PRESETS.A4);
  return pageSetup.orientation === 'landscape'
    ? { wMm: base.h, hMm: base.w }
    : { wMm: base.w, hMm: base.h };
}

function getShortFontName(fontStack) {
  return String(fontStack || 'Arial').split(',')[0].replace(/["']/g, '').trim();
}

function updatePageSetup(key, value, reRenderContent) {
  if (['fontSize', 'lineHeight', 'marginTop', 'marginRight', 'marginBottom', 'marginLeft', 'customW', 'customH', 'logoSize'].includes(key)) {
    const num = parseFloat(value);
    if (!isNaN(num)) pageSetup[key] = num;
  } else {
    pageSetup[key] = value;
  }

  const customWrap = $('studio-custom-size');
  if (customWrap) customWrap.classList.toggle('hidden', pageSetup.paper !== 'CUSTOM');

  applyPageSetupStyles();
  if (reRenderContent) schedulePaperRender();
  saveToBrowserBackup();
}

function applyMarginPreset(t, r, b, l, label) {
  pageSetup.marginTop = t;
  pageSetup.marginRight = r;
  pageSetup.marginBottom = b;
  pageSetup.marginLeft = l;
  syncPageSetupControls();
  applyPageSetupStyles();
  saveToBrowserBackup();
  showToast('Margin diubah: ' + label);
}

function syncPageSetupControls() {
  const setVal = (id, v) => { const el = $(id); if (el) el.value = v; };
  const setChk = (id, v) => { const el = $(id); if (el) el.checked = !!v; };
  setVal('ps-paper', pageSetup.paper);
  setVal('ps-orientation', pageSetup.orientation);
  setVal('ps-custom-w', pageSetup.customW);
  setVal('ps-custom-h', pageSetup.customH);
  setVal('ps-font', pageSetup.fontFamily);
  setVal('ps-size', pageSetup.fontSize);
  setVal('ps-lh', pageSetup.lineHeight);
  setVal('ps-mt', pageSetup.marginTop);
  setVal('ps-mr', pageSetup.marginRight);
  setVal('ps-mb', pageSetup.marginBottom);
  setVal('ps-ml', pageSetup.marginLeft);
  setVal('ps-logo-size', pageSetup.logoSize);
  setVal('ps-kop-border', pageSetup.kopBorder);
  setVal('ps-sign-mode', pageSetup.signatureMode);
  setVal('ps-sign-role', pageSetup.signatoryRole);
  setChk('ps-show-kab', pageSetup.showLogoKab !== false);
  setChk('ps-show-pkm', pageSetup.showLogoPkm !== false);
  const customWrap = $('studio-custom-size');
  if (customWrap) customWrap.classList.toggle('hidden', pageSetup.paper !== 'CUSTOM');
}

function togglePageStudioPanel() {
  const panel = $('page-studio-panel');
  if (!panel) return;
  panel.classList.toggle('hidden');
  const btn = $('btn-toggle-studio');
  if (btn) btn.classList.toggle('active', !panel.classList.contains('hidden'));
}

// ============================================================================
// LOGO KABUPATEN, LOGO PUSKESMAS & SCAN TTD
// ============================================================================
function handleLogoFileUpload(event, targetType) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function (e) {
    const img = new Image();
    img.onload = function () {
      const canvas = document.createElement('canvas');
      const maxDim = targetType === 'ttd' ? 320 : 240;
      let w = img.width, h = img.height;
      if (w > h && w > maxDim) { h = Math.round((h * maxDim) / w); w = maxDim; }
      else if (h > maxDim) { w = Math.round((w * maxDim) / h); h = maxDim; }
      canvas.width = w; canvas.height = h;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, w, h);
      const dataUrl = canvas.toDataURL('image/png', 0.92);

      if (targetType === 'kab') {
        pkmConfig.logoKab = dataUrl;
        if ($('cfg-logo-kab')) $('cfg-logo-kab').value = dataUrl;
      } else if (targetType === 'pkm') {
        pkmConfig.logoPkm = dataUrl;
        if ($('cfg-logo-pkm')) $('cfg-logo-pkm').value = dataUrl;
      } else if (targetType === 'ttd') {
        pkmConfig.ttdScan = dataUrl;
        pageSetup.signatureMode = 'scan';
        syncPageSetupControls();
      }
      renderLogoPreviewsInModal();
      renderDocumentPaper();
      saveToBrowserBackup();
      const label = targetType === 'kab' ? 'Logo Kabupaten' : (targetType === 'pkm' ? 'Logo Puskesmas' : 'Scan TTD');
      showToast(`✅ ${label} berhasil dipasang!`);
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

function updateLogoPreviewFromInput(targetType, val) {
  if (targetType === 'kab') pkmConfig.logoKab = val.trim();
  else pkmConfig.logoPkm = val.trim();
  renderLogoPreviewsInModal();
  schedulePaperRender();
}

function resetLogosToDefault() {
  pkmConfig.logoKab = '';
  pkmConfig.logoPkm = '';
  if ($('cfg-logo-kab')) $('cfg-logo-kab').value = '';
  if ($('cfg-logo-pkm')) $('cfg-logo-pkm').value = '';
  renderLogoPreviewsInModal();
  renderDocumentPaper();
  saveToBrowserBackup();
  showToast('Logo dikembalikan ke lambang standar.');
}

function getLogoKabElement(sizePx = 60) {
  if (pkmConfig.logoKab) return `<img src="${escapeHtml(pkmConfig.logoKab)}" alt="Logo Kabupaten" style="width:${sizePx}px;height:${sizePx}px;object-fit:contain;margin:0 auto;display:block;" />`;
  return `<svg viewBox="0 0 100 100" style="width:${sizePx}px;height:${sizePx}px;margin:0 auto;display:block;"><polygon points="50,5 92,22 82,75 50,95 18,75 8,22" fill="#f8fafc" stroke="#000" stroke-width="4"/><polygon points="50,18 60,38 82,38 64,52 70,74 50,60 30,74 36,52 18,38 40,38" fill="#000"/></svg>`;
}

function getLogoPkmElement(sizePx = 60) {
  if (pkmConfig.logoPkm) return `<img src="${escapeHtml(pkmConfig.logoPkm)}" alt="Logo Puskesmas" style="width:${sizePx}px;height:${sizePx}px;object-fit:contain;margin:0 auto;display:block;" />`;
  return `<svg viewBox="0 0 100 100" style="width:${sizePx}px;height:${sizePx}px;margin:0 auto;display:block;"><circle cx="50" cy="50" r="44" fill="none" stroke="#000" stroke-width="4"/><path d="M40,22 H60 V40 H78 V60 H60 V78 H40 V60 H22 V40 H40 Z" fill="#000"/></svg>`;
}

function renderLogoPreviewsInModal() {
  const boxKab = $('preview-box-logokab');
  const boxPkm = $('preview-box-logopkm');
  const quickKab = $('quick-logo-kab-prev');
  const quickPkm = $('quick-logo-pkm-prev');
  if (boxKab) boxKab.innerHTML = getLogoKabElement(48);
  if (boxPkm) boxPkm.innerHTML = getLogoPkmElement(48);
  if (quickKab) quickKab.innerHTML = getLogoKabElement(34);
  if (quickPkm) quickPkm.innerHTML = getLogoPkmElement(34);
  const navLogo = $('nav-logo-box');
  const loginLogo = $('login-logo-preview');
  if (pkmConfig.logoPkm) {
    if (navLogo) navLogo.innerHTML = `<img src="${escapeHtml(pkmConfig.logoPkm)}" class="w-8 h-8 object-contain bg-white rounded-lg p-0.5" />`;
    if (loginLogo) loginLogo.innerHTML = `<img src="${escapeHtml(pkmConfig.logoPkm)}" class="w-12 h-12 object-contain bg-white rounded-xl p-1" />`;
  }
}

// ============================================================================
// PEMILIHAN 12 TEMPLATE NASKAH DINAS
// ============================================================================
function filterDocCategory(cat) {
  activeDocCategory = cat;
  document.querySelectorAll('[data-doc-cat]').forEach(b => {
    const active = b.getAttribute('data-doc-cat') === cat;
    b.className = 'px-2.5 py-1 rounded-lg text-[11px] font-bold transition ' +
      (active ? 'bg-emerald-600 text-white shadow-sm' : 'bg-slate-100 text-slate-600 hover:bg-slate-200');
  });
  renderDocTypeButtons();
}

function renderDocTypeButtons() {
  const grid = $('doc-type-buttons');
  if (!grid) return;
  const list = activeDocCategory === 'ALL' ? DOC_CATALOG : DOC_CATALOG.filter(d => d.cat === activeDocCategory);
  grid.innerHTML = list.map(item => {
    const isAct = item.id === currentDocType;
    const cls = isAct
      ? 'doctype-btn flex items-center gap-2 p-2 rounded-xl border-2 border-emerald-600 bg-emerald-50/70 text-left transition shadow-sm'
      : 'doctype-btn flex items-center gap-2 p-2 rounded-xl border border-slate-200 hover:border-emerald-300 bg-white text-left transition';
    return `
      <button type="button" data-id="${escapeHtml(item.id)}" onclick="selectDocType(this.dataset.id)" id="doctype-${item.id}" class="${cls}">
        <div class="w-8 h-8 rounded-lg ${COLOR_MAP[item.color] || 'bg-emerald-600'} text-white flex items-center justify-center font-bold text-[10px] shrink-0">${item.badge}</div>
        <div class="overflow-hidden min-w-0">
          <div class="text-xs font-bold text-slate-900 truncate">${item.title}</div>
          <div class="text-[10px] text-slate-500 truncate">${item.sub}</div>
        </div>
      </button>
    `;
  }).join('');
}

function selectDocType(type) {
  if (!docData[type]) return;
  currentDocType = type;
  renderDocTypeButtons();
  renderDynamicForm();
  renderDocumentPaper();
}

function applyAutoNumber(fieldKey) {
  const num = generateAutoNumber(currentDocType);
  docData[currentDocType][fieldKey] = num;
  renderDynamicForm();
  renderDocumentPaper();
  showToast('⚡ Nomor otomatis dibuat: ' + num);
}

// ============================================================================
// FORM DINAMIS 12 TEMPLATE
// ============================================================================
function fieldInput(label, val, expr, opts) {
  opts = opts || {};
  const mono = opts.mono ? ' font-mono' : '';
  const bold = opts.bold ? ' font-bold' : '';
  const autoBtn = opts.autoField
    ? `<button type="button" onclick="applyAutoNumber('${opts.autoField}')" class="px-2 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 text-[10px] font-bold shrink-0">⚡ Auto</button>`
    : '';
  return `
    <div>
      <div class="flex items-center justify-between mb-1"><label class="font-semibold text-slate-700">${label}</label>${autoBtn}</div>
      <input type="text" value="${escapeHtml(val)}" oninput="${expr};schedulePaperRender()" class="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs${mono}${bold}" />
    </div>
  `;
}

function fieldArea(label, val, expr, rows) {
  return `
    <div>
      <label class="block font-semibold text-slate-700 mb-1">${label}</label>
      <textarea rows="${rows || 3}" oninput="${expr};schedulePaperRender()" class="w-full border border-slate-300 rounded-xl p-2.5 text-xs">${escapeHtml(val)}</textarea>
    </div>
  `;
}

function buildSinglePegawaiPicker(docKey, fieldKey, label) {
  const d = docData[docKey];
  const p = pegawaiList.find(x => x.id === d[fieldKey]) || pegawaiList[0] || { id: '', nama: '', nip: '', pangkat: '', jabatan: '' };
  return `
    <div class="bg-slate-50 p-3 rounded-xl border border-slate-200 space-y-2">
      <div class="flex items-center justify-between gap-2">
        <label class="font-bold text-slate-800">${label}</label>
        <button type="button" onclick="openAddPegawaiModal()" class="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-[11px]">+ Pegawai Baru</button>
      </div>
      <select onchange="docData['${docKey}']['${fieldKey}']=this.value;renderDynamicForm();renderDocumentPaper()" class="w-full border border-slate-300 rounded-xl px-3 py-2 bg-white font-semibold text-xs">
        ${pegawaiList.map(peg => `<option value="${peg.id}" ${d[fieldKey] === peg.id ? 'selected' : ''}>${escapeHtml(peg.nama)} (${escapeHtml(peg.jabatan)})</option>`).join('')}
      </select>
      ${p.id ? `
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-1">
          <input type="text" value="${escapeHtml(p.nama)}" placeholder="Nama & Gelar" oninput="quickUpdatePegawaiField('${p.id}','nama',this.value)" class="border border-slate-300 rounded-lg px-2.5 py-1.5 bg-white font-bold text-[11px]" />
          <input type="text" value="${escapeHtml(p.nip)}" placeholder="NIP / NI PPPK" oninput="quickUpdatePegawaiField('${p.id}','nip',this.value)" class="border border-slate-300 rounded-lg px-2.5 py-1.5 bg-white font-mono text-[11px]" />
          <input type="text" value="${escapeHtml(p.pangkat)}" placeholder="Pangkat / Gol" oninput="quickUpdatePegawaiField('${p.id}','pangkat',this.value)" class="border border-slate-300 rounded-lg px-2.5 py-1.5 bg-white text-[11px]" />
          <input type="text" value="${escapeHtml(p.jabatan)}" placeholder="Jabatan" oninput="quickUpdatePegawaiField('${p.id}','jabatan',this.value)" class="border border-slate-300 rounded-lg px-2.5 py-1.5 bg-white text-[11px]" />
        </div>
      ` : ''}
    </div>
  `;
}

function buildPejabatPenandatanganQuickBox() {
  return `
    <div class="pt-3 border-t border-slate-200">
      <div class="bg-emerald-50/60 border border-emerald-200 rounded-xl p-3 space-y-2">
        <div class="flex items-center justify-between gap-2">
          <span class="font-bold text-emerald-900 text-[11px]">🖋️ Penandatangan &amp; Tanggal Surat</span>
          <button type="button" onclick="openModal('modal-profil-pkm')" class="text-[10px] text-emerald-700 underline font-semibold">Atur Kop &amp; Logo</button>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
          <div>
            <label class="block text-[10px] font-semibold text-slate-600">Nama Kepala Puskesmas</label>
            <input type="text" value="${escapeHtml(pkmConfig.kapusNama)}" oninput="pkmConfig.kapusNama=this.value;syncHeaderIdentity();schedulePaperRender();saveToBrowserBackup()" class="w-full border border-slate-300 rounded-lg px-2.5 py-1.5 bg-white font-bold text-[11px]" />
          </div>
          <div>
            <label class="block text-[10px] font-semibold text-slate-600">NIP Kepala Puskesmas</label>
            <input type="text" value="${escapeHtml(pkmConfig.kapusNip)}" oninput="pkmConfig.kapusNip=this.value;syncHeaderIdentity();schedulePaperRender();saveToBrowserBackup()" class="w-full border border-slate-300 rounded-lg px-2.5 py-1.5 bg-white font-mono text-[11px]" />
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderDynamicForm() {
  const container = $('dynamic-form-container');
  const titleEl = $('form-panel-title');
  if (!container) return;

  const meta = DOC_CATALOG.find(c => c.id === currentDocType) || DOC_CATALOG[0];
  if (titleEl) titleEl.textContent = 'Isian Cepat: ' + meta.title;

  const presetSelect = $('preset-scenario-select');
  const listScenarios = scenarioPresets[currentDocType] || [];
  if (presetSelect) {
    presetSelect.innerHTML = `<option value="">-- Pilih Contoh Kasus (${listScenarios.length}) --</option>` +
      listScenarios.map((sc, i) => `<option value="${i}">${escapeHtml(sc.label)}</option>`).join('');
  }

  let html = '';
  const d = docData[currentDocType];

  if (currentDocType === 'SPT') {
    const selectedPegs = pegawaiList.filter(p => (d.selectedPegawaiIds || []).includes(p.id));
    html = `
      ${fieldInput('Nomor Surat Tugas', d.nomor, 'docData.SPT.nomor=this.value', { mono: true, autoField: 'nomor' })}
      ${fieldArea('Dasar Penugasan', d.dasar, 'docData.SPT.dasar=this.value', 3)}
      <div class="bg-slate-50 p-3 rounded-xl border border-slate-200 space-y-2">
        <div class="flex items-center justify-between gap-2 flex-wrap">
          <label class="font-bold text-slate-800">Pilih Pegawai yang Ditugaskan (${selectedPegs.length})</label>
          <div class="flex items-center gap-1.5">
            <button type="button" onclick="openAddPegawaiModal()" class="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-[11px]">+ Pegawai</button>
            <button type="button" onclick="switchMainTab('pegawai')" class="px-2 py-1 rounded-lg bg-white text-slate-700 border border-slate-300 font-semibold text-[11px]">SDM</button>
          </div>
        </div>
        <div class="space-y-1 max-h-40 overflow-y-auto p-2 border border-slate-200 rounded-xl bg-white" id="spt-pegawai-checkboxes">
          ${pegawaiList.map(p => `
            <div class="flex items-center justify-between gap-2 py-1 px-1.5 rounded-lg hover:bg-slate-50">
              <label class="flex items-center gap-2 text-xs cursor-pointer flex-1 min-w-0">
                <input type="checkbox" value="${p.id}" ${(d.selectedPegawaiIds || []).includes(p.id) ? 'checked' : ''} onchange="updateSptPegawaiSelection()" class="rounded accent-emerald-600 shrink-0" />
                <span class="truncate"><strong>${escapeHtml(p.nama)}</strong> — <span class="text-slate-500">${escapeHtml(p.jabatan)}</span></span>
              </label>
              <button type="button" data-id="${escapeHtml(p.id)}" onclick="openEditPegawaiModal(this.dataset.id)" class="px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200 text-[10px] font-bold shrink-0">Edit</button>
            </div>
          `).join('')}
        </div>
      </div>
      ${fieldArea('Untuk Melaksanakan (Maksud Tugas)', d.untuk, 'docData.SPT.untuk=this.value', 2)}
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        ${fieldInput('Tempat / Lokasi', d.lokasi, 'docData.SPT.lokasi=this.value')}
        ${fieldInput('Tanggal Pelaksanaan', d.tglMulai, 'docData.SPT.tglMulai=this.value')}
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        ${fieldInput('Lama Tugas', d.lamaHari, 'docData.SPT.lamaHari=this.value')}
        ${fieldInput('Tanggal Surat', d.tanggalSurat, 'docData.SPT.tanggalSurat=this.value')}
      </div>
      ${fieldInput('Beban Anggaran / Kode Rekening', d.bebanAnggaran, 'docData.SPT.bebanAnggaran=this.value')}
      ${buildPejabatPenandatanganQuickBox()}
    `;
  } else if (currentDocType === 'SPPD') {
    html = `
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        ${fieldInput('Nomor SPPD', d.nomorSppd, 'docData.SPPD.nomorSppd=this.value', { mono: true, autoField: 'nomorSppd' })}
        ${fieldInput('Nomor SPT Pengantar', d.nomorSpt, 'docData.SPPD.nomorSpt=this.value', { mono: true })}
      </div>
      ${buildSinglePegawaiPicker('SPPD', 'pegawaiId', 'Pegawai Pelaksana SPPD')}
      ${fieldArea('Maksud Perjalanan Dinas', d.maksud, 'docData.SPPD.maksud=this.value', 2)}
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        ${fieldInput('Tempat Berangkat', d.tempatBerangkat, 'docData.SPPD.tempatBerangkat=this.value')}
        ${fieldInput('Tempat Tujuan', d.tempatTujuan, 'docData.SPPD.tempatTujuan=this.value')}
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
        ${fieldInput('Lama Hari', d.lamaHari, 'docData.SPPD.lamaHari=this.value')}
        ${fieldInput('Tgl Berangkat', d.tglBerangkat, 'docData.SPPD.tglBerangkat=this.value')}
        ${fieldInput('Tgl Kembali', d.tglKembali, 'docData.SPPD.tglKembali=this.value')}
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        ${fieldInput('Alat Angkut', d.alatAngkut, 'docData.SPPD.alatAngkut=this.value')}
        ${fieldInput('Tingkat Biaya', d.tingkatBiaya, 'docData.SPPD.tingkatBiaya=this.value')}
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        ${fieldInput('Instansi Anggaran', d.instansiAnggaran, 'docData.SPPD.instansiAnggaran=this.value')}
        ${fieldInput('Kode Rekening', d.kodeRekening, 'docData.SPPD.kodeRekening=this.value', { mono: true })}
      </div>
      ${fieldInput('Tanggal Ditetapkan', d.tanggalSurat, 'docData.SPPD.tanggalSurat=this.value')}
      ${buildPejabatPenandatanganQuickBox()}
    `;
  } else if (currentDocType === 'RINCIAN_SPPD') {
    const parsed = parseRincianItems(d.itemsText);
    html = `
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        ${fieldInput('Nomor Rincian Biaya', d.nomor, 'docData.RINCIAN_SPPD.nomor=this.value', { mono: true, autoField: 'nomor' })}
        ${fieldInput('Nomor SPPD Acuan', d.nomorSppd, 'docData.RINCIAN_SPPD.nomorSppd=this.value', { mono: true })}
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        ${fieldInput('Tanggal SPPD', d.tglSppd, 'docData.RINCIAN_SPPD.tglSppd=this.value')}
        ${fieldInput('Tanggal Rincian', d.tanggalSurat, 'docData.RINCIAN_SPPD.tanggalSurat=this.value')}
      </div>
      ${buildSinglePegawaiPicker('RINCIAN_SPPD', 'pegawaiId', 'Pegawai Pelaksana Perjalanan Dinas')}
      ${fieldArea('Kegiatan / Tujuan Perjalanan', d.tujuanKegiatan, 'docData.RINCIAN_SPPD.tujuanKegiatan=this.value', 2)}
      ${fieldInput('Sumber Dana & Kode Rekening', d.sumberDana, 'docData.RINCIAN_SPPD.sumberDana=this.value')}
      <div>
        <label class="block font-semibold text-slate-700 mb-1">Tabel Rincian Biaya (1 baris: Uraian | Vol | Satuan | Harga Angka | Ket)</label>
        <textarea rows="4" oninput="docData.RINCIAN_SPPD.itemsText=this.value;schedulePaperRender();updateRincianSummaryBox()" class="w-full border border-slate-300 rounded-xl p-2.5 text-xs font-mono">${escapeHtml(d.itemsText)}</textarea>
        <div id="rincian-total-box" class="mt-1.5 p-2 rounded-xl bg-emerald-50 border border-emerald-200 text-[11px] font-bold text-emerald-900">
          Total Otomatis: ${formatRupiah(parsed.total)} — <em>${escapeHtml(terbilangRupiah(parsed.total))}</em>
        </div>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 items-end">
        <div>
          <label class="block font-semibold text-slate-700 mb-1">Yang Telah Dibayar Semula (Rp)</label>
          <input type="number" value="${d.dibayarSemula}" oninput="docData.RINCIAN_SPPD.dibayarSemula=parseInt(this.value,10)||0;schedulePaperRender()" class="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs font-mono" />
        </div>
        <button type="button" onclick="syncRincianToSemula()" class="py-2 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-[11px] border border-slate-300">⚡ Samakan dengan Total (Nihil)</button>
      </div>
      ${buildBendaharaQuickBox()}
      ${buildPejabatPenandatanganQuickBox()}
    `;
  } else if (currentDocType === 'KWITANSI') {
    const nom = Math.round(Number(d.jumlahUang) || 0);
    html = `
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
        ${fieldInput('Tahun Anggaran', d.tahunAnggaran, 'docData.KWITANSI.tahunAnggaran=this.value', { mono: true })}
        <div class="sm:col-span-2">${fieldInput('Nomor Bukti / Kwitansi', d.nomorBukti, 'docData.KWITANSI.nomorBukti=this.value', { mono: true, autoField: 'nomorBukti' })}</div>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        ${fieldInput('Kode Rekening', d.kodeRekening, 'docData.KWITANSI.kodeRekening=this.value', { mono: true })}
        ${fieldInput('Tanggal Kwitansi', d.tanggalSurat, 'docData.KWITANSI.tanggalSurat=this.value')}
      </div>
      ${fieldInput('Nama Program / Kegiatan', d.kegiatan, 'docData.KWITANSI.kegiatan=this.value')}
      ${fieldInput('Sudah Terima Dari', d.sudahTerimaDari, 'docData.KWITANSI.sudahTerimaDari=this.value')}
      <div>
        <label class="block font-semibold text-slate-700 mb-1">Nominal Uang (Angka Rupiah — Otomatis Jadi Terbilang)</label>
        <input type="number" min="0" step="1000" value="${nom}" oninput="docData.KWITANSI.jumlahUang=parseInt(this.value,10)||0;schedulePaperRender();updateKwitansiTerbilangBox()" class="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm font-mono font-bold text-emerald-800" />
        <div id="kwitansi-terbilang-box" class="mt-1.5 p-2 rounded-xl bg-amber-50 border border-amber-200 text-[11px] font-semibold text-amber-950">
          ${formatRupiah(nom)} — <em>${escapeHtml(terbilangRupiah(nom))}</em>
        </div>
      </div>
      ${fieldArea('Untuk Pembayaran', d.untukPembayaran, 'docData.KWITANSI.untukPembayaran=this.value', 3)}
      <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
        <div class="flex items-center justify-between gap-2">
          <span class="font-bold text-slate-800">Penerima Uang</span>
          <select onchange="fillKwitansiPenerimaFromPegawai(this.value)" class="border border-slate-300 rounded-lg px-2 py-1 bg-white text-[11px]">
            <option value="">-- Isi dari Data Pegawai --</option>
            ${pegawaiList.map(peg => `<option value="${peg.id}">${escapeHtml(peg.nama)}</option>`).join('')}
          </select>
        </div>
        ${fieldInput('Nama Penerima / Penyedia', d.penerimaNama, 'docData.KWITANSI.penerimaNama=this.value', { bold: true })}
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
          ${fieldInput('NIP / NIK (kosongkan jika penyedia)', d.penerimaNip, 'docData.KWITANSI.penerimaNip=this.value', { mono: true })}
          ${fieldInput('Jabatan / Status Penerima', d.penerimaJabatan, 'docData.KWITANSI.penerimaJabatan=this.value')}
        </div>
        <label class="flex items-center gap-2 cursor-pointer font-semibold text-slate-700 pt-1">
          <input type="checkbox" ${d.pakaiMaterai ? 'checked' : ''} onchange="docData.KWITANSI.pakaiMaterai=this.checked;renderDocumentPaper()" class="accent-emerald-600" />
          <span>Tampilkan Kotak Materai Rp 10.000</span>
        </label>
      </div>
      ${buildBendaharaQuickBox()}
      ${buildPejabatPenandatanganQuickBox()}
    `;
  } else if (currentDocType === 'LAPORAN_PD') {
    const selectedPegs = pegawaiList.filter(p => (d.selectedPegawaiIds || []).includes(p.id));
    const photos = Array.isArray(d.photos) ? d.photos : [];
    html = `
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        ${fieldInput('Nomor Laporan', d.nomor, 'docData.LAPORAN_PD.nomor=this.value', { mono: true, autoField: 'nomor' })}
        ${fieldInput('Tanggal Laporan', d.tanggalSurat, 'docData.LAPORAN_PD.tanggalSurat=this.value')}
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        ${fieldInput('Nomor SPT', d.nomorSpt, 'docData.LAPORAN_PD.nomorSpt=this.value', { mono: true })}
        ${fieldInput('Nomor SPPD', d.nomorSppd, 'docData.LAPORAN_PD.nomorSppd=this.value', { mono: true })}
      </div>
      ${fieldInput('Judul Kegiatan Lapangan', d.judulKegiatan, 'docData.LAPORAN_PD.judulKegiatan=this.value', { bold: true })}
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        ${fieldInput('Hari / Tanggal', d.hariTgl, 'docData.LAPORAN_PD.hariTgl=this.value')}
        ${fieldInput('Waktu', d.waktu, 'docData.LAPORAN_PD.waktu=this.value')}
      </div>
      ${fieldInput('Lokasi Kegiatan', d.lokasi, 'docData.LAPORAN_PD.lokasi=this.value')}
      <div class="bg-slate-50 p-3 rounded-xl border border-slate-200 space-y-1.5">
        <div class="font-bold text-slate-800">Petugas Pelaksana (${selectedPegs.length})</div>
        <div class="max-h-32 overflow-y-auto space-y-1 bg-white p-2 rounded-lg border border-slate-200" id="lpd-pegawai-checkboxes">
          ${pegawaiList.map(p => `
            <label class="flex items-center gap-2 cursor-pointer text-xs">
              <input type="checkbox" value="${p.id}" ${(d.selectedPegawaiIds || []).includes(p.id) ? 'checked' : ''} onchange="toggleLaporanPegawaiSelection()" class="accent-emerald-600" />
              <span class="truncate"><strong>${escapeHtml(p.nama)}</strong> — ${escapeHtml(p.jabatan)}</span>
            </label>
          `).join('')}
        </div>
      </div>
      ${fieldArea('II. Maksud & Tujuan', d.maksudTujuan, 'docData.LAPORAN_PD.maksudTujuan=this.value', 2)}
      ${fieldArea('V. Hasil Pelaksanaan Kegiatan', d.hasilKegiatan, 'docData.LAPORAN_PD.hasilKegiatan=this.value', 4)}
      ${fieldArea('VI. Permasalahan & Saran / RTL', d.masalahSaran, 'docData.LAPORAN_PD.masalahSaran=this.value', 3)}
      <div class="p-3 rounded-xl bg-emerald-50/70 border border-emerald-200 space-y-2">
        <div class="flex items-center justify-between gap-2">
          <span class="font-bold text-emerald-900">📷 VII. Foto Dokumentasi Kegiatan (${photos.length}/4)</span>
          <label class="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[11px] cursor-pointer">
            + Unggah Foto
            <input type="file" accept="image/*" multiple onchange="handleLaporanPhotoUpload(event)" class="hidden" />
          </label>
        </div>
        ${photos.length > 0 ? `
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
            ${photos.map((ph, idx) => `
              <div class="p-2 rounded-xl bg-white border border-slate-200 space-y-1.5">
                <div class="relative">
                  <img src="${escapeHtml(ph.src)}" class="w-full h-24 object-cover rounded-lg" />
                  <button type="button" onclick="removeLaporanPhoto(${idx})" class="absolute top-1 right-1 px-1.5 py-0.5 rounded bg-rose-600 text-white text-[10px] font-bold">Hapus</button>
                </div>
                <input type="text" value="${escapeHtml(ph.caption || '')}" placeholder="Keterangan foto…" oninput="updateLaporanPhotoCaption(${idx}, this.value)" class="w-full border border-slate-300 rounded-lg px-2 py-1 text-[11px]" />
              </div>
            `).join('')}
          </div>
        ` : '<div class="text-[11px] text-slate-500">Unggah hingga 4 foto kegiatan (otomatis dikompresi ringan &amp; tampil rapi 2×2 di laporan).</div>'}
      </div>
      ${buildPejabatPenandatanganQuickBox()}
    `;
  } else if (currentDocType === 'SURAT_PENGANTAR') {
    html = `
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        ${fieldInput('Nomor Surat Pengantar', d.nomor, 'docData.SURAT_PENGANTAR.nomor=this.value', { mono: true, autoField: 'nomor' })}
        ${fieldInput('Tanggal Surat', d.tanggalSurat, 'docData.SURAT_PENGANTAR.tanggalSurat=this.value')}
      </div>
      ${fieldArea('Kepada Yth.', d.kepada, 'docData.SURAT_PENGANTAR.kepada=this.value', 2)}
      ${fieldInput('Di (Kota / Tempat)', d.tempatTujuan, 'docData.SURAT_PENGANTAR.tempatTujuan=this.value')}
      ${fieldArea('Daftar Berkas Dikirim (1 baris: Nama Berkas | Banyaknya | Keterangan)', d.berkasText, 'docData.SURAT_PENGANTAR.berkasText=this.value', 5)}
      ${fieldInput('Catatan Pengantar (opsional)', d.catatan || '', 'docData.SURAT_PENGANTAR.catatan=this.value')}
      ${buildPejabatPenandatanganQuickBox()}
    `;
  } else if (currentDocType === 'SK') {
    html = `
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        ${fieldInput('Nomor SK', d.nomor, 'docData.SK.nomor=this.value', { mono: true, autoField: 'nomor' })}
        ${fieldInput('Tanggal Ditetapkan', d.tanggalSurat, 'docData.SK.tanggalSurat=this.value')}
      </div>
      ${fieldArea('Tentang (Judul SK)', d.tentang, 'docData.SK.tentang=this.value', 2)}
      ${fieldArea('Menimbang', d.menimbang, 'docData.SK.menimbang=this.value', 3)}
      ${fieldArea('Mengingat (Dasar Hukum Terbaru)', d.mengingat, 'docData.SK.mengingat=this.value', 4)}
      ${fieldArea('Diktum KESATU', d.kesatu, 'docData.SK.kesatu=this.value', 2)}
      ${fieldArea('Diktum KEDUA', d.kedua, 'docData.SK.kedua=this.value', 2)}
      ${fieldArea('Diktum KETIGA', d.ketiga, 'docData.SK.ketiga=this.value', 2)}
      ${fieldArea('Diktum KEEMPAT', d.keempat, 'docData.SK.keempat=this.value', 2)}
      <label class="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer font-bold text-slate-800">
        <input type="checkbox" ${d.includeLampiran ? 'checked' : ''} onchange="docData.SK.includeLampiran=this.checked;renderDocumentPaper()" class="accent-emerald-600" />
        <span>Sertakan Lampiran SK (Tabel Susunan Tim dari Data Pegawai)</span>
      </label>
      ${buildPejabatPenandatanganQuickBox()}
    `;
  } else if (currentDocType === 'SOP') {
    html = `
      ${fieldInput('Judul SOP Akreditasi', d.judul, 'docData.SOP.judul=this.value', { bold: true })}
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
        <div class="sm:col-span-2">${fieldInput('No. Dokumen', d.nomorDok, 'docData.SOP.nomorDok=this.value', { mono: true, autoField: 'nomorDok' })}</div>
        ${fieldInput('No. Revisi', d.nomorRevisi, 'docData.SOP.nomorRevisi=this.value')}
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        ${fieldInput('Tanggal Terbit', d.tglTerbit, 'docData.SOP.tglTerbit=this.value')}
        ${fieldInput('Halaman', d.halaman || '1/2', 'docData.SOP.halaman=this.value')}
      </div>
      ${fieldArea('1. Pengertian', d.pengertian, 'docData.SOP.pengertian=this.value', 2)}
      ${fieldArea('2. Tujuan', d.tujuan, 'docData.SOP.tujuan=this.value', 2)}
      ${fieldArea('3. Kebijakan (SK Acuan)', d.kebijakan, 'docData.SOP.kebijakan=this.value', 2)}
      ${fieldArea('4. Referensi', d.referensi, 'docData.SOP.referensi=this.value', 3)}
      <div>
        <label class="block font-semibold text-slate-700 mb-1">5. Langkah Prosedur (1 baris = 1 langkah &amp; otomatis jadi Bagan Alir)</label>
        <textarea rows="5" oninput="updateSopLangkahFromText(this.value)" class="w-full border border-slate-300 rounded-xl p-2.5 text-xs font-mono">${escapeHtml((d.langkah || []).join('\n'))}</textarea>
      </div>
      <label class="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer font-bold text-slate-800">
        <input type="checkbox" ${d.showFlowchart !== false ? 'checked' : ''} onchange="docData.SOP.showFlowchart=this.checked;renderDocumentPaper()" class="accent-emerald-600" />
        <span>Tampilkan 6. Bagan Alir (Flowchart Otomatis)</span>
      </label>
      ${fieldInput('7. Unit Terkait', d.unitTerkait, 'docData.SOP.unitTerkait=this.value')}
      ${fieldInput('8. Dokumen Terkait', d.dokumenTerkait, 'docData.SOP.dokumenTerkait=this.value')}
      ${fieldArea('9. Rekaman Historis (Format: Yang Diubah | Isi Perubahan | Tgl Berlaku)', d.rekamanHistoris || '', 'docData.SOP.rekamanHistoris=this.value', 2)}
      ${buildPejabatPenandatanganQuickBox()}
    `;
  } else if (currentDocType === 'UNDANGAN') {
    html = `
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        ${fieldInput('Nomor Surat', d.nomor, 'docData.UNDANGAN.nomor=this.value', { mono: true, autoField: 'nomor' })}
        ${fieldInput('Tanggal Surat', d.tanggalSurat, 'docData.UNDANGAN.tanggalSurat=this.value')}
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        ${fieldInput('Sifat', d.sifat, 'docData.UNDANGAN.sifat=this.value')}
        ${fieldInput('Lampiran', d.lampiran, 'docData.UNDANGAN.lampiran=this.value')}
      </div>
      ${fieldInput('Perihal Undangan', d.perihal, 'docData.UNDANGAN.perihal=this.value', { bold: true })}
      ${fieldArea('Kepada Yth.', d.kepada, 'docData.UNDANGAN.kepada=this.value', 3)}
      ${fieldArea('Paragraf Pembuka', d.pembuka, 'docData.UNDANGAN.pembuka=this.value', 2)}
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        ${fieldInput('Hari / Tanggal Acara', d.hariTgl, 'docData.UNDANGAN.hariTgl=this.value')}
        ${fieldInput('Waktu', d.waktu, 'docData.UNDANGAN.waktu=this.value')}
      </div>
      ${fieldInput('Tempat Acara', d.tempatAcara, 'docData.UNDANGAN.tempatAcara=this.value')}
      ${fieldInput('Agenda Acara', d.agendaAcara, 'docData.UNDANGAN.agendaAcara=this.value')}
      ${fieldInput('Pakaian / Dresscode (opsional)', d.pakaian || '', 'docData.UNDANGAN.pakaian=this.value')}
      ${fieldArea('Paragraf Penutup', d.penutup, 'docData.UNDANGAN.penutup=this.value', 2)}
      ${fieldArea('Tembusan', d.tembusan, 'docData.UNDANGAN.tembusan=this.value', 2)}
      ${buildPejabatPenandatanganQuickBox()}
    `;
  } else if (currentDocType === 'DAFTAR_HADIR') {
    html = `
      ${fieldInput('Judul Kegiatan / Rapat', d.judulKegiatan, 'docData.DAFTAR_HADIR.judulKegiatan=this.value', { bold: true })}
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        ${fieldInput('Hari / Tanggal', d.hariTgl, 'docData.DAFTAR_HADIR.hariTgl=this.value')}
        ${fieldInput('Waktu', d.waktu, 'docData.DAFTAR_HADIR.waktu=this.value')}
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        ${fieldInput('Tempat', d.tempat, 'docData.DAFTAR_HADIR.tempat=this.value')}
        ${fieldInput('Pimpinan Rapat', d.pimpinanRapat, 'docData.DAFTAR_HADIR.pimpinanRapat=this.value')}
      </div>
      <div class="bg-slate-50 p-3 rounded-xl border border-slate-200 space-y-2.5">
        <label class="flex items-center gap-2 cursor-pointer font-bold text-slate-800">
          <input type="checkbox" ${d.isiDariPegawai ? 'checked' : ''} onchange="docData.DAFTAR_HADIR.isiDariPegawai=this.checked;renderDocumentPaper()" class="accent-emerald-600" />
          <span>Otomatis isi daftar nama dari Data Pegawai (${pegawaiList.length} orang)</span>
        </label>
        <label class="flex items-center gap-2 cursor-pointer font-semibold text-slate-700">
          <input type="checkbox" ${d.kolomHp ? 'checked' : ''} onchange="docData.DAFTAR_HADIR.kolomHp=this.checked;renderDocumentPaper()" class="accent-emerald-600" />
          <span>Tampilkan Kolom No. HP / WhatsApp</span>
        </label>
        <div>
          <label class="block font-semibold text-slate-700 mb-1">Jumlah Baris Kosong Tambahan (0–60)</label>
          <input type="number" min="0" max="60" value="${d.jumlahBarisKosong}" oninput="docData.DAFTAR_HADIR.jumlahBarisKosong=parseInt(this.value,10)||0;schedulePaperRender()" class="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs font-mono" />
        </div>
      </div>
      ${fieldInput('Tanggal Tanda Tangan', d.tanggalSurat, 'docData.DAFTAR_HADIR.tanggalSurat=this.value')}
      ${buildPejabatPenandatanganQuickBox()}
    `;
  } else if (currentDocType === 'NOTULEN') {
    html = `
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        ${fieldInput('Nomor Notulen', d.nomor, 'docData.NOTULEN.nomor=this.value', { mono: true, autoField: 'nomor' })}
        ${fieldInput('Tanggal Notulen', d.tanggalSurat, 'docData.NOTULEN.tanggalSurat=this.value')}
      </div>
      ${fieldInput('Judul Rapat / Kegiatan', d.judulRapat, 'docData.NOTULEN.judulRapat=this.value', { bold: true })}
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        ${fieldInput('Hari / Tanggal', d.hariTgl, 'docData.NOTULEN.hariTgl=this.value')}
        ${fieldInput('Waktu', d.waktu, 'docData.NOTULEN.waktu=this.value')}
      </div>
      ${fieldInput('Tempat', d.tempat, 'docData.NOTULEN.tempat=this.value')}
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        ${fieldInput('Pimpinan Rapat', d.pimpinanRapat, 'docData.NOTULEN.pimpinanRapat=this.value')}
        ${fieldInput('Notulis', d.notulis, 'docData.NOTULEN.notulis=this.value')}
      </div>
      ${fieldInput('Jumlah Peserta Hadir', d.jumlahPeserta, 'docData.NOTULEN.jumlahPeserta=this.value')}
      ${fieldArea('A. Susunan Acara / Agenda', d.agenda, 'docData.NOTULEN.agenda=this.value', 3)}
      ${fieldArea('B. Jalannya Rapat & Pembahasan', d.pembahasan, 'docData.NOTULEN.pembahasan=this.value', 4)}
      ${fieldArea('C. Tabel RTL (Format per baris: Kegiatan | PJ | Target Waktu | Indikator)', d.rtlRows, 'docData.NOTULEN.rtlRows=this.value', 4)}
      ${buildPejabatPenandatanganQuickBox()}
    `;
  } else if (currentDocType === 'SURAT_KELUAR') {
    html = `
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        ${fieldInput('Nomor Surat', d.nomor, 'docData.SURAT_KELUAR.nomor=this.value', { mono: true, autoField: 'nomor' })}
        ${fieldInput('Tanggal Surat', d.tanggalSurat, 'docData.SURAT_KELUAR.tanggalSurat=this.value')}
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        ${fieldInput('Sifat', d.sifat, 'docData.SURAT_KELUAR.sifat=this.value')}
        ${fieldInput('Lampiran', d.lampiran, 'docData.SURAT_KELUAR.lampiran=this.value')}
      </div>
      ${fieldInput('Perihal', d.perihal, 'docData.SURAT_KELUAR.perihal=this.value', { bold: true })}
      ${fieldArea('Kepada Yth.', d.kepada, 'docData.SURAT_KELUAR.kepada=this.value', 2)}
      ${fieldInput('Di (Kota / Tempat)', d.tempatTujuan, 'docData.SURAT_KELUAR.tempatTujuan=this.value')}
      ${fieldArea('Isi Surat Lengkap', d.isiSurat, 'docData.SURAT_KELUAR.isiSurat=this.value', 7)}
      ${fieldArea('Tembusan', d.tembusan, 'docData.SURAT_KELUAR.tembusan=this.value', 2)}
      ${buildPejabatPenandatanganQuickBox()}
    `;
  } else if (currentDocType === 'DISPOSISI') {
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
    html = `
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        ${fieldInput('No. Agenda Surat Masuk', d.nomorAgenda, 'docData.DISPOSISI.nomorAgenda=this.value', { mono: true })}
        ${fieldInput('Tanggal Diterima', d.tglTerima, 'docData.DISPOSISI.tglTerima=this.value')}
      </div>
      ${fieldInput('Surat Dari (Instansi Pengirim)', d.suratDari, 'docData.DISPOSISI.suratDari=this.value')}
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        ${fieldInput('Nomor Surat Masuk', d.nomorSurat, 'docData.DISPOSISI.nomorSurat=this.value', { mono: true })}
        ${fieldInput('Tanggal Surat Masuk', d.tglSurat, 'docData.DISPOSISI.tglSurat=this.value')}
      </div>
      <div>
        <label class="block font-semibold text-slate-700 mb-1">Sifat Surat</label>
        <select onchange="docData.DISPOSISI.sifat=this.value;renderDocumentPaper()" class="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs bg-white font-semibold">
          ${['Sangat Segera', 'Segera', 'Rahasia', 'Biasa'].map(s => `<option value="${s}" ${d.sifat === s ? 'selected' : ''}>${s}</option>`).join('')}
        </select>
      </div>
      ${fieldArea('Perihal Surat Masuk', d.perihal, 'docData.DISPOSISI.perihal=this.value', 2)}
      <div class="bg-slate-50 p-3 rounded-xl border border-slate-200 space-y-1.5">
        <div class="font-bold text-slate-800">Diteruskan Kepada:</div>
        ${unitOpts.map(u => `
          <label class="flex items-center gap-2 cursor-pointer text-xs">
            <input type="checkbox" ${(d.diteruskanKe || []).includes(u) ? 'checked' : ''} onchange="toggleDisposisiArray('diteruskanKe','${escapeHtml(u)}',this.checked)" class="accent-emerald-600" />
            <span>${escapeHtml(u)}</span>
          </label>
        `).join('')}
      </div>
      <div class="bg-slate-50 p-3 rounded-xl border border-slate-200 space-y-1.5">
        <div class="font-bold text-slate-800">Instruksi / Harap:</div>
        ${instrOpts.map(ins => `
          <label class="flex items-center gap-2 cursor-pointer text-xs">
            <input type="checkbox" ${(d.instruksi || []).includes(ins) ? 'checked' : ''} onchange="toggleDisposisiArray('instruksi','${escapeHtml(ins)}',this.checked)" class="accent-emerald-600" />
            <span>${escapeHtml(ins)}</span>
          </label>
        `).join('')}
      </div>
      ${fieldArea('Catatan / Arahan Kepala Puskesmas', d.catatan, 'docData.DISPOSISI.catatan=this.value', 3)}
      ${buildPejabatPenandatanganQuickBox()}
    `;
  } else if (currentDocType === 'SKMT') {
    html = `
      ${fieldInput('Judul Surat Keterangan', d.jenisSub, 'docData.SKMT.jenisSub=this.value', { bold: true })}
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        ${fieldInput('Nomor Surat', d.nomor, 'docData.SKMT.nomor=this.value', { mono: true, autoField: 'nomor' })}
        ${fieldInput('Tanggal Surat', d.tanggalSurat, 'docData.SKMT.tanggalSurat=this.value')}
      </div>
      ${buildSinglePegawaiPicker('SKMT', 'pegawaiId', 'Pegawai yang Diterangkan')}
      ${fieldArea('Isi Keterangan / Pernyataan', d.isiKeterangan, 'docData.SKMT.isiKeterangan=this.value', 4)}
      ${fieldInput('Keperluan / Tujuan', d.keperluan, 'docData.SKMT.keperluan=this.value')}
      ${buildPejabatPenandatanganQuickBox()}
    `;
  } else if (currentDocType === 'BAST') {
    html = `
      ${fieldInput('Judul Berita Acara', d.judul, 'docData.BAST.judul=this.value', { bold: true })}
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        ${fieldInput('Nomor Berita Acara', d.nomor, 'docData.BAST.nomor=this.value', { mono: true, autoField: 'nomor' })}
        ${fieldInput('Tanggal', d.tanggalSurat, 'docData.BAST.tanggalSurat=this.value')}
      </div>
      ${fieldInput('Redaksi Hari & Tanggal Terbilang', d.hariTglText, 'docData.BAST.hariTglText=this.value')}
      <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
        <div class="font-bold text-slate-800">PIHAK KESATU (Yang Menyerahkan)</div>
        ${fieldInput('Nama & Gelar', d.pihak1Nama, 'docData.BAST.pihak1Nama=this.value')}
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
          ${fieldInput('NIP', d.pihak1Nip, 'docData.BAST.pihak1Nip=this.value', { mono: true })}
          ${fieldInput('Jabatan', d.pihak1Jabatan, 'docData.BAST.pihak1Jabatan=this.value')}
        </div>
      </div>
      <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
        <div class="font-bold text-slate-800">PIHAK KEDUA (Yang Menerima)</div>
        ${fieldInput('Nama & Gelar', d.pihak2Nama, 'docData.BAST.pihak2Nama=this.value')}
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
          ${fieldInput('NIP', d.pihak2Nip, 'docData.BAST.pihak2Nip=this.value', { mono: true })}
          ${fieldInput('Jabatan', d.pihak2Jabatan, 'docData.BAST.pihak2Jabatan=this.value')}
        </div>
      </div>
      ${fieldArea('Uraian Pembuka', d.uraian, 'docData.BAST.uraian=this.value', 2)}
      ${fieldArea('Tabel Rincian Barang (Format per baris: Nama Barang | Jumlah | Kondisi | Keterangan)', d.itemsText, 'docData.BAST.itemsText=this.value', 4)}
      ${fieldArea('Penutup Berita Acara', d.penutup, 'docData.BAST.penutup=this.value', 2)}
      ${buildPejabatPenandatanganQuickBox()}
    `;
  } else {
    // CUTI
    html = `
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        ${fieldInput('Nomor Surat Cuti', d.nomor, 'docData.CUTI.nomor=this.value', { mono: true, autoField: 'nomor' })}
        ${fieldInput('Tanggal Pengajuan', d.tanggalSurat, 'docData.CUTI.tanggalSurat=this.value')}
      </div>
      ${buildSinglePegawaiPicker('CUTI', 'pegawaiId', 'Pegawai Pemohon Cuti')}
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <div>
          <label class="block font-semibold text-slate-700 mb-1">Jenis Cuti</label>
          <select onchange="docData.CUTI.jenisCuti=this.value;renderDocumentPaper()" class="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs bg-white font-semibold">
            ${['Cuti Tahunan', 'Cuti Besar', 'Cuti Sakit', 'Cuti Melahirkan', 'Cuti Karena Alasan Penting', 'Cuti di Luar Tanggungan Negara'].map(j => `<option value="${j}" ${d.jenisCuti === j ? 'selected' : ''}>${j}</option>`).join('')}
          </select>
        </div>
        ${fieldInput('Sisa Cuti Tahun Ini', d.sisaCutiN, 'docData.CUTI.sisaCutiN=this.value')}
      </div>
      ${fieldArea('Alasan Cuti', d.alasan, 'docData.CUTI.alasan=this.value', 2)}
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
        ${fieldInput('Lama Cuti', d.lamaCuti, 'docData.CUTI.lamaCuti=this.value')}
        ${fieldInput('Tanggal Mulai', d.tglMulai, 'docData.CUTI.tglMulai=this.value')}
        ${fieldInput('Tanggal Selesai', d.tglSelesai, 'docData.CUTI.tglSelesai=this.value')}
      </div>
      ${fieldInput('Alamat & No. HP Selama Cuti', d.alamatCuti, 'docData.CUTI.alamatCuti=this.value')}
      ${fieldArea('Catatan Pertimbangan Kasubbag TU', d.catatanKatu, 'docData.CUTI.catatanKatu=this.value', 2)}
      <div>
        <label class="block font-semibold text-slate-700 mb-1">Keputusan Kepala Puskesmas</label>
        <select onchange="docData.CUTI.keputusanKapus=this.value;renderDocumentPaper()" class="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs bg-white font-bold">
          ${['DISETUJUI', 'PERUBAHAN', 'DITANGGUHKAN', 'TIDAK DISETUJUI'].map(k => `<option value="${k}" ${d.keputusanKapus === k ? 'selected' : ''}>${k}</option>`).join('')}
        </select>
      </div>
      ${buildPejabatPenandatanganQuickBox()}
    `;
  }

  container.innerHTML = html;
}


function buildBendaharaQuickBox() {
  return `
    <div class="pt-2 border-t border-slate-200">
      <div class="bg-amber-50/70 border border-amber-200 rounded-xl p-3 space-y-2">
        <div class="flex items-center justify-between gap-2">
          <span class="font-bold text-amber-900 text-[11px]">💰 Bendahara Pengeluaran Pembantu / BOK</span>
          <button type="button" onclick="switchMainTab('pegawai')" class="text-[10px] text-amber-800 underline font-semibold">Pilih dari SDM</button>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
          <div>
            <label class="block text-[10px] font-semibold text-slate-600">Nama Bendahara BOK</label>
            <input type="text" value="${escapeHtml(pkmConfig.bendaharaNama || '')}" oninput="pkmConfig.bendaharaNama=this.value;syncHeaderIdentity();schedulePaperRender();saveToBrowserBackup()" class="w-full border border-slate-300 rounded-lg px-2.5 py-1.5 bg-white font-bold text-[11px]" />
          </div>
          <div>
            <label class="block text-[10px] font-semibold text-slate-600">NIP Bendahara</label>
            <input type="text" value="${escapeHtml(pkmConfig.bendaharaNip || '')}" oninput="pkmConfig.bendaharaNip=this.value;syncHeaderIdentity();schedulePaperRender();saveToBrowserBackup()" class="w-full border border-slate-300 rounded-lg px-2.5 py-1.5 bg-white font-mono text-[11px]" />
          </div>
        </div>
      </div>
    </div>
  `;
}

function updateRincianSummaryBox() {
  const box = $('rincian-total-box');
  if (!box) return;
  const parsed = parseRincianItems(docData.RINCIAN_SPPD.itemsText);
  box.innerHTML = `Total Otomatis: ${formatRupiah(parsed.total)} — <em>${escapeHtml(terbilangRupiah(parsed.total))}</em>`;
}

function syncRincianToSemula() {
  const parsed = parseRincianItems(docData.RINCIAN_SPPD.itemsText);
  docData.RINCIAN_SPPD.dibayarSemula = parsed.total;
  renderDynamicForm();
  renderDocumentPaper();
  showToast('Disamakan dengan total: ' + formatRupiah(parsed.total));
}

function updateKwitansiTerbilangBox() {
  const box = $('kwitansi-terbilang-box');
  if (!box) return;
  const nom = Math.round(Number(docData.KWITANSI.jumlahUang) || 0);
  box.innerHTML = `${formatRupiah(nom)} — <em>${escapeHtml(terbilangRupiah(nom))}</em>`;
}

function fillKwitansiPenerimaFromPegawai(pegId) {
  if (!pegId) return;
  const p = pegawaiList.find(x => x.id === pegId);
  if (!p) return;
  docData.KWITANSI.penerimaNama = p.nama;
  docData.KWITANSI.penerimaNip = p.nip;
  docData.KWITANSI.penerimaJabatan = p.jabatan;
  renderDynamicForm();
  renderDocumentPaper();
  showToast('Penerima diisi: ' + p.nama);
}

function toggleLaporanPegawaiSelection() {
  const cbs = document.querySelectorAll('#lpd-pegawai-checkboxes input[type="checkbox"]');
  const selected = [];
  cbs.forEach(cb => { if (cb.checked) selected.push(cb.value); });
  docData.LAPORAN_PD.selectedPegawaiIds = selected;
  renderDocumentPaper();
}

function handleLaporanPhotoUpload(event) {
  const files = Array.from((event.target && event.target.files) || []);
  if (!files.length) return;
  if (!Array.isArray(docData.LAPORAN_PD.photos)) docData.LAPORAN_PD.photos = [];
  const remaining = Math.max(0, 4 - docData.LAPORAN_PD.photos.length);
  if (remaining === 0) { showToast('Maksimal 4 foto dokumentasi per laporan.'); return; }

  files.slice(0, remaining).forEach(file => {
    const reader = new FileReader();
    reader.onload = function (e) {
      const img = new Image();
      img.onload = function () {
        const canvas = document.createElement('canvas');
        const maxDim = 640;
        let w = img.width, h = img.height;
        if (w > h && w > maxDim) { h = Math.round((h * maxDim) / w); w = maxDim; }
        else if (h > maxDim) { w = Math.round((w * maxDim) / h); h = maxDim; }
        canvas.width = w; canvas.height = h;
        canvas.getContext('2d').drawImage(img, 0, 0, w, h);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
        docData.LAPORAN_PD.photos.push({
          src: dataUrl,
          caption: 'Dokumentasi Kegiatan — ' + (docData.LAPORAN_PD.lokasi || '')
        });
        renderDynamicForm();
        renderDocumentPaper();
        showToast('✅ Foto dokumentasi ditambahkan!');
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  });
  event.target.value = '';
}

function removeLaporanPhoto(idx) {
  if (!Array.isArray(docData.LAPORAN_PD.photos)) return;
  docData.LAPORAN_PD.photos.splice(idx, 1);
  renderDynamicForm();
  renderDocumentPaper();
}

function updateLaporanPhotoCaption(idx, val) {
  if (!Array.isArray(docData.LAPORAN_PD.photos) || !docData.LAPORAN_PD.photos[idx]) return;
  docData.LAPORAN_PD.photos[idx].caption = val;
  schedulePaperRender();
}

function setPegawaiAsBendahara(id) {
  const p = pegawaiList.find(x => x.id === id);
  if (!p) return;
  pkmConfig.bendaharaNama = p.nama;
  pkmConfig.bendaharaNip = p.nip;
  syncHeaderIdentity();
  renderDynamicForm();
  renderDocumentPaper();
  saveToBrowserBackup();
  showToast(`${p.nama} ditetapkan sebagai Bendahara BOK / Pengeluaran!`);
}

function toggleDisposisiArray(field, val, checked) {
  const arr = Array.isArray(docData.DISPOSISI[field]) ? docData.DISPOSISI[field] : [];
  if (checked && !arr.includes(val)) arr.push(val);
  if (!checked) {
    const idx = arr.indexOf(val);
    if (idx >= 0) arr.splice(idx, 1);
  }
  docData.DISPOSISI[field] = arr;
  renderDocumentPaper();
}

function quickUpdatePegawaiField(pegId, fieldName, newValue) {
  const p = pegawaiList.find(x => x.id === pegId);
  if (!p) return;
  p[fieldName] = newValue;
  schedulePaperRender();
  renderPegawaiTable();
  saveToBrowserBackup();
}

function updateSptPegawaiSelection() {
  const cbs = document.querySelectorAll('#spt-pegawai-checkboxes input[type="checkbox"]');
  const selected = [];
  cbs.forEach(cb => { if (cb.checked) selected.push(cb.value); });
  docData.SPT.selectedPegawaiIds = selected;
  renderDocumentPaper();
}

function updateSopLangkahFromText(text) {
  docData.SOP.langkah = text.split('\n').filter(l => l.trim() !== '');
  schedulePaperRender();
}

function applyScenarioPreset(idxStr) {
  if (idxStr === '') return;
  const idx = parseInt(idxStr, 10);
  const list = scenarioPresets[currentDocType];
  if (list && list[idx]) {
    Object.assign(docData[currentDocType], JSON.parse(JSON.stringify(list[idx].data)));
    renderDynamicForm();
    renderDocumentPaper();
    showToast(`Preset "${list[idx].label}" diterapkan!`);
  }
}

function resetCurrentForm() {
  docData[currentDocType] = JSON.parse(JSON.stringify(defaultDocData[currentDocType]));
  renderDynamicForm();
  renderDocumentPaper();
  showToast('Form direset ke setelan standar.');
}

function renderDocumentPaper() {
  const paper = $('printable-document');
  if (!paper) return;
  paper.innerHTML = buildDocumentHtml(currentDocType);
  applyPageSetupStyles();
}

// ============================================================================
// EKSPOR MICROSOFT WORD (.DOC) PRESISI (KERTAS, MARGIN, FONT, LOGO TERTANAM)
// ============================================================================
function buildWordHtmlDocument() {
  const dims = getEffectivePaperDimensions();
  const content = ($('printable-document') && $('printable-document').innerHTML) || '';
  const font = pageSetup.fontFamily || 'Arial, sans-serif';
  const size = pageSetup.fontSize || 11;
  const lh = pageSetup.lineHeight || 1.35;
  return `<!DOCTYPE html>
<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">
<head>
<meta charset="utf-8">
<title>${escapeHtml(currentDocType)} - ${escapeHtml(pkmConfig.pkm)}</title>
<style>
  @page WordSection1 {
    size: ${dims.wMm}mm ${dims.hMm}mm;
    mso-page-orientation: ${pageSetup.orientation};
    margin: ${pageSetup.marginTop}cm ${pageSetup.marginRight}cm ${pageSetup.marginBottom}cm ${pageSetup.marginLeft}cm;
  }
  div.WordSection1 { page: WordSection1; }
  body { font-family: ${font}; font-size: ${size}pt; line-height: ${lh}; color: #000000; }
  table { border-collapse: collapse; font-family: ${font}; font-size: ${size}pt; }
  .page-break-before { page-break-before: always; }
</style>
</head>
<body>
<div class="WordSection1">${content}</div>
</body>
</html>`;
}

function exportToWord() {
  const htmlDoc = buildWordHtmlDocument();
  const blob = new Blob(['\ufeff' + htmlDoc], { type: 'application/msword' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${currentDocType}_${String(pkmConfig.kode || 'PKM').replace(/[^\w.-]+/g, '_')}_${new Date().toISOString().slice(0, 10)}.doc`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 4000);
  showToast(`✅ File Word (.doc) ${pageSetup.paper} berhasil diunduh!`);
}

function execEditorCmd(cmd, val) {
  document.execCommand(cmd, false, val || null);
}

// ============================================================================
// SIMPAN KE BUKU AGENDA & 1 FOLDER GOOGLE DRIVE
// ============================================================================
function getDocSummaryMeta() {
  const d = docData[currentDocType] || {};
  if (currentDocType === 'SPT') {
    const pegs = pegawaiList.filter(p => (d.selectedPegawaiIds || []).includes(p.id));
    return { nomor: d.nomor, perihal: d.untuk, tujuan: pegs.map(p => p.nama).join(', ') || d.lokasi };
  }
  if (currentDocType === 'SPPD') {
    const p = pegawaiList.find(x => x.id === d.pegawaiId) || pegawaiList[0];
    return { nomor: d.nomorSppd, perihal: d.maksud, tujuan: `${p ? p.nama : ''} → ${d.tempatTujuan}` };
  }
  if (currentDocType === 'RINCIAN_SPPD') {
    const p = pegawaiList.find(x => x.id === d.pegawaiId) || pegawaiList[0];
    const parsed = parseRincianItems(d.itemsText);
    return { nomor: d.nomor, perihal: `Rincian Biaya SPPD (${formatRupiah(parsed.total)}) — ${d.tujuanKegiatan}`, tujuan: p ? p.nama : '' };
  }
  if (currentDocType === 'KWITANSI') {
    return { nomor: d.nomorBukti, perihal: `Kwitansi ${formatRupiah(d.jumlahUang)} — ${d.untukPembayaran}`, tujuan: d.penerimaNama };
  }
  if (currentDocType === 'LAPORAN_PD') {
    return { nomor: d.nomor, perihal: `Laporan Perjalanan: ${d.judulKegiatan}`, tujuan: d.lokasi };
  }
  if (currentDocType === 'SURAT_PENGANTAR') {
    return { nomor: d.nomor, perihal: 'Surat Pengantar Berkas / Laporan', tujuan: (d.kepada || '').replace(/\n/g, ', ') };
  }
  if (currentDocType === 'SK') return { nomor: d.nomor, perihal: d.tentang, tujuan: `Seluruh Pegawai ${pkmConfig.pkm}` };
  if (currentDocType === 'SOP') return { nomor: d.nomorDok, perihal: `SOP ${d.judul}`, tujuan: d.unitTerkait };
  if (currentDocType === 'UNDANGAN') return { nomor: d.nomor, perihal: d.perihal, tujuan: (d.kepada || '').replace(/\n/g, ', ') };
  if (currentDocType === 'DAFTAR_HADIR') return { nomor: d.nomor || 'DH-' + Date.now(), perihal: `Daftar Hadir: ${d.judulKegiatan}`, tujuan: d.tempat };
  if (currentDocType === 'NOTULEN') return { nomor: d.nomor, perihal: `Notulen: ${d.judulRapat}`, tujuan: d.tempat };
  if (currentDocType === 'SURAT_KELUAR') return { nomor: d.nomor, perihal: d.perihal, tujuan: (d.kepada || '').replace(/\n/g, ', ') };
  if (currentDocType === 'DISPOSISI') return { nomor: d.nomorAgenda, perihal: `Disposisi: ${d.perihal}`, tujuan: (d.diteruskanKe || []).join(', ') };
  if (currentDocType === 'BAST') return { nomor: d.nomor, perihal: d.judul, tujuan: `${d.pihak1Nama} → ${d.pihak2Nama}` };
  if (currentDocType === 'CUTI') {
    const p = pegawaiList.find(x => x.id === d.pegawaiId) || pegawaiList[0];
    return { nomor: d.nomor, perihal: `${d.jenisCuti} (${d.lamaCuti})`, tujuan: p ? p.nama : '' };
  }
  const p = pegawaiList.find(x => x.id === d.pegawaiId) || pegawaiList[0];
  return { nomor: d.nomor || '-', perihal: `${d.jenisSub || currentDocType} — ${d.keperluan || ''}`, tujuan: p ? p.nama : pkmConfig.pkm };
}

async function saveToAgenda() {
  const meta = getDocSummaryMeta();
  const newId = nextAgendaId();
  const todayIso = new Date().toISOString().slice(0, 10);

  agendaList.unshift({
    id: newId,
    tanggal: todayIso,
    jenis: currentDocType,
    nomor: meta.nomor || newId,
    perihal: meta.perihal || '-',
    tujuan: meta.tujuan || '-',
    snapshotData: JSON.parse(JSON.stringify(docData[currentDocType])),
    pageSetup: JSON.parse(JSON.stringify(pageSetup)),
    // savedHtml tidak disimpan lagi (hemat ukuran DB); naskah dibangun ulang dari snapshotData
  });

  if ($('badge-arsip-count')) $('badge-arsip-count').textContent = agendaList.length;
  renderAgendaTable();
  saveToBrowserBackup();
  await saveDocumentToDrive(meta.nomor || newId);
}

// ============================================================================
// MANAJEMEN PEGAWAI (TAB 3)
// ============================================================================
function renderPegawaiTable() {
  const tbody = $('pegawai-table-body');
  if (!tbody) return;
  if ($('badge-pegawai-count')) $('badge-pegawai-count').textContent = pegawaiList.length;

  const keyword = ($('search-pegawai-input')?.value || '').toLowerCase();
  const filtered = pegawaiList.filter(p => !keyword ||
    (p.nama || '').toLowerCase().includes(keyword) ||
    (p.nip || '').toLowerCase().includes(keyword) ||
    (p.pangkat || '').toLowerCase().includes(keyword) ||
    (p.jabatan || '').toLowerCase().includes(keyword) ||
    (p.klaster || '').toLowerCase().includes(keyword)
  );

  if (!filtered.length) {
    tbody.innerHTML = `<tr><td colspan="7" class="py-6 text-center text-slate-400">Tidak ada data pegawai yang cocok.</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered.map((p, idx) => `
    <tr class="hover:bg-slate-50 border-b border-slate-200">
      <td data-label="No" class="py-3 px-3 text-center font-semibold text-slate-500">${idx + 1}</td>
      <td data-label="Nama" class="py-3 px-4 font-bold text-slate-900">${escapeHtml(p.nama)}</td>
      <td data-label="NIP" class="py-3 px-4 font-mono text-slate-600">${escapeHtml(p.nip)}</td>
      <td data-label="Pangkat" class="py-3 px-4 text-slate-600">${escapeHtml(p.pangkat)}</td>
      <td data-label="Jabatan" class="py-3 px-4 text-slate-700">
        <span class="block font-medium">${escapeHtml(p.jabatan)}</span>
        <span class="inline-block mt-0.5 px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">${escapeHtml(p.klaster)}</span>
      </td>
      <td data-label="WhatsApp" class="py-3 px-4 font-mono text-slate-600">${escapeHtml(p.wa)}</td>
      <td data-label="Aksi" class="py-3 px-4 text-right space-x-1 whitespace-nowrap">
        <button data-id="${escapeHtml(p.id)}" onclick="loadPegawaiToInlineForm(this.dataset.id)" class="px-2.5 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 font-semibold">✏️ Edit</button>
        <button data-id="${escapeHtml(p.id)}" onclick="setPegawaiAsKapus(this.dataset.id)" class="px-2 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 font-semibold text-[11px]">Set Kapus</button>
        <button data-id="${escapeHtml(p.id)}" onclick="setPegawaiAsBendahara(this.dataset.id)" class="px-2 py-1 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 font-semibold text-[11px]">Set Bend.</button>
        <button data-id="${escapeHtml(p.id)}" onclick="deletePegawai(this.dataset.id)" class="px-2 py-1 rounded-lg text-rose-600 hover:bg-rose-50 font-semibold">Hapus</button>
      </td>
    </tr>
  `).join('');
}

function loadPegawaiToInlineForm(id) {
  const p = pegawaiList.find(x => x.id === id);
  if (!p) return;
  $('inline-peg-id').value = p.id;
  $('inline-peg-nama').value = p.nama || '';
  $('inline-peg-nip').value = p.nip || '';
  $('inline-peg-pangkat').value = p.pangkat || '';
  $('inline-peg-jabatan').value = p.jabatan || '';
  $('inline-peg-klaster').value = p.klaster || 'Klaster 1 (Manajemen/TU)';
  $('inline-peg-wa').value = p.wa || '';
  $('inline-pegawai-form-title').textContent = `✏️ Mengedit Pegawai: ${p.nama}`;
  $('btn-save-inline-peg').textContent = '💾 Simpan Perubahan';
  $('btn-cancel-inline-peg').classList.remove('hidden');
  $('inline-peg-nama').focus();
}

function resetInlinePegawaiForm() {
  ['inline-peg-id', 'inline-peg-nama', 'inline-peg-nip', 'inline-peg-pangkat', 'inline-peg-jabatan', 'inline-peg-wa'].forEach(i => { if ($(i)) $(i).value = ''; });
  $('inline-pegawai-form-title').textContent = '⚡ Input & Edit Cepat Data Pegawai';
  $('btn-save-inline-peg').textContent = '+ Simpan ke Daftar Pegawai';
  $('btn-cancel-inline-peg').classList.add('hidden');
}

function saveInlinePegawai() {
  const id = $('inline-peg-id').value.trim();
  const nama = $('inline-peg-nama').value.trim();
  const nip = $('inline-peg-nip').value.trim() || '-';
  const pangkat = $('inline-peg-pangkat').value.trim() || '-';
  const jabatan = $('inline-peg-jabatan').value.trim() || 'Staf Puskesmas';
  const klaster = $('inline-peg-klaster').value;
  const wa = $('inline-peg-wa').value.trim();
  if (!nama) { showToast('Mohon isi Nama Lengkap Pegawai.'); $('inline-peg-nama').focus(); return; }

  if (id) {
    const p = pegawaiList.find(x => x.id === id);
    if (p) Object.assign(p, { nama, nip, pangkat, jabatan, klaster, wa });
    showToast(`Pegawai "${nama}" diperbarui!`);
  } else {
    pegawaiList.push({ id: 'p' + Date.now(), nama, nip, pangkat, jabatan, klaster, wa });
    showToast(`Pegawai "${nama}" ditambahkan!`);
  }
  resetInlinePegawaiForm();
  renderPegawaiTable();
  renderDynamicForm();
  renderDocumentPaper();
  saveToBrowserBackup();
}

function setPegawaiAsKapus(id) {
  const p = pegawaiList.find(x => x.id === id);
  if (!p) return;
  pkmConfig.kapusNama = p.nama;
  pkmConfig.kapusNip = p.nip;
  pkmConfig.kapusPangkat = p.pangkat;
  syncHeaderIdentity();
  renderDynamicForm();
  renderDocumentPaper();
  saveToBrowserBackup();
  showToast(`${p.nama} ditetapkan sebagai Kepala Puskesmas Penandatangan!`);
}

function toggleBulkPegawaiBox() {
  const box = $('bulk-pegawai-box');
  if (box) box.classList.toggle('hidden');
}

function processBulkPegawaiImport() {
  const raw = ($('bulk-pegawai-textarea')?.value || '').trim();
  if (!raw) { showToast('Tempelkan daftar pegawai terlebih dahulu.'); return; }
  const lines = raw.split('\n').map(l => l.trim()).filter(Boolean);
  let added = 0;
  lines.forEach((line, idx) => {
    const delim = line.includes('\t') ? '\t' : (line.includes('|') ? '|' : ';');
    const parts = line.split(delim).map(s => s.trim());
    if (parts[0]) {
      pegawaiList.push({
        id: 'p' + Date.now() + '_' + idx,
        nama: parts[0], nip: parts[1] || '-', pangkat: parts[2] || 'Penata Muda / III.a',
        jabatan: parts[3] || 'Tenaga Kesehatan', klaster: parts[4] || 'Klaster 1 (Manajemen/TU)', wa: parts[5] || ''
      });
      added++;
    }
  });
  if (added > 0) {
    $('bulk-pegawai-textarea').value = '';
    toggleBulkPegawaiBox();
    renderPegawaiTable();
    renderDynamicForm();
    renderDocumentPaper();
    saveToBrowserBackup();
    showToast(`✅ Berhasil menambahkan ${added} pegawai!`);
  }
}

function openAddPegawaiModal() {
  $('modal-pegawai-title').textContent = 'Tambah Pegawai Baru';
  ['edit-pegawai-id', 'form-pegawai-nama', 'form-pegawai-nip', 'form-pegawai-pangkat', 'form-pegawai-jabatan', 'form-pegawai-wa'].forEach(i => { if ($(i)) $(i).value = ''; });
  openModal('modal-pegawai');
}

function openEditPegawaiModal(id) {
  const p = pegawaiList.find(x => x.id === id);
  if (!p) return;
  $('modal-pegawai-title').textContent = 'Edit Data Pegawai';
  $('edit-pegawai-id').value = p.id;
  $('form-pegawai-nama').value = p.nama;
  $('form-pegawai-nip').value = p.nip;
  $('form-pegawai-pangkat').value = p.pangkat;
  $('form-pegawai-jabatan').value = p.jabatan;
  $('form-pegawai-klaster').value = p.klaster;
  $('form-pegawai-wa').value = p.wa;
  openModal('modal-pegawai');
}

function handleSavePegawai(e) {
  if (e && e.preventDefault) e.preventDefault();
  const id = $('edit-pegawai-id').value;
  const nama = $('form-pegawai-nama').value.trim();
  const nip = $('form-pegawai-nip').value.trim() || '-';
  const pangkat = $('form-pegawai-pangkat').value.trim() || '-';
  const jabatan = $('form-pegawai-jabatan').value.trim() || 'Staf Puskesmas';
  const klaster = $('form-pegawai-klaster').value;
  const wa = $('form-pegawai-wa').value.trim();
  if (!nama) { showToast('Mohon isi Nama Lengkap Pegawai.'); return; }

  if (id) {
    const p = pegawaiList.find(x => x.id === id);
    if (p) Object.assign(p, { nama, nip, pangkat, jabatan, klaster, wa });
    showToast(`Data ${nama} diperbarui!`);
  } else {
    const newId = 'p' + Date.now();
    pegawaiList.push({ id: newId, nama, nip, pangkat, jabatan, klaster, wa });
    if (currentDocType === 'SPT') docData.SPT.selectedPegawaiIds.push(newId);
    else if (['SPPD', 'SKMT', 'CUTI'].includes(currentDocType)) docData[currentDocType].pegawaiId = newId;
    showToast(`Pegawai ${nama} ditambahkan!`);
  }
  closeModal('modal-pegawai');
  renderPegawaiTable();
  renderDynamicForm();
  renderDocumentPaper();
  saveToBrowserBackup();
}

function deletePegawai(id) {
  const p = pegawaiList.find(x => x.id === id);
  if (!confirm('Hapus pegawai "' + (p ? p.nama : '') + '"?')) return;
  pegawaiList = pegawaiList.filter(x => x.id !== id);
  renderPegawaiTable();
  renderDynamicForm();
  renderDocumentPaper();
  saveToBrowserBackup();
  showToast('Pegawai dihapus.');
}

// ============================================================================
// BUKU AGENDA (TAB 2)
// ============================================================================
function renderAgendaTable() {
  const tbody = $('agenda-table-body');
  if (!tbody) return;
  const keyword = ($('search-agenda-input')?.value || '').toLowerCase();
  const filterType = $('filter-agenda-type')?.value || 'ALL';

  const filtered = agendaList.filter(item => {
    const matchType = filterType === 'ALL' || item.jenis === filterType;
    const matchKey = !keyword || (item.nomor || '').toLowerCase().includes(keyword) || (item.perihal || '').toLowerCase().includes(keyword) || (item.tujuan || '').toLowerCase().includes(keyword);
    return matchType && matchKey;
  });

  if (!filtered.length) {
    tbody.innerHTML = `<tr><td colspan="6" class="py-6 text-center text-slate-400">Belum ada arsip naskah dinas yang cocok.</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered.map(item => `
    <tr class="hover:bg-slate-50 border-b border-slate-200">
      <td data-label="Agenda" class="py-3 px-4 font-mono text-slate-600"><span class="font-bold text-slate-900 block">${escapeHtml(item.id)}</span><span>${escapeHtml(item.tanggal)}</span></td>
      <td data-label="Jenis" class="py-3 px-4"><span class="px-2.5 py-0.5 rounded-md font-bold text-[10px] bg-emerald-50 text-emerald-800 border border-emerald-200">${escapeHtml(item.jenis)}</span></td>
      <td data-label="Nomor" class="py-3 px-4 font-mono font-bold text-slate-800">${escapeHtml(item.nomor)}</td>
      <td data-label="Perihal" class="py-3 px-4 max-w-md font-medium text-slate-800">${escapeHtml(item.perihal)}</td>
      <td data-label="Tujuan" class="py-3 px-4 text-slate-600">${escapeHtml(item.tujuan)}</td>
      <td data-label="Aksi" class="py-3 px-4 text-right space-x-1 whitespace-nowrap">
        <button data-id="${escapeHtml(item.id)}" onclick="loadFromAgenda(this.dataset.id)" class="px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-semibold">Buka &amp; Edit</button>
        <button data-id="${escapeHtml(item.id)}" onclick="deleteAgenda(this.dataset.id)" class="px-2 py-1 rounded-lg text-rose-600 hover:bg-rose-50 font-semibold">Hapus</button>
      </td>
    </tr>
  `).join('');
}

function loadFromAgenda(id) {
  const item = agendaList.find(a => a.id === id);
  if (!item) return;
  const targetType = docData[item.jenis] ? item.jenis : (item.jenis === 'SURAT' ? 'UNDANGAN' : (item.jenis === 'KET' ? 'SKMT' : 'SPT'));
  switchMainTab('editor');
  if (item.pageSetup) {
    Object.assign(pageSetup, item.pageSetup);
    syncPageSetupControls();
    applyPageSetupStyles();
  }
  if (item.snapshotData && docData[targetType]) {
    Object.assign(docData[targetType], JSON.parse(JSON.stringify(item.snapshotData)));
  }
  selectDocType(targetType);
  if (!item.snapshotData && item.savedHtml && $('printable-document')) {
    $('printable-document').innerHTML = item.savedHtml;
  }
  setMobileWorkspaceView('preview');
  showToast(`Naskah ${item.nomor} dimuat kembali!`);
}

function deleteAgenda(id) {
  const a = agendaList.find(x => x.id === id);
  if (!confirm('Hapus arsip naskah ' + (a ? a.nomor : '') + '?')) return;
  agendaList = agendaList.filter(x => x.id !== id);
  if ($('badge-arsip-count')) $('badge-arsip-count').textContent = agendaList.length;
  renderAgendaTable();
  saveToBrowserBackup();
  showToast('Arsip dihapus.');
}

// ============================================================================
// BACKUP / RESTORE JSON, CLIPBOARD, SHARE, MODAL & TOAST
// ============================================================================
function exportBackupJson() {
  const backupObj = {
    exportedAt: new Date().toISOString(),
    version: '3.2.0',
    license: 'Arraihan Academy (SWK: 085279117325 / developwebapp11@gmail.com)',
    pkmConfig, pageSetup, pegawaiList, agendaList
  };
  const blob = new Blob([JSON.stringify(backupObj, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `Backup_SIMTU_v3.2_${String(pkmConfig.kode || 'PKM').replace(/[^\w.-]+/g, '_')}_${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 4000);
  showToast('File cadangan .JSON berhasil diunduh!');
}

function importBackupJson(event) {
  const input = event.target;
  const file = input.files && input.files[0];
  if (!file) return;
  if (file.size > 30 * 1024 * 1024) { showToast('File cadangan terlalu besar (maks. 30 MB).'); input.value = ''; return; }
  if (!confirm('Memulihkan cadangan akan MENIMPA data Profil, Pegawai & Agenda saat ini.\n\nLanjutkan?')) { input.value = ''; return; }
  const reader = new FileReader();
  reader.onerror = function () { showToast('Gagal membaca file cadangan.'); input.value = ''; };
  reader.onload = function (e) {
    try {
      const parsed = JSON.parse(e.target.result);
      if (!parsed || typeof parsed !== 'object' || !(parsed.pkmConfig || Array.isArray(parsed.pegawaiList) || Array.isArray(parsed.agendaList))) throw new Error('bukan cadangan SIM-TU');
      if (parsed.pkmConfig) {
        const c = Object.assign({}, parsed.pkmConfig);
        SECRET_CFG_KEYS.forEach(k => delete c[k]);
        Object.assign(pkmConfig, c);
      }
      if (parsed.pageSetup && typeof parsed.pageSetup === 'object') Object.assign(pageSetup, parsed.pageSetup);
      if (Array.isArray(parsed.pegawaiList)) pegawaiList = parsed.pegawaiList;
      if (Array.isArray(parsed.agendaList)) agendaList = parsed.agendaList;
      refreshAllViews();
      saveToBrowserBackup();
      showToast('✅ Database berhasil dipulihkan dari .JSON!');
    } catch (err) { showToast('Format file JSON tidak valid atau bukan cadangan SIM-TU.'); }
    finally { input.value = ''; }
  };
  reader.readAsText(file);
}

function copyStringToClipboard(text, label) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => showToast(`✅ ${label} disalin!`)).catch(() => fallbackCopy(text, label));
  } else fallbackCopy(text, label);
}
function fallbackCopy(text, label) {
  try {
    const ta = document.createElement('textarea');
    ta.value = text; ta.style.position = 'fixed'; ta.style.top = '-9999px';
    document.body.appendChild(ta); ta.focus(); ta.select();
    document.execCommand('copy'); document.body.removeChild(ta);
    showToast(`✅ ${label} disalin!`);
  } catch (e) { showToast('Gagal menyalin teks.'); }
}
function copyText(txt) { copyStringToClipboard(txt, `Kode "${txt}"`); }

function openModal(id) { const m = $(id); if (m) { m.classList.remove('hidden'); m.style.display = 'flex'; } }
function closeModal(id) { const m = $(id); if (m) { m.classList.add('hidden'); m.style.display = 'none'; } }

function openShareModal() {
  const meta = getDocSummaryMeta();
  const box = $('share-message-box');
  if (box) {
    box.value = `Yth. Bapak/Ibu Pegawai ${pkmConfig.pkm},\n\nBersama ini kami sampaikan naskah dinas (${currentDocType}) Nomor: ${meta.nomor || '-'}\nPerihal: ${meta.perihal || '-'}\n\nMohon untuk dapat ditindaklanjuti sebagaimana mestinya.\n\nSalam sehat,\nSubbagian Tata Usaha ${pkmConfig.pkm}`;
  }
  openModal('modal-share');
}

function sendViaWhatsApp() {
  let phone = ($('share-wa-number')?.value || '').trim().replace(/[^0-9]/g, '');
  if (phone.startsWith('0')) phone = '62' + phone.slice(1);
  const msg = $('share-message-box').value;
  window.open(phone ? `https://wa.me/${phone}?text=${encodeURIComponent(msg)}` : `https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
  closeModal('modal-share');
}

function sendViaEmail() {
  const msg = $('share-message-box').value;
  window.open(`mailto:?subject=${encodeURIComponent('Naskah Dinas ' + currentDocType + ' - ' + pkmConfig.pkm)}&body=${encodeURIComponent(msg)}`, '_blank', 'noopener');
  closeModal('modal-share');
}

function showToast(text) {
  const toast = $('toast-box'), txt = $('toast-text');
  if (!toast || !txt) return;
  toast.setAttribute('role', 'status'); toast.setAttribute('aria-live', 'polite');
  txt.textContent = text;
  toast.classList.remove('hidden');
  if (window.__toastTimer) clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => toast.classList.add('hidden'), 3400);
}

function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#039;');
}
