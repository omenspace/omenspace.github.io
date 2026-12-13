(function () {
  'use strict';

  var COPY = {
    en: {
      skip: 'Skip to content',
      navOverview: 'Overview',
      navStudio: 'Studio',
      navHardware: 'Hardware',
      navEcosystem: 'Ecosystem',
      navDownload: 'Download',
      heroBadge: 'OMEN Space 2.8.1 · Linux & Windows (In Development)',
      heroTitle: 'Take full native control of your HP OMEN & Victus.',
      heroLead: 'Quiet when you work, fearless when you game. Shipping today as a ~3 MB Rust daemon & GTK4 app on Linux, with a native WinUI 3 edition for Windows actively in development.',
      heroPrimary: 'Download OMEN Space',
      heroSecondary: 'Explore Features',
      s1Kicker: 'Automation & Profiles',
      s1Title: 'Automatic profiles for every app and game.',
      s1Body: 'Pair window focus detection (Wayland & X11) and Feral GameMode triggers with your Eco, Balanced, Performance, and custom fan presets automatically.',
      s1P1: 'Per-application thermal and fan profiles that restore on exit',
      s1P2: 'Wayland app-id and X11 WM_CLASS window matching',
      s1P3: 'Automatic Feral GameMode profile activation without manual tweaks',
      s2Kicker: 'System Monitor & Network Booster',
      s2Title: 'Live hardware graphs and zero-bufferbloat gaming.',
      s2Body: 'Watch 60-second CPU and GPU power, temperature, and load charts alongside an opt-in Linux networking stack built for low-latency multiplayer.',
      s2P1: 'CAKE lag reduction & automatic DSCP CS4 game traffic prioritization',
      s2P2: 'Dual Force: route games over Ethernet while downloads stay on Wi-Fi',
      s2P3: 'Per-application bandwidth limits via clean nftables rules',
      s3Kicker: 'Power, Undervolt & Battery Care',
      s3Title: 'Protect your battery and unlock real silicon efficiency.',
      s3Body: 'Fine-tune Intel RAPL power limits, TCC thermal offsets, MSR undervolting, and AMD Ryzen SMU settings while keeping battery wear at bay.',
      s3P1: 'HP WMI battery charge limiter with stop/start hysteresis & sleep hold',
      s3P2: 'Board-aware PL1/PL2 bounds preventing 0 W firmware collapse',
      s3P3: 'Safe undervolt trial guard that recovers automatically after crash',
      s4Kicker: 'Graphics Switcher & D3cold Guard',
      s4Title: 'BIOS-verified MUX switching that respects battery life.',
      s4Body: 'Switch between Hybrid, Discrete, Advanced Optimus, and Integrated modes validated against your BIOS capability bitmask before any write occurs.',
      s4P1: 'Passive D3cold awareness never wakes a sleeping NVIDIA dGPU',
      s4P2: 'Live display connector routing and PRIME offload launch helper',
      modesEyebrow: 'Three ways to stay in control',
      modesTitle: 'Lighting, instant HUD, or pure terminal.',
      modesLead: 'Customize every key in RGB Studio, toggle profiles mid-game with Shift+F2, or automate everything from omen-cli.',
      modeRgb: 'RGB Studio',
      modeHud: 'Quick HUD',
      modeCli: 'Terminal CLI',
      capRgb: '4-zone OMEN, single-zone Victus, Lightbar, and Darfon/Primax per-key HID lighting with automatic keyboard layout detection.',
      capOverlay: 'Lightweight Libadwaita floating overlay (Shift+F2) synchronized live with the tray and main window.',
      capCli: 'Scriptable terminal dashboard and CLI commands for thermal profiles, fan curves, MUX switching, diagnostics, and RGB.',
      hwEyebrow: 'Hardware Support',
      hwTitle: 'Built for the entire HP OMEN & Victus family.',
      hwLead: 'From classic 2019 laptops to 2026 HyperX OMEN and Transcend models, every board profile is checked against real DMI hardware tables.',
      hwOmen: 'Dual-fan WMI, MUX switching, 4-zone & per-key RGB, dynamic GPU boost.',
      hwVictus: 'Thermal profiles, Victus-S fan tables, single-zone lighting, and battery care.',
      hwTranscend: 'USB HID per-key RGB, cTGP/PPAB boost, and quiet D3cold power savings.',
      hwDesktopTitle: 'OMEN & Victus Desktops',
      hwDesktop: 'Desktop RGB chassis zones, thermal profiles, and clean system monitoring.',
      stat1: 'Native Rust daemon',
      stat2: 'Supported board profiles',
      stat3: 'Hardware-verified boards',
      stat4: 'Linux distribution families',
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
      ecoTitle: 'Open, auditable, and community-driven.',
      ecoSecTitle: 'Split-Privilege Security',
      ecoSecBody: 'Unprivileged GUI, tray, and CLI talk over Polkit-gated D-Bus while the root daemon clamps every hardware write and signs DKMS modules for Secure Boot.',
      ecoSecLink: 'Security Policy',
      ecoWinBadge: 'In Development',
      ecoWinBody: 'We are actively building a native WinUI 3 Windows edition delivering lightweight hardware-level fan and RGB control with zero OMEN Gaming Hub bloat.',
      ecoOrgTitle: 'Community & Organization',
      ecoOrgBody: 'Maintained by dedicated Linux hardware contributors under the omenspace GitHub organization with transparent CI and GPL-3.0 code.',
      ctaTitle: 'Ready to take control of your HP OMEN or Victus?',
      ctaBody: 'Download OMEN Space v2.8.1 for Linux today, or follow our Windows edition currently in active development on GitHub.',
      ctaGithub: 'View on GitHub',
      disclaimer: 'OMEN Space is an independent open-source project (GPL-3.0) and is not affiliated with or endorsed by HP Inc.',
      footProduct: 'Product',
      footResources: 'Resources',
      footOrg: 'Organization',
      releases: 'Releases',
      security: 'Security',
      dlBadge: 'Free & Open Source · GPL-3.0',
      dlTitle: 'Download OMEN Space',
      dlLead: 'Select the edition that fits your setup. The installer builds the workspace locally and configures DKMS kernel modules automatically.',
      edStableBadge: 'Recommended',
      edStableSub: 'Verified v2.8.1 release tag for everyday reliability.',
      edStable1: 'Tested release binaries & DKMS drivers',
      edStable2: 'Automatic dependency & MOK signing',
      edStable3: 'Tracks tagged releases in GUI updater',
      edStableBtn: 'Install Stable',
      edCanaryBadge: 'Rolling',
      edCanarySub: 'Latest commits directly from the main branch.',
      edCanary1: 'Newest board profiles & kernel fixes',
      edCanary2: 'Same split-privilege security & DKMS',
      edCanary3: 'Tracks main commits in GUI updater',
      edCanaryBtn: 'Install Canary',
      edWinBadge: 'Windows 10 / 11 · In Development',
      edWinSub: 'Native WinUI 3 edition currently in active development.',
      edWin1: 'Lightweight fan & RGB control',
      edWin2: 'Zero OMEN Gaming Hub telemetry',
      edWin3: 'Early preview builds & source on GitHub',
      edWinBtn: 'Open Windows Repo',
      dlTabOneLine: 'One-Line Installer',
      dlTabArch: 'Arch (PKGBUILD)',
      dlTabNix: 'NixOS (Flakes)',
      dlTabManual: 'Manual Build',
      dlDescOneLine: 'Run in your Linux terminal. Automatically resolves distro dependencies, builds Rust binaries, and installs DKMS drivers:',
      dlDescArch: 'Clone and build natively with makepkg on Arch Linux, CachyOS, or Manjaro:',
      dlDescNix: 'Install directly as a NixOS flake profile:',
      dlDescManual: 'Clone the repository and run the setup script manually on any supported Linux distro:',
      copy: 'Copy',
      copied: 'Copied ✓',
      faqTitle: 'Frequently Asked Questions',
      faq1Q: 'What should I do right after installation?',
      faq1A: 'Log out and back in (or reboot) once so your user receives the omen-hw group, then run omen-cli system info or launch omen-gui.',
      faq2Q: 'Does OMEN Space work with Secure Boot enabled?',
      faq2A: 'Yes. The installer detects Secure Boot, signs hp-wmi and hp-omen-extra kernel modules using a MOK key, and guides you through one-time MOK enrollment on reboot.',
      faq3Q: 'How do I update or uninstall later?',
      faq3A: 'Use the built-in Updates tab inside omen-gui, or run sudo ./setup.sh update / sudo ./setup.sh uninstall from the repository directory.',
      faq4Q: "How can I check my laptop's DMI Board ID?",
      faq4A: 'Run cat /sys/class/dmi/id/board_name in your terminal and look up that 4-character ID in the compatibility table on the homepage.'
    },
    tr: {
      skip: 'İçeriğe geç',
      navOverview: 'Genel Bakış',
      navStudio: 'Stüdyo',
      navHardware: 'Donanım',
      navEcosystem: 'Ekosistem',
      navDownload: 'İndir',
      heroBadge: 'OMEN Space 2.8.1 · Linux & Windows (Geliştiriliyor)',
      heroTitle: "HP OMEN ve Victus'unuzun tüm kontrolünü elinize alın.",
      heroLead: "Çalışırken sessiz, oyunda sınır tanımayan. Linux'ta ~3 MB Rust servisi ve yerel GTK4 arayüzüyle hazır; Windows için yerel WinUI 3 sürümü ise aktif olarak geliştiriliyor.",
      heroPrimary: "OMEN Space'i İndir",
      heroSecondary: 'Özellikleri Keşfet',
      s1Kicker: 'Otomasyon ve Profiller',
      s1Title: 'Her uygulama ve oyun için otomatik profiller.',
      s1Body: 'Wayland & X11 pencere odak algılamasını ve Feral GameMode tetikleyicilerini Eco, Balanced, Performance ve özel fan eğrilerinizle otomatik eşleştirin.',
      s1P1: 'Uygulamadan çıkınca eski haline dönen termal ve fan profilleri',
      s1P2: 'Wayland app-id ve X11 WM_CLASS pencere eşleştirme desteği',
      s1P3: 'Feral GameMode algılandığında otomatik oyun profili aktivasyonu',
      s2Kicker: 'Sistem İzleme ve Network Booster',
      s2Title: 'Canlı donanım grafikleri ve sıfır bufferbloat.',
      s2Body: '60 saniyelik CPU/GPU güç, sıcaklık ve yük grafiklerini izlerken düşük gecikmeli çok oyunculu deneyim için isteğe bağlı Linux ağ iyileştirmelerini açın.',
      s2P1: 'CAKE gecikme azaltma ve otomatik DSCP CS4 oyun trafiği önceliği',
      s2P2: 'Dual Force: oyunları Ethernet üzerinden, indirmeleri Wi-Fi üzerinden yönlendirin',
      s2P3: 'Temiz nftables kurallarıyla uygulama bazlı bant genişliği sınırları',
      s3Kicker: 'Güç, Voltaj ve Pil Koruması',
      s3Title: 'Pilinizi koruyun, işlemcinizin gerçek verimliliğini açın.',
      s3Body: 'Pil yıpranmasını azaltırken Intel RAPL güç limitlerini, TCC sıcaklık sınırını, MSR voltaj düşürmeyi ve AMD Ryzen SMU ayarlarını güvenle yönetin.',
      s3P1: 'Dur/başlat histerezisli ve kapalıyken korumalı HP WMI şarj sınırlayıcı',
      s3P2: '0 W firmware çökmesini önleyen anakarta özel PL1/PL2 sınırları',
      s3P3: 'Sistem çökmesi sonrası otomatik geri dönen güvenli undervolt koruması',
      s4Kicker: 'Grafik Seçici ve D3cold Koruması',
      s4Title: 'Pil ömrüne saygı duyan BIOS onaylı MUX geçişi.',
      s4Body: 'Herhangi bir yazma yapmadan önce BIOS yetenek bitmaskı üzerinden doğrulanan Hybrid, Discrete, Advanced Optimus ve Integrated modları arasında geçiş yapın.',
      s4P1: 'Pasif D3cold algılaması uykudaki NVIDIA dGPUyu asla uyandırmaz',
      s4P2: 'Canlı ekran çıkışı yönlendirmesi ve PRIME offload başlatma yardımcısı',
      modesEyebrow: 'Kontrol için üç farklı yol',
      modesTitle: 'Aydınlatma, anlık HUD veya saf terminal.',
      modesLead: 'RGB Stüdyoda tuş bazlı renkler tasarlayın, oyun içinde Shift+F2 ile Hızlı HUD açın ya da her şeyi omen-cli ile otomatikleştirin.',
      modeRgb: 'RGB Stüdyo',
      modeHud: 'Hızlı HUD',
      modeCli: 'Terminal CLI',
      capRgb: 'Otomatik klavye düzeni algılamasıyla 4 bölgeli OMEN, tek bölgeli Victus, Lightbar ve Darfon/Primax tuş bazlı HID aydınlatma.',
      capOverlay: 'Sistem tepsisi ve ana pencereyle anlık eşzamanlanan hafif Libadwaita hızlı kontrol katmanı (Shift+F2).',
      capCli: 'Termal profiller, fan eğrileri, MUX geçişi, tanılama ve RGB için betiklenebilir terminal arayüzü.',
      hwEyebrow: 'Donanım Desteği',
      hwTitle: 'Tüm HP OMEN ve Victus ailesi için tasarlandı.',
      hwLead: '2019 modellerden 2026 HyperX OMEN ve Transcend serilerine kadar her profil gerçek DMI donanım tablolarıyla doğrulanır.',
      hwOmen: 'Çift fan WMI, MUX geçişi, 4 bölgeli & tuş bazlı RGB, dinamik GPU boost.',
      hwVictus: 'Termal profiller, Victus-S fan tabloları, tek bölgeli ışık ve pil koruması.',
      hwTranscend: 'USB HID tuş bazlı RGB, cTGP/PPAB gücü ve sessiz D3cold tasarrufu.',
      hwDesktopTitle: 'OMEN ve Victus Masaüstü',
      hwDesktop: 'Masaüstü kasa RGB bölgeleri, termal profiller ve sade sistem izleme.',
      stat1: 'Yerel Rust arka plan servisi',
      stat2: 'Desteklenen anakart profili',
      stat3: 'Donanımla doğrulanan anakart',
      stat4: 'Linux dağıtım ailesi',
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
      ecoTitle: 'Açık, denetlenebilir ve topluluk odaklı.',
      ecoSecTitle: 'Ayrılmış Yetki Güvenliği',
      ecoSecBody: 'Yetkisiz arayüz, tepsi ve CLI Polkit denetimli D-Bus kullanırken root servisi tüm donanım değerlerini sınırlar ve Secure Boot için modülleri imzalar.',
      ecoSecLink: 'Güvenlik Politikası',
      ecoWinBadge: 'Aktif Geliştirmede',
      ecoWinBody: 'OMEN Gaming Hub ağırlığı olmadan hafif, donanım seviyesinde fan ve RGB kontrolü sunan yerel WinUI 3 Windows sürümü üzerinde aktif olarak çalışıyoruz.',
      ecoOrgTitle: 'Topluluk ve Organizasyon',
      ecoOrgBody: 'Şeffaf CI süreçleri ve GPL-3.0 lisansıyla omenspace GitHub organizasyonu altında topluluk katkıcıları tarafından geliştirilir.',
      ctaTitle: 'HP OMEN veya Victus bilgisayarınızda tam kontrole hazır mısınız?',
      ctaBody: "Bugün Linux için OMEN Space v2.8.1 sürümünü indirin veya GitHub'da aktif olarak geliştirdiğimiz Windows sürümünü takip edin.",
      ctaGithub: "GitHub'da İncele",
      disclaimer: 'OMEN Space bağımsız bir açık kaynak projesidir (GPL-3.0) ve HP Inc. ile bağlantılı değildir.',
      footProduct: 'Ürün',
      footResources: 'Kaynaklar',
      footOrg: 'Organizasyon',
      releases: 'Sürümler',
      security: 'Güvenlik',
      dlBadge: 'Ücretsiz ve Açık Kaynak · GPL-3.0',
      dlTitle: "OMEN Space'i İndirin",
      dlLead: 'Sisteminize uygun sürümü seçin. Kurulum betiği çalışma alanını yerel olarak derler ve DKMS çekirdek modüllerini otomatik yapılandırır.',
      edStableBadge: 'Önerilen',
      edStableSub: 'Günlük kullanım için doğrulanmış v2.8.1 sürüm etiketi.',
      edStable1: 'Test edilmiş kararlı sürüm ve DKMS sürücüleri',
      edStable2: 'Otomatik bağımlılık çözümü ve MOK imzalama',
      edStable3: 'GUI güncelleyicide kararlı sürümleri takip eder',
      edStableBtn: 'Kararlı Sürümü Kur',
      edCanaryBadge: 'Güncel',
      edCanarySub: 'Doğrudan main dalındaki en son geliştirmeler.',
      edCanary1: 'En yeni anakart profilleri ve çekirdek düzeltmeleri',
      edCanary2: 'Aynı ayrılmış yetki güvenliği ve DKMS',
      edCanary3: 'GUI güncelleyicide main commitlerini takip eder',
      edCanaryBtn: 'Canary Sürümü Kur',
      edWinBadge: 'Windows 10 / 11 · Geliştiriliyor',
      edWinSub: 'Aktif geliştirme aşamasındaki yerel WinUI 3 Windows sürümü.',
      edWin1: 'Hafif fan ve RGB aydınlatma kontrolü',
      edWin2: 'OMEN Gaming Hub telemetrisi olmadan',
      edWin3: "Erken önizleme sürümleri ve kaynak kodu GitHub'da",
      edWinBtn: 'Windows Deposunu Aç',
      dlTabOneLine: 'Tek Satır Kurulum',
      dlTabArch: 'Arch (PKGBUILD)',
      dlTabNix: 'NixOS (Flakes)',
      dlTabManual: 'Manuel Derleme',
      dlDescOneLine: 'Linux terminalinizde çalıştırın. Dağıtım bağımlılıklarını otomatik çözer, Rust ikililerini derler ve DKMS sürücülerini kurar:',
      dlDescArch: 'Arch Linux, CachyOS veya Manjaro üzerinde makepkg ile doğrudan derleyin:',
      dlDescNix: 'Doğrudan NixOS Flake profili olarak kurun:',
      dlDescManual: 'Desteklenen herhangi bir Linux dağıtımında depoyu klonlayıp manuel kurun:',
      copy: 'Kopyala',
      copied: 'Kopyalandı ✓',
      faqTitle: 'Sıkça Sorulan Sorular',
      faq1Q: 'Kurulumdan hemen sonra ne yapmalıyım?',
      faq1A: 'Kullanıcınızın omen-hw grubunu alması için bir kez oturumu kapatıp açın (veya yeniden başlatın), ardından omen-cli system info çalıştırın ya da omen-gui uygulamasını başlatın.',
      faq2Q: 'Secure Boot açıkken çalışır mı?',
      faq2A: 'Evet. Kurulum betiği Secure Boot durumunu algılar, hp-wmi ve hp-omen-extra modüllerini MOK anahtarıyla imzalar ve yeniden başlatmada tek seferlik MOK kaydı için sizi yönlendirir.',
      faq3Q: 'Daha sonra nasıl günceller veya kaldırırım?',
      faq3A: 'omen-gui içindeki Güncellemeler sekmesini kullanabilir veya depo klasöründe sudo ./setup.sh update / sudo ./setup.sh uninstall çalıştırabilirsiniz.',
      faq4Q: 'Cihazımın DMI Board ID değerini nasıl öğrenebilirim?',
      faq4A: 'Terminalde cat /sys/class/dmi/id/board_name komutunu çalıştırıp çıkan 4 karakterlik kodu ana sayfadaki uyumluluk tablosunda arayabilirsiniz.'
    }
  };

  var DL_COMMANDS = {
    oneline: {
      stable: 'curl -sSL https://raw.githubusercontent.com/omenspace/omen-space/main/install.sh | sudo bash -s -- --stable',
      canary: 'curl -sSL https://raw.githubusercontent.com/omenspace/omen-space/main/install.sh | sudo bash -s -- --canary'
    },
    arch: 'git clone https://github.com/omenspace/omen-space.git && cd omen-space && makepkg -si',
    nix: 'nix profile install github:omenspace/omen-space',
    manual: 'git clone https://github.com/omenspace/omen-space.git && cd omen-space && sudo ./setup.sh install'
  };

  var state = {
    lang: 'en',
    family: 'all',
    query: '',
    verifiedOnly: false,
    showAll: false,
    activeModeCap: 'capRgb',
    dlMethod: 'oneline',
    dlChannel: 'stable'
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

    var modeCap = document.getElementById('modeCaption');
    if (modeCap && dict[state.activeModeCap]) {
      modeCap.textContent = dict[state.activeModeCap];
    }

    updateInstallerView();
    renderBoards();
    requestAnimationFrame(positionAllIndicators);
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

    function close() {
      drawer.classList.remove('is-open');
      burger.setAttribute('aria-expanded', 'false');
    }

    burger.addEventListener('click', function () {
      var open = drawer.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    drawer.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', close); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  }

  function initScrollMotion() {
    var progressBar = document.querySelector('.scroll-progress');
    var parallaxNodes = Array.prototype.slice.call(document.querySelectorAll('[data-parallax]'));
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var ticking = false;

    function update() {
      ticking = false;
      var scrollY = window.scrollY || window.pageYOffset || 0;
      var maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (progressBar && maxScroll > 0) {
        var ratio = Math.min(1, Math.max(0, scrollY / maxScroll));
        progressBar.style.setProperty('--progress', ratio.toFixed(4));
      }

      if (!reduced && window.innerWidth > 900) {
        var vh = window.innerHeight || 900;
        parallaxNodes.forEach(function (el) {
          var strength = parseFloat(el.getAttribute('data-parallax')) || 12;
          var rect = el.getBoundingClientRect();
          var centerOffset = ((rect.top + rect.height * 0.5) - vh * 0.5) / vh;
          var shift = Math.max(-strength, Math.min(strength, centerOffset * -strength));
          el.style.transform = 'translate3d(0, ' + shift.toFixed(1) + 'px, 0)';
        });
      } else {
        parallaxNodes.forEach(function (el) { el.style.transform = ''; });
      }
    }

    window.addEventListener('scroll', function () {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    }, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    update();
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
    var chWrap = document.getElementById('channelToggle');
    if (!cmdEl) return;

    var dict = COPY[state.lang] || COPY.en;
    var method = state.dlMethod;
    if (method === 'oneline') {
      cmdEl.textContent = DL_COMMANDS.oneline[state.dlChannel];
      if (descEl) descEl.textContent = dict.dlDescOneLine;
      if (chWrap) chWrap.style.display = '';
    } else {
      cmdEl.textContent = DL_COMMANDS[method] || DL_COMMANDS.oneline.stable;
      if (chWrap) chWrap.style.display = 'none';
      if (descEl) {
        var keyMap = { arch: 'dlDescArch', nix: 'dlDescNix', manual: 'dlDescManual' };
        descEl.textContent = dict[keyMap[method]] || dict.dlDescOneLine;
      }
    }
  }

  function initDownloadPage() {
    var panel = document.getElementById('installer');
    if (!panel) return;

    var track = panel.querySelector('.switcher-track');
    var methodBtns = track ? Array.prototype.slice.call(track.querySelectorAll('.switch-btn')) : [];
    var chBtns = Array.prototype.slice.call(panel.querySelectorAll('.channel-btn'));

    function setMethod(method) {
      state.dlMethod = method;
      methodBtns.forEach(function (b) {
        b.setAttribute('aria-selected', b.getAttribute('data-dl-method') === method ? 'true' : 'false');
      });
      if (track) positionIndicator(track);
      updateInstallerView();
    }

    function setChannel(ch) {
      state.dlChannel = ch;
      chBtns.forEach(function (b) {
        b.setAttribute('aria-pressed', b.getAttribute('data-channel') === ch ? 'true' : 'false');
      });
      updateInstallerView();
    }

    methodBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        setMethod(btn.getAttribute('data-dl-method') || 'oneline');
      });
    });

    chBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        setChannel(btn.getAttribute('data-channel') || 'stable');
      });
    });

    document.querySelectorAll('[data-select-channel]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var ch = btn.getAttribute('data-select-channel') || 'stable';
        setMethod('oneline');
        setChannel(ch);
        panel.scrollIntoView({ behavior: 'smooth', block: 'center' });
        panel.classList.add('is-pulsed');
        setTimeout(function () { panel.classList.remove('is-pulsed'); }, 1100);
      });
    });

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

  document.addEventListener('DOMContentLoaded', function () {
    initTheme();
    initDrawer();
    initScrollMotion();
    initReveals();
    initCounters();
    initModeSwitcher();
    initDownloadPage();
    initCopyButtons();
    initBoards();

    document.querySelectorAll('[data-set-lang]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyLang(btn.getAttribute('data-set-lang') || 'en');
      });
    });

    window.addEventListener('resize', positionAllIndicators, { passive: true });
    applyLang(detectInitialLang());
  });
})();
