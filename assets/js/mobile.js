/* OMEN Space — Dedicated Mobile Companion Controller */
document.addEventListener('DOMContentLoaded', () => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // Bottom tab navigation
  const tabs = $$('.m-tab[data-panel]');
  const panels = $$('.m-panel[data-panel]');
  function openPanel(name) {
    tabs.forEach((t) => t.classList.toggle('on', t.dataset.panel === name));
    panels.forEach((p) => p.classList.toggle('on', p.dataset.panel === name));
    window.scrollTo({ top: 0, behavior: 'instant' });
  }
  tabs.forEach((t) => t.addEventListener('click', () => openPanel(t.dataset.panel)));
  $$('[data-go-panel]').forEach((b) => b.addEventListener('click', () => openPanel(b.dataset.goPanel)));

  // Language quick cycle button in top bar
  const LANGS = ['tr', 'en', 'es', 'fr', 'zh', 'hi', 'ar'];
  const cycleBtn = $('#mLangCycle');
  function syncCycle() {
    if (cycleBtn) cycleBtn.textContent = (document.documentElement.lang || 'tr').toUpperCase();
  }
  if (cycleBtn) {
    syncCycle();
    cycleBtn.addEventListener('click', () => {
      const cur = (document.documentElement.lang || 'tr').toLowerCase();
      const next = LANGS[(LANGS.indexOf(cur) + 1) % LANGS.length];
      if (window.setLanguage) window.setLanguage(next);
      syncCycle();
    });
    $$('.pills button').forEach((b) => b.addEventListener('click', () => setTimeout(syncCycle, 0)));
  }

  // Mobile screenshot switcher
  const scImg = $('#mScImg');
  const scBtns = $$('.m-sc-btn');
  if (scImg && scBtns.length) {
    scBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        scBtns.forEach((b) => b.classList.toggle('on', b === btn));
        scImg.src = btn.dataset.src;
        scImg.alt = 'OMEN Space — ' + btn.textContent.trim();
      });
    });
  }

  // Mobile-native Quick Control HUD simulator
  const state = { mode: 'balanced', fan: 'auto' };
  const cpuEl = $('#mCpu');
  const gpuEl = $('#mGpu');
  const fanEl = $('#mFan');
  const hudTiles = $$('.m-tile[data-mh]');

  function renderHud() {
    if (!cpuEl || !gpuEl || !fanEl) return;
    let ct = 43, cp = 9, gt = 36, gp = 4, rpm = 2400;
    if (state.mode === 'eco') { ct = 36; cp = 6; gt = 33; gp = 3; rpm = 1800; }
    if (state.mode === 'performance') { ct = 62; cp = 34; gt = 48; gp = 18; rpm = 3600; }
    if (state.fan === 'max') { rpm = 5800; ct -= 8; gt -= 6; }
    if (state.fan === 'custom') { rpm = 4200; ct -= 4; gt -= 3; }

    cpuEl.textContent = ct + '°C · ' + cp + 'W';
    gpuEl.textContent = gt + '°C · ' + gp + 'W';
    fanEl.textContent = rpm + ' RPM';
  }

  hudTiles.forEach((btn) => {
    btn.addEventListener('click', () => {
      const k = btn.dataset.mh;
      state[k] = btn.dataset.v;
      hudTiles.forEach((b) => {
        if (b.dataset.mh === k) b.classList.toggle('on', b.dataset.v === state[k]);
      });
      renderHud();
    });
  });
  renderHud();
});
