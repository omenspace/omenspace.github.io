(function () {
  'use strict';

  var COPY = {
    en: {
      skip: 'Skip to content',
      navFeatures: 'Features',
      navBoards: 'Hardware',
      navInstall: 'Install',
      eyebrow: 'Open-source · GPL-3.0 · Native Rust & GTK4',
      heroTitle: 'Hardware control for HP OMEN & Victus on Linux.',
      heroLead: 'OMEN Space replaces heavy background utilities with a ~3 MB Rust daemon, a native Libadwaita desktop app, and patched DKMS kernel drivers for thermal profiles, fan curves, MUX switching, power limits, and RGB lighting.',
      tabStable: 'Stable (v2.8.1)',
      tabCanary: 'Canary (main)',
      tabNix: 'NixOS Flake',
      copy: 'Copy',
      copied: 'Copied',
      ctaInstall: 'Installation Guide',
      ctaGithub: 'View on GitHub',
      shotPerf: 'Performance',
      shotMonitor: 'System Monitor',
      shotPower: 'Power & Battery',
      shotMux: 'Graphics MUX',
      shotRgb: 'RGB Studio',
      shotOverlay: 'Quick HUD',
      shotCli: 'CLI',
      capPerf: 'Performance modes, smart Auto/Max/Custom fan curves, and live CPU/GPU/RAM/NVMe telemetry.',
      capMonitor: '60-second CPU & GPU power, temperature, and load charts alongside battery and firmware metadata.',
      capPower: 'Battery charge limiter with hysteresis, Intel RAPL PL1/PL2 limits, TCC offset, and MSR undervolting.',
      capMux: 'Hardware-validated Hybrid, Discrete, Advanced Optimus, and Integrated switching with D3cold safety.',
      capRgb: '4-zone OMEN, single-zone Victus, Lightbar, and Darfon/Primax per-key HID keyboard customization.',
      capOverlay: 'Lightweight Libadwaita floating overlay (Shift+F2) synced with the tray and main window.',
      capCli: 'Scriptable terminal interface for thermal profiles, fan curves, MUX mode, diagnostics, and RGB.',
      featEyebrow: 'Capabilities',
      featTitle: 'Built for real hardware, not assumptions.',
      featLead: 'Every module validates board capabilities through BIOS/WMI before writing to EC registers, MSRs, or GPU power interfaces.',
      cap1Title: 'Performance & Cooling',
      cap1Body: 'Eco, Balanced, and Performance thermal profiles alongside independent CPU and GPU multi-point fan curves, EC delegation, and dust-cleaning mode.',
      cap2Title: 'Power, Undervolt & Battery',
      cap2Body: 'Hysteresis battery charge limiter (stop/start thresholds + one-shot 100%), Intel RAPL PL1/PL2 limits, TCC offset, MSR undervolting, and AMD SMU tuning.',
      cap3Title: 'Graphics MUX & D3cold Guard',
      cap3Body: 'BIOS-verified Hybrid, Discrete, Advanced Optimus, and Integrated switching with passive D3cold awareness so telemetry never wakes a sleeping dGPU.',
      cap4Title: 'System Monitor & Network Booster',
      cap4Body: '60-second CPU/GPU power, temperature, and load charts plus opt-in CAKE bufferbloat reduction, DSCP game priority, Dual Force, and per-app bandwidth caps.',
      cap5Title: 'RGB Studio',
      cap5Body: 'Supports 4-Zone OMEN, Single-Zone Victus, chassis Lightbars, and Darfon/Primax per-key HID keyboards with automatic OS layout detection.',
      cap6Title: 'Split-Privilege Architecture',
      cap6Body: 'Unprivileged GUI, tray, overlay, and CLI communicate over D-Bus with Polkit authorization while the root daemon clamps every hardware value.',
      fact1: 'Native Rust background daemon',
      fact2: 'Supported models / verified boards',
      fact3: 'Debian, Fedora, Arch, openSUSE, NixOS',
      fact4: 'Auditable open-source codebase',
      boardsEyebrow: 'Compatibility Matrix',
      boardsTitle: 'Supported Laptops & Board IDs',
      boardsLead: 'Search by DMI Board ID or model name to see which features are supported on your HP OMEN, Victus, or Transcend laptop.',
      searchPh: 'Search board ID (e.g. 8D42, 8F21) or model...',
      famAll: 'All',
      famLegacy: 'Legacy',
      verifiedOnly: 'Verified only',
      colId: 'Board ID',
      colModel: 'Model',
      colYear: 'Year',
      colStatus: 'Status',
      colCaps: 'Capabilities',
      statusVerified: 'Verified',
      statusInferred: 'Supported',
      boardIdHint: 'Find yours:',
      submitBoard: 'Submit a board',
      showAll: 'Show all models',
      showLess: 'Show fewer',
      showingCount: 'Showing {shown} of {total} models',
      noMatches: 'No matching boards found.',
      ecoTitle: 'Part of the OMEN Space organization.',
      ecoLinux: 'Native Linux daemon, GTK4 GUI, CLI, Quick HUD overlay, and DKMS kernel drivers.',
      ecoWin: 'Lightweight hardware-level fan and RGB lighting controller for Windows 10/11.',
      ecoCommTitle: 'Community & Security',
      ecoComm: 'Release notes, hardware discussions, contributing guide, and private security advisories.',
      disclaimer: 'OMEN Space is an independent open-source project (GPL-3.0) and is not affiliated with HP Inc.',
      releases: 'Releases',
      security: 'Security',
      instEyebrow: 'Installation Guide',
      instTitle: 'Install OMEN Space on Linux',
      instLead: 'The installer detects your distribution, installs build dependencies, compiles the Rust workspace, and registers the DKMS kernel drivers (hp-wmi & hp-omen-extra).',
      instOneLine: '1. One-Line Installer (Recommended)',
      instStableDesc: 'Install the latest tagged release for maximum stability:',
      instCanaryDesc: 'Or track the latest commits directly from the main branch (Canary):',
      instOther: '2. Manual Build, Arch PKGBUILD & NixOS',
      instManualDesc: 'Clone and run the setup script manually on any supported Linux distribution:',
      instArchDesc: 'Arch Linux / CachyOS / Manjaro (makepkg):',
      instNixDesc: 'NixOS (Flakes):',
      instDistros: '3. Supported Distributions',
      instDistrosDesc: 'Dependencies and matching kernel headers are resolved automatically for:',
      instPost: '4. After Installation',
      postStep1: 'Log out and back in (or reboot) once so your user picks up the omen-hw hardware access group.',
      postStep2: 'If Secure Boot is enabled, follow the MOK enrollment prompt during reboot so the signed DKMS modules can load.',
      postStep3: 'Verify the daemon and launch the app via omen-cli system info or omen-gui.',
      instManage: '5. Updating & Uninstalling'
    },
    tr: {
      skip: 'İçeriğe geç',
      navFeatures: 'Özellikler',
      navBoards: 'Donanım',
      navInstall: 'Kurulum',
      eyebrow: 'Açık Kaynak · GPL-3.0 · Yerel Rust & GTK4',
      heroTitle: 'HP OMEN ve Victus için yerel Linux donanım kontrolü.',
      heroLead: 'OMEN Space; ağır arka plan araçlarının yerine ~3 MB boyutunda Rust servisi, yerel Libadwaita masaüstü arayüzü ve termal profiller, fan eğrileri, MUX geçişi, güç limitleri ile RGB aydınlatma için DKMS çekirdek sürücüleri sunar.',
      tabStable: 'Kararlı (v2.8.1)',
      tabCanary: 'Canary (main)',
      tabNix: 'NixOS Flake',
      copy: 'Kopyala',
      copied: 'Kopyalandı',
      ctaInstall: 'Kurulum Rehberi',
      ctaGithub: "GitHub'da İncele",
      shotPerf: 'Performans',
      shotMonitor: 'Sistem İzleme',
      shotPower: 'Güç ve Pil',
      shotMux: 'Grafik MUX',
      shotRgb: 'RGB Stüdyo',
      shotOverlay: 'Hızlı HUD',
      shotCli: 'CLI',
      capPerf: 'Performans modları, akıllı Auto/Max/Özel fan eğrileri ve canlı CPU/GPU/RAM/NVMe telemetrisi.',
      capMonitor: '60 saniyelik CPU ve GPU güç, sıcaklık, yük grafikleri ile pil ve firmware bilgileri.',
      capPower: 'Histerezisli pil şarj sınırlayıcı, Intel RAPL PL1/PL2 limitleri, TCC offset ve MSR voltaj düşürme.',
      capMux: 'BIOS doğrulamalı Hybrid, Discrete, Advanced Optimus ve Integrated geçişi ile D3cold koruması.',
      capRgb: '4 bölgeli OMEN, tek bölgeli Victus, Lightbar ve Darfon/Primax tuş bazlı HID klavye özelleştirme.',
      capOverlay: 'Sistem tepsisi ve ana pencereyle eşzamanlı çalışan hafif Libadwaita hızlı kontrol katmanı (Shift+F2).',
      capCli: 'Termal profiller, fan eğrileri, MUX modu, tanılama ve RGB için betiklenebilir terminal arayüzü.',
      featEyebrow: 'Yetenekler',
      featTitle: 'Varsayımlar üzerine değil, gerçek donanım için.',
      featLead: 'Her modül; EC yazmaçlarına, MSR alanlarına veya GPU güç arayüzlerine yazmadan önce anakart yeteneklerini BIOS/WMI üzerinden doğrular.',
      cap1Title: 'Performans ve Soğutma',
      cap1Body: 'Eco, Balanced ve Performance termal profilleri; bağımsız CPU/GPU çok noktalı fan eğrileri, EC devri ve fan toz temizleme modu.',
      cap2Title: 'Güç, Voltaj ve Pil Koruması',
      cap2Body: 'Histerezisli pil şarj sınırı (dur/başlat eşikleri + tek seferlik %100), Intel RAPL PL1/PL2 limitleri, TCC offset, MSR undervolt ve AMD SMU ayarları.',
      cap3Title: 'Grafik MUX ve D3cold Koruması',
      cap3Body: 'BIOS onaylı Hybrid, Discrete, Advanced Optimus ve Integrated geçişi; pasif D3cold algılaması sayesinde uykudaki dGPU asla gereksiz uyandırılmaz.',
      cap4Title: 'Sistem İzleme ve Network Booster',
      cap4Body: '60 saniyelik CPU/GPU güç, sıcaklık, yük grafikleri ve isteğe bağlı CAKE gecikme azaltma, oyun önceliği, Dual Force ile uygulama başı bant genişliği sınırı.',
      cap5Title: 'RGB Stüdyo',
      cap5Body: '4 bölgeli OMEN, tek bölgeli Victus, kasa Lightbar ve otomatik klavye düzeni algılamalı Darfon/Primax tuş bazlı HID klavye desteği.',
      cap6Title: 'Ayrılmış Yetki Mimarisi',
      cap6Body: 'Yetkisiz arayüz, tepsi, overlay ve CLI; Polkit doğrulamalı D-Bus üzerinden konuşurken root servisi tüm donanım değerlerini güvenli aralıklarda tutar.',
      fact1: 'Yerel Rust arka plan servisi',
      fact2: 'Desteklenen model / doğrulanan anakart',
      fact3: 'Debian, Fedora, Arch, openSUSE, NixOS',
      fact4: 'Denetlenebilir açık kaynak kod tabanı',
      boardsEyebrow: 'Uyumluluk Matrisi',
      boardsTitle: 'Desteklenen Dizüstü Modelleri ve Anakart IDleri',
      boardsLead: 'HP OMEN, Victus veya Transcend cihazınızda hangi özelliklerin desteklendiğini görmek için DMI Board ID veya model adıyla arayın.',
      searchPh: 'Anakart ID (ör. 8D42, 8F21) veya model ara...',
      famAll: 'Tümü',
      famLegacy: 'Eski Seri',
      verifiedOnly: 'Yalnızca doğrulananlar',
      colId: 'Board ID',
      colModel: 'Model',
      colYear: 'Yıl',
      colStatus: 'Durum',
      colCaps: 'Özellikler',
      statusVerified: 'Doğrulandı',
      statusInferred: 'Destekleniyor',
      boardIdHint: 'ID öğrenme:',
      submitBoard: 'Anakart bildir',
      showAll: 'Tüm modelleri göster',
      showLess: 'Daha az göster',
      showingCount: '{total} modelden {shown} tanesi gösteriliyor',
      noMatches: 'Eşleşen anakart bulunamadı.',
      ecoTitle: 'OMEN Space organizasyonunun parçası.',
      ecoLinux: 'Yerel Linux servisi, GTK4 arayüzü, CLI, hızlı kontrol HUD ve DKMS çekirdek sürücüleri.',
      ecoWin: 'Windows 10/11 için hafif, donanım seviyesinde fan ve RGB aydınlatma denetleyicisi.',
      ecoCommTitle: 'Topluluk ve Güvenlik',
      ecoComm: 'Sürüm notları, donanım tartışmaları, katkı rehberi ve gizli güvenlik bildirimleri.',
      disclaimer: 'OMEN Space bağımsız bir açık kaynak projesidir (GPL-3.0) ve HP Inc. ile bağlantılı değildir.',
      releases: 'Sürümler',
      security: 'Güvenlik',
      instEyebrow: 'Kurulum Rehberi',
      instTitle: "OMEN Space'i Linux'a Kurun",
      instLead: 'Kurulum betiği dağıtımınızı otomatik algılar, derleme bağımlılıklarını kurar, Rust çalışma alanını derler ve DKMS çekirdek sürücülerini (hp-wmi & hp-omen-extra) kaydeder.',
      instOneLine: '1. Tek Satır Kurulum (Önerilen)',
      instStableDesc: 'Maksimum kararlılık için en son etiketli sürümü kurun:',
      instCanaryDesc: 'Veya doğrudan main dalındaki en güncel commitleri takip edin (Canary):',
      instOther: '2. Manuel Derleme, Arch PKGBUILD ve NixOS',
      instManualDesc: 'Desteklenen herhangi bir Linux dağıtımında depoyu klonlayıp manuel kurun:',
      instArchDesc: 'Arch Linux / CachyOS / Manjaro (makepkg):',
      instNixDesc: 'NixOS (Flakes):',
      instDistros: '3. Desteklenen Dağıtımlar',
      instDistrosDesc: 'Bağımlılıklar ve çekirdek başlıkları şu sistemlerde otomatik çözülür:',
      instPost: '4. Kurulum Sonrası',
      postStep1: 'Kullanıcınızın omen-hw donanım erişim grubunu alması için oturumu kapatıp açın (veya yeniden başlatın).',
      postStep2: 'Secure Boot açıksa, imzalı DKMS modüllerinin yüklenebilmesi için açılışta MOK kayıt adımını onaylayın.',
      postStep3: 'Servisi omen-cli system info ile doğrulayın ve omen-gui ile uygulamayı başlatın.',
      instManage: '5. Güncelleme ve Kaldırma'
    }
  };

  var state = {
    lang: 'en',
    family: 'all',
    query: '',
    verifiedOnly: false,
    showAll: false,
    activeCaptionKey: 'capPerf'
  };

  function detectInitialLang() {
    var saved = localStorage.getItem('omenspace-lang');
    if (saved === 'en' || saved === 'tr') return saved;
    var nav = (navigator.language || '').toLowerCase();
    return nav.indexOf('tr') === 0 ? 'tr' : 'en';
  }

  function applyLang(lang) {
    state.lang = lang;
    localStorage.setItem('omenspace-lang', lang);
    document.documentElement.lang = lang;

    var dict = COPY[lang] || COPY.en;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (key && dict[key]) el.textContent = dict[key];
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-placeholder');
      if (key && dict[key]) el.setAttribute('placeholder', dict[key]);
    });
    document.querySelectorAll('[data-set-lang]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-set-lang') === lang ? 'true' : 'false');
    });

    var caption = document.getElementById('showcaseCaption');
    if (caption && dict[state.activeCaptionKey]) {
      caption.textContent = dict[state.activeCaptionKey];
    }

    renderBoards();
  }

  function initTheme() {
    var btn = document.getElementById('themeBtn');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      localStorage.setItem('omenspace-theme', next);
    });
  }

  function initDrawer() {
    var burger = document.getElementById('burgerBtn');
    var drawer = document.getElementById('mobileDrawer');
    if (!burger || !drawer) return;

    function closeDrawer() {
      drawer.classList.remove('is-open');
      burger.setAttribute('aria-expanded', 'false');
    }

    burger.addEventListener('click', function () {
      var open = drawer.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    drawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeDrawer);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeDrawer();
    });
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

  function initCommandTabs() {
    var codeEl = document.getElementById('heroCmdText');
    var tabs = document.querySelectorAll('.cmd-tab');
    if (!codeEl || !tabs.length) return;

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        tabs.forEach(function (t) { t.setAttribute('aria-selected', 'false'); });
        tab.setAttribute('aria-selected', 'true');
        codeEl.textContent = tab.getAttribute('data-cmd') || '';
      });
    });
  }

  function initShowcase() {
    var img = document.getElementById('showcaseImg');
    var caption = document.getElementById('showcaseCaption');
    var tabs = Array.prototype.slice.call(document.querySelectorAll('.seg-btn'));
    if (!img || !caption || !tabs.length) return;

    function selectTab(tab) {
      tabs.forEach(function (t) { t.setAttribute('aria-selected', 'false'); });
      tab.setAttribute('aria-selected', 'true');
      var nextSrc = tab.getAttribute('data-shot');
      var capKey = tab.getAttribute('data-caption-key') || 'capPerf';
      state.activeCaptionKey = capKey;
      var dict = COPY[state.lang] || COPY.en;
      caption.textContent = dict[capKey] || '';

      if (nextSrc && img.getAttribute('src') !== nextSrc) {
        img.classList.add('is-fading');
        img.onload = function () { img.classList.remove('is-fading'); };
        img.src = nextSrc;
        img.alt = 'OMEN Space — ' + tab.textContent.trim();
        setTimeout(function () { img.classList.remove('is-fading'); }, 240);
      }
    }

    tabs.forEach(function (tab, idx) {
      tab.addEventListener('click', function () { selectTab(tab); });
      tab.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          var next = tabs[(idx + 1) % tabs.length];
          next.focus();
          selectTab(next);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          var prev = tabs[(idx - 1 + tabs.length) % tabs.length];
          prev.focus();
          selectTab(prev);
        }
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

    var limit = state.showAll ? filtered.length : Math.min(12, filtered.length);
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
        tbody.appendChild(tr);
      });
    }

    if (countEl) {
      countEl.textContent = dict.showingCount
        .replace('{shown}', String(visible.length))
        .replace('{total}', String(filtered.length));
    }

    if (toggleBtn) {
      if (filtered.length <= 12) {
        toggleBtn.style.display = 'none';
      } else {
        toggleBtn.style.display = '';
        toggleBtn.textContent = state.showAll ? dict.showLess : dict.showAll + ' (' + filtered.length + ')';
      }
    }
  }

  function initBoards() {
    var search = document.getElementById('boardSearch');
    var verified = document.getElementById('verifiedOnly');
    var toggle = document.getElementById('toggleAllBoards');
    var pills = document.querySelectorAll('.pill-filter');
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

  document.addEventListener('DOMContentLoaded', function () {
    initTheme();
    initDrawer();
    initCopyButtons();
    initCommandTabs();
    initShowcase();
    initBoards();

    document.querySelectorAll('[data-set-lang]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyLang(btn.getAttribute('data-set-lang') || 'en');
      });
    });

    applyLang(detectInitialLang());
  });
})();
