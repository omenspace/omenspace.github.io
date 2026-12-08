/* OMEN Space v2.8.1 — Interactive GTK4 Browser Studio */
(() => {
  const S = {
    tab: 'perf',
    monTab: 'hardware',
    mode: 'balanced',
    fan: 'auto',
    sysSync: true,
    batSync: false,
    batStop: 80,
    batStart: 75,
    batHold: true,
    pl1: 55,
    pl2: 95,
    tcc: 5,
    mux: 'hybrid',
    lagReduction: true,
    gamePriority: true,
    dualForce: false,
    cakeBw: 180,
    firefoxCap: 0,
    rgbMode: 'wave',
    rgbHex: '#ff234f',
    osLayout: 'TR-Q',
    curve: [[40, 20], [55, 38], [70, 62], [85, 90], [95, 100]],
    netHistory: Array.from({ length: 24 }, (_, i) => 18 + Math.round(Math.sin(i * 0.6) * 8 + Math.random() * 14)),
    pingHistory: Array.from({ length: 24 }, (_, i) => 22 + (i % 5 === 0 ? 12 : 0))
  };

  let dragIdx = -1;
  let hudOpen = false;
  let reactiveFlash = {};

  function getMetrics() {
    const baseCpu = S.mode === 'eco' ? 46 : S.mode === 'balanced' ? 58 : 74;
    const fanBoost = S.fan === 'max' ? -11 : S.fan === 'custom' ? -5 : 0;
    const cpuTemp = Math.max(38, baseCpu + fanBoost);
    const gpuTemp = S.mux === 'hybrid' ? null : Math.max(36, cpuTemp - 6);
    const rpm = S.fan === 'max' ? 5800 : S.fan === 'custom' ? 3900 : S.mode === 'performance' ? 4400 : 2500;
    const rx = (S.lagReduction ? 142.4 : 185.0).toFixed(1);
    const ping = S.lagReduction ? 19 : 54;
    return { cpuTemp, gpuTemp, rpm, rx, ping };
  }

  function renderDock() {
    const m = getMetrics();
    const dock = document.getElementById('osDock');
    if (!dock) return;
    dock.innerHTML = `
      <div class="dock-item"><span>CPU</span><b>${m.cpuTemp}°C · ${S.pl1}W</b></div>
      <div class="dock-item"><span>GPU (${S.mux === 'hybrid' ? 'D3cold' : 'D0'})</span><b style="color:${S.mux === 'hybrid' ? 'var(--emerald)' : 'var(--ink)'}">${m.gpuTemp ? m.gpuTemp + '°C' : 'Suspended'}</b></div>
      <div class="dock-item"><span>FAN RPM</span><b>${m.rpm} RPM</b></div>
      <div class="dock-item"><span>NVMe / RAM</span><b>39°C · 11.4 / 32 GB</b></div>
      <div class="dock-item"><span>BATTERY (0x2B)</span><b>${S.batStop}% Cap (${S.batSync ? 'Eco' : 'AC'})</b></div>
    `;
  }

  function renderCurveSvg() {
    const w = 520;
    const h = 190;
    const padX = 30;
    const padY = 18;
    const xPos = (t) => padX + ((t - 30) / 70) * (w - padX * 2);
    const yPos = (p) => h - padY - (p / 100) * (h - padY * 2);
    const pts = S.curve.map(([t, p]) => `${xPos(t).toFixed(1)},${yPos(p).toFixed(1)}`).join(' ');

    return `
      <svg id="curveSvg" class="curve-svg" viewBox="0 0 ${w} ${h}" aria-label="Interactive fan curve editor">
        ${[0, 25, 50, 75, 100].map((v) => `<line x1="${padX}" y1="${yPos(v)}" x2="${w - padX}" y2="${yPos(v)}" stroke="#1e2738" stroke-dasharray="3 3"/><text x="6" y="${yPos(v) + 4}" fill="#6c7c96" font-size="10" font-family="monospace">${v}%</text>`).join('')}
        ${[30, 50, 70, 90, 100].map((t) => `<text x="${xPos(t) - 10}" y="${h - 4}" fill="#6c7c96" font-size="10" font-family="monospace">${t}°</text>`).join('')}
        <polyline fill="none" stroke="#ff234f" stroke-width="2.5" points="${pts}"/>
        ${S.curve.map(([t, p], idx) => `<circle class="curve-pt" data-idx="${idx}" cx="${xPos(t)}" cy="${yPos(p)}" r="7" fill="#ff234f" stroke="#ffffff" stroke-width="2" style="cursor:grab"/>`).join('')}
      </svg>
    `;
  }

  function bindCurveEvents() {
    const svg = document.getElementById('curveSvg');
    if (!svg) return;
    const w = 520;
    const h = 190;
    const padX = 30;
    const padY = 18;

    const toData = (clientX, clientY) => {
      const r = svg.getBoundingClientRect();
      const sx = ((clientX - r.left) / r.width) * w;
      const sy = ((clientY - r.top) / r.height) * h;
      const temp = Math.round(30 + Math.max(0, Math.min(1, (sx - padX) / (w - padX * 2))) * 70);
      const pct = Math.round(Math.max(0, Math.min(1, (h - padY - sy) / (h - padY * 2))) * 100);
      return [temp, pct];
    };

    svg.querySelectorAll('.curve-pt').forEach((pt) => {
      pt.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        dragIdx = Number(pt.dataset.idx);
        svg.setPointerCapture(e.pointerId);
      });
      pt.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        if (S.curve.length > 2) {
          S.curve.splice(Number(pt.dataset.idx), 1);
          renderPage();
        }
      });
    });

    svg.addEventListener('pointermove', (e) => {
      if (dragIdx < 0) return;
      const [temp, pct] = toData(e.clientX, e.clientY);
      const minT = dragIdx > 0 ? S.curve[dragIdx - 1][0] + 2 : 30;
      const maxT = dragIdx < S.curve.length - 1 ? S.curve[dragIdx + 1][0] - 2 : 100;
      S.curve[dragIdx] = [Math.max(minT, Math.min(maxT, temp)), pct];
      S.fan = 'custom';
      renderPage();
    });

    svg.addEventListener('pointerup', () => { dragIdx = -1; });
    svg.addEventListener('dblclick', (e) => {
      if (S.curve.length >= 12) return;
      const [temp, pct] = toData(e.clientX, e.clientY);
      if (S.curve.some(([t]) => Math.abs(t - temp) < 2)) return;
      S.curve.push([temp, pct]);
      S.curve.sort((a, b) => a[0] - b[0]);
      S.fan = 'custom';
      renderPage();
    });
  }

  function renderPerf(main) {
    main.innerHTML = `
      <div class="os-page-head">
        <h3>Performance &amp; Cooling</h3>
        <span class="tag tag-ok">hp-wmi · D-Bus Connected</span>
      </div>
      <div class="os-panel">
        <div class="perf-heading-row" style="margin-bottom:12px">
          <strong>Performance Modes</strong>
          <div class="ec-pill-group">
            <button type="button" class="ec-pill ${S.sysSync ? 'on' : ''}" id="stSysSync" title="Sync thermal profile with GNOME/KDE power-profiles-daemon">System PM</button>
            <button type="button" class="ec-pill ${S.batSync ? 'on' : ''}" id="stBatSync" title="Automatically switch to Eco on battery">Battery Eco</button>
          </div>
        </div>
        <div class="mode-grid-3">
          ${[['eco', 'Eco', 'Quiet & Battery'], ['balanced', 'Balanced', 'Daily Smart Profile'], ['performance', 'Performance', 'Max TGP & Boost']].map(([id, name, sub]) => `
            <button type="button" class="mode-card ${S.mode === id ? 'on' : ''}" data-pmode="${id}">
              <strong>${name}</strong><small>${sub}</small>
            </button>
          `).join('')}
        </div>
      </div>

      <div class="os-panel">
        <div class="perf-heading-row" style="margin-bottom:10px">
          <strong>Fan Control &amp; Interactive Curve</strong>
          <div class="ec-pill-group">
            ${['auto', 'max', 'custom'].map((f) => `<button type="button" class="ec-pill ${S.fan === f ? 'on' : ''}" data-fmode="${f}" style="text-transform:capitalize">${f}</button>`).join('')}
          </div>
        </div>
        ${renderCurveSvg()}
        <p style="font-size:12px;color:var(--ink-3);margin-top:8px">Drag points to edit · Double-click to add point (2–12) · Right-click to remove</p>
      </div>
    `;
    main.querySelector('#stSysSync').addEventListener('click', () => { S.sysSync = !S.sysSync; renderPage(); });
    main.querySelector('#stBatSync').addEventListener('click', () => { S.batSync = !S.batSync; renderPage(); renderDock(); });
    main.querySelectorAll('[data-pmode]').forEach((b) => b.addEventListener('click', () => { S.mode = b.dataset.pmode; renderPage(); renderDock(); }));
    main.querySelectorAll('[data-fmode]').forEach((b) => b.addEventListener('click', () => { S.fan = b.dataset.fmode; renderPage(); renderDock(); }));
    bindCurveEvents();
  }

  function renderMonitor(main) {
    const m = getMetrics();
    main.innerHTML = `
      <div class="os-page-head">
        <h3>System Monitor</h3>
        <div class="curve-pill-bar" role="tablist">
          <button type="button" class="curve-pill ${S.monTab === 'hardware' ? 'on' : ''}" data-mtab="hardware">Hardware</button>
          <button type="button" class="curve-pill ${S.monTab === 'network' ? 'on' : ''}" data-mtab="network">Network</button>
        </div>
      </div>

      <div class="summary-strip-4">
        <div class="sum-cell"><span>SYSTEM POWER</span><b>${S.mode === 'performance' ? '118 W' : '24 W'}</b></div>
        <div class="sum-cell"><span>POWER PROFILE</span><b style="text-transform:capitalize">${S.mode}</b></div>
        <div class="sum-cell"><span>FAN MODE</span><b style="text-transform:capitalize">${S.fan} (${m.rpm})</b></div>
        <div class="sum-cell"><span>NETWORK</span><b style="color:var(--cyan)">${m.rx} Mbps · ${m.ping}ms</b></div>
      </div>

      ${S.monTab === 'hardware' ? `
        <div class="os-panel">
          <strong style="display:block;margin-bottom:8px">Compute Telemetry (60s History · CPU &amp; Hybrid dGPU)</strong>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px">
            <div style="background:var(--surface-2);padding:12px;border-radius:10px;border:1px solid var(--line)">
              <div class="mono" style="font-size:12px;color:var(--crimson-h)">CPU Package · ${m.cpuTemp}°C</div>
              <div style="font-size:22px;font-weight:700;margin:4px 0">34% <small style="font-size:12px;color:var(--ink-3)">${S.pl1}W PL1</small></div>
            </div>
            <div style="background:var(--surface-2);padding:12px;border-radius:10px;border:1px solid var(--line)">
              <div class="mono" style="font-size:12px;color:var(--emerald)">NVIDIA dGPU · ${S.mux === 'hybrid' ? 'D3cold Suspended' : m.gpuTemp + '°C'}</div>
              <div style="font-size:13px;color:var(--ink-2);margin-top:6px">Passive PCI runtime_status guarded in v2.8.1</div>
            </div>
          </div>
        </div>
      ` : `
        <div class="os-panel">
          <div class="perf-heading-row" style="margin-bottom:8px">
            <strong>Live Network &amp; Ping (WatchNetwork Mapped-Only)</strong>
            <span class="tag tag-ok">wlo1 · Wi-Fi 6 · Default Route</span>
          </div>
          <div class="mono" style="font-size:12px;color:var(--ink-2);margin-bottom:8px">Gateway 1.1.1.1 ICMP: ${m.ping} ms · Jitter: ${S.lagReduction ? '1.4 ms' : '16.2 ms'} · Loss: 0%</div>
          <div style="display:flex;align-items:flex-end;gap:4px;height:68px;background:var(--code-bg);padding:8px;border-radius:8px;border:1px solid var(--line)">
            ${S.netHistory.map((v) => `<div style="flex:1;height:${Math.min(100, v * 2)}%;background:var(--cyan);border-radius:2px"></div>`).join('')}
          </div>
        </div>

        <div class="os-panel">
          <div class="perf-heading-row" style="margin-bottom:10px">
            <strong>Network Booster Controls (v2.8.1)</strong>
            <span class="tag ${S.lagReduction ? 'tag-ok' : 'tag-muted'}">${S.lagReduction ? 'CAKE Active' : 'Idle'}</span>
          </div>
          <div style="display:grid;gap:8px">
            <button type="button" class="mk-toggle ${S.lagReduction ? 'on' : ''}" id="stCakeBtn"><span>Reduce Lag Under Load (CAKE + omen-ifb0)</span><span class="tag ${S.lagReduction ? 'tag-ok' : 'tag-muted'}">${S.lagReduction ? 'ON' : 'OFF'}</span></button>
            <button type="button" class="mk-toggle ${S.gamePriority ? 'on' : ''}" id="stGameBtn"><span>Game Traffic Priority (nftables DSCP CS4)</span><span class="tag ${S.gamePriority ? 'tag-ok' : 'tag-muted'}">${S.gamePriority ? 'ON' : 'OFF'}</span></button>
            <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;background:var(--surface-2);padding:10px 12px;border-radius:8px;border:1px solid var(--line)">
              <code class="mono" style="font-size:12px">omen-cli game-run %command%</code>
              <button type="button" class="copy-btn" data-copy="omen-cli game-run %command%">Copy</button>
            </div>
          </div>
        </div>
      `}
    `;

    main.querySelectorAll('[data-mtab]').forEach((b) => b.addEventListener('click', () => { S.monTab = b.dataset.mtab; renderPage(); }));
    const cakeBtn = main.querySelector('#stCakeBtn');
    if (cakeBtn) cakeBtn.addEventListener('click', () => { S.lagReduction = !S.lagReduction; renderPage(); });
    const gameBtn = main.querySelector('#stGameBtn');
    if (gameBtn) gameBtn.addEventListener('click', () => { S.gamePriority = !S.gamePriority; renderPage(); });
  }

  function renderPower(main) {
    main.innerHTML = `
      <div class="os-page-head"><h3>Power, RAPL Limits &amp; Battery 0x2B</h3><span class="tag tag-amber">MSR 0x610 Guarded</span></div>
      <div class="os-panel">
        <div class="perf-heading-row" style="margin-bottom:10px">
          <strong>Battery Charge Limiter (WMI 0x2B / Hysteresis)</strong>
          <span class="tag tag-ok">Stop ${S.batStop}% / Start ${S.batStart}%</span>
        </div>
        <div style="display:grid;gap:10px">
          <label class="mono" style="font-size:12px">Stop Charge Threshold (${S.batStop}%)<input id="batStopIn" type="range" min="50" max="100" value="${S.batStop}" style="width:100%"></label>
          <label class="mono" style="font-size:12px">Intel RAPL PL1 Sustained (${S.pl1} W)<input id="pl1In" type="range" min="15" max="95" value="${S.pl1}" style="width:100%"></label>
          <label class="mono" style="font-size:12px">Intel RAPL PL2 Boost (${S.pl2} W)<input id="pl2In" type="range" min="25" max="140" value="${S.pl2}" style="width:100%"></label>
        </div>
      </div>
    `;
    main.querySelector('#batStopIn').addEventListener('input', (e) => {
      S.batStop = Number(e.target.value);
      S.batStart = Math.max(40, S.batStop - 5);
      renderPage(); renderDock();
    });
    main.querySelector('#pl1In').addEventListener('input', (e) => {
      S.pl1 = Number(e.target.value);
      if (S.pl2 < S.pl1) S.pl2 = S.pl1;
      renderPage(); renderDock();
    });
    main.querySelector('#pl2In').addEventListener('input', (e) => {
      S.pl2 = Math.max(S.pl1, Number(e.target.value));
      renderPage(); renderDock();
    });
  }

  function renderMux(main) {
    main.innerHTML = `
      <div class="os-page-head"><h3>Graphics Switcher (MUX &amp; D3cold)</h3><span class="tag tag-ok">GSK_RENDERER=gl</span></div>
      <div class="os-panel">
        <div class="mode-grid-4">
          ${[['hybrid', 'Hybrid', 'iGPU + D3cold'], ['discrete', 'Discrete', 'dGPU Direct'], ['advanced', 'Adv Optimus', 'Dynamic MUX'], ['integrated', 'Integrated', 'Max Battery']].map(([id, name, sub]) => `
            <button type="button" class="mode-card ${S.mux === id ? 'on' : ''}" data-mux="${id}">
              <strong>${name}</strong><small>${sub}</small>
            </button>
          `).join('')}
        </div>
        <p class="mono" style="font-size:12px;color:var(--ink-2);margin-top:12px">/sys/devices/platform/hp-wmi/gpu_mux_mode = ${S.mux} · Passive PCI runtime_status polling enabled.</p>
      </div>
    `;
    main.querySelectorAll('[data-mux]').forEach((b) => b.addEventListener('click', () => { S.mux = b.dataset.mux; renderPage(); renderDock(); }));
  }

  function renderRgb(main) {
    const baseKeys = S.osLayout === 'TR-Q'
      ? ['ESC', 'F1', 'F2', 'F3', 'F4', 'F5', 'F6', 'F7', 'F8', 'F9', 'F10', 'F11', 'F12', 'DEL', 'OMEN',
        'Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P', 'Ğ', 'Ü', 'A', 'S', 'D',
        'F', 'G', 'H', 'J', 'K', 'L', 'Ş', 'İ', 'Z', 'X', 'C', 'V', 'B', 'N', 'Ö/Ç']
      : ['ESC', 'F1', 'F2', 'F3', 'F4', 'F5', 'F6', 'F7', 'F8', 'F9', 'F10', 'F11', 'F12', 'DEL', 'OMEN',
        'Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P', '[', ']', 'A', 'S', 'D',
        'F', 'G', 'H', 'J', 'K', 'L', ';', "'", 'Z', 'X', 'C', 'V', 'B', 'N', 'M'];

    main.innerHTML = `
      <div class="os-page-head">
        <h3>RGB Studio (Auto Layout Detection)</h3>
        <span class="tag tag-cyan">OS Layout: ${S.osLayout} (Auto)</span>
      </div>
      <div class="os-panel">
        <div class="perf-heading-row" style="margin-bottom:10px">
          <div class="ec-pill-group">
            ${['wave', 'reactive', 'static'].map((m) => `<button type="button" class="ec-pill ${S.rgbMode === m ? 'on' : ''}" data-rmode="${m}" style="text-transform:capitalize">${m}</button>`).join('')}
          </div>
          <div class="ec-pill-group">
            ${['TR-Q', 'EN', 'DE', 'IT', 'ES'].map((l) => `<button type="button" class="ec-pill ${S.osLayout === l ? 'on' : ''}" data-oslay="${l}">${l}</button>`).join('')}
          </div>
        </div>
        <div class="kb-grid" id="kbGrid">
          ${baseKeys.map((k, idx) => {
            const lit = S.rgbMode === 'reactive' ? reactiveFlash[k] : true;
            const col = S.rgbMode === 'wave' ? `hsl(${(idx * 18) % 360} 88% 58%)` : S.rgbHex;
            return `<button type="button" class="kb-key" data-k="${k}" style="border-color:${lit ? col : '#293246'};box-shadow:${lit ? '0 0 8px ' + col + '55' : 'none'}">${k}</button>`;
          }).join('')}
        </div>
        <div class="lightbar-strip">
          ${[0, 1, 2, 3].map((i) => `<div class="lightbar-seg" style="background:${S.rgbMode === 'wave' ? `hsl(${(i * 65) % 360} 88% 58%)` : S.rgbHex}"></div>`).join('')}
        </div>
        <p style="font-size:12px;color:var(--ink-3);margin-top:8px">Click keys (or type on your keyboard in Reactive mode) · Backed by /sys/class/leds led-class-multicolor &amp; Primax 0xFF13</p>
      </div>
    `;
    main.querySelectorAll('[data-rmode]').forEach((b) => b.addEventListener('click', () => { S.rgbMode = b.dataset.rmode; renderPage(); }));
    main.querySelectorAll('[data-oslay]').forEach((b) => b.addEventListener('click', () => { S.osLayout = b.dataset.oslay; renderPage(); }));
    main.querySelectorAll('.kb-key').forEach((b) => {
      b.addEventListener('click', () => {
        const k = b.dataset.k;
        reactiveFlash[k] = true;
        renderPage();
        setTimeout(() => { delete reactiveFlash[k]; if (S.tab === 'rgb') renderPage(); }, 550);
      });
    });
  }

  function renderPage() {
    const main = document.getElementById('osMain');
    if (!main) return;
    if (S.tab === 'perf') renderPerf(main);
    else if (S.tab === 'mon') renderMonitor(main);
    else if (S.tab === 'power') renderPower(main);
    else if (S.tab === 'mux') renderMux(main);
    else renderRgb(main);
  }

  function toggleHud(force) {
    const modal = document.getElementById('hudModal');
    if (!modal) return;
    hudOpen = force !== undefined ? force : !hudOpen;
    modal.classList.toggle('open', hudOpen);
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-ostab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        S.tab = btn.dataset.ostab;
        document.querySelectorAll('[data-ostab]').forEach((b) => b.classList.toggle('on', b.dataset.ostab === S.tab));
        renderPage();
      });
    });

    const hudBtn = document.getElementById('hudTriggerBtn');
    if (hudBtn) hudBtn.addEventListener('click', () => toggleHud(true));
    const hudClose = document.getElementById('hudCloseBtn');
    if (hudClose) hudClose.addEventListener('click', () => toggleHud(false));
    document.querySelectorAll('[data-hudmode]').forEach((b) => {
      b.addEventListener('click', () => {
        S.mode = b.dataset.hudmode;
        renderPage();
        renderDock();
        toggleHud(false);
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.shiftKey && e.key === 'F2') {
        e.preventDefault();
        toggleHud();
      } else if (e.key === 'Escape' && hudOpen) {
        toggleHud(false);
      } else if (S.tab === 'rgb' && S.rgbMode === 'reactive' && e.key.length === 1) {
        const up = e.key.toUpperCase();
        reactiveFlash[up] = true;
        renderPage();
        setTimeout(() => { delete reactiveFlash[up]; if (S.tab === 'rgb') renderPage(); }, 500);
      }
    });

    renderPage();
    renderDock();
  });
})();
