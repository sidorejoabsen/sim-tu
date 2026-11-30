/* ============================================================================
   AUTENTIKASI, DEMO 7 HARI & AKTIVASI LISENSI ARRAIHAN ACADEMY — v3.1.1
   Patch Anti-Muter:
   1. Cek kelengkapan seluruh file JS sebelum menghubungi server (langsung tampil
      daftar file yang kurang jika 404/error di GitHub Pages).
   2. Timeout boot cepat (12 detik/percobaan) + Watchdog 26 detik (anti-hang).
   3. Pesan error diagnostik lengkap dengan tombol "Reset Cache URL" & "Uji Ping".
   4. Self-boot failsafe jika main.js/theme.js gagal dijalankan.
   ============================================================================ */
function _authEsc(s) {
  if (typeof escapeHtml === 'function') return escapeHtml(s);
  if (s === null || s === undefined) return '';
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#039;');
}

const Auth = {
  loggedIn: false, user: null, license: null, gateTab: 'login',
  _bootStarted: false, _watchdog: null, _slowTimer: null, _bootSeq: 0,

  show(which) {
    ['loading', 'nourl', 'error', 'main'].forEach(k => {
      const el = $('gate-' + k);
      if (el) el.classList.toggle('hidden', k !== which);
    });
    const g = $('login-gate');
    if (g) { g.classList.remove('hidden'); g.style.display = 'flex'; }
    if (which !== 'loading') this._clearBootTimers();
  },
  hideGate() {
    this._clearBootTimers();
    const g = $('login-gate');
    if (g) { g.classList.add('hidden'); g.style.display = 'none'; }
  },
  _clearBootTimers() {
    if (this._watchdog) { clearTimeout(this._watchdog); this._watchdog = null; }
    if (this._slowTimer) { clearTimeout(this._slowTimer); this._slowTimer = null; }
  },

  /** Periksa seluruh script frontend yang wajib ada agar tidak diam/muter jika ada 404 */
  checkScripts() {
    const missing = [];
    if (!window.SIMTU_CONFIG) missing.push('js/config.js (konfigurasi URL server)');
    if (typeof Api === 'undefined' || typeof Store === 'undefined') missing.push('js/api.js (koneksi API)');
    if (typeof Theme === 'undefined') missing.push('js/theme.js (pengatur tema)');
    if (typeof DOC_CATALOG === 'undefined' || typeof defaultDocData === 'undefined') missing.push('js/templates.js (daftar 16 template surat)');
    if (typeof pkmConfig === 'undefined' || typeof renderDocumentPaper !== 'function') missing.push('js/app.js (logika utama & editor)');
    if (typeof startApp !== 'function' || typeof switchMainTab !== 'function') missing.push('js/ui.js (antarmuka & cetak)');
    if (typeof Cloud === 'undefined') missing.push('js/sync.js (sinkronisasi Drive)');
    return missing;
  },

  _setLoadingStatus(mainText, subText, showBypassBtn) {
    const box = $('gate-loading');
    if (!box) return;
    box.innerHTML =
      '<div class="spinner"></div>' +
      '<div class="font-semibold" style="color:var(--text)">' + _authEsc(mainText || 'Menghubungi server…') + '</div>' +
      '<div class="text-[11px] max-w-xs">' + _authEsc(subText || 'Memeriksa status lisensi & koneksi Google Apps Script.') + '</div>' +
      (showBypassBtn
        ? '<div class="flex flex-wrap justify-center gap-2 pt-2">' +
          '<button type="button" class="btn btn-ghost text-xs" onclick="Auth.changeUrl()">Ubah URL Server</button>' +
          '<button type="button" class="btn btn-ghost text-xs" onclick="Auth.resetCacheAndRetry()">Reset Cache URL</button>' +
          '</div>'
        : '');
  },

  showError(msg, detailHtml) {
    const box = $('gate-error-text');
    if (box) {
      const url = (typeof Api !== 'undefined' && Api.getUrl) ? Api.getUrl() : '';
      const cached = (typeof Api !== 'undefined' && Api.getCachedUrl) ? Api.getCachedUrl() : '';
      const pingHref = url ? (url + (url.includes('?') ? '&' : '?') + 'action=ping') : '';
      let html = '<div class="font-bold mb-1">⚠️ Gagal Memuat / Menghubungi Server</div>' +
        '<div>' + _authEsc(msg || 'Terjadi kesalahan yang tidak diketahui.') + '</div>';
      if (detailHtml) {
        html += '<div class="mt-2 pt-2 border-t border-rose-300/40 text-[11px] leading-relaxed">' + detailHtml + '</div>';
      }
      if (url) {
        html += '<div class="mt-2 pt-2 border-t border-rose-300/40 text-[10.5px] break-all opacity-90">' +
<<<<<<< HEAD
          '<b>URL Aktif (' + (cached && cached === url ? 'dari cache browser' : 'dari js/config.js') + '):</b><br><span class="mono">' + _authEsc(url) + '</span>' +
=======
          '<b>URL Aktif (' + (cached ? 'dari cache browser' : 'dari js/config.js') + '):</b><br><span class="mono">' + _authEsc(url) + '</span>' +
>>>>>>> 696662e82d5d0c3e59b7843c1237be998ed8faeb
          '<div class="mt-2 flex flex-wrap gap-2">' +
          (pingHref ? '<a href="' + _authEsc(pingHref) + '" target="_blank" rel="noopener" class="underline font-bold">🔗 Uji Server (?action=ping)</a>' : '') +
          '<button type="button" onclick="Auth.resetCacheAndRetry()" class="underline font-bold">🧹 Reset Cache URL &amp; Token</button>' +
          '</div></div>';
      }
      box.innerHTML = html;
    }
    this.show('error');
  },

  resetCacheAndRetry() {
    if (typeof Api !== 'undefined' && Api.resetUrl) Api.resetUrl();
    if (typeof showToast === 'function') showToast('Cache URL & sesi dibersihkan. Menghubungkan ulang…');
    this.boot();
  },

  async boot() {
    this._bootStarted = true;
    const seq = ++this._bootSeq;
    this._clearBootTimers();

    // 1. Cek kelengkapan script frontend terlebih dahulu (0 ms, langsung ketahuan jika ada 404)
    const missing = this.checkScripts();
    if (missing.length > 0) {
      const listHtml = '<b>File script tidak ditemukan / gagal dimuat:</b><ul class="list-disc list-inside mt-1 space-y-0.5">' +
        missing.map(m => '<li class="mono">' + _authEsc(m) + '</li>').join('') +
        '</ul><div class="mt-1.5">Pastikan seluruh isi folder <code>frontend/</code> sudah diunggah ke root repositori GitHub dengan nama folder <code>js/</code> huruf kecil semua, lalu muat ulang (Ctrl+Shift+R).</div>';
      this.showError('Sebagian file aplikasi gagal dimuat oleh browser.', listHtml);
      return;
    }

    Api.onAuthExpired = () => this.onExpired();
    const activeUrl = Api.getUrl();
    if (!activeUrl) {
      if ($('gate-url-input')) $('gate-url-input').value = '';
      this.show('nourl');
      return;
    }
    if (!Api.isValidUrl(activeUrl)) {
      this.showError('URL server Google Apps Script tidak valid (harus berakhiran /exec). Klik "Ubah URL Server" atau "Reset Cache URL".');
      return;
    }

    this.show('loading');
    this._setLoadingStatus('Menghubungi server Google Apps Script…', 'Memeriksa status lisensi & koneksi (maks. 12 detik).', false);

    // Setelah 4.5 detik tampilkan tombol batal/ubah URL agar pengguna tidak merasa terjebak
    this._slowTimer = setTimeout(() => {
      if (this._bootSeq === seq && !this.loggedIn) {
        this._setLoadingStatus('Masih menunggu respons server…', 'Server Google Apps Script sedang bangun (cold start). Anda dapat menunggu atau mengubah URL.', true);
      }
    }, 4500);

    // Watchdog keras 26 detik: tidak mungkin berputar selamanya dalam kondisi apa pun
    this._watchdog = setTimeout(() => {
      if (this._bootSeq === seq && !this.loggedIn) {
        this._bootSeq++;
        this.showError(
          'Waktu koneksi habis (melewati 26 detik tanpa respons).',
          'Kemungkinan penyebab: koneksi internet lambat/terputus, domain script.google.com diblokir jaringan, atau deployment GAS bermasalah.'
        );
      }
    }, 26000);

    try {
      const st = await Api.call('status', {}, {
        attempts: 2,
        timeout: 12000,
        onAttempt: (n, total) => {
          if (n > 1 && this._bootSeq === seq) {
            this._setLoadingStatus('Mencoba menghubungkan ulang (' + n + '/' + total + ')…', 'Koneksi pertama lambat, sedang mengulang sekali lagi.', true);
          }
        }
      });
      if (this._bootSeq !== seq) return;
      if (!st || !st.license) {
        throw new NetError('Balasan server tidak memiliki data lisensi. Pastikan Kode.gs yang terpasang adalah versi SIM-TU terbaru.', { fatal: true });
      }

      this.license = st.license;
      this.renderGate();

      const tok = Store.get('simtu_token', true) || Store.get('simtu_token');
      if (tok) {
        Api.token = tok;
        this._setLoadingStatus('Memulihkan sesi login Anda…', 'Memverifikasi token sesi di server.', true);
        try {
          const me = await Api.call('me', {}, { attempts: 1, timeout: 12000 });
          if (this._bootSeq !== seq) return;
          await this.enter(me.user, me.license, true);
          return;
        } catch (e) {
          if (this._bootSeq !== seq) return;
          if (e instanceof NetError) {
            this.showError(e.message, e.detail ? _authEsc(e.detail) : '');
            return;
          }
          Api.token = ''; Store.del('simtu_token', true); Store.del('simtu_token');
        }
      }

      if (this._bootSeq !== seq) return;
      this.show('main');
      setTimeout(() => { const u = $('login-username'); if (u && !u.value) u.focus(); }, 50);
    } catch (err) {
      if (this._bootSeq !== seq) return;
      const extra = (err && err.detail) ? ('Detail teknis: <span class="mono">' + _authEsc(err.detail) + '</span>') : '';
      this.showError((err && err.message) || 'Tidak dapat menghubungi server.', extra);
    }
  },

  saveUrl() {
    const u = ($('gate-url-input').value || '').trim();
    if (!Api.isValidUrl(u)) { $('gate-url-err').classList.remove('hidden'); return; }
    $('gate-url-err').classList.add('hidden');
    Api.setUrl(u);
    this.boot();
  },
  changeUrl() {
    this._bootSeq++;
    this._clearBootTimers();
    if ($('gate-url-input')) $('gate-url-input').value = Api.getUrl();
    this.show('nourl');
  },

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
    const chip = $('gate-chip'); if (chip) { chip.setAttribute('data-mode', l.mode); chip.textContent = this.modeText(l); }
    const demo = $('gate-demo-box');
    if (demo) {
      if (l.demoAccount) {
        demo.classList.remove('hidden');
        if ($('gate-demo-cred')) $('gate-demo-cred').innerHTML = 'Username <b class="mono">' + _authEsc(l.demoAccount.username) + '</b> • Password <b class="mono">' + _authEsc(l.demoAccount.password) + '</b>';
        if ($('gate-demo-note')) $('gate-demo-note').textContent = l.mode === 'demo'
          ? (l.trialStarted ? 'Masa demo berakhir ' + fmtDate(l.trialEndsAt) + '. Semua fitur terbuka.' : 'Hitungan ' + l.trialDays + ' hari dimulai saat login demo pertama kali.')
          : 'Masa demo berakhir: mode hanya-baca & cetak. Aktifkan dengan kode lisensi Arraihan Academy.';
      } else demo.classList.add('hidden');
    }

    if ($('gate-tab-activate')) $('gate-tab-activate').classList.toggle('hidden', l.mode === 'active');
    if (l.mode === 'active' && this.gateTab === 'activate') this.switchGateTab('login');
    if ($('act-installid')) $('act-installid').value = fmtId(l.installId);
    if ($('act-admin-fields')) $('act-admin-fields').classList.toggle('hidden', !l.needsAdminSetup);
    if ($('act-title')) $('act-title').textContent = l.needsAdminSetup ? 'Aktivasi pertama: masukkan kode & buat akun Admin' : 'Perpanjang lisensi: masukkan kode aktivasi baru';
    if ($('act-wipe-wrap')) $('act-wipe-wrap').classList.toggle('hidden', !l.needsAdminSetup);
    if ($('act-secret-warn')) $('act-secret-warn').classList.toggle('hidden', l.secretConfigured !== false);
    const wa = $('gate-wa-link');
    const waNum = (window.SIMTU_CONFIG && window.SIMTU_CONFIG.LICENSE_CONTACT_WA) || '6285279117325';
    if (wa) wa.href = 'https://wa.me/' + waNum + '?text=' + encodeURIComponent('Halo Arraihan Academy, saya ingin mengaktifkan SIM-TU UPTD Puskesmas v3.1.\nInstall ID: ' + fmtId(l.installId));
  },
  switchGateTab(t) {
    this.gateTab = t;
    if ($('form-login')) $('form-login').classList.toggle('hidden', t !== 'login');
    if ($('form-activate')) $('form-activate').classList.toggle('hidden', t !== 'activate');
    if ($('gate-tab-login')) $('gate-tab-login').classList.toggle('is-active', t === 'login');
    if ($('gate-tab-activate')) $('gate-tab-activate').classList.toggle('is-active', t === 'activate');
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
      const res = await Api.call('login', { username: username, password: password }, { attempts: 1, timeout: 18000 });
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
    catch (err) {
      this.loggedIn = false; hideOverlay();
      if (err instanceof ApiError && err.code === 'AUTH_REQUIRED') return;
      this.showError(err.message);
      return;
    }
    this.hideGate();
    startApp();
    this.renderHeaderUser(); this.renderLicenseUI();
    if (!silent) showToast('Selamat datang, ' + (user.nama || user.username) + ' — SIM-TU v3.1!');
  },

  async logout(auto) {
    try { if (Cloud.dirty && !Cloud.readonly) { showOverlay('Menyimpan perubahan terakhir…'); await Promise.race([Cloud.push(), new Promise(r => setTimeout(r, 8000))]); } } catch (e) {}
    hideOverlay();
    this.loggedIn = false; this.user = null; Api.token = ''; Store.del('simtu_token', true); Store.del('simtu_token');
    if ($('login-password')) $('login-password').value = '';
    try { const st = await Api.call('status', {}, { attempts: 1, timeout: 10000 }); this.license = st.license; this.renderGate(); } catch (e) {}
    this.show('main'); this.switchGateTab('login');
    if (!auto) showToast('Anda telah keluar. Aplikasi dikunci kembali.');
  },
  onExpired() {
    if (!this.loggedIn) return;
    this.loggedIn = false; Api.token = ''; Store.del('simtu_token', true); Store.del('simtu_token');
    if (typeof closeAllModals === 'function') closeAllModals();
    hideOverlay();
    Auth.show('main'); Auth.switchGateTab('login');
    const box = $('login-error-box');
    if (box) { box.textContent = 'Sesi berakhir. Silakan masuk kembali.'; box.classList.remove('hidden'); }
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
      const res = await Api.call('activate', payload, { attempts: 1, timeout: 20000 });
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
      const res = await Api.call('activate', payload, { attempts: 1, timeout: 20000 });
      if (res.token) { this.storeToken(res.token, true); if (res.user) this.user = res.user; this.renderHeaderUser(); }
      this.license = res.license; Cloud.readonly = !res.license.writable; Cloud.warnedReadonly = false;
      input.value = ''; ['lic-password', 'lic-password2'].forEach(i => { $(i).value = ''; }); this.renderLicenseUI();
      msg.className = 'alert alert-ok'; msg.textContent = '🎉 Lisensi berhasil diaktifkan! Terima kasih — Arraihan Academy.';
      if (Cloud.dirty) Cloud.push(); else Cloud.setState('saved');
    } catch (err) { msg.textContent = err.message; msg.classList.remove('hidden'); }
    finally { btn.disabled = false; }
  },
  async refreshLicense() {
    try { const r = await Api.call('me', {}, { attempts: 1, timeout: 12000 }); this.license = r.license; this.user = r.user; Cloud.readonly = !r.license.writable; this.renderLicenseUI(); } catch (e) {}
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
    if (banner) {
      banner.classList.toggle('hidden', !tone);
      if (tone) { banner.setAttribute('data-tone', tone); banner.className = 'license-banner no-print'; banner.innerHTML = html; }
    }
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
    if (l.customerName) rows.push(['Instansi', _authEsc(l.customerName)]);
    if (l.mode === 'demo') rows.push(['Sisa demo', l.daysLeft + ' dari ' + l.trialDays + ' hari']);
    if (l.activatedAt) rows.push(['Diaktivasi', fmtDate(l.activatedAt)]);
    if (l.activatedAt) rows.push(['Masa berlaku', l.lifetime ? 'Seumur hidup' : fmtDate(l.expiresAt)]);
    rows.push(['Versi Server / Web', _authEsc(l.version || '3.1.0') + ' / ' + ((window.SIMTU_CONFIG && window.SIMTU_CONFIG.APP_VERSION) || '3.1.1')]);
    $('lic-detail').innerHTML = rows.map(r => '<div class="flex justify-between gap-3 py-1.5 border-b border-slate-200 last:border-0"><span class="text-slate-500">' + r[0] + '</span><span class="font-semibold text-slate-800 text-right">' + r[1] + '</span></div>').join('');
    $('lic-installid').textContent = fmtId(l.installId);
    const msg = encodeURIComponent('Halo Arraihan Academy, saya ingin mengaktifkan SIM-TU UPTD Puskesmas v3.1.\nInstall ID: ' + fmtId(l.installId) + '\nInstansi: ' + (l.customerName || (window.pkmConfig && pkmConfig.pkm) || ''));
    const waNum = (window.SIMTU_CONFIG && window.SIMTU_CONFIG.LICENSE_CONTACT_WA) || '6285279117325';
    $('lic-wa-link').href = 'https://wa.me/' + waNum + '?text=' + msg;
    $('lic-secret-warn').classList.toggle('hidden', l.secretConfigured !== false);
    $('lic-admin-fields').classList.toggle('hidden', !l.needsAdminSetup);
    const url = $('conn-url-input'); if (url && document.activeElement !== url) url.value = Api.getUrl();
  },
  copyInstallId() { copyStringToClipboard(this.license ? this.license.installId : '', 'Install ID'); },

  async testConnection() {
    const out = $('conn-test-result'); out.className = 'alert alert-info'; out.textContent = 'Menguji koneksi…'; out.classList.remove('hidden');
    const t0 = performance.now();
    try {
      const r = await Api.call('status', {}, { attempts: 1, timeout: 15000 });
      const ms = Math.round(performance.now() - t0);
      out.className = 'alert alert-ok';
      out.innerHTML = '✅ Terhubung ke <b>' + _authEsc(r.license.appName) + '</b> v' + _authEsc(r.license.version) + ' • ' + ms + ' ms';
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
    $('akun-me').innerHTML = '<b>' + _authEsc(u.nama || u.username || '') + '</b> <span class="mono text-xs text-slate-500">(' + _authEsc(u.username || '') + ' • ' + (u.role === 'admin' ? 'Admin' : u.role === 'demo' ? 'Demo' : 'Petugas') + ')</span>';
    $('akun-pass-box').classList.toggle('hidden', u.role === 'demo');
    $('akun-demo-note').classList.toggle('hidden', u.role !== 'demo');
    $('akun-admin-box').classList.toggle('hidden', u.role !== 'admin');
    if (u.role === 'admin') this.loadUsers();
  },
  async loadUsers() {
    const box = $('akun-users-list'); box.innerHTML = '<div class="p-3 text-center text-xs text-slate-400">Memuat…</div>';
    try {
      const r = await Api.call('listUsers', {}, { retry: true });
      box.innerHTML = r.users.length ? r.users.map(x => '<div class="px-3 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs"><div class="min-w-0"><span class="font-bold text-slate-800">' + _authEsc(x.nama) + '</span> <span class="mono text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">' + _authEsc(x.username) + '</span> <span class="px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 text-[10px] font-bold">' + (x.role === 'admin' ? 'ADMIN' : 'PETUGAS') + '</span>' + (x.disabled ? ' <span class="text-rose-600 font-bold text-[10px]">NONAKTIF</span>' : '') + '</div><div class="flex gap-1">' +
        '<button type="button" class="px-2 py-1 rounded-lg text-amber-800 hover:bg-amber-50 font-semibold" onclick="Accounts.resetPassword(\'' + _authEsc(x.username) + '\')">Reset Pass</button>' +
        '<button type="button" class="px-2 py-1 rounded-lg text-slate-700 hover:bg-slate-100 font-semibold" onclick="Accounts.toggle(\'' + _authEsc(x.username) + '\',' + (!x.disabled) + ')">' + (x.disabled ? 'Aktifkan' : 'Nonaktifkan') + '</button>' +
        '<button type="button" class="px-2 py-1 rounded-lg text-rose-600 hover:bg-rose-50 font-semibold" onclick="Accounts.remove(\'' + _authEsc(x.username) + '\')">Hapus</button></div></div>').join('') : '<div class="p-3 text-center text-xs text-slate-400">Belum ada akun.</div>';
      this._users = r.users;
    } catch (e) { box.innerHTML = '<div class="p-3 text-center text-xs text-rose-600">' + _authEsc(e.message) + '</div>'; }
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

/* Failsafe: jika main.js atau theme.js gagal/error sehingga Auth.boot() tidak terpanggil,
   Auth akan otomatis jalan dalam 1,5 detik untuk menampilkan diagnosis error. */
(function () {
  function armFailsafe() {
    setTimeout(() => {
      if (!Auth._bootStarted) Auth.boot();
    }, 1500);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', armFailsafe);
  else armFailsafe();
})();
