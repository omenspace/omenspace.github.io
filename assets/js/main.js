(function () {
  'use strict';

  var COPY = window.OMEN_I18N || {};
  var SUPPORTED_LANGS = ['en', 'tr', 'zh', 'es', 'it'];

  function getReleaseTag() {
    return (window.OMEN_RELEASE && window.OMEN_RELEASE.tag) || 'v2.8.2';
  }

  function getWindowsTag() {
    return (window.OMEN_RELEASE && window.OMEN_RELEASE.windowsTag) || '0.0.2';
  }

  function formatCopy(str) {
    if (!str) return '';
    return str
      .replace(/\{version\}/g, getReleaseTag())
      .replace(/\{winVersion\}/g, getWindowsTag());
  }

  var DL_COMMANDS = {
    oneline: 'curl -sSL https://raw.githubusercontent.com/omenspace/omen-space/main/install.sh | sudo bash',
    arch: 'yay -S omen-space-git',
    nix: 'nix profile install github:omenspace/omen-space',
    manual: 'git clone https://github.com/omenspace/omen-space.git && cd omen-space && sudo ./setup.sh install'
  };

  function detectUserOS() {
    var platform = ((navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || navigator.userAgent || '').toLowerCase();
    return platform.indexOf('win') !== -1 ? 'windows' : 'linux';
  }

  var state = {
    lang: 'en',
    family: 'all',
    query: '',
    verifiedOnly: false,
    showAll: false,
    activeModeCap: 'capPerf',
    dlMethod: 'oneline',
    dlOS: detectUserOS()
  };

  function detectInitialLang() {
    var saved = localStorage.getItem('omenspace-lang');
    if (saved && SUPPORTED_LANGS.indexOf(saved) !== -1) return saved;
    var nav = (navigator.language || '').toLowerCase();
    var short = nav.split('-')[0];
    return SUPPORTED_LANGS.indexOf(short) !== -1 ? short : 'en';
  }

  function applyLang(lang) {
    if (SUPPORTED_LANGS.indexOf(lang) === -1) lang = 'en';
    state.lang = lang;
    localStorage.setItem('omenspace-lang', lang);
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : lang;

    var dict = COPY[lang] || COPY.en || {};
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (key && dict[key]) el.textContent = formatCopy(dict[key]);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-placeholder');
      if (key && dict[key]) el.setAttribute('placeholder', formatCopy(dict[key]));
    });
    document.querySelectorAll('[data-tooltip-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-tooltip-i18n');
      if (key && dict[key]) el.setAttribute('data-tooltip', formatCopy(dict[key]));
    });
    document.querySelectorAll('[data-set-lang]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-set-lang') === lang ? 'true' : 'false');
    });

    var langSelect = document.getElementById('langSelect');
    if (langSelect && langSelect.value !== lang) {
      langSelect.value = lang;
    }

    var modeCap = document.getElementById('modeCaption');
    if (modeCap && dict[state.activeModeCap]) {
      modeCap.textContent = formatCopy(dict[state.activeModeCap]);
    }

    updateInstallerView();
    updateOSView();
    renderBoards();
    requestAnimationFrame(positionAllIndicators);
  }

  function resolveTheme(mode) {
    if (mode === 'light' || mode === 'dark') return mode;
    var h = new Date().getHours();
    return h >= 7 && h < 19 ? 'light' : 'dark';
  }

  function setTheme(mode) {
    if (mode !== 'auto' && mode !== 'light' && mode !== 'dark') mode = 'auto';
    localStorage.setItem('omenspace-theme', mode);
    document.documentElement.dataset.themeMode = mode;
    document.documentElement.dataset.theme = resolveTheme(mode);
    document.querySelectorAll('[data-set-theme]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-set-theme') === mode ? 'true' : 'false');
    });
  }

  function initTheme() {
    var btn = document.getElementById('themeBtn');
    var saved = localStorage.getItem('omenspace-theme') || 'auto';
    setTheme(saved);
    if (btn) {
      btn.addEventListener('click', function () {
        var cur = document.documentElement.dataset.themeMode || 'auto';
        var next = cur === 'auto' ? 'light' : (cur === 'light' ? 'dark' : 'auto');
        setTheme(next);
      });
    }
    document.querySelectorAll('[data-set-theme]').forEach(function (seg) {
      seg.addEventListener('click', function () {
        setTheme(seg.getAttribute('data-set-theme') || 'auto');
      });
    });
  }

  function initDrawer() {
    var burger = document.getElementById('burgerBtn');
    var drawer = document.getElementById('mobileDrawer');
    if (!burger || !drawer) return;

    function close() {
      drawer.classList.remove('is-open');
      document.documentElement.classList.remove('drawer-open');
      document.body.classList.remove('drawer-open');
      burger.setAttribute('aria-expanded', 'false');
    }

    burger.addEventListener('click', function () {
      var open = drawer.classList.toggle('is-open');
      document.documentElement.classList.toggle('drawer-open', open);
      document.body.classList.toggle('drawer-open', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    drawer.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', close); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  }

  function initScrollMotion() {
    var progressBar = document.querySelector('.scroll-progress');
    if (progressBar) progressBar.style.display = 'none';
  }

  function initReveals() {
    var nodes = Array.prototype.slice.call(document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale'));
    if (!nodes.length) return;

    function revealInViewport() {
      var vh = window.innerHeight || 900;
      nodes.forEach(function (el) {
        var rect = el.getBoundingClientRect();
        if (rect.top < vh * 0.98) {
          el.style.transitionDelay = '0ms';
          el.classList.add('is-visible');
        }
      });
    }

    revealInViewport();

    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

      nodes.forEach(function (el) {
        if (!el.classList.contains('is-visible')) io.observe(el);
      });
    } else {
      nodes.forEach(function (el) { el.classList.add('is-visible'); });
    }
  }

  function initCounters() {
    var nums = Array.prototype.slice.call(document.querySelectorAll('[data-count]'));
    if (!nums.length) return;
    if (window.OMEN_BOARDS) {
      nums.forEach(function (el) {
        var statType = el.getAttribute('data-board-stat');
        if (statType === 'models' && window.OMEN_BOARDS.modelCount) {
          el.setAttribute('data-count', String(window.OMEN_BOARDS.modelCount));
        } else if (statType === 'verified' && window.OMEN_BOARDS.verifiedCount) {
          el.setAttribute('data-count', String(window.OMEN_BOARDS.verifiedCount));
        }
      });
    }
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function animateCounter(el) {
      if (el.dataset.counted) return;
      el.dataset.counted = '1';
      var target = parseInt(el.getAttribute('data-count'), 10) || 0;
      var prefix = el.getAttribute('data-prefix') || '';
      var suffix = el.getAttribute('data-suffix') || '';
      if (reduced || target <= 0) {
        el.textContent = prefix + target + suffix;
        return;
      }
      var start = null;
      var duration = 700;
      function finish() {
        el.textContent = prefix + target + suffix;
      }
      function step(ts) {
        if (!start) start = ts;
        var p = Math.min(1, (ts - start) / duration);
        var eased = 1 - Math.pow(1 - p, 3);
        var val = Math.round(target * (0.35 + 0.65 * eased));
        el.textContent = prefix + val + suffix;
        if (p < 1) {
          requestAnimationFrame(step);
        } else {
          finish();
        }
      }
      setTimeout(finish, duration + 120);
      requestAnimationFrame(step);
    }

    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.25 });
      nums.forEach(function (el) { io.observe(el); });
    } else {
      nums.forEach(animateCounter);
    }
  }

  function positionIndicator(track) {
    var indicator = track.querySelector('.switcher-indicator');
    var active = track.querySelector('.switch-btn[aria-selected="true"]');
    if (!indicator || !active) return;
    indicator.style.width = active.offsetWidth + 'px';
    indicator.style.transform = 'translateX(' + active.offsetLeft + 'px)';
  }

  function positionAllIndicators() {
    document.querySelectorAll('.switcher-track').forEach(positionIndicator);
  }

  function initModeSwitcher() {
    var track = document.querySelector('#modes .switcher-track');
    var img = document.getElementById('modeImg');
    var caption = document.getElementById('modeCaption');
    if (!track || !img || !caption) return;

    var btns = Array.prototype.slice.call(track.querySelectorAll('.switch-btn'));

    function activate(btn) {
      btns.forEach(function (b) { b.setAttribute('aria-selected', 'false'); });
      btn.setAttribute('aria-selected', 'true');
      positionIndicator(track);

      var nextSrc = btn.getAttribute('data-mode-img');
      var capKey = btn.getAttribute('data-mode-cap') || 'capRgb';
      state.activeModeCap = capKey;
      var dict = COPY[state.lang] || COPY.en;
      caption.textContent = dict[capKey] || '';

      if (nextSrc && img.getAttribute('src') !== nextSrc) {
        img.classList.add('is-switching');
        setTimeout(function () {
          img.onload = function () { img.classList.remove('is-switching'); };
          img.src = nextSrc;
          img.alt = 'OMEN Space — ' + btn.textContent.trim();
          setTimeout(function () { img.classList.remove('is-switching'); }, 200);
        }, 140);
      }
    }

    btns.forEach(function (btn, idx) {
      btn.addEventListener('click', function () { activate(btn); });
      btn.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          var dir = e.key === 'ArrowRight' ? 1 : -1;
          var target = btns[(idx + dir + btns.length) % btns.length];
          target.focus();
          activate(target);
        }
      });
    });

    positionIndicator(track);
  }

  function updateInstallerView() {
    var cmdEl = document.getElementById('dlCommandText');
    var descEl = document.getElementById('installerDesc');
    if (!cmdEl) return;

    var dict = COPY[state.lang] || COPY.en;
    var method = state.dlMethod;
    cmdEl.textContent = DL_COMMANDS[method] || DL_COMMANDS.oneline;
    if (descEl) {
      var keyMap = { oneline: 'dlDescOneLine', arch: 'dlDescArch', nix: 'dlDescNix', manual: 'dlDescManual' };
      descEl.textContent = dict[keyMap[method]] || dict.dlDescOneLine;
    }
  }

  function updateOSView() {
    var cardLinux = document.getElementById('cardLinux');
    var cardWin = document.getElementById('cardWindows');
    var btnLinux = document.getElementById('btnSelectLinux');
    var btnWin = document.getElementById('btnSelectWindows');
    var linuxBox = document.getElementById('installer');
    var winBox = document.getElementById('windowsInstaller');
    var detectText = document.getElementById('osDetectText');
    var switchBtn = document.getElementById('osSwitchBtn');
    if (!cardLinux || !cardWin) return;

    var isWin = state.dlOS === 'windows';
    var dict = COPY[state.lang] || COPY.en;

    cardLinux.classList.toggle('is-featured', !isWin);
    cardWin.classList.toggle('is-featured', isWin);

    if (btnLinux) {
      btnLinux.classList.toggle('btn-primary', !isWin);
      btnLinux.classList.toggle('btn-ghost', isWin);
    }
    if (btnWin) {
      btnWin.classList.toggle('btn-primary', isWin);
      btnWin.classList.toggle('btn-ghost', !isWin);
    }
    if (linuxBox) linuxBox.hidden = isWin;
    if (winBox) winBox.hidden = !isWin;

    if (detectText) {
      detectText.textContent = isWin ? dict.osDetectedWin : dict.osDetectedLinux;
    }
    if (switchBtn) {
      switchBtn.textContent = isWin ? dict.osSwitchToLinux : dict.osSwitchToWin;
    }
    requestAnimationFrame(positionAllIndicators);
  }

  function renderRecentChanges() {
    var tagEl = document.getElementById('recentReleaseTag');
    var listEl = document.getElementById('recentCommitList');
    if (!listEl) return;

    var rel = window.OMEN_RELEASE || { tag: 'v2.8.2', recentCommits: [] };
    if (tagEl) {
      tagEl.textContent = rel.tag || 'v2.8.2';
      if (rel.url) tagEl.href = rel.url;
    }

    function fillCommits(commits) {
      listEl.textContent = '';
      if (!Array.isArray(commits) || !commits.length) return;
      commits.slice(0, 5).forEach(function (c) {
        var li = document.createElement('li');
        var a = document.createElement('a');
        a.href = c.url || 'https://github.com/omenspace/omen-space/commits/main';
        a.target = '_blank';
        a.rel = 'noopener';

        var sha = document.createElement('code');
        sha.textContent = c.sha || '';
        var msg = document.createElement('span');
        msg.textContent = c.message || '';

        a.appendChild(sha);
        a.appendChild(msg);
        li.appendChild(a);
        listEl.appendChild(li);
      });
    }

    fillCommits(rel.recentCommits);
  }

  function initDownloadPage() {
    var panel = document.getElementById('installer');
    if (!panel) return;

    var track = panel.querySelector('.switcher-track');
    var methodBtns = track ? Array.prototype.slice.call(track.querySelectorAll('.switch-btn')) : [];

    function setMethod(method) {
      state.dlMethod = method;
      methodBtns.forEach(function (b) {
        b.setAttribute('aria-selected', b.getAttribute('data-dl-method') === method ? 'true' : 'false');
      });
      if (track) positionIndicator(track);
      updateInstallerView();
    }

    methodBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        setMethod(btn.getAttribute('data-dl-method') || 'oneline');
      });
    });

    document.querySelectorAll('[data-select-os]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.dlOS = btn.getAttribute('data-select-os') || 'linux';
        updateOSView();
        var targetBox = state.dlOS === 'windows'
          ? document.getElementById('windowsInstaller')
          : document.getElementById('installer');
        if (targetBox) {
          targetBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      });
    });

    var switchBtn = document.getElementById('osSwitchBtn');
    if (switchBtn) {
      switchBtn.addEventListener('click', function () {
        state.dlOS = state.dlOS === 'windows' ? 'linux' : 'windows';
        updateOSView();
      });
    }

    document.querySelectorAll('.faq-q').forEach(function (q) {
      q.addEventListener('click', function () {
        var item = q.closest('.faq-item');
        if (!item) return;
        var open = item.classList.toggle('is-open');
        q.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    });

    if (track) positionIndicator(track);
    updateInstallerView();
    updateOSView();
    renderRecentChanges();
  }

  function initGuidePage() {
    var sidebar = document.getElementById('docSidebar');
    var article = document.getElementById('docArticle');
    var pager = document.getElementById('docPager');
    var sourceLink = document.getElementById('docSourceLink');
    var docs = window.OMEN_DOCS;
    if (!sidebar || !article || !Array.isArray(docs) || !docs.length) return;

    var groups = [];
    var groupMap = {};
    docs.forEach(function (d) {
      if (!groupMap[d.group]) {
        groupMap[d.group] = { name: d.group, items: [] };
        groups.push(groupMap[d.group]);
      }
      groupMap[d.group].items.push(d);
    });

    function renderDoc(id) {
      var idx = 0;
      for (var i = 0; i < docs.length; i++) {
        if (docs[i].id === id) { idx = i; break; }
      }
      var doc = docs[idx];
      article.innerHTML = doc.html;
      if (sourceLink && doc.sourceUrl) sourceLink.href = doc.sourceUrl;

      sidebar.querySelectorAll('.doc-nav-btn').forEach(function (btn) {
        btn.classList.toggle('is-active', btn.getAttribute('data-doc-id') === doc.id);
      });

      if (pager) {
        pager.textContent = '';
        var prev = idx > 0 ? docs[idx - 1] : null;
        var next = idx < docs.length - 1 ? docs[idx + 1] : null;

        if (prev) {
          var pb = document.createElement('button');
          pb.type = 'button';
          pb.className = 'btn-pill btn-ghost';
          pb.textContent = '← ' + prev.title;
          pb.addEventListener('click', function () { selectDoc(prev.id); });
          pager.appendChild(pb);
        } else {
          pager.appendChild(document.createElement('span'));
        }

        if (next) {
          var nb = document.createElement('button');
          nb.type = 'button';
          nb.className = 'btn-pill btn-ghost';
          nb.textContent = next.title + ' →';
          nb.addEventListener('click', function () { selectDoc(next.id); });
          pager.appendChild(nb);
        }
      }
    }

    function selectDoc(id) {
      if (window.location.hash !== '#' + id) {
        history.replaceState(null, '', '#' + id);
      }
      renderDoc(id);
      window.scrollTo(0, 0);
    }

    groups.forEach(function (g) {
      var wrap = document.createElement('div');
      wrap.className = 'doc-group';
      var title = document.createElement('div');
      title.className = 'doc-group-title';
      title.textContent = g.name;
      wrap.appendChild(title);

      g.items.forEach(function (item) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'doc-nav-btn';
        btn.setAttribute('data-doc-id', item.id);
        btn.textContent = item.title;
        btn.addEventListener('click', function () { selectDoc(item.id); });
        wrap.appendChild(btn);
      });
      sidebar.appendChild(wrap);
    });

    var initial = (window.location.hash || '').replace('#', '') || docs[0].id;
    renderDoc(initial);
  }

  function initCopyButtons() {
    document.querySelectorAll('[data-copy-target]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var targetId = btn.getAttribute('data-copy-target');
        var el = targetId ? document.getElementById(targetId) : null;
        if (!el) return;
        var text = el.textContent.trim();
        var dict = COPY[state.lang] || COPY.en;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).catch(function () {});
        }
        btn.textContent = dict.copied;
        btn.classList.add('is-copied');
        clearTimeout(btn._copyTimer);
        btn._copyTimer = setTimeout(function () {
          btn.textContent = dict.copy;
          btn.classList.remove('is-copied');
        }, 1600);
      });
    });
  }

  function matchFamily(model, family) {
    if (family === 'all') return true;
    if (family === 'Victus') {
      return model.family.indexOf('Victus') !== -1 || model.name.indexOf('Victus') !== -1;
    }
    return model.family === family;
  }

  function createCapTag(label) {
    var span = document.createElement('span');
    span.className = 'cap-tag';
    span.textContent = label;
    return span;
  }

  function renderBoards() {
    var tbody = document.getElementById('boardsTableBody');
    var countEl = document.getElementById('boardsCount');
    var toggleBtn = document.getElementById('toggleAllBoards');
    if (!tbody || !window.OMEN_BOARDS || !Array.isArray(window.OMEN_BOARDS.models)) return;

    var dict = COPY[state.lang] || COPY.en;
    var q = state.query.trim().toLowerCase();
    var filtered = window.OMEN_BOARDS.models.filter(function (m) {
      if (state.verifiedOnly && !m.verified) return false;
      if (!matchFamily(m, state.family)) return false;
      if (!q) return true;
      return m.id.toLowerCase().indexOf(q) !== -1 || m.name.toLowerCase().indexOf(q) !== -1;
    });

    var limit = state.showAll ? filtered.length : Math.min(8, filtered.length);
    var visible = filtered.slice(0, limit);

    tbody.textContent = '';

    if (visible.length === 0) {
      var emptyRow = document.createElement('tr');
      var emptyCell = document.createElement('td');
      emptyCell.colSpan = 5;
      emptyCell.textContent = dict.noMatches;
      emptyRow.appendChild(emptyCell);
      tbody.appendChild(emptyRow);
    } else {
      visible.forEach(function (m) {
        var tr = document.createElement('tr');

        var tdId = document.createElement('td');
        var idSpan = document.createElement('span');
        idSpan.className = 'board-id';
        idSpan.textContent = m.id;
        tdId.appendChild(idSpan);

        var tdName = document.createElement('td');
        tdName.textContent = m.name;

        var tdYear = document.createElement('td');
        tdYear.textContent = String(m.year || '');

        var tdStatus = document.createElement('td');
        var badge = document.createElement('span');
        badge.className = m.verified ? 'badge badge-verified' : 'badge';
        badge.textContent = m.verified ? dict.statusVerified : dict.statusInferred;
        tdStatus.appendChild(badge);

        var tdCaps = document.createElement('td');
        var wrap = document.createElement('div');
        wrap.className = 'cap-tags';
        if (m.fanWmi || m.fanCurves) wrap.appendChild(createCapTag('Fan'));
        if (m.mux) wrap.appendChild(createCapTag('MUX'));
        if (m.rgb && m.rgb !== 'none') wrap.appendChild(createCapTag('RGB: ' + m.rgb));
        if (m.powerLimits) wrap.appendChild(createCapTag('PL'));
        if (m.undervolt) wrap.appendChild(createCapTag('UV'));
        if (m.batteryCare) wrap.appendChild(createCapTag('Battery'));
        tdCaps.appendChild(wrap);

        tr.appendChild(tdId);
        tr.appendChild(tdName);
        tr.appendChild(tdYear);
        tr.appendChild(tdStatus);
        tr.appendChild(tdCaps);
        tr.addEventListener('click', function () { openBoardModal(m); });
        tbody.appendChild(tr);
      });
    }

    if (countEl) {
      countEl.textContent = dict.showingCount
        .replace('{shown}', String(visible.length))
        .replace('{total}', String(filtered.length));
    }

    if (toggleBtn) {
      if (filtered.length <= 8) {
        toggleBtn.style.display = 'none';
      } else {
        toggleBtn.style.display = '';
        toggleBtn.textContent = state.showAll ? dict.showLess : dict.showAll + ' (' + filtered.length + ')';
      }
    }
  }

  function openBoardModal(m) {
    var modal = document.getElementById('boardModal');
    if (!modal || !m) return;
    var dict = COPY[state.lang] || COPY.en;

    var titleEl = document.getElementById('bmTitle');
    var subEl = document.getElementById('bmSub');
    var gridEl = document.getElementById('bmGrid');
    var issueLink = document.getElementById('bmIssueLink');

    if (titleEl) titleEl.textContent = m.name;
    if (subEl) subEl.textContent = m.id + ' · ' + m.family + ' · ' + (m.year || '') + ' · ' + (m.verified ? dict.statusVerified : dict.statusInferred);
    if (issueLink) {
      issueLink.href = 'https://github.com/omenspace/omen-space/issues/new?title=' +
        encodeURIComponent('Board Report: ' + m.id + ' (' + m.name + ')');
    }

    if (gridEl) {
      gridEl.textContent = '';
      var specs = [
        ['Fan Control', (m.fanWmi ? 'WMI' : '—') + (m.fanCurves ? ' + Curves' : '')],
        ['MUX Switch', m.mux ? (m.advOpt ? 'MUX + Adv. Optimus' : 'Supported') : 'No'],
        ['RGB Lighting', m.rgb && m.rgb !== 'none' ? m.rgb + (m.lightbar ? ' + Lightbar' : '') : 'None'],
        ['Power Limits', m.powerLimits && m.plRange ? m.plRange[0] + 'W – ' + m.plRange[1] + 'W' : 'Standard'],
        ['Undervolt', m.undervolt ? 'Supported' : 'No'],
        ['Battery Care', m.batteryCare ? 'Supported' : 'No']
      ];
      specs.forEach(function (pair) {
        var box = document.createElement('div');
        box.className = 'board-spec-item';
        var lbl = document.createElement('span');
        lbl.textContent = pair[0];
        var val = document.createElement('strong');
        val.textContent = pair[1];
        box.appendChild(lbl);
        box.appendChild(val);
        gridEl.appendChild(box);
      });
    }

    modal.hidden = false;
    requestAnimationFrame(function () { modal.classList.add('is-open'); });
  }

  function initBoardModal() {
    var modal = document.getElementById('boardModal');
    var closeBtn = document.getElementById('bmClose');
    if (!modal) return;
    function close() {
      modal.classList.remove('is-open');
      setTimeout(function () { modal.hidden = true; }, 180);
    }
    if (closeBtn) closeBtn.addEventListener('click', close);
    modal.addEventListener('click', function (e) { if (e.target === modal) close(); });
    document.addEventListener('keydown', function (e) { if (!modal.hidden && e.key === 'Escape') close(); });
  }

  function initBoards() {
    var search = document.getElementById('boardSearch');
    var verified = document.getElementById('verifiedOnly');
    var toggle = document.getElementById('toggleAllBoards');
    var pills = document.querySelectorAll('.pill-filter[data-family]');
    if (!search) return;

    search.addEventListener('input', function () {
      state.query = search.value;
      renderBoards();
    });

    if (verified) {
      verified.addEventListener('change', function () {
        state.verifiedOnly = verified.checked;
        renderBoards();
      });
    }

    pills.forEach(function (pill) {
      pill.addEventListener('click', function () {
        pills.forEach(function (p) { p.setAttribute('aria-pressed', 'false'); });
        pill.setAttribute('aria-pressed', 'true');
        state.family = pill.getAttribute('data-family') || 'all';
        renderBoards();
      });
    });

    if (toggle) {
      toggle.addEventListener('click', function () {
        state.showAll = !state.showAll;
        renderBoards();
      });
    }
  }

  function initBriefing() {
    var callout = document.getElementById('dockCallout');
    if (!callout) return;
    if (window.innerWidth <= 720) return;
    if (localStorage.getItem('omenspace-briefed') === '1') return;

    callout.hidden = false;
    requestAnimationFrame(function () {
      callout.classList.add('is-visible');
    });

    var dismissed = false;
    function dismiss() {
      if (dismissed) return;
      dismissed = true;
      localStorage.setItem('omenspace-briefed', '1');
      callout.classList.remove('is-visible');
      setTimeout(function () { callout.hidden = true; }, 220);
    }

    callout.addEventListener('click', dismiss);
    window.addEventListener('scroll', dismiss, { once: true, passive: true });
    setTimeout(dismiss, 5500);
  }

  function initHeroDeck() {
    var imgs = Array.prototype.slice.call(document.querySelectorAll('.story-media img, .mode-frame img'));
    var lb = document.getElementById('heroLightbox');
    var lbImg = document.getElementById('lbImg');
    var lbCap = document.getElementById('lbCaption');
    var lbClose = document.getElementById('lbClose');
    var lbPrev = document.getElementById('lbPrev');
    var lbNext = document.getElementById('lbNext');
    if (!imgs.length || !lb) return;

    var total = imgs.length;
    var active = 0;

    function syncLightbox() {
      var img = imgs[active];
      if (!img || !lbImg) return;
      lbImg.src = img.src;
      lbImg.alt = img.alt || '';
      if (lbCap) lbCap.textContent = img.alt || '';
    }

    function openLightbox(idx) {
      active = ((idx % total) + total) % total;
      syncLightbox();
      lb.hidden = false;
      document.body.classList.add('lightbox-open');
      requestAnimationFrame(function () {
        lb.classList.add('is-open');
      });
    }

    function closeLightbox() {
      if (lb.hidden) return;
      lb.classList.remove('is-open');
      document.body.classList.remove('lightbox-open');
      setTimeout(function () { lb.hidden = true; }, 200);
    }

    imgs.forEach(function (img, idx) {
      img.style.cursor = 'zoom-in';
      img.addEventListener('click', function () { openLightbox(idx); });
    });

    if (lbClose) lbClose.addEventListener('click', closeLightbox);
    if (lbPrev) lbPrev.addEventListener('click', function () {
      active = ((active - 1) % total + total) % total;
      syncLightbox();
    });
    if (lbNext) lbNext.addEventListener('click', function () {
      active = (active + 1) % total;
      syncLightbox();
    });
    lb.addEventListener('click', function (e) {
      if (e.target === lb) closeLightbox();
    });
    document.addEventListener('keydown', function (e) {
      if (lb.hidden) return;
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') {
        active = ((active - 1) % total + total) % total;
        syncLightbox();
      } else if (e.key === 'ArrowRight') {
        active = (active + 1) % total;
        syncLightbox();
      }
    });
  }

  var compatTimer = null;
  function showCompatGuide() {
    var tip = document.getElementById('compatTip');
    var shell = document.getElementById('boardsShell');
    if (!tip || !shell) return;
    tip.hidden = false;
    shell.classList.add('is-guided');
    clearTimeout(compatTimer);
    compatTimer = setTimeout(function () {
      tip.hidden = true;
      shell.classList.remove('is-guided');
    }, 5500);
  }

  function initPageTransitions() {
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    document.addEventListener('click', function (e) {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      var a = e.target.closest('a[href]');
      if (!a) return;
      var href = a.getAttribute('href') || '';
      if (!href) return;

      if (href.charAt(0) === '#') {
        var target = href === '#' ? document.body : document.querySelector(href);
        if (!target) return;
        e.preventDefault();
        var headerH = 72;
        var startY = window.scrollY || window.pageYOffset || 0;
        var endY = href === '#top' ? 0 : Math.max(0, target.getBoundingClientRect().top + startY - headerH);
        var dist = endY - startY;
        var duration = 420;
        var startTime = null;
        if (history.replaceState) history.replaceState(null, '', href);

        if (href === '#hardware') {
          showCompatGuide();
        }

        function step(ts) {
          if (!startTime) startTime = ts;
          var p = Math.min(1, (ts - startTime) / duration);
          var ease = 1 - Math.pow(1 - p, 3);
          window.scrollTo(0, startY + dist * ease);
          if (p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
        return;
      }

      if (reduced) return;
      var isGithub = href.indexOf('github.com') !== -1;
      var isInternalPage = href.indexOf('.html') !== -1 && href.indexOf('http') !== 0;
      if (!isGithub && !isInternalPage) return;

      e.preventDefault();
      document.body.classList.add('is-page-leaving');

      setTimeout(function () {
        if (isGithub && a.getAttribute('target') === '_blank') {
          window.open(href, '_blank', 'noopener');
          document.body.classList.remove('is-page-leaving');
        } else {
          window.location.href = href;
        }
      }, 340);
    });

    window.addEventListener('pageshow', function () {
      document.body.classList.remove('is-page-leaving');
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initTheme();
    initDrawer();
    initBriefing();
    initHeroDeck();
    initPageTransitions();
    initScrollMotion();
    initReveals();
    initCounters();
    initModeSwitcher();
    initDownloadPage();
    initGuidePage();
    initCopyButtons();
    initBoards();
    initBoardModal();

    document.querySelectorAll('[data-set-lang]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyLang(btn.getAttribute('data-set-lang') || 'en');
      });
    });

    var langSelect = document.getElementById('langSelect');
    if (langSelect) {
      langSelect.addEventListener('change', function () {
        applyLang(langSelect.value || 'en');
      });
    }

    window.addEventListener('resize', positionAllIndicators, { passive: true });
    applyLang(detectInitialLang());
  });
})();
