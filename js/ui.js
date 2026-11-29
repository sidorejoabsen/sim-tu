/* ============================================================================
   UI MANAGER — Tab, Responsive Paper Fit, Mobile View Switcher, Dynamic @page Print
   ============================================================================ */
let activeMainTab = 'editor';
let mobileWorkspaceView = 'form'; // 'form' | 'preview' on screens < 1280px

function switchMainTab(tab) {
  activeMainTab = tab;
  ['editor', 'arsip', 'pegawai', 'regulasi', 'deploy'].forEach(t => {
    const view = $('view-' + t);
    if (view) view.classList.toggle('hidden', t !== tab);
    const btn = $('tab-btn-' + t);
    if (btn) btn.classList.toggle('is-active', t === tab);
    const mob = $('mob-tab-' + t);
    if (mob) mob.classList.toggle('is-active', t === tab);
  });
  if (tab === 'editor') {
    requestAnimationFrame(fitPaper);
  } else if (tab === 'arsip') {
    renderAgendaTable();
    renderDriveFilesList();
  } else if (tab === 'pegawai') {
    renderPegawaiTable();
  } else if (tab === 'deploy') {
    Auth.renderLicenseTab();
    Cloud.renderPanel();
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function setMobileWorkspaceView(mode) {
  mobileWorkspaceView = mode;
  const formCol = $('form-column');
  const prevCol = $('preview-column');
  const btnForm = $('mob-ws-form');
  const btnPrev = $('mob-ws-preview');
  const isSmall = window.innerWidth < 1280;

  if (btnForm) btnForm.className = 'flex-1 py-2 rounded-xl text-xs font-bold transition ' + (mode === 'form' ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-600');
  if (btnPrev) btnPrev.className = 'flex-1 py-2 rounded-xl text-xs font-bold transition ' + (mode === 'preview' ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-600');

  if (!isSmall) {
    if (formCol) formCol.classList.remove('hidden');
    if (prevCol) prevCol.classList.remove('hidden');
  } else {
    if (formCol) formCol.classList.toggle('hidden', mode !== 'form');
    if (prevCol) prevCol.classList.toggle('hidden', mode !== 'preview');
  }
  if (mode === 'preview' || !isSmall) requestAnimationFrame(fitPaper);
}

function syncHeaderIdentity() {
  const sub = $('header-pkm-subtitle');
  if (sub) sub.textContent = (pkmConfig.pkm || 'UPTD Puskesmas') + ' • ' + (pkmConfig.pemda || '');
  const fields = {
    'cfg-pemda': pkmConfig.pemda,
    'cfg-dinkes': pkmConfig.dinkes,
    'cfg-pkm': pkmConfig.pkm,
    'cfg-kode': pkmConfig.kode,
    'cfg-kota': pkmConfig.kota,
    'cfg-alamat': pkmConfig.alamat,
    'cfg-kapus-nama': pkmConfig.kapusNama,
    'cfg-kapus-nip': pkmConfig.kapusNip,
    'cfg-kapus-pangkat': pkmConfig.kapusPangkat,
    'cfg-katu-nama': pkmConfig.katuNama,
    'cfg-katu-nip': pkmConfig.katuNip,
    'cfg-bendahara-nama': pkmConfig.bendaharaNama,
    'cfg-bendahara-nip': pkmConfig.bendaharaNip,
    'cfg-logo-kab': pkmConfig.logoKab || '',
    'cfg-logo-pkm': pkmConfig.logoPkm || ''
  };
  Object.keys(fields).forEach(id => { const el = $(id); if (el) el.value = fields[id] || ''; });
  renderLogoPreviewsInModal();
}

function savePuskesmasConfig() {
  pkmConfig.pemda = ($('cfg-pemda')?.value || '').trim() || pkmConfig.pemda;
  pkmConfig.dinkes = ($('cfg-dinkes')?.value || '').trim() || pkmConfig.dinkes;
  pkmConfig.pkm = ($('cfg-pkm')?.value || '').trim() || pkmConfig.pkm;
  pkmConfig.kode = ($('cfg-kode')?.value || '').trim() || pkmConfig.kode;
  pkmConfig.kota = ($('cfg-kota')?.value || '').trim() || pkmConfig.kota;
  pkmConfig.alamat = ($('cfg-alamat')?.value || '').trim() || pkmConfig.alamat;
  pkmConfig.kapusNama = ($('cfg-kapus-nama')?.value || '').trim() || pkmConfig.kapusNama;
  pkmConfig.kapusNip = ($('cfg-kapus-nip')?.value || '').trim() || pkmConfig.kapusNip;
  pkmConfig.kapusPangkat = ($('cfg-kapus-pangkat')?.value || '').trim() || pkmConfig.kapusPangkat;
  pkmConfig.katuNama = ($('cfg-katu-nama')?.value || '').trim() || pkmConfig.katuNama;
  pkmConfig.katuNip = ($('cfg-katu-nip')?.value || '').trim() || pkmConfig.katuNip;
  pkmConfig.bendaharaNama = ($('cfg-bendahara-nama')?.value || '').trim() || pkmConfig.bendaharaNama;
  pkmConfig.bendaharaNip = ($('cfg-bendahara-nip')?.value || '').trim() || pkmConfig.bendaharaNip;
  pkmConfig.logoKab = ($('cfg-logo-kab')?.value || '').trim();
  pkmConfig.logoPkm = ($('cfg-logo-pkm')?.value || '').trim();

  syncHeaderIdentity();
  renderDynamicForm();
  renderDocumentPaper();
  saveToBrowserBackup();
  closeModal('modal-profil-pkm');
  showToast('✅ Profil Kop Surat, Logo & Pejabat berhasil disimpan!');
}

function applyPageSetupStyles() {
  const dims = getEffectivePaperDimensions();
  const sheet = $('printable-document');
  if (sheet) {
    sheet.style.setProperty('--paper-w', dims.wMm + 'mm');
    sheet.style.setProperty('--paper-h', dims.hMm + 'mm');
    sheet.style.setProperty('--margin-t', pageSetup.marginTop + 'cm');
    sheet.style.setProperty('--margin-r', pageSetup.marginRight + 'cm');
    sheet.style.setProperty('--margin-b', pageSetup.marginBottom + 'cm');
    sheet.style.setProperty('--margin-l', pageSetup.marginLeft + 'cm');
    sheet.style.setProperty('--doc-font', pageSetup.fontFamily);
    sheet.style.setProperty('--doc-size', pageSetup.fontSize + 'pt');
    sheet.style.setProperty('--doc-lh', String(pageSetup.lineHeight));
  }

  let dyn = $('dynamic-page-style');
  if (!dyn) {
    dyn = document.createElement('style');
    dyn.id = 'dynamic-page-style';
    document.head.appendChild(dyn);
  }
  dyn.textContent = `@media print { @page { size: ${dims.wMm}mm ${dims.hMm}mm; margin: ${pageSetup.marginTop}cm ${pageSetup.marginRight}cm ${pageSetup.marginBottom}cm ${pageSetup.marginLeft}cm; } }`;

  const lbl = $('paper-info-badge');
  if (lbl) {
    lbl.textContent = `${pageSetup.paper} (${dims.wMm}×${dims.hMm}mm ${pageSetup.orientation === 'landscape' ? 'Landscape' : 'Portrait'}) • ${getShortFontName(pageSetup.fontFamily)} ${pageSetup.fontSize}pt • Margin ${pageSetup.marginTop}/${pageSetup.marginRight}/${pageSetup.marginBottom}/${pageSetup.marginLeft}cm`;
  }
  requestAnimationFrame(fitPaper);
}

function fitPaper() {
  const wrap = $('paper-scroll-wrapper');
  const stage = $('paper-scale-stage');
  const sheet = $('printable-document');
  if (!wrap || !stage || !sheet) return;
  if (wrap.offsetParent === null) return;

  if (!isMobileFitZoom) {
    stage.style.transform = 'none';
    stage.style.width = '';
    stage.style.height = '';
    return;
  }

  const availW = Math.max(240, wrap.clientWidth - 28);
  const sheetW = sheet.offsetWidth || 794;
  const sheetH = sheet.scrollHeight || 1123;
  const scale = Math.min(1, availW / sheetW);

  stage.style.transform = scale < 0.995 ? `scale(${scale.toFixed(4)})` : 'none';
  stage.style.width = sheetW + 'px';
  stage.style.height = Math.ceil(sheetH * scale) + 'px';
}

function toggleMobileFitZoom() {
  isMobileFitZoom = !isMobileFitZoom;
  const btn = $('btn-mobile-zoom');
  if (btn) {
    btn.textContent = isMobileFitZoom ? 'Zoom: Pas Layar' : 'Zoom: 100% Asli';
    btn.classList.toggle('active', isMobileFitZoom);
  }
  fitPaper();
}

function triggerPrintDocument() {
  applyPageSetupStyles();
  const prevZoom = isMobileFitZoom;
  isMobileFitZoom = false;
  fitPaper();
  let restored = false;
  const restore = () => {
    if (restored) return;
    restored = true;
    window.removeEventListener('afterprint', restore);
    isMobileFitZoom = prevZoom;
    setTimeout(fitPaper, 200);
  };
  // afterprint = andal di perangkat seluler tempat window.print() tidak memblokir eksekusi
  window.addEventListener('afterprint', restore);
  setTimeout(() => {
    try { window.print(); } catch (e) { restore(); }
    setTimeout(restore, 120000);
  }, 80);
}

function nextAgendaId() {
  let maxN = agendaList.length;
  agendaList.forEach(a => {
    const m = String(a.id || '').match(/(\d+)$/);
    if (m) maxN = Math.max(maxN, parseInt(m[1], 10));
  });
  return 'AG-' + String(maxN + 1).padStart(3, '0');
}

function closeAllModals() {
  document.querySelectorAll('.modal-wrap').forEach(m => {
    m.classList.add('hidden');
    m.style.display = 'none';
  });
}

function refreshAllViews() {
  syncHeaderIdentity();
  syncPageSetupControls();
  applyPageSetupStyles();
  renderDocTypeButtons();
  renderDynamicForm();
  renderDocumentPaper();
  renderPegawaiTable();
  renderAgendaTable();
  const ba = $('badge-arsip-count'); if (ba) ba.textContent = agendaList.length;
  const bp = $('badge-pegawai-count'); if (bp) bp.textContent = pegawaiList.length;
}

function startApp() {
  refreshAllViews();
  switchMainTab(activeMainTab || 'editor');
  setMobileWorkspaceView(mobileWorkspaceView);
}
