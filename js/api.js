/* ============================================================================
   API — komunikasi cepat & tangguh ke Google Apps Script (REST JSON)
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
  constructor(message) { super(message); this.name = 'NetError'; this.code = 'NETWORK'; }
}

const Api = {
  token: '',
  onAuthExpired: null,

  getUrl() { return String(Store.get('simtu_gas_url') || (window.SIMTU_CONFIG && SIMTU_CONFIG.GAS_URL) || '').trim(); },
  setUrl(u) { Store.set('simtu_gas_url', String(u || '').trim()); },
  isValidUrl(u) { return /^https:\/\/script\.google\.com\/(macros\/s\/[\w-]+|a\/[^/]+\/macros\/s\/[\w-]+)\/exec\/?$/.test(String(u || '').trim()); },

  async call(action, data, opts) {
    opts = opts || {};
    const url = this.getUrl();
    if (!url) throw new NetError('URL server (Google Apps Script) belum diisi.');
    const body = JSON.stringify(Object.assign({ action: action, token: this.token || '' }, data || {}));
    const attempts = opts.retry ? 3 : 1;
    let lastErr = null;
    for (let i = 0; i < attempts; i++) {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), opts.timeout || 55000);
      try {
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
        try { json = JSON.parse(text); }
        catch (e) { throw new NetError('Server tidak membalas JSON. Pastikan deployment GAS diatur "Siapa saja (Anyone)", URL berakhiran /exec, dan sudah di-deploy versi baru.'); }
        if (!json || json.success !== true) {
          const err = new ApiError((json && json.code) || 'ERROR', (json && json.message) || 'Terjadi kesalahan.', json);
          if (err.code === 'AUTH_REQUIRED' && typeof Api.onAuthExpired === 'function' && action !== 'login') Api.onAuthExpired(err);
          throw err;
        }
        return json;
      } catch (err) {
        clearTimeout(timer);
        if (err instanceof ApiError) throw err;
        lastErr = err instanceof NetError ? err : new NetError(
          err && err.name === 'AbortError'
            ? 'Server tidak merespons (waktu habis). Coba lagi.'
            : 'Tidak dapat terhubung ke server. Periksa koneksi internet Anda.'
        );
        if (i < attempts - 1) await new Promise(r => setTimeout(r, 800 * Math.pow(2, i)));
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
