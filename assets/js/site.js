/* OMEN Space v2.8.1 — Global Site, I18N, Gallery, Architecture & 106-Board Explorer */
(() => {
  const ARCH_INFO = {
    ui: 'GTK4 + Libadwaita (omen-gui, omen-overlay, omen-tray, omen-cli) runs 100% unprivileged. Hybrid setups auto-set GSK_RENDERER=gl to prevent Vulkan wakes on D3cold dGPUs.',
    dbus: 'System D-Bus policy (/etc/dbus-1/system.d/org.hp.omen.conf) limits privileged invokes across org.hp.omen.Platform, .Fan, .Mux, .Network, and .Settings to authorized groups (omen-hw / wheel / adm).',
    daemon: 'omen-space-daemon (~3 MB Rust binary) enforces bounds & hysteresis before touching sysfs, RAPL MSR 0x610, CAKE tc qdisc, nftables inet omen_space, or HID LampArray.',
    kernel: 'Custom DKMS modules (hp-wmi & hp-omen-extra) expose /sys/devices/platform/hp-wmi/* and /sys/class/leds led-class-multicolor with Clang/LLVM & Secure Boot MOK signing.'
  };

  let lang = localStorage.getItem('os-lang') || (['tr', 'en', 'es', 'zh', 'it'].find((l) => navigator.language?.startsWith(l)) || 'tr');
  if (!window.OS_I18N || !window.OS_I18N[lang]) lang = 'tr';
  let boardFilter = 'all';
  let boardQuery = '';
  let boardLimit = 12;

  function showToast(msg) {
    const t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(t._tid);
    t._tid = setTimeout(() => t.classList.remove('show'), 2200);
  }

  function applyI18n() {
    const dict = window.OS_I18N?.[lang] || window.OS_I18N.tr;
    document.documentElement.lang = lang;
    const curLang = document.getElementById('currentLang');
    if (curLang) curLang.textContent = lang.toUpperCase();

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.dataset.i18n;
      if (dict[k] !== undefined) el.textContent = dict[k];
    });
    document.querySelectorAll('[data-i18n-ph]').forEach((el) => {
      const k = el.dataset.i18nPh;
      if (dict[k] !== undefined) el.setAttribute('placeholder', dict[k]);
    });
    document.querySelectorAll('[data-lang]').forEach((b) => {
      b.classList.toggle('on', b.dataset.lang === lang);
    });
  }

  function renderBoards() {
    const grid = document.getElementById('boardsGrid');
    const countEl = document.getElementById('boardsCount');
    const moreBtn = document.getElementById('boardsMoreBtn');
    const data = window.OMEN_BOARDS;
    if (!grid || !data) return;

    const q = boardQuery.trim().toLowerCase();
    const filtered = data.models.filter((m) => {
      if (boardFilter === 'verified' && !m.verified) return false;
      if (boardFilter === 'omen-max' && !m.name.toLowerCase().includes('max')) return false;
      if (boardFilter === 'victus' && !m.name.toLowerCase().includes('victus')) return false;
      if (boardFilter === 'transcend' && !m.name.toLowerCase().includes('transcend')) return false;
      if (q) {
        return m.id.toLowerCase().includes(q) || m.name.toLowerCase().includes(q) || m.family.toLowerCase().includes(q);
      }
      return true;
    });

    const slice = filtered.slice(0, boardLimit);
    grid.innerHTML = slice.map((m) => {
      const rgbLbl = m.rgb === 'per-key' ? 'Per-Key RGB' : m.rgb === '4-zone' ? '4-Zone RGB' : m.rgb === '1-zone' ? 'Single-Zone' : 'No RGB';
      const plLbl = m.plRange ? `PL ${m.plRange[0]}–${m.plRange[1]}W` : 'Standard';
      return `
        <article class="board-card">
          <div class="board-top">
            <span class="board-id">${m.id}</span>
            <span class="tag ${m.verified ? 'tag-ok' : 'tag-muted'}">${m.verified ? 'Verified' : m.family}</span>
          </div>
          <div class="board-name">${m.name}</div>
          <div class="board-caps">
            ${m.fanCurves ? '<span class="tag tag-cyan">Fan Curves</span>' : ''}
            ${m.mux ? `<span class="tag tag-ok">${m.advOpt ? 'Adv Optimus' : 'MUX'}</span>` : ''}
            ${m.rgb !== 'none' ? `<span class="tag tag-amber">${rgbLbl}</span>` : ''}
            ${m.undervolt ? '<span class="tag tag-muted">Undervolt</span>' : ''}
            <span class="tag tag-muted">${plLbl}</span>
          </div>
        </article>
      `;
    }).join('');

    if (countEl) countEl.textContent = `${slice.length} / ${filtered.length}`;
    if (moreBtn) moreBtn.hidden = slice.length >= filtered.length;
  }

  document.addEventListener('DOMContentLoaded', () => {
    // Copy buttons (delegated so dynamically rendered studio copy buttons work too)
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-copy]');
      if (!btn) return;
      navigator.clipboard?.writeText(btn.dataset.copy).then(() => {
        showToast(window.OS_I18N?.[lang]?.copied || 'Copied');
      }).catch(() => {});
    });

    // Language switcher
    const dd = document.getElementById('langDd');
    const ddBtn = document.getElementById('langBtn');
    if (dd && ddBtn) {
      ddBtn.addEventListener('click', () => {
        const open = dd.classList.toggle('open');
        ddBtn.setAttribute('aria-expanded', String(open));
      });
      document.addEventListener('click', (e) => {
        if (!dd.contains(e.target)) {
          dd.classList.remove('open');
          ddBtn.setAttribute('aria-expanded', 'false');
        }
      });
    }

    document.querySelectorAll('[data-lang]').forEach((b) => {
      b.addEventListener('click', () => {
        lang = b.dataset.lang;
        localStorage.setItem('os-lang', lang);
        applyI18n();
        if (dd) dd.classList.remove('open');
      });
    });

    // Theme toggle
    const themeBtn = document.getElementById('themeBtn');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
        document.documentElement.dataset.theme = next;
        localStorage.setItem('omenspace-theme', next);
      });
    }

    // Mobile burger
    const burger = document.getElementById('burgerBtn');
    const drawer = document.getElementById('mobileDrawer');
    if (burger && drawer) {
      burger.addEventListener('click', () => {
        const open = drawer.classList.toggle('open');
        burger.setAttribute('aria-expanded', String(open));
      });
      drawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => {
        drawer.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
      }));
    }

    // Hero Install channel switcher
    document.querySelectorAll('[data-cmd]').forEach((b) => {
      b.addEventListener('click', () => {
        document.querySelectorAll('[data-cmd]').forEach((x) => x.classList.remove('on'));
        b.classList.add('on');
        const cmdText = document.getElementById('heroCmdText');
        const copyBtn = document.getElementById('heroCmdCopy');
        if (cmdText) cmdText.textContent = b.dataset.cmd;
        if (copyBtn) copyBtn.dataset.copy = b.dataset.cmd;
      });
    });

    // Screenshot showcase tabs + lightbox
    const stageImg = document.getElementById('stageImg');
    document.querySelectorAll('[data-shot]').forEach((b) => {
      b.addEventListener('click', () => {
        document.querySelectorAll('[data-shot]').forEach((x) => x.classList.remove('on'));
        b.classList.add('on');
        if (stageImg) {
          stageImg.src = b.dataset.shot;
          stageImg.alt = b.dataset.alt || 'OMEN Space screenshot';
        }
      });
    });

    const lb = document.getElementById('lightbox');
    const lbImg = document.getElementById('lbImg');
    const lbClose = document.getElementById('lbClose');
    if (stageImg && lb && lbImg) {
      stageImg.parentElement.addEventListener('click', () => {
        lbImg.src = stageImg.src;
        lb.classList.add('open');
      });
      lbClose?.addEventListener('click', () => lb.classList.remove('open'));
      lb.addEventListener('click', (e) => { if (e.target === lb) lb.classList.remove('open'); });
    }

    // Interactive Architecture Map
    const archDetail = document.getElementById('archDetail');
    document.querySelectorAll('[data-arch]').forEach((b) => {
      b.addEventListener('click', () => {
        document.querySelectorAll('[data-arch]').forEach((x) => x.classList.remove('on'));
        b.classList.add('on');
        if (archDetail) archDetail.textContent = ARCH_INFO[b.dataset.arch] || '';
      });
    });

    // 106-Board Explorer
    const searchInput = document.getElementById('boardSearch');
    if (searchInput) {
      searchInput.addEventListener('input', () => {
        boardQuery = searchInput.value;
        boardLimit = 12;
        renderBoards();
      });
    }
    document.querySelectorAll('[data-bfilter]').forEach((b) => {
      b.addEventListener('click', () => {
        document.querySelectorAll('[data-bfilter]').forEach((x) => x.classList.remove('on'));
        b.classList.add('on');
        boardFilter = b.dataset.bfilter;
        boardLimit = 12;
        renderBoards();
      });
    });
    const moreBtn = document.getElementById('boardsMoreBtn');
    if (moreBtn) {
      moreBtn.addEventListener('click', () => {
        boardLimit += 18;
        renderBoards();
      });
    }

    applyI18n();
    renderBoards();
  });
})();
