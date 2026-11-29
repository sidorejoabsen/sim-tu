/* ============================================================================
   AUTENTIKASI, DEMO 7 HARI & AKTIVASI LISENSI ARRAIHAN ACADEMY (Server-Side)
   ============================================================================ */
const Auth = {
  loggedIn: false, user: null, license: null, gateTab: 'login',

  show(which) {
    ['loading', 'nourl', 'error', 'main'].forEach(k => {
      const el = $('gate-' + k);
      if (el) el.classList.toggle('hidden', k !== which);
    });
    const g = $('login-gate');
    if (g) { g.classList.remove('hidden'); g.style.display = 'flex'; }
  },
  hideGate() {
    const g = $('login-gate');
    if (g) { g.classList.add('hidden'); g.style.display = 'none'; }
  },
  showError(msg) { $('gate-error-text').textContent = msg; this.show('error'); },

  async boot() {
    Api.onAuthExpired = () => this.onExpired();
    if (!Api.getUrl()) { $('gate-url-input').value = ''; this.show('nourl'); return; }
    this.show('loading');
    try {
      const st = await Api.call('status', {}, { retry: true });
      this.license = st.license; this.renderGate();
      const tok = Store.get('simtu_token', true) || Store.get('simtu_token');
      if (tok) {
        Api.token = tok;
        try {
          const me = await Api.call('me', {}, { retry: true });
          await this.enter(me.user, me.license, true);
          return;
        } catch (e) {
          if (e instanceof NetError) { this.showError(e.message); return; }
          Api.token = ''; Store.del('simtu_token', true); Store.del('simtu_token');
        }
      }
      this.show('main');
      setTimeout(() => { const u = $('login-username'); if (u && !u.value) u.focus(); }, 50);
    } catch (err) { this.showError(err.message || 'Tidak dapat menghubungi server.'); }
  },

  saveUrl() {
    const u = ($('gate-url-input').value || '').trim();
    if (!Api.isValidUrl(u)) { $('gate-url-err').classList.remove('hidden'); return; }
    $('gate-url-err').classList.add('hidden'); Api.setUrl(u); this.boot();
  },
  changeUrl() { $('gate-url-input').value = Api.getUrl(); this.show('nourl'); },

  modeText(l) {
    if (!l) return '';
    if (l.mode === 'demo') return l.trialStarted ? 'MODE DEMO • sisa ' + l.daysLeft + ' hari' : 'MODE DEMO • ' + l.trialDays + ' hari gratis';
    if (l.mode === 'demo_expired') return 'DEMO BERAKHIR';
    if (l.mode === 'active') return l.lifetime ? 'LISENSI AKTIF • seumur hidup' : 'LISENSI AKTIF • s.d. ' + fmtDate(l.expiresAt);
    if (l.mode === 'expired') return 'LISENSI BERAKHIR';
    return '';
  },
  renderGate() {
    const l = this.license; if (!l) return;
    const chip = $('gate-chip'); chip.setAttribute('data-mode', l.mode); chip.textContent = this.modeText(l);
    const demo = $('gate-demo-box');
    if (l.demoAccount) {
      demo.classList.remove('hidden');
      $('gate-demo-cred').innerHTML = 'Username <b class="mono">' + escapeHtml(l.demoAccount.username) + '</b> • Password <b class="mono">' + escapeHtml(l.demoAccount.password) + '</b>';
      $('gate-demo-note').textContent = l.mode === 'demo'
        ? (l.trialStarted ? 'Masa demo berakhir ' + fmtDate(l.trialEndsAt) + '. Semua fitur terbuka.' : 'Hitungan ' + l.trialDays + ' hari dimulai saat login demo pertama kali.')
        : 'Masa demo berakhir: mode hanya-baca & cetak. Aktifkan dengan kode lisensi Arraihan Academy.';
    } else demo.classList.add('hidden');

    $('gate-tab-activate').classList.toggle('hidden', l.mode === 'active');
    if (l.mode === 'active' && this.gateTab === 'activate') this.switchGateTab('login');
    $('act-installid').value = fmtId(l.installId);
    $('act-admin-fields').classList.toggle('hidden', !l.needsAdminSetup);
    $('act-title').textContent = l.needsAdminSetup ? 'Aktivasi pertama: masukkan kode & buat akun Admin' : 'Perpanjang lisensi: masukkan kode aktivasi baru';
    $('act-wipe-wrap').classList.toggle('hidden', !l.needsAdminSetup);
    $('act-secret-warn').classList.toggle('hidden', l.secretConfigured !== false);
    const wa = $('gate-wa-link');
    if (wa) wa.href = 'https://wa.me/' + (window.SIMTU_CONFIG.LICENSE_CONTACT_WA || '6285279117325') + '?text=' + encodeURIComponent('Halo Arraihan Academy, saya ingin mengaktifkan SIM-TU UPTD Puskesmas v3.1.\nInstall ID: ' + fmtId(l.installId));
  },
  switchGateTab(t) {
    this.gateTab = t;
    $('form-login').classList.toggle('hidden', t !== 'login');
    $('form-activate').classList.toggle('hidden', t !== 'activate');
    $('gate-tab-login').classList.toggle('is-active', t === 'login');
    $('gate-tab-activate').classList.toggle('is-active', t === 'activate');
  },
  fillDemo() {
    const d = this.license && this.license.demoAccount; if (!d) return;
    $('login-username').value = d.username; $('login-password').value = d.password;
    this.switchGateTab('login'); $('btn-submit-login').focus();
  },
  toggleShowPassword(id) { const el = $(id || 'login-password'); if (el) el.type = el.type === 'password' ? 'text' : 'password'; },

  async doLogin(e) {
    if (e) e.preventDefault();
    const box = $('login-error-box'), btn = $('btn-submit-login');
    box.classList.add('hidden');
    const username = $('login-username').value.trim(), password = $('login-password').value;
    if (!username || !password) { box.textContent = 'Username dan password wajib diisi.'; box.classList.remove('hidden'); return; }
    btn.disabled = true; const old = btn.innerHTML; btn.innerHTML = '<span class="spinner" style="width:18px;height:18px;border-width:2px"></span><span>Memeriksa…</span>';
    try {
      const res = await Api.call('login', { username: username, password: password });
      this.storeToken(res.token, $('login-remember').checked);
      $('login-password').value = '';
      await this.enter(res.user, res.license);
    } catch (err) { box.textContent = err.message; box.classList.remove('hidden'); }
    finally { btn.disabled = false; btn.innerHTML = old; }
  },
  storeToken(token, remember) {
    Api.token = token; Store.del('simtu_token', true); Store.del('simtu_token');
    Store.set('simtu_token', token, !remember);
  },

  async enter(user, license, silent) {
    this.user = user; this.license = license; this.loggedIn = true;
    try { await Cloud.loadInitial(); }
    catch (err) { this.loggedIn = false; hideOverlay(); if (err instanceof ApiError && err.code === 'AUTH_REQUIRED') return; this.showError(err.message); return; }
    this.hideGate();
    startApp();
    this.renderHeaderUser(); this.renderLicenseUI();
    if (!silent) showToast('Selamat datang, ' + (user.nama || user.username) + ' — SIM-TU v3.1!');
  },

  async logout(auto) {
    try { if (Cloud.dirty && !Cloud.readonly) { showOverlay('Menyimpan perubahan terakhir…'); await Promise.race([Cloud.push(), new Promise(r => setTimeout(r, 8000))]); } } catch (e) {}
    hideOverlay();
    this.loggedIn = false; this.user = null; Api.token = ''; Store.del('simtu_token', true); Store.del('simtu_token');
    $('login-password').value = '';
    try { const st = await Api.call('status', {}, { retry: true }); this.license = st.license; this.renderGate(); } catch (e) {}
    this.show('main'); this.switchGateTab('login');
    if (!auto) showToast('Anda telah keluar. Aplikasi dikunci kembali.');
  },
  onExpired() {
    if (!this.loggedIn) return;
    this.loggedIn = false; Api.token = ''; Store.del('simtu_token', true); Store.del('simtu_token');
    closeAllModals(); hideOverlay();
    Auth.show('main'); Auth.switchGateTab('login');
    const box = $('login-error-box'); box.textContent = 'Sesi berakhir. Silakan masuk kembali.'; box.classList.remove('hidden');
  },

  async doActivate(e) {
    if (e) e.preventDefault();
    const box = $('act-error-box'), btn = $('btn-submit-activate'), l = this.license || {};
    box.className = 'alert alert-error hidden';
    const code = $('act-code').value.trim();
    const payload = { code: code, customerName: $('act-customer').value.trim() };
    const fail = (m) => { box.textContent = m; box.classList.remove('hidden'); };
    if (!code) return fail('Masukkan kode aktivasi.');
    if (l.needsAdminSetup) {
      const a = { nama: $('act-nama').value.trim(), username: $('act-username').value.trim().toLowerCase(), password: $('act-password').value };
      if (!/^[a-z0-9._-]{3,30}$/.test(a.username)) return fail('Username Admin 3–30 karakter huruf kecil/angka.');
      if (a.password.length < 8) return fail('Password Admin minimal 8 karakter.');
      if (a.password !== $('act-password2').value) return fail('Konfirmasi password tidak sama.');
      payload.admin = a; payload.wipeDemoData = $('act-wipe').checked;
    }
    btn.disabled = true; const old = btn.innerHTML; btn.innerHTML = '<span class="spinner" style="width:18px;height:18px;border-width:2px"></span><span>Memverifikasi…</span>';
    try {
      const res = await Api.call('activate', payload);
      this.license = res.license; this.renderGate();
      if (res.token) { this.storeToken(res.token, true); await this.enter(res.user, res.license); showToast('🎉 Aplikasi berhasil diaktivasi!'); }
      else { this.switchGateTab('login'); const ok = $('login-error-box'); ok.className = 'alert alert-ok'; ok.textContent = 'Lisensi diperpanjang. Silakan masuk.'; ok.classList.remove('hidden'); }
      $('act-code').value = ''; $('act-password').value = ''; $('act-password2').value = '';
    } catch (err) { fail(err.message); }
    finally { btn.disabled = false; btn.innerHTML = old; }
  },

  async activateInApp() {
    const input = $('lic-code-input'), msg = $('lic-msg'), code = input.value.trim();
    msg.className = 'alert alert-error hidden';
    if (!code) { msg.textContent = 'Masukkan kode aktivasi.'; msg.classList.remove('hidden'); return; }
    const payload = { code: code, customerName: ($('lic-customer').value || '').trim() };
    const l0 = this.license || {};
    if (l0.needsAdminSetup) {
      const a = { nama: $('lic-nama').value.trim(), username: $('lic-username').value.trim().toLowerCase(), password: $('lic-password').value };
      const bad = (m) => { msg.textContent = m; msg.classList.remove('hidden'); };
      if (!/^[a-z0-9._-]{3,30}$/.test(a.username)) return bad('Username Admin 3–30 karakter.');
      if (a.password.length < 8) return bad('Password Admin minimal 8 karakter.');
      if (a.password !== $('lic-password2').value) return bad('Konfirmasi password tidak sama.');
      payload.admin = a; payload.wipeDemoData = $('lic-wipe').checked;
    }
    const btn = $('lic-activate-btn'); btn.disabled = true;
    try {
      const res = await Api.call('activate', payload);
      if (res.token) { this.storeToken(res.token, true); if (res.user) this.user = res.user; this.renderHeaderUser(); }
      this.license = res.license; Cloud.readonly = !res.license.writable; Cloud.warnedReadonly = false;
      input.value = ''; ['lic-password', 'lic-password2'].forEach(i => { $(i).value = ''; }); this.renderLicenseUI();
      msg.className = 'alert alert-ok'; msg.textContent = '🎉 Lisensi berhasil diaktifkan! Terima kasih — Arraihan Academy.';
      if (Cloud.dirty) Cloud.push(); else Cloud.setState('saved');
    } catch (err) { msg.textContent = err.message; msg.classList.remove('hidden'); }
    finally { btn.disabled = false; }
  },
  async refreshLicense() {
    try { const r = await Api.call('me', {}, { retry: true }); this.license = r.license; this.user = r.user; Cloud.readonly = !r.license.writable; this.renderLicenseUI(); } catch (e) {}
  },

  renderHeaderUser() {
    const u = this.user; if (!u) return;
    if ($('user-chip-name')) $('user-chip-name').textContent = u.nama || u.username;
    document.querySelectorAll('[data-admin-only]').forEach(el => el.classList.toggle('hidden', u.role !== 'admin'));
  },
  renderLicenseUI() {
    const l = this.license; if (!l) return;
    const banner = $('license-banner'); let tone = '', html = '';
    const act = '<button type="button" onclick="switchMainTab(\'deploy\')">Aktivasi Sekarang</button>';
    if (l.mode === 'demo') { tone = 'demo'; html = '<span>🧪 <b>MODE DEMO</b> — sisa <b>' + l.daysLeft + ' hari</b>' + (l.trialEndsAt ? ' (s.d. ' + fmtDate(l.trialEndsAt) + ')' : '') + '. Semua fitur terbuka.</span>' + act; }
    else if (l.mode === 'demo_expired') { tone = 'expired'; html = '<span>⛔ <b>Masa demo berakhir.</b> Aplikasi mode hanya-baca &amp; cetak. Data aman.</span>' + act; }
    else if (l.mode === 'expired') { tone = 'expired'; html = '<span>⛔ <b>Lisensi berakhir ' + fmtDate(l.expiresAt) + '.</b> Mode hanya-baca.</span>' + act.replace('Aktivasi Sekarang', 'Perpanjang'); }
    else if (l.mode === 'active' && l.daysLeft !== null && l.daysLeft <= 30) { tone = 'warn'; html = '<span>⚠️ Lisensi berakhir dalam <b>' + l.daysLeft + ' hari</b>.</span>' + act.replace('Aktivasi Sekarang', 'Perpanjang'); }
    banner.classList.toggle('hidden', !tone);
    if (tone) { banner.setAttribute('data-tone', tone); banner.className = 'license-banner no-print'; banner.innerHTML = html; }
    document.body.classList.toggle('is-readonly', !l.writable);
    document.querySelectorAll('.tab-lic-dot').forEach(d => d.classList.toggle('hidden', l.mode === 'active' && (l.daysLeft === null || l.daysLeft > 30)));
    this.renderLicenseTab();
  },
  renderLicenseTab() {
    const l = this.license; if (!l || !$('lic-mode-pill')) return;
    const p = $('lic-mode-pill'); p.setAttribute('data-mode', l.mode); p.textContent = this.modeText(l);
    const rows = [
      ['Status', l.mode === 'active' ? 'Aktif' : l.mode === 'demo' ? 'Demo (uji coba)' : l.mode === 'expired' ? 'Lisensi berakhir' : 'Demo berakhir']
    ];
    if (l.customerName) rows.push(['Instansi', escapeHtml(l.customerName)]);
    if (l.mode === 'demo') rows.push(['Sisa demo', l.daysLeft + ' dari ' + l.trialDays + ' hari']);
    if (l.activatedAt) rows.push(['Diaktivasi', fmtDate(l.activatedAt)]);
    if (l.activatedAt) rows.push(['Masa berlaku', l.lifetime ? 'Seumur hidup' : fmtDate(l.expiresAt)]);
    rows.push(['Versi Server / Web', escapeHtml(l.version || '3.1.0') + ' / ' + (window.SIMTU_CONFIG.APP_VERSION || '3.1.0')]);
    $('lic-detail').innerHTML = rows.map(r => '<div class="flex justify-between gap-3 py-1.5 border-b border-slate-200 last:border-0"><span class="text-slate-500">' + r[0] + '</span><span class="font-semibold text-slate-800 text-right">' + r[1] + '</span></div>').join('');
    $('lic-installid').textContent = fmtId(l.installId);
    const msg = encodeURIComponent('Halo Arraihan Academy, saya ingin mengaktifkan SIM-TU UPTD Puskesmas v3.1.\nInstall ID: ' + fmtId(l.installId) + '\nInstansi: ' + (l.customerName || pkmConfig.pkm));
    $('lic-wa-link').href = 'https://wa.me/' + (window.SIMTU_CONFIG.LICENSE_CONTACT_WA || '6285279117325') + '?text=' + msg;
    $('lic-secret-warn').classList.toggle('hidden', l.secretConfigured !== false);
    $('lic-admin-fields').classList.toggle('hidden', !l.needsAdminSetup);
    const url = $('conn-url-input'); if (url && document.activeElement !== url) url.value = Api.getUrl();
  },
  copyInstallId() { copyStringToClipboard(this.license ? this.license.installId : '', 'Install ID'); },

  async testConnection() {
    const out = $('conn-test-result'); out.className = 'alert alert-info'; out.textContent = 'Menguji koneksi…'; out.classList.remove('hidden');
    const t0 = performance.now();
    try {
      const r = await Api.call('status', {}, { retry: false, timeout: 30000 });
      const ms = Math.round(performance.now() - t0);
      out.className = 'alert alert-ok';
      out.innerHTML = '✅ Terhubung ke <b>' + escapeHtml(r.license.appName) + '</b> v' + escapeHtml(r.license.version) + ' • ' + ms + ' ms';
    } catch (e) { out.className = 'alert alert-error'; out.textContent = '❌ ' + e.message; }
  },
  saveConnUrl() {
    const u = ($('conn-url-input').value || '').trim();
    if (!Api.isValidUrl(u)) { showToast('URL tidak valid. Harus .../exec'); return; }
    Api.setUrl(u); showToast('URL server disimpan. Muat ulang halaman.');
  }
};

const Accounts = {
  async open() {
    openModal('modal-akun');
    const u = Auth.user || {};
    $('akun-me').innerHTML = '<b>' + escapeHtml(u.nama || u.username || '') + '</b> <span class="mono text-xs text-slate-500">(' + escapeHtml(u.username || '') + ' • ' + (u.role === 'admin' ? 'Admin' : u.role === 'demo' ? 'Demo' : 'Petugas') + ')</span>';
    $('akun-pass-box').classList.toggle('hidden', u.role === 'demo');
    $('akun-demo-note').classList.toggle('hidden', u.role !== 'demo');
    $('akun-admin-box').classList.toggle('hidden', u.role !== 'admin');
    if (u.role === 'admin') this.loadUsers();
  },
  async loadUsers() {
    const box = $('akun-users-list'); box.innerHTML = '<div class="p-3 text-center text-xs text-slate-400">Memuat…</div>';
    try {
      const r = await Api.call('listUsers', {}, { retry: true });
      box.innerHTML = r.users.length ? r.users.map(x => '<div class="px-3 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs"><div class="min-w-0"><span class="font-bold text-slate-800">' + escapeHtml(x.nama) + '</span> <span class="mono text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">' + escapeHtml(x.username) + '</span> <span class="px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 text-[10px] font-bold">' + (x.role === 'admin' ? 'ADMIN' : 'PETUGAS') + '</span>' + (x.disabled ? ' <span class="text-rose-600 font-bold text-[10px]">NONAKTIF</span>' : '') + '</div><div class="flex gap-1">' +
        '<button type="button" class="px-2 py-1 rounded-lg text-amber-800 hover:bg-amber-50 font-semibold" onclick="Accounts.resetPassword(\'' + escapeHtml(x.username) + '\')">Reset Pass</button>' +
        '<button type="button" class="px-2 py-1 rounded-lg text-slate-700 hover:bg-slate-100 font-semibold" onclick="Accounts.toggle(\'' + escapeHtml(x.username) + '\',' + (!x.disabled) + ')">' + (x.disabled ? 'Aktifkan' : 'Nonaktifkan') + '</button>' +
        '<button type="button" class="px-2 py-1 rounded-lg text-rose-600 hover:bg-rose-50 font-semibold" onclick="Accounts.remove(\'' + escapeHtml(x.username) + '\')">Hapus</button></div></div>').join('') : '<div class="p-3 text-center text-xs text-slate-400">Belum ada akun.</div>';
      this._users = r.users;
    } catch (e) { box.innerHTML = '<div class="p-3 text-center text-xs text-rose-600">' + escapeHtml(e.message) + '</div>'; }
  },
  async add() {
    const body = { nama: $('new-user-nama').value.trim(), username: $('new-user-username').value.trim().toLowerCase(), password: $('new-user-password').value, role: $('new-user-role').value };
    if (!body.username || !body.password) { showToast('Isi username dan password.'); return; }
    try { await Api.call('saveUser', body); ['new-user-nama', 'new-user-username', 'new-user-password'].forEach(i => $(i).value = ''); showToast('Akun ditambahkan.'); this.loadUsers(); }
    catch (e) { showToast(e.message); }
  },
  async resetPassword(username) {
    const p = prompt('Password baru untuk "' + username + '" (min. 8 karakter):'); if (!p) return;
    const u = (this._users || []).find(x => x.username === username) || {};
    try { await Api.call('saveUser', { username: username, nama: u.nama, role: u.role, disabled: !!u.disabled, password: p }); showToast('Password direset.'); } catch (e) { showToast(e.message); }
  },
  async toggle(username, disable) {
    const u = (this._users || []).find(x => x.username === username) || {};
    try { await Api.call('saveUser', { username: username, nama: u.nama, role: u.role, disabled: disable }); this.loadUsers(); } catch (e) { showToast(e.message); }
  },
  async remove(username) {
    if (!confirm('Hapus akun "' + username + '"?')) return;
    try { await Api.call('deleteUser', { username: username }); showToast('Akun dihapus.'); this.loadUsers(); } catch (e) { showToast(e.message); }
  },
  async changeMine() {
    const o = $('akun-old-pass').value, n = $('akun-new-pass').value;
    if (!o || !n) { showToast('Isi password lama dan baru.'); return; }
    if (n.length < 8) { showToast('Password baru minimal 8 karakter.'); return; }
    try { const r = await Api.call('changePassword', { oldPassword: o, newPassword: n }); Auth.storeToken(r.token, !!Store.get('simtu_token')); $('akun-old-pass').value = ''; $('akun-new-pass').value = ''; showToast('Password diganti.'); }
    catch (e) { showToast(e.message); }
  }
};
