/* ============================================================================
   API v3.1.1 — Komunikasi Cepat & Diagnostik Jelas ke Google Apps Script
   Patch Anti-Muter: deteksi offline, validasi URL, stop retry pada HTML/404,
   dan pesan penyebab error yang spesifik.
   ============================================================================ */
const _mem = {};
const Store = {
  get(k, session) { try { return (session ? sessionStorage : localStorage).getItem(k); } catch (e) { return _mem[(session ? 's:' : 'l:') + k] || null; } },
  set(k, v, session) { try { (session ? sessionStorage : localStorage).setItem(k, v); } catch (e) { _mem[(session ? 's:' : 'l:') + k] = v; } },
  del(k, session) { try { (session ? sessionStorage : localStorage).removeItem(k); } catch (e) { delete _mem[(session ? 's:' : 'l:') + k]; } }
};

class ApiError extends Error {
  constructor(code, message, data) { super(message); this.name = 'ApiError'; this.code = code; this.data = data || {}; }
}
class NetError extends Error {
  constructor(message, opts) {
    super(message);
    this.name = 'NetError';
    this.code = (opts && opts.code) || 'NETWORK';
    this.fatal = !!(opts && opts.fatal);
    this.detail = (opts && opts.detail) || '';
  }
}

const Api = {
  token: '',
  onAuthExpired: null,
  // Batas waktu per aksi: penyimpanan ke Drive+Sheet bisa >25 detik pada data besar
  TIMEOUTS: { saveDb: 60000, saveDoc: 90000, loadDb: 40000 },

  getCachedUrl() { return String(Store.get('simtu_gas_url') || '').trim(); },
  getConfigUrl() { return String((window.SIMTU_CONFIG && window.SIMTU_CONFIG.GAS_URL) || '').trim(); },
<<<<<<< HEAD
  // URL cache hanya dipakai bila config.js tidak berubah sejak URL itu disimpan → ganti URL di config.js langsung berlaku
  getUrl() {
    const cached = this.getCachedUrl(), cfg = this.getConfigUrl();
    if (cached && (!cfg || String(Store.get('simtu_gas_url_cfg') || '') === cfg)) return cached;
    return cfg || cached;
  },
  setUrl(u) { Store.set('simtu_gas_url', String(u || '').trim()); Store.set('simtu_gas_url_cfg', this.getConfigUrl()); },
  resetUrl() { Store.del('simtu_gas_url'); Store.del('simtu_gas_url_cfg'); Store.del('simtu_token', true); Store.del('simtu_token'); this.token = ''; },
  isValidUrl(u) { return /^https:\/\/script\.google\.com\/(macros\/s\/[\w-]+|a\/macros\/[^/]+\/s\/[\w-]+|a\/[^/]+\/macros\/s\/[\w-]+)\/exec\/?$/.test(String(u || '').trim()); },
=======
  getUrl() { return this.getCachedUrl() || this.getConfigUrl(); },
  setUrl(u) { Store.set('simtu_gas_url', String(u || '').trim()); },
  resetUrl() { Store.del('simtu_gas_url'); Store.del('simtu_token', true); Store.del('simtu_token'); this.token = ''; },
  isValidUrl(u) { return /^https:\/\/script\.google\.com\/(macros\/s\/[\w-]+|a\/[^/]+\/macros\/s\/[\w-]+)\/exec\/?$/.test(String(u || '').trim()); },
>>>>>>> 696662e82d5d0c3e59b7843c1237be998ed8faeb

  /**
   * Panggil endpoint Google Apps Script.
   * opts: { retry: boolean, attempts: number, timeout: ms, onAttempt: fn(n, total) }
   */
  async call(action, data, opts) {
    opts = opts || {};
    const url = this.getUrl();
    if (!url) {
      throw new NetError('URL server Google Apps Script belum diisi.', { code: 'NO_URL', fatal: true });
    }
    if (!this.isValidUrl(url)) {
      throw new NetError('Format URL server tidak valid. Harus berakhiran /exec dari Google Apps Script.', {
        code: 'INVALID_URL', fatal: true, detail: 'URL tersimpan: ' + url
      });
    }
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      throw new NetError('Perangkat Anda sedang offline. Aktifkan internet lalu klik Coba Lagi.', {
        code: 'OFFLINE', fatal: true
      });
    }

    const body = JSON.stringify(Object.assign({ action: action, token: this.token || '' }, data || {}));
    const attempts = opts.attempts || (opts.retry ? 2 : 1);
<<<<<<< HEAD
    const timeoutMs = opts.timeout || (this.TIMEOUTS && this.TIMEOUTS[action]) || 25000;
=======
    const timeoutMs = opts.timeout || 25000;
>>>>>>> 696662e82d5d0c3e59b7843c1237be998ed8faeb
    let lastErr = null;

    for (let i = 0; i < attempts; i++) {
      if (typeof opts.onAttempt === 'function') {
        try { opts.onAttempt(i + 1, attempts); } catch (e) {}
      }
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), timeoutMs);
      try {
        // WAJIB text/plain agar tidak memicu CORS preflight yang ditolak GAS
        const res = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: body,
          redirect: 'follow',
          signal: ctrl.signal
        });
        clearTimeout(timer);

        const text = await res.text();
        let json;
        try {
          json = JSON.parse(text);
        } catch (parseErr) {
          const lower = (text || '').toLowerCase();
          if (lower.includes('accounts.google.com') || lower.includes('servicelogin') || lower.includes('sign in')) {
            throw new NetError(
              'Server Google Apps Script masih terkunci (meminta login Google). Buka Apps Script → Terapkan → Kelola penerapan → ubah "Yang memiliki akses" menjadi "Siapa saja (Anyone)".',
              { code: 'GAS_AUTH_LOCKED', fatal: true, detail: 'HTTP ' + res.status }
            );
          }
          if (res.status === 404 || lower.includes('page not found') || lower.includes('tidak ditemukan') || lower.includes('script function not found')) {
            throw new NetError(
              'URL Web App Google Apps Script tidak ditemukan atau belum di-deploy (HTTP ' + res.status + '). Pastikan URL berakhiran /exec sesuai deployment aktif.',
              { code: 'GAS_NOT_FOUND', fatal: true, detail: 'HTTP ' + res.status }
            );
          }
          throw new NetError(
            'Server tidak membalas format JSON (HTTP ' + res.status + '). Pastikan Kode.gs sudah disimpan, di-deploy versi baru, dan akses diatur "Siapa saja".',
            { code: 'NON_JSON', fatal: true, detail: text.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 140) }
          );
        }

        if (!json || json.success !== true) {
          const err = new ApiError((json && json.code) || 'ERROR', (json && json.message) || 'Terjadi kesalahan pada server.', json);
          if (err.code === 'AUTH_REQUIRED' && typeof Api.onAuthExpired === 'function' && action !== 'login') Api.onAuthExpired(err);
          throw err;
        }
        return json;
      } catch (err) {
        clearTimeout(timer);
        if (err instanceof ApiError) throw err;
        if (err instanceof NetError && err.fatal) throw err;

        if (err && err.name === 'AbortError') {
          lastErr = new NetError(
            'Server tidak merespons dalam ' + Math.round(timeoutMs / 1000) + ' detik (timeout). Pastikan jaringan stabil dan Google Apps Script aktif.',
            { code: 'TIMEOUT' }
          );
        } else if (err instanceof NetError) {
          lastErr = err;
        } else {
          lastErr = new NetError(
            'Gagal terhubung ke server (CORS / Jaringan diblokir). Cek koneksi internet, pastikan URL /exec benar, dan akses Web App GAS disetel "Siapa saja (Anyone)".',
            { code: 'FETCH_FAILED', detail: err && err.message ? err.message : '' }
          );
        }
        if (i < attempts - 1) await new Promise(r => setTimeout(r, 700 * (i + 1)));
      }
    }
    throw lastErr;
  }
};

const $ = (id) => document.getElementById(id);
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
function fmtDate(ms) { try { return new Date(ms).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }); } catch (e) { return ''; } }
function fmtId(id) { id = String(id || ''); return id.length === 8 ? id.slice(0, 4) + '-' + id.slice(4) : id; }
function showOverlay(text) { const o = $('loading-overlay'); if (!o) return; $('loading-text').textContent = text || 'Memuat…'; o.classList.remove('hidden'); }
function hideOverlay() { const o = $('loading-overlay'); if (o) o.classList.add('hidden'); }
