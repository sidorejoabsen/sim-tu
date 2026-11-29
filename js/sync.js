/* ============================================================================
   SINKRONISASI DATA v3.0 — 1 Folder Google Drive via GAS REST API
   Mendukung: cadangan lokal, pageSetup persistence, deteksi konflik (rev),
   antrean tunggal, offline recovery, dan daftar file folder Drive.
   ============================================================================ */
var driveFilesCache = [];
const SECRET_CFG_KEYS = ['authUser', 'authPass', 'authHint', 'authUsers', 'gasUrl', 'driveFolderId', 'driveFolderUrl', 'githubPagesUrl'];

const Cloud = {
  CACHE_KEY: 'simtu_db_v3',
  rev: 0, dirty: false, changeSeq: 0, forceNext: false, readonly: false,
  sentOps: [], chain: Promise.resolve(), timer: null, retryTimer: null, retryN: 0,
  state: 'idle', folder: null, sheetUrl: '', warnedQuota: false, warnedReadonly: false,

  snapshot() {
    const cfg = JSON.parse(JSON.stringify(pkmConfig));
    SECRET_CFG_KEYS.forEach(k => delete cfg[k]);
    return {
      pkmConfig: cfg,
      pageSetup: JSON.parse(JSON.stringify(pageSetup)),
      pegawaiList: pegawaiList,
      // savedHtml (HTML kertas penuh) tidak ikut dikirim bila snapshotData ada → payload jauh lebih kecil & cepat
      agendaList: agendaList.map(a => {
        if (a && a.savedHtml && a.snapshotData) { const c = Object.assign({}, a); delete c.savedHtml; return c; }
        return a;
      })
    };
  },
  readCache() {
    try {
      const r = Store.get(this.CACHE_KEY) || Store.get('simtu_db_v2');
      return r ? JSON.parse(r) : null;
    } catch (e) { return null; }
  },
  writeCache() {
    try {
      const s = this.snapshot();
      Store.set(this.CACHE_KEY, JSON.stringify({
        pkmConfig: s.pkmConfig,
        pageSetup: s.pageSetup,
        pegawaiList: s.pegawaiList,
        agendaList: s.agendaList,
        baseRev: this.rev,
        dirty: this.dirty,
        sentOps: this.sentOps.slice(-6),
        savedAt: Date.now()
      }));
    } catch (e) {
      if (!this.warnedQuota) {
        this.warnedQuota = true;
        showToast('Penyimpanan lokal peramban penuh — data tetap aman di Google Drive.');
      }
    }
  },
  readLegacy() {
    try {
      const r = Store.get('SIMTU_PUSKESMAS_DB');
      if (r && r.charAt(0) === '{') {
        const p = JSON.parse(r);
        if ((p.pegawaiList || []).length || (p.agendaList || []).length) return p;
      }
    } catch (e) {}
    return null;
  },
  applyData(data) {
    if (data.pkmConfig) {
      const c = Object.assign({}, data.pkmConfig);
      SECRET_CFG_KEYS.forEach(k => delete c[k]);
      Object.assign(pkmConfig, c);
    }
    if (data.pageSetup && typeof data.pageSetup === 'object') {
      Object.assign(pageSetup, data.pageSetup);
    }
    if (Array.isArray(data.pegawaiList)) pegawaiList = data.pegawaiList;
    if (Array.isArray(data.agendaList)) agendaList = data.agendaList;
    refreshAllViews();
  },
  applyMeta(res) {
    if (res.folder) this.folder = res.folder;
    if (res.sheetUrl) this.sheetUrl = res.sheetUrl;
    if (Array.isArray(res.files)) driveFilesCache = res.files;
    this.renderPanel();
  },

  async loadInitial() {
    showOverlay('Memuat data dari 1 Folder Google Drive…');
    let res = null, netErr = null;
    try { res = await Api.call('loadDb', {}, { retry: true }); }
    catch (err) { if (err instanceof ApiError) { hideOverlay(); throw err; } netErr = err; }
    const local = this.readCache();
    let source = 'default';
    if (res) {
      this.applyMeta(res);
      this.rev = res.rev || 0;
      this.readonly = !(res.license && res.license.writable);
      if (res.db) {
        if (local && local.dirty) {
          const mine = (local.sentOps || []).indexOf(res.opId) >= 0;
          if (mine) source = 'server';
          else if (local.baseRev === res.rev) source = 'local';
          else source = confirm('Ada perubahan lokal yang belum tersimpan, sementara data di server juga berubah.\n\nOK = pakai data SERVER\nBatal = pakai data PERANGKAT ini') ? 'server' : 'local-force';
        } else source = 'server';
      } else if (local && ((local.pegawaiList || []).length || (local.agendaList || []).length)) source = 'local';
      else source = this.readLegacy() ? 'legacy' : 'default';
    } else {
      showToast((netErr && netErr.fatal && netErr.message) ? netErr.message : 'Server tidak terjangkau — memakai data cadangan di perangkat ini.');
      source = local ? 'local' : 'default';
      this.setState('offline');
    }
    if (source === 'server') { this.applyData(res.db); this.dirty = false; }
    else if (source === 'local' || source === 'local-force') { this.applyData(local); this.dirty = true; this.forceNext = source === 'local-force'; }
    else if (source === 'legacy') { this.applyData(this.readLegacy()); this.dirty = true; }
    else { refreshAllViews(); this.dirty = false; }
    this.writeCache();
    hideOverlay();
    this.setState(this.readonly ? 'readonly' : (res ? 'saved' : 'offline'));
    if (this.dirty && !this.readonly && res) this.push();
  },

  async pull(silent) {
    return this.enqueue(async () => {
      if (!silent) showOverlay('Memuat data dari Google Drive…');
      try {
        const res = await Api.call('loadDb', {}, { retry: true });
        this.applyMeta(res); this.rev = res.rev || 0; this.readonly = !(res.license && res.license.writable);
        if (res.db) { this.applyData(res.db); this.dirty = false; this.writeCache(); }
        this.setState(this.readonly ? 'readonly' : 'saved');
        if (!silent) showToast('✅ Data berhasil dimuat dari Google Drive.');
      } catch (err) { if (!silent) showToast('Gagal memuat: ' + err.message); }
      finally { hideOverlay(); }
    });
  },

  markDirty() {
    this.dirty = true; this.changeSeq++; this.writeCache();
    clearTimeout(this.timer);
    if (this.readonly) { this.setState('readonly'); return; }
    this.setState('saving');
    this.timer = setTimeout(() => this.push(), 1400);
  },

  enqueue(fn) { this.chain = this.chain.then(fn, fn).catch(e => console.error(e)); return this.chain; },
  push(opts) { return this.enqueue(() => this._push(opts || {})); },

  async _push(opts) {
    if (!Auth.loggedIn) return;
    if (!this.dirty && !opts.force) return;
    if (this.readonly) { this.setState('readonly'); return; }
    if (!navigator.onLine) { this.setState('offline'); return; }
    clearTimeout(this.retryTimer);
    this.setState('saving');
    const opId = uid(), seq = this.changeSeq;
    this.sentOps.push(opId); this.writeCache();
    try {
      const res = await Api.call('saveDb', { db: this.snapshot(), baseRev: this.rev, opId: opId, force: this.forceNext });
      this.forceNext = false; this.retryN = 0;
      this.rev = res.rev; if (res.folder) this.folder = res.folder; if (res.sheetUrl) this.sheetUrl = res.sheetUrl;
      if (this.changeSeq === seq) this.dirty = false;
      this.writeCache(); this.renderPanel();
      if (this.dirty) { this.setState('saving'); this.timer = setTimeout(() => this.push(), 800); } else this.setState('saved');
    } catch (err) { await this.onPushError(err); }
  },

  async onPushError(err) {
    if (err instanceof ApiError) {
      if (err.code === 'CONFLICT') {
        if (this.sentOps.indexOf(err.data.opId) >= 0) { this.rev = err.data.rev; this.forceNext = false; this.writeCache(); setTimeout(() => this.push(), 100); return; }
        const who = err.data.updatedBy ? ' (oleh ' + err.data.updatedBy + ')' : '';
        const useServer = confirm('Data di server sudah diubah' + who + '.\n\nOK = muat data SERVER\nBatal = TIMPA server dengan data di perangkat ini');
        if (useServer) { this.dirty = false; await this._pullNow(); }
        else { this.rev = err.data.rev; this.forceNext = true; this.setState('saving'); setTimeout(() => this.push(), 100); }
        return;
      }
      if (err.code === 'LICENSE_EXPIRED') {
        this.readonly = true; this.setState('readonly');
        if (!this.warnedReadonly) { this.warnedReadonly = true; showToast(err.message); }
        Auth.refreshLicense(); return;
      }
      if (err.code === 'AUTH_REQUIRED') { this.setState('error', 'Sesi berakhir'); return; }
      this.setState('error', err.message); this.scheduleRetry(); return;
    }
    this.setState('offline'); this.scheduleRetry();
  },
  async _pullNow() {
    const res = await Api.call('loadDb', {}, { retry: true });
    this.applyMeta(res); this.rev = res.rev || 0;
    if (res.db) this.applyData(res.db);
    this.dirty = false; this.writeCache(); this.setState('saved'); showToast('Data server dimuat.');
  },
  scheduleRetry() { clearTimeout(this.retryTimer); this.retryN = Math.min(this.retryN + 1, 5); this.retryTimer = setTimeout(() => this.push(), 5000 * this.retryN); },

  async saveDocument(fileName, htmlDoc) {
    return this.enqueue(async () => {
      if (this.readonly) { showToast('Mode hanya-baca: naskah dicatat di perangkat. Aktivasi untuk simpan ke Drive.'); return; }
      if (!navigator.onLine) { showToast('Offline: naskah dicatat di Agenda & akan dikirim saat online.'); this.setState('offline'); return; }
      this.setState('saving');
      showToast('Menyimpan naskah (.doc), database & rekap sheet ke 1 Folder Drive…');
      const opId = uid(), seq = this.changeSeq;
      this.sentOps.push(opId);
      try {
        const res = await Api.call('saveDoc', { fileName: fileName, htmlContent: htmlDoc, db: this.snapshot(), baseRev: this.rev, opId: opId, force: this.forceNext });
        if (res.folder) this.folder = res.folder; if (res.sheetUrl) this.sheetUrl = res.sheetUrl;
        if (Array.isArray(res.files)) driveFilesCache = res.files;
        if (res.conflict) { this.setState('saving'); setTimeout(() => this.push(), 200); }
        else { this.rev = res.rev; this.forceNext = false; if (this.changeSeq === seq) this.dirty = false; this.setState('saved'); showToast('✅ Tersimpan di Agenda & 1 Folder Drive (' + res.fileName + ')!'); }
        this.writeCache(); this.renderPanel();
      } catch (err) {
        if (err instanceof ApiError && err.code === 'LICENSE_EXPIRED') { this.readonly = true; this.setState('readonly'); showToast(err.message); Auth.refreshLicense(); }
        else if (err instanceof ApiError && err.code === 'AUTH_REQUIRED') { this.setState('error', 'Sesi berakhir'); }
        else if (err instanceof ApiError) { this.setState('error', err.message); showToast('Gagal menyimpan ke Drive: ' + err.message); this.scheduleRetry(); }
        else if (!(err instanceof ApiError)) { this.setState('offline'); showToast('Tercatat di Agenda lokal. Gagal kirim ke Drive.'); this.scheduleRetry(); }
      }
    });
  },

  beaconFlush() {
    try {
      if (!this.dirty || this.readonly || !Auth.loggedIn || !navigator.sendBeacon) return;
      const opId = uid();
      const body = JSON.stringify({ action: 'saveDb', token: Api.token, db: this.snapshot(), baseRev: this.rev, opId: opId, force: false });
      if (body.length > 60000) return;
      if (navigator.sendBeacon(Api.getUrl(), new Blob([body], { type: 'text/plain;charset=utf-8' }))) { this.sentOps.push(opId); this.writeCache(); }
    } catch (e) {}
  },

  setState(state, detail) {
    this.state = state;
    const labels = { idle: 'Siap', saved: 'Tersimpan', saving: 'Menyimpan…', offline: 'Offline', error: 'Gagal', readonly: 'Hanya baca' };
    ['sync-badge', 'sync-badge-mobile'].forEach(id => {
      const b = $(id); if (!b) return;
      b.setAttribute('data-state', state);
      b.title = detail || labels[state] || state;
    });
    if ($('sync-badge-text')) $('sync-badge-text').textContent = labels[state] || state;
  },
  badgeClick() {
    if (this.state === 'readonly') { switchMainTab('deploy'); return; }
    if (this.dirty) this.push({ force: false }); else showToast(this.state === 'saved' ? 'Semua data sudah tersimpan di 1 Folder Drive.' : 'Status: ' + this.state);
  },

  renderPanel() {
    const pill = $('deploy-conn-pill');
    if (pill) {
      if (this.folder) { pill.className = 'px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300'; pill.textContent = 'Terhubung: ' + this.folder.name; }
      else { pill.className = 'px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-600'; pill.textContent = 'Belum terhubung'; }
    }
    const links = $('setup-env-links');
    if (links) links.innerHTML = (this.folder ? '<a href="' + escapeHtml(this.folder.url) + '" target="_blank" rel="noopener" class="px-2.5 py-1 rounded-lg bg-emerald-600 text-white font-semibold hover:bg-emerald-700">📂 Buka 1 Folder Drive</a>' : '') +
      (this.sheetUrl ? ' <a href="' + escapeHtml(this.sheetUrl) + '" target="_blank" rel="noopener" class="px-2.5 py-1 rounded-lg bg-teal-700 text-white font-semibold hover:bg-teal-800">📊 Buka Spreadsheet Rekap</a>' : '');
    const st = $('arsip-folder-status'); if (st && this.folder) st.textContent = 'Folder: ' + this.folder.name;
    const btn = $('btn-open-drive-folder'); if (btn && this.folder) btn.href = this.folder.url;
    renderDriveFilesList();
  }
};

function saveToBrowserBackup() { Cloud.markDirty(); }
function syncWithCloudDrive(direction, silent) {
  if (direction === 'PULL') return Cloud.pull(!!silent);
  Cloud.changeSeq++; Cloud.dirty = true; return Cloud.push();
}
function saveDocumentToDrive(nomor) {
  const safeName = currentDocType + '_' + String(nomor).replace(/[^a-zA-Z0-9_-]/g, '_') + '.doc';
  const htmlDoc = buildWordHtmlDocument();
  Cloud.changeSeq++; Cloud.dirty = true; Cloud.writeCache();
  return Cloud.saveDocument(safeName, htmlDoc);
}

async function fetchDriveFolderFiles() {
  try {
    showToast('Memuat daftar file dari 1 Folder Google Drive…');
    const res = await Api.call('listFiles', {}, { retry: true });
    Cloud.folder = res.folder; if (res.sheetUrl) Cloud.sheetUrl = res.sheetUrl;
    driveFilesCache = Array.isArray(res.files) ? res.files : [];
    Cloud.renderPanel();
    showToast('✅ ' + driveFilesCache.length + ' file ditemukan di 1 Folder Drive.');
  } catch (e) { showToast('Gagal memuat daftar file: ' + e.message); }
}

function renderDriveFilesList() {
  const container = $('drive-files-list');
  if (!container) return;
  if (!driveFilesCache || driveFilesCache.length === 0) {
    container.innerHTML = '<div class="col-span-full p-4 rounded-xl bg-slate-50 border border-slate-200 text-slate-500 text-center">Belum ada daftar file dimuat. Klik <strong>"🔄 Cek Isi Folder Drive"</strong>.</div>';
    return;
  }
  container.innerHTML = driveFilesCache.map(f => {
    const isSheet = (f.mimeType || '').includes('spreadsheet'), isJson = (f.name || '').endsWith('.json'), isImg = (f.mimeType || '').includes('image');
    const badge = isSheet ? '📊 Google Sheet' : (isJson ? '🗄️ Database JSON' : (isImg ? '🖼️ Logo/TTD' : '📄 Dokumen Word'));
    return '<a href="' + escapeHtml(f.url) + '" target="_blank" rel="noopener" class="p-3.5 rounded-xl border border-slate-200 hover:border-emerald-400 hover:bg-emerald-50/40 transition flex items-start justify-between gap-2 group">' +
      '<div class="overflow-hidden"><span class="inline-block text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700 mb-1">' + badge + '</span>' +
      '<div class="font-bold text-slate-900 truncate group-hover:text-emerald-700">' + escapeHtml(f.name) + '</div>' +
      '<div class="text-[11px] text-slate-400 mt-0.5">' + escapeHtml(f.updatedAt || '') + ' • ' + (f.sizeKb || 1) + ' KB</div></div>' +
      '<span class="text-emerald-600 font-bold text-xs shrink-0">Buka ↗</span></a>';
  }).join('');
}

function handleOpenDriveFolder(e) {
  if (Cloud.folder && Cloud.folder.url) return true;
  e.preventDefault(); showToast('Folder Drive belum dimuat. Klik "Cek Isi Folder Drive" dulu.'); return false;
}

window.addEventListener('online', () => { if (Auth.loggedIn && Cloud.dirty) Cloud.push(); else if (Cloud.state === 'offline') Cloud.setState('saved'); });
window.addEventListener('offline', () => { if (Auth.loggedIn) Cloud.setState('offline'); });
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') Cloud.beaconFlush(); });
