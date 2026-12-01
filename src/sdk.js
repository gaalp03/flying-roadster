// Thin wrapper around the CrazyGames SDK v3. The SDK script tag sits in index.html <head>.
// Every call is safe off-platform (GitHub Pages, local files).
const SDK_URL = 'https://sdk.crazygames.com/crazygames-sdk-v3.js';
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

// True when the page is served by (or embedded in) CrazyGames. There we never give up on the SDK.
function onCrazyGames() {
  const host = /(^|\.)crazygames\.[a-z.]+$/i;
  try { if (host.test(location.hostname)) return true; } catch (e) { /* ignore */ }
  try {
    const anc = location.ancestorOrigins;
    if (anc) for (let i = 0; i < anc.length; i++) if (host.test(new URL(anc[i]).hostname)) return true;
  } catch (e) { /* ignore */ }
  try { if (document.referrer && host.test(new URL(document.referrer).hostname)) return true; } catch (e) { /* ignore */ }
  return false;
}

function injectScript() {
  return new Promise((resolve) => {
    const s = document.createElement('script');
    s.src = SDK_URL;
    s.onload = () => resolve(true);
    s.onerror = () => { s.remove(); resolve(false); };
    document.head.appendChild(s);
  });
}

export const sdk = {
  api: null,
  active: false,
  platform: onCrazyGames(),
  environment: 'none',
  playing: false,
  loading: false,
  muted: false,
  onMute: null,
  device: null, // 'desktop' | 'tablet' | 'mobile' from the SDK system info

  async init() {
    if (this.platform) {
      // On CrazyGames never fall back to "disabled": wait for the script, then retry init with backoff until it works.
      for (let attempt = 0; ; attempt++) {
        try {
          if (!(window.CrazyGames && window.CrazyGames.SDK)) await injectScript();
          if (window.CrazyGames && window.CrazyGames.SDK) {
            await window.CrazyGames.SDK.init();
            return this.finish(window.CrazyGames.SDK);
          }
        } catch (e) { /* retry below */ }
        if (this.onRetry) this.onRetry(attempt + 1);
        await wait(Math.min(1000 * 2 ** Math.min(attempt, 4), 15000));
      }
    }
    // Elsewhere (GitHub Pages, local files): use the SDK only if it is already there and initialises quickly.
    try {
      if (!(window.CrazyGames && window.CrazyGames.SDK)) return this.finish(null);
      const ok = await Promise.race([window.CrazyGames.SDK.init().then(() => true, () => false), wait(3500).then(() => false)]);
      return this.finish(ok ? window.CrazyGames.SDK : null);
    } catch (e) {
      return this.finish(null);
    }
  },

  finish(api) {
    this.api = api;
    this.environment = api ? api.environment : 'none';
    this.active = !!api && (this.environment === 'crazygames' || this.environment === 'local');
    if (this.active) {
      try {
        this.muted = !!api.game.settings.muteAudio;
        api.game.addSettingsChangeListener((s) => { this.muted = !!s.muteAudio; if (this.onMute) this.onMute(this.muted); });
      } catch (e) { /* older SDK builds */ }
      try { this.device = api.info.systemInfo.device.type || null; } catch (e) { this.device = null; }
    }
    return this.active;
  },

  call(fn) {
    if (!this.active) return;
    try { fn(this.api); } catch (e) { /* never let the SDK break the game */ }
  },

  loadingStart() { if (!this.loading) { this.loading = true; this.call((a) => a.game.loadingStart()); } },
  loadingStop() { if (this.loading) { this.loading = false; this.call((a) => a.game.loadingStop()); } },
  gameplayStart() { if (!this.playing) { this.playing = true; this.call((a) => a.game.gameplayStart()); } },
  gameplayStop() { if (this.playing) { this.playing = false; this.call((a) => a.game.gameplayStop()); } },
  happytime() { this.call((a) => a.game.happytime()); },

  getItem(key) {
    if (this.active) {
      try { const v = this.api.data.getItem(key); if (v !== undefined && v !== null) return v; } catch (e) { /* fall through */ }
    }
    try { return localStorage.getItem(key); } catch (e) { return null; }
  },
  setItem(key, value) {
    if (this.active) {
      try { this.api.data.setItem(key, value); return; } catch (e) { /* fall through */ }
    }
    try { localStorage.setItem(key, value); } catch (e) { /* storage unavailable */ }
  },
};
