/* ==========================================================================
   เคมี เล่ม 4 (ม.5 สสวท.) - Interactive Script
   Day/Night Theme Toggle, Thai/English Language Switcher,
   pH Simulator, Chem Calculators, Formula Filter, Bilingual Quiz
   ========================================================================== */

(function () {
  const root = document.documentElement;

  // 1. Restore saved Theme (light/dark), Language (th/en), Template, and Font Scale immediately
  const savedTheme = localStorage.getItem('chem4-theme') || 'light';
  const savedLang = localStorage.getItem('chem4-lang') || 'th';
  const savedTemplate = localStorage.getItem('chem4-template') || 'modern';
  const savedFontScale = parseFloat(localStorage.getItem('chem4-font-scale') || '1');
  const clampedScale = isNaN(savedFontScale) ? 1 : Math.max(0.8, Math.min(1.4, savedFontScale));

  root.setAttribute('data-theme', savedTheme);
  root.setAttribute('data-lang', savedLang);
  root.setAttribute('data-template', savedTemplate);
  root.style.setProperty('--font-scale', clampedScale.toFixed(2));
  root.lang = savedLang;

  let currentLang = savedLang;
  let currentTemplate = savedTemplate;
  let currentFontScale = clampedScale;

  // Callbacks to re-render dynamic widgets when language switches
  const langListeners = [];

  function getLang() {
    return currentLang;
  }

  function updateThemeButton() {
    const btn = document.getElementById('themeToggle');
    if (!btn) return;
    const isDark = root.getAttribute('data-theme') === 'dark';
    if (currentLang === 'en') {
      btn.textContent = isDark ? '☀️ Day' : '🌙 Night';
      btn.title = isDark ? 'Switch to Day Mode' : 'Switch to Night Mode';
      btn.setAttribute('aria-label', btn.title);
    } else {
      btn.textContent = isDark ? '☀️ กลางวัน' : '🌙 กลางคืน';
      btn.title = isDark ? 'สลับเป็นโหมดกลางวัน' : 'สลับเป็นโหมดกลางคืน';
      btn.setAttribute('aria-label', btn.title);
    }
  }

  function updateLangButton() {
    const btn = document.getElementById('langToggle');
    if (!btn) return;
    btn.textContent = currentLang === 'th' ? '🌐 EN' : '🌐 ไทย';
    btn.title = currentLang === 'th' ? 'Switch to English' : 'สลับเป็นภาษาไทย';
    btn.setAttribute('aria-label', btn.title);
  }

  function updatePageTitle() {
    const thTitle = document.body.getAttribute('data-title-th');
    const enTitle = document.body.getAttribute('data-title-en');
    if (currentLang === 'en' && enTitle) {
      document.title = enTitle;
    } else if (thTitle) {
      document.title = thTitle;
    }
  }

  function applyLanguage(lang) {
    currentLang = lang === 'en' ? 'en' : 'th';
    root.setAttribute('data-lang', currentLang);
    root.lang = currentLang;
    localStorage.setItem('chem4-lang', currentLang);
    updateLangButton();
    updateThemeButton();
    updatePageTitle();
    langListeners.forEach(function (fn) {
      fn(currentLang);
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    updateThemeButton();
    updateLangButton();
    updatePageTitle();

    // Theme Toggle
    const themeBtn = document.getElementById('themeToggle');
    if (themeBtn) {
      themeBtn.addEventListener('click', function () {
        const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', next);
        localStorage.setItem('chem4-theme', next);
        updateThemeButton();
      });
    }

    // Language Toggle
    const langBtn = document.getElementById('langToggle');
    if (langBtn) {
      langBtn.addEventListener('click', function () {
        applyLanguage(currentLang === 'th' ? 'en' : 'th');
      });
    }

    // Mobile Navigation Toggle
    const menuBtn = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    if (menuBtn && navLinks) {
      menuBtn.addEventListener('click', function () {
        navLinks.classList.toggle('open');
      });
    }

    // Initialize interactive modules
    initCustomizer();
    initQrModal();
    initPlanFilter();
    initPhScale();
    initPhCalculator();
    initEcellCalculator();
    initFormulaFilter();
    initQuiz();
    initOfflineChatbot();
  });

  // =========================================================================
  // Always-Visible Font Size & Website Template Toolbar (All Pages)
  // =========================================================================
  const TEMPLATES = [
    { id: 'modern', th: 'ห้องแล็บ', en: 'Modern Lab', color: 'linear-gradient(135deg,#0ea5e9,#6366f1)' },
    { id: 'academic', th: 'วิชาการ', en: 'Academic', color: 'linear-gradient(135deg,#0f766e,#b45309)' },
    { id: 'neon', th: 'นีออน', en: 'Neon Cyber', color: 'linear-gradient(135deg,#8b5cf6,#ec4899)' },
    { id: 'minimal', th: 'มินิมอล', en: 'Minimal', color: 'linear-gradient(135deg,#27272a,#71717a)' },
    { id: 'pastel', th: 'ธรรมชาติ BCG', en: 'Pastel BCG', color: 'linear-gradient(135deg,#10b981,#38bdf8)' }
  ];

  function applyFontScale(scale) {
    currentFontScale = Math.round(Math.max(0.8, Math.min(1.4, scale)) * 100) / 100;
    root.style.setProperty('--font-scale', currentFontScale.toFixed(2));
    localStorage.setItem('chem4-font-scale', currentFontScale.toFixed(2));
    const badge = document.getElementById('fontScaleValue');
    if (badge) badge.textContent = Math.round(currentFontScale * 100) + '%';
  }

  function applyTemplate(tplId) {
    currentTemplate = tplId;
    root.setAttribute('data-template', tplId);
    localStorage.setItem('chem4-template', tplId);
    document.querySelectorAll('[data-tpl]').forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-tpl') === tplId);
    });
  }

  function initCustomizer() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;

    // Create backdrop for mobile sidebar drawer
    const sbBackdrop = document.createElement('div');
    sbBackdrop.id = 'sidebarBackdrop';
    sbBackdrop.className = 'sidebar-backdrop no-print';
    document.body.appendChild(sbBackdrop);

    function closeSidebar() {
      navbar.classList.remove('sidebar-open');
      sbBackdrop.classList.remove('open');
    }

    sbBackdrop.addEventListener('click', closeSidebar);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeSidebar();
    });

    // Create always-visible Quick Display Toolbar right beneath the navbar
    const bar = document.createElement('div');
    bar.id = 'displayToolbar';
    bar.className = 'display-toolbar no-print';
    bar.setAttribute('role', 'region');
    navbar.insertAdjacentElement('afterend', bar);

    function renderToolbar() {
      const en = getLang() === 'en';
      bar.setAttribute('aria-label', en ? 'Font size and website template controls' : 'แถบปรับขนาดตัวอักษรและรูปแบบเว็บไซต์');

      const tplButtons = TEMPLATES.map(function (t) {
        const active = t.id === currentTemplate ? ' active' : '';
        return (
          '<button type="button" class="tb-btn' + active + '" data-tpl="' + t.id + '">' +
          '<span class="tpl-dot" style="background:' + t.color + ';width:12px;height:12px;"></span>' +
          '<span>' + (en ? t.en : t.th) + '</span>' +
          '</button>'
        );
      }).join('');

      bar.innerHTML =
        '<div class="container display-toolbar-inner">' +
          '<div class="toolbar-group">' +
            '<button type="button" class="mobile-sidebar-btn" id="mobileSidebarToggle">☰ ' + (en ? 'Menu' : 'เมนู') + '</button>' +
            '<span class="toolbar-label">' + (en ? '🔤 Font Size:' : '🔤 ขนาดตัวอักษร:') + '</span>' +
            '<button type="button" class="tb-btn" id="fontDecBtn" title="' + (en ? 'Decrease font size' : 'ลดขนาดตัวอักษร') + '">A−</button>' +
            '<span class="tb-scale-badge" id="fontScaleValue">' + Math.round(currentFontScale * 100) + '%</span>' +
            '<button type="button" class="tb-btn" id="fontIncBtn" title="' + (en ? 'Increase font size' : 'เพิ่มขนาดตัวอักษร') + '">A+</button>' +
            '<button type="button" class="tb-btn" id="fontResetBtn">' + (en ? 'Reset' : 'ปกติ') + '</button>' +
          '</div>' +
          '<div class="toolbar-group">' +
            '<span class="toolbar-label">' + (en ? '🎨 Template:' : '🎨 รูปแบบเว็บ:') + '</span>' +
            tplButtons +
            '<button type="button" class="tb-btn" id="openQrModalBtn" title="' + (en ? 'Show Website QR Code' : 'แสดง QR Code เข้าสู่เว็บไซต์') + '">📱 QR Code</button>' +
          '</div>' +
        '</div>';

      const mobBtn = bar.querySelector('#mobileSidebarToggle');
      if (mobBtn) {
        mobBtn.addEventListener('click', function () {
          const isOpen = navbar.classList.toggle('sidebar-open');
          sbBackdrop.classList.toggle('open', isOpen);
        });
      }

      bar.querySelector('#fontDecBtn').addEventListener('click', function () {
        applyFontScale(currentFontScale - 0.1);
      });
      bar.querySelector('#fontIncBtn').addEventListener('click', function () {
        applyFontScale(currentFontScale + 0.1);
      });
      bar.querySelector('#fontResetBtn').addEventListener('click', function () {
        applyFontScale(1);
      });
      bar.querySelectorAll('[data-tpl]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          applyTemplate(btn.getAttribute('data-tpl'));
        });
      });
      const qrBtn = bar.querySelector('#openQrModalBtn');
      if (qrBtn) {
        qrBtn.addEventListener('click', function () {
          const backdrop = document.getElementById('qrModalBackdrop');
          if (backdrop) backdrop.classList.add('open');
        });
      }
    }

    langListeners.push(renderToolbar);
    renderToolbar();
  }

  // =========================================================================
  // Global Website QR Code Modal & Copy Link Handler
  // =========================================================================
  const SITE_URL = 'https://asineenat-wq.github.io/aivibecoding1/';

  function copySiteUrl(btn) {
    const en = getLang() === 'en';
    const doneText = en ? '✓ Link Copied!' : '✓ คัดลอกลิงก์แล้ว!';
    const prevHtml = btn.innerHTML;

    function showFeedback() {
      btn.textContent = doneText;
      setTimeout(function () {
        btn.innerHTML = prevHtml;
      }, 1800);
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(SITE_URL).then(showFeedback).catch(showFeedback);
    } else {
      const ta = document.createElement('textarea');
      ta.value = SITE_URL;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch (e) {}
      document.body.removeChild(ta);
      showFeedback();
    }
  }

  function initQrModal() {
    // Bind any inline copy buttons (e.g. index.html)
    document.querySelectorAll('[data-copy-site-url]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        copySiteUrl(btn);
      });
    });

    // Create global QR modal for classroom scanning from any page
    const backdrop = document.createElement('div');
    backdrop.id = 'qrModalBackdrop';
    backdrop.className = 'qr-modal-backdrop no-print';
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');
    document.body.appendChild(backdrop);

    function renderModal() {
      const en = getLang() === 'en';
      backdrop.innerHTML =
        '<div class="qr-modal">' +
          '<button type="button" class="qr-modal-close" id="qrModalClose" aria-label="Close">✕</button>' +
          '<h3 style="margin-bottom:0.25rem;">' + (en ? 'Scan to Open Website' : 'สแกน QR Code เข้าสู่เว็บไซต์') + '</h3>' +
          '<p style="font-size:0.86rem;color:var(--text-muted);margin-bottom:0.25rem;">' +
            (en ? 'Chemistry Vol. 4 (IPST Grade 11)' : 'สื่อการเรียนรู้รายวิชา เคมี เล่ม 4 (ม.5 สสวท.)') +
          '</p>' +
          '<div class="qr-frame">' +
            '<img src="images/qr-website.png" alt="QR Code for ' + SITE_URL + '">' +
          '</div>' +
          '<div class="qr-url-box" style="margin:0 0 0.9rem;font-size:0.8rem;">' + SITE_URL + '</div>' +
          '<div class="btn-group" style="justify-content:center;">' +
            '<button type="button" class="btn btn-primary" id="modalCopyUrlBtn">' + (en ? '📋 Copy Link' : '📋 คัดลอกลิงก์') + '</button>' +
            '<a class="btn btn-outline" href="images/qr-website.png" download="chemistry-vol4-qr.png">' + (en ? '⬇️ Download' : '⬇️ ดาวน์โหลด') + '</a>' +
          '</div>' +
        '</div>';

      backdrop.querySelector('#qrModalClose').addEventListener('click', function () {
        backdrop.classList.remove('open');
      });
      backdrop.querySelector('#modalCopyUrlBtn').addEventListener('click', function () {
        copySiteUrl(this);
      });
    }

    backdrop.addEventListener('click', function (e) {
      if (e.target === backdrop) backdrop.classList.remove('open');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') backdrop.classList.remove('open');
    });

    langListeners.push(renderModal);
    renderModal();
  }

  // =========================================================================
  // Interactive pH Scale (Bilingual)
  // =========================================================================
  const PH_DATA = [
    { pH: 0, color: '#dc2626', thType: 'กรดแก่จัด', enType: 'Very Strong Acid', thEx: 'กรดแบตเตอรี่ (H₂SO₄ เข้มข้น ~1 M)', enEx: 'Battery acid (~1 M H₂SO₄)' },
    { pH: 1, color: '#ea580c', thType: 'กรดแก่', enType: 'Strong Acid', thEx: 'กรดในกระเพาะอาหาร (HCl)', enEx: 'Stomach acid (HCl)' },
    { pH: 2, color: '#f97316', thType: 'กรด', enType: 'Acidic', thEx: 'น้ำมะนาว, น้ำส้มสายชู', enEx: 'Lemon juice, vinegar' },
    { pH: 3, color: '#f59e0b', thType: 'กรด', enType: 'Acidic', thEx: 'น้ำส้มคั้น, น้ำอัดลม', enEx: 'Orange juice, soda' },
    { pH: 4, color: '#eab308', thType: 'กรดอ่อน', enType: 'Weak Acid', thEx: 'น้ำมะเขือเทศ, ฝนกรด', enEx: 'Tomato juice, acid rain' },
    { pH: 5, color: '#a3e635', thType: 'กรดอ่อน', enType: 'Weak Acid', thEx: 'กาแฟดำ, น้ำฝนปกติ (~5.6)', enEx: 'Black coffee, normal rain (~5.6)' },
    { pH: 6, color: '#4ade80', thType: 'กรดอ่อนมาก', enType: 'Slightly Acidic', thEx: 'นมสด, น้ำลาย', enEx: 'Fresh milk, saliva' },
    { pH: 7, color: '#16a34a', thType: 'เป็นกลาง', enType: 'Neutral', thEx: 'น้ำบริสุทธิ์ที่ 25 °C (pH = pOH = 7)', enEx: 'Pure water at 25 °C (pH = pOH = 7)' },
    { pH: 8, color: '#14b8a6', thType: 'เบสอ่อนมาก', enType: 'Slightly Basic', thEx: 'น้ำทะเล, เลือดมนุษย์ (~7.4)', enEx: 'Seawater, human blood (~7.4)' },
    { pH: 9, color: '#06b6d4', thType: 'เบสอ่อน', enType: 'Weak Base', thEx: 'เบกกิ้งโซดา (NaHCO₃)', enEx: 'Baking soda (NaHCO₃)' },
    { pH: 10, color: '#0ea5e9', thType: 'เบสอ่อน', enType: 'Weak Base', thEx: 'ยาลดกรด (Milk of Magnesia)', enEx: 'Antacid (Milk of Magnesia)' },
    { pH: 11, color: '#2563eb', thType: 'เบส', enType: 'Basic', thEx: 'สารละลายแอมโมเนีย (NH₃)', enEx: 'Ammonia solution (NH₃)' },
    { pH: 12, color: '#4f46e5', thType: 'เบสแก่', enType: 'Strong Base', thEx: 'น้ำสบู่, น้ำยาฟอกขาว', enEx: 'Soapy water, bleach' },
    { pH: 13, color: '#7c3aed', thType: 'เบสแก่', enType: 'Strong Base', thEx: 'น้ำยาทำความสะอาดเตาอบ', enEx: 'Oven cleaner' },
    { pH: 14, color: '#6b21a8', thType: 'เบสแก่จัด', enType: 'Very Strong Base', thEx: 'สารละลายโซดาไฟ (NaOH 1 M)', enEx: 'Drain cleaner / 1 M NaOH' }
  ];

  function initPhScale() {
    const slider = document.getElementById('phSlider');
    if (!slider) return;

    function render() {
      const idx = Math.max(0, Math.min(14, parseInt(slider.value, 10)));
      const item = PH_DATA[idx];
      const en = getLang() === 'en';
      const circle = document.getElementById('phCircle');
      const title = document.getElementById('phType');
      const example = document.getElementById('phExample');
      const ions = document.getElementById('phIons');

      if (circle) {
        circle.style.backgroundColor = item.color;
        circle.textContent = 'pH ' + item.pH;
      }
      if (title) {
        title.textContent = (en ? item.enType : item.thType) + ' (pOH = ' + (14 - item.pH) + ')';
      }
      if (example) {
        example.textContent = (en ? 'Examples: ' : 'ตัวอย่างสาร: ') + (en ? item.enEx : item.thEx);
      }
      if (ions) {
        ions.innerHTML =
          '[H<sub>3</sub>O<sup>+</sup>] = 10<sup>-' + item.pH + '</sup> M &nbsp;|&nbsp; ' +
          '[OH<sup>-</sup>] = 10<sup>-' + (14 - item.pH) + '</sup> M';
      }
    }

    slider.addEventListener('input', render);
    langListeners.push(render);
    render();
  }

  // =========================================================================
  // Strong Acid / Base pH Calculator (Bilingual)
  // =========================================================================
  const CHEM_KIND_OPTIONS = [
    { value: 'hcl', th: 'HCl / HNO₃ (กรดแก่โมโนโปรติก)', en: 'HCl / HNO₃ (Strong Monoprotic Acid)' },
    { value: 'h2so4', th: 'H₂SO₄ (กรดแก่ไดโปรติก 2H⁺)', en: 'H₂SO₄ (Strong Diprotic Acid, 2H⁺)' },
    { value: 'naoh', th: 'NaOH / KOH (เบสแก่ 1OH⁻)', en: 'NaOH / KOH (Strong Base, 1OH⁻)' },
    { value: 'baoh2', th: 'Ba(OH)₂ / Ca(OH)₂ (เบสแก่ 2OH⁻)', en: 'Ba(OH)₂ / Ca(OH)₂ (Strong Base, 2OH⁻)' }
  ];

  function initPhCalculator() {
    const btn = document.getElementById('calcPhBtn');
    const select = document.getElementById('chemKind');
    if (!btn || !select) return;

    function updateSelectLabels() {
      const prev = select.value || 'hcl';
      const en = getLang() === 'en';
      select.innerHTML = '';
      CHEM_KIND_OPTIONS.forEach(function (opt) {
        const el = document.createElement('option');
        el.value = opt.value;
        el.textContent = en ? opt.en : opt.th;
        select.appendChild(el);
      });
      select.value = prev;
    }

    function calculate() {
      const en = getLang() === 'en';
      const kind = select.value;
      const conc = parseFloat(document.getElementById('chemConc').value);
      const out = document.getElementById('phCalcResult');

      if (isNaN(conc) || conc <= 0) {
        out.innerHTML = en
          ? 'Please enter a concentration greater than 0 (mol/L).'
          : 'กรุณากรอกความเข้มข้นที่มากกว่า 0 (mol/L)';
        return;
      }

      let h3o, oh, pH, pOH, steps;
      if (kind === 'hcl' || kind === 'h2so4') {
        const factor = kind === 'h2so4' ? 2 : 1;
        h3o = conc * factor;
        pH = -Math.log10(h3o);
        pOH = 14 - pH;
        oh = Math.pow(10, -pOH);
        steps = en
          ? '1) Complete ionization: [H<sub>3</sub>O<sup>+</sup>] = ' + (factor === 2 ? '2 × ' : '') + conc + ' = <strong>' + h3o.toExponential(2) + ' M</strong><br>' +
            '2) pH = -log[H<sub>3</sub>O<sup>+</sup>] = <strong>' + pH.toFixed(2) + '</strong><br>' +
            '3) pOH = 14 - pH = <strong>' + pOH.toFixed(2) + '</strong> &nbsp;( [OH<sup>-</sup>] ≈ ' + oh.toExponential(2) + ' M )'
          : '1) แตกตัวสมบูรณ์: [H<sub>3</sub>O<sup>+</sup>] = ' + (factor === 2 ? '2 × ' : '') + conc + ' = <strong>' + h3o.toExponential(2) + ' M</strong><br>' +
            '2) pH = -log[H<sub>3</sub>O<sup>+</sup>] = <strong>' + pH.toFixed(2) + '</strong><br>' +
            '3) pOH = 14 - pH = <strong>' + pOH.toFixed(2) + '</strong> &nbsp;( [OH<sup>-</sup>] ≈ ' + oh.toExponential(2) + ' M )';
      } else {
        const factor = kind === 'baoh2' ? 2 : 1;
        oh = conc * factor;
        pOH = -Math.log10(oh);
        pH = 14 - pOH;
        h3o = Math.pow(10, -pH);
        steps = en
          ? '1) Complete ionization: [OH<sup>-</sup>] = ' + (factor === 2 ? '2 × ' : '') + conc + ' = <strong>' + oh.toExponential(2) + ' M</strong><br>' +
            '2) pOH = -log[OH<sup>-</sup>] = <strong>' + pOH.toFixed(2) + '</strong><br>' +
            '3) pH = 14 - pOH = <strong>' + pH.toFixed(2) + '</strong> &nbsp;( [H<sub>3</sub>O<sup>+</sup>] ≈ ' + h3o.toExponential(2) + ' M )'
          : '1) แตกตัวสมบูรณ์: [OH<sup>-</sup>] = ' + (factor === 2 ? '2 × ' : '') + conc + ' = <strong>' + oh.toExponential(2) + ' M</strong><br>' +
            '2) pOH = -log[OH<sup>-</sup>] = <strong>' + pOH.toFixed(2) + '</strong><br>' +
            '3) pH = 14 - pOH = <strong>' + pH.toFixed(2) + '</strong> &nbsp;( [H<sub>3</sub>O<sup>+</sup>] ≈ ' + h3o.toExponential(2) + ' M )';
      }

      const nature = pH < 6.99
        ? (en ? 'Acidic solution' : 'สารละลายมีสมบัติเป็นกรด')
        : pH > 7.01
          ? (en ? 'Basic solution' : 'สารละลายมีสมบัติเป็นเบส')
          : (en ? 'Neutral solution' : 'สารละลายเป็นกลาง');

      out.innerHTML =
        '<div><strong>' + (en ? 'Result:' : 'ผลการคำนวณ:') + '</strong> ' + nature + '</div>' +
        '<div style="margin-top:0.5rem">' + steps + '</div>';
    }

    btn.addEventListener('click', calculate);
    langListeners.push(function () {
      updateSelectLabels();
      calculate();
    });
    updateSelectLabels();
    calculate();
  }

  // =========================================================================
  // E°cell Calculator (Bilingual)
  // =========================================================================
  const HALF_CELLS = [
    { id: 'Ag', label: 'Ag⁺(aq) + e⁻ → Ag(s)', metal: 'Ag', ion: 'Ag⁺', e0: 0.80 },
    { id: 'Cu', label: 'Cu²⁺(aq) + 2e⁻ → Cu(s)', metal: 'Cu', ion: 'Cu²⁺', e0: 0.34 },
    { id: 'H2', label: '2H⁺(aq) + 2e⁻ → H₂(g)', metal: 'Pt|H₂', ion: 'H⁺', e0: 0.00 },
    { id: 'Pb', label: 'Pb²⁺(aq) + 2e⁻ → Pb(s)', metal: 'Pb', ion: 'Pb²⁺', e0: -0.13 },
    { id: 'Ni', label: 'Ni²⁺(aq) + 2e⁻ → Ni(s)', metal: 'Ni', ion: 'Ni²⁺', e0: -0.25 },
    { id: 'Fe', label: 'Fe²⁺(aq) + 2e⁻ → Fe(s)', metal: 'Fe', ion: 'Fe²⁺', e0: -0.44 },
    { id: 'Zn', label: 'Zn²⁺(aq) + 2e⁻ → Zn(s)', metal: 'Zn', ion: 'Zn²⁺', e0: -0.76 },
    { id: 'Al', label: 'Al³⁺(aq) + 3e⁻ → Al(s)', metal: 'Al', ion: 'Al³⁺', e0: -1.66 },
    { id: 'Mg', label: 'Mg²⁺(aq) + 2e⁻ → Mg(s)', metal: 'Mg', ion: 'Mg²⁺', e0: -2.37 }
  ];

  function initEcellCalculator() {
    const selA = document.getElementById('halfCellA');
    const selB = document.getElementById('halfCellB');
    const out = document.getElementById('ecellResult');
    if (!selA || !selB || !out) return;

    HALF_CELLS.forEach(function (hc, i) {
      const opt1 = document.createElement('option');
      opt1.value = i;
      opt1.textContent = hc.label + '  (E° = ' + (hc.e0 >= 0 ? '+' : '') + hc.e0.toFixed(2) + ' V)';
      selA.appendChild(opt1);

      const opt2 = document.createElement('option');
      opt2.value = i;
      opt2.textContent = hc.label + '  (E° = ' + (hc.e0 >= 0 ? '+' : '') + hc.e0.toFixed(2) + ' V)';
      selB.appendChild(opt2);
    });

    selA.value = '6'; // Zn
    selB.value = '1'; // Cu

    function compute() {
      const en = getLang() === 'en';
      const a = HALF_CELLS[parseInt(selA.value, 10)];
      const b = HALF_CELLS[parseInt(selB.value, 10)];

      if (a.id === b.id) {
        out.innerHTML = en
          ? 'Select two different half-cells to build a galvanic cell (identical half-cells give E°<sub>cell</sub> = 0.00 V).'
          : 'เลือกครึ่งเซลล์ที่แตกต่างกัน 2 ชนิดเพื่อสร้างเซลล์กัลวานิก (หากเหมือนกัน E°<sub>cell</sub> = 0.00 V)';
        return;
      }

      const cathode = a.e0 > b.e0 ? a : b;
      const anode = a.e0 > b.e0 ? b : a;
      const eCell = cathode.e0 - anode.e0;

      if (en) {
        out.innerHTML =
          '<div><strong>Standard Cell Potential (E°<sub>cell</sub>):</strong> ' +
          '<span style="font-size:1.2rem;font-weight:700;color:var(--primary-dark)">+' + eCell.toFixed(2) + ' V</span></div>' +
          '<div style="margin-top:0.5rem">' +
          '• <strong>Formula:</strong> E°<sub>cell</sub> = E°<sub>cathode</sub> - E°<sub>anode</sub> = (' +
          (cathode.e0 >= 0 ? '+' : '') + cathode.e0.toFixed(2) + ') - (' +
          (anode.e0 >= 0 ? '+' : '') + anode.e0.toFixed(2) + ') = +' + eCell.toFixed(2) + ' V<br>' +
          '• <strong>Anode (Oxidation / loses e⁻):</strong> ' + anode.metal + ' (lower E°)<br>' +
          '• <strong>Cathode (Reduction / gains e⁻):</strong> ' + cathode.metal + ' (higher E°)<br>' +
          '• <strong>Electron Flow:</strong> ' + anode.metal + ' → ' + cathode.metal + '<br>' +
          '• <strong>Cell Notation:</strong> ' + anode.metal + '(s) | ' + anode.ion + '(aq) || ' + cathode.ion + '(aq) | ' + cathode.metal + '(s)' +
          '</div>';
      } else {
        out.innerHTML =
          '<div><strong>ศักย์ไฟฟ้ามาตรฐานของเซลล์ (E°<sub>cell</sub>):</strong> ' +
          '<span style="font-size:1.2rem;font-weight:700;color:var(--primary-dark)">+' + eCell.toFixed(2) + ' V</span></div>' +
          '<div style="margin-top:0.5rem">' +
          '• <strong>สูตร:</strong> E°<sub>cell</sub> = E°<sub>cathode</sub> - E°<sub>anode</sub> = (' +
          (cathode.e0 >= 0 ? '+' : '') + cathode.e0.toFixed(2) + ') - (' +
          (anode.e0 >= 0 ? '+' : '') + anode.e0.toFixed(2) + ') = +' + eCell.toFixed(2) + ' V<br>' +
          '• <strong>ขั้วแอโนด (ออกซิเดชัน / จ่าย e⁻):</strong> ' + anode.metal + ' (E° ต่ำกว่า)<br>' +
          '• <strong>ขั้วแคโทด (รีดักชัน / รับ e⁻):</strong> ' + cathode.metal + ' (E° สูงกว่า)<br>' +
          '• <strong>ทิศทางการไหลของอิเล็กตรอน:</strong> จาก ' + anode.metal + ' → ' + cathode.metal + '<br>' +
          '• <strong>แผนภาพเซลล์:</strong> ' + anode.metal + '(s) | ' + anode.ion + '(aq) || ' + cathode.ion + '(aq) | ' + cathode.metal + '(s)' +
          '</div>';
      }
    }

    selA.addEventListener('change', compute);
    selB.addEventListener('change', compute);
    langListeners.push(compute);
    compute();
  }

  // =========================================================================
  // Lesson Plan Filter (lesson-plan.html)
  // =========================================================================
  function initPlanFilter() {
    const pills = document.querySelectorAll('[data-plan-filter]');
    const blocks = document.querySelectorAll('[data-plan-id]');
    if (!pills.length || !blocks.length) return;

    pills.forEach(function (pill) {
      pill.addEventListener('click', function () {
        pills.forEach(function (p) { p.classList.remove('active'); });
        pill.classList.add('active');
        const filter = pill.getAttribute('data-plan-filter');
        blocks.forEach(function (b) {
          const id = b.getAttribute('data-plan-id');
          b.style.display = (filter === 'all' || id === filter) ? '' : 'none';
        });
      });
    });
  }

  // =========================================================================
  // Formula Filter (tools.html)
  // =========================================================================
  function initFormulaFilter() {
    const pills = document.querySelectorAll('[data-formula-filter]');
    const cards = document.querySelectorAll('[data-formula-cat]');
    if (!pills.length || !cards.length) return;

    pills.forEach(function (pill) {
      pill.addEventListener('click', function () {
        pills.forEach(function (p) { p.classList.remove('active'); });
        pill.classList.add('active');
        const filter = pill.getAttribute('data-formula-filter');
        cards.forEach(function (c) {
          const cat = c.getAttribute('data-formula-cat');
          c.style.display = (filter === 'all' || cat === filter) ? '' : 'none';
        });
      });
    });
  }

  // =========================================================================
  // Interactive Quiz (Bilingual 16 Questions)
  // =========================================================================
  const QUIZ_QUESTIONS = [
    {
      ch: 'ch10',
      q: {
        th: '1. ตามทฤษฎีกรด-เบสของเบรินสเตด-ลาวรี (Brønsted-Lowry) “กรด” หมายถึงสารใด?',
        en: '1. According to the Brønsted-Lowry theory, what is an "acid"?'
      },
      options: {
        th: ['สารที่ละลายน้ำแล้วแตกตัวให้ H⁺ เท่านั้น', 'สารที่ให้โปรตอน (H⁺) แก่สารอื่น', 'สารที่รับโปรตอน (H⁺) จากสารอื่น', 'สารที่ให้คู่อิเล็กตรอนอิสระแก่สารอื่น'],
        en: ['A substance that only ionizes in water to give H⁺', 'A proton (H⁺) donor', 'A proton (H⁺) acceptor', 'An electron pair donor']
      },
      ans: 1,
      explain: {
        th: 'เบรินสเตด-ลาวรีนิยามว่า กรดคือผู้ให้โปรตอน (H⁺) และเบสคือผู้รับโปรตอน (H⁺) ซึ่งครอบคลุมปฏิกิริยาที่ไม่ได้เกิดในน้ำด้วย',
        en: 'Brønsted-Lowry defines an acid as a proton (H⁺) donor and a base as a proton acceptor, applicable beyond aqueous solutions.'
      }
    },
    {
      ch: 'ch10',
      q: {
        th: '2. คู่เบส (Conjugate base) ของกรด H₂PO₄⁻ คือสารใด?',
        en: '2. What is the conjugate base of H₂PO₄⁻?'
      },
      options: {
        th: ['H₃PO₄', 'HPO₄²⁻', 'PO₄³⁻', 'H₃O⁺'],
        en: ['H₃PO₄', 'HPO₄²⁻', 'PO₄³⁻', 'H₃O⁺']
      },
      ans: 1,
      explain: {
        th: 'คู่เบสเกิดจากการที่กรดเสียโปรตอน (H⁺) ไป 1 ตัว ดังนั้น H₂PO₄⁻ เมื่อเสีย H⁺ จะกลายเป็น HPO₄²⁻',
        en: 'A conjugate base forms when an acid loses one proton (H⁺). Removing H⁺ from H₂PO₄⁻ gives HPO₄²⁻.'
      }
    },
    {
      ch: 'ch10',
      q: {
        th: '3. สารละลาย HCl เข้มข้น 0.001 mol/L ที่อุณหภูมิ 25 °C มีค่า pH เท่าใด?',
        en: '3. What is the pH of a 0.001 mol/L HCl solution at 25 °C?'
      },
      options: {
        th: ['1', '2', '3', '11'],
        en: ['1', '2', '3', '11']
      },
      ans: 2,
      explain: {
        th: 'HCl เป็นกรดแก่แตกตัว 100% จึงได้ [H₃O⁺] = 10⁻³ M ดังนั้น pH = -log(10⁻³) = 3',
        en: 'HCl is a strong acid that ionizes completely, so [H₃O⁺] = 10⁻³ M and pH = -log(10⁻³) = 3.'
      }
    },
    {
      ch: 'ch10',
      q: {
        th: '4. สารละลาย NaOH เข้มข้น 0.01 mol/L ที่ 25 °C มีค่า pH เท่าใด?',
        en: '4. What is the pH of a 0.01 mol/L NaOH solution at 25 °C?'
      },
      options: {
        th: ['2', '10', '12', '13'],
        en: ['2', '10', '12', '13']
      },
      ans: 2,
      explain: {
        th: 'NaOH เป็นเบสแก่ [OH⁻] = 10⁻² M ดังนั้น pOH = 2 และ pH = 14 - 2 = 12',
        en: 'NaOH is a strong base with [OH⁻] = 10⁻² M, so pOH = 2 and pH = 14 - 2 = 12.'
      }
    },
    {
      ch: 'ch10',
      q: {
        th: '5. เกลือข้อใดเมื่อละลายน้ำแล้วให้สารละลายที่มีสมบัติเป็น “กรด”?',
        en: '5. Which salt produces an acidic aqueous solution when dissolved in water?'
      },
      options: {
        th: ['NaCl', 'CH₃COONa', 'NH₄Cl', 'KNO₃'],
        en: ['NaCl', 'CH₃COONa', 'NH₄Cl', 'KNO₃']
      },
      ans: 2,
      explain: {
        th: 'NH₄Cl เกิดจากกรดแก่ (HCl) กับเบสอ่อน (NH₃) เมื่อละลายน้ำ NH₄⁺ จะเกิดไฮโดรลิซิสให้ H₃O⁺ สารละลายจึงเป็นกรด',
        en: 'NH₄Cl comes from a strong acid (HCl) and a weak base (NH₃). NH₄⁺ hydrolyzes to produce H₃O⁺, making the solution acidic.'
      }
    },
    {
      ch: 'ch10',
      q: {
        th: '6. การไทเทรตระหว่างกรดอ่อน (CH₃COOH) กับเบสแก่ (NaOH) จุดสมมูลจะมีค่า pH เป็นอย่างไร?',
        en: '6. In the titration of a weak acid (CH₃COOH) with a strong base (NaOH), what is the pH at the equivalence point?'
      },
      options: {
        th: ['pH < 7', 'pH = 7', 'pH > 7', 'pH = 0'],
        en: ['pH < 7', 'pH = 7', 'pH > 7', 'pH = 0']
      },
      ans: 2,
      explain: {
        th: 'ที่จุดสมมูลจะได้เกลือ CH₃COONa ซึ่ง CH₃COO⁻ เกิดไฮโดรลิซิสให้ OH⁻ ดังนั้นสารละลายที่จุดสมมูลมีสมบัติเป็นเบส (pH > 7)',
        en: 'At the equivalence point, CH₃COONa is formed. CH₃COO⁻ hydrolyzes to produce OH⁻, so the pH is greater than 7.'
      }
    },
    {
      ch: 'ch10',
      q: {
        th: '7. คู่สารใดต่อไปนี้สามารถทำหน้าที่เป็น “สารละลายบัฟเฟอร์” ได้?',
        en: '7. Which pair of substances can form a buffer solution?'
      },
      options: {
        th: ['HCl และ NaCl', 'CH₃COOH และ CH₃COONa', 'NaOH และ NaCl', 'HNO₃ และ KNO₃'],
        en: ['HCl and NaCl', 'CH₃COOH and CH₃COONa', 'NaOH and NaCl', 'HNO₃ and KNO₃']
      },
      ans: 1,
      explain: {
        th: 'สารละลายบัฟเฟอร์ประกอบด้วยกรดอ่อนกับเกลือของกรดอ่อน (คู่เบส) หรือเบสอ่อนกับเกลือของเบสอ่อน เช่น CH₃COOH / CH₃COONa',
        en: 'A buffer consists of a weak acid and its conjugate base salt (or a weak base and its conjugate acid salt), such as CH₃COOH / CH₃COONa.'
      }
    },
    {
      ch: 'ch10',
      q: {
        th: '8. กำหนดค่า Ka ของกรดอ่อน HA = 1.0 × 10⁻⁵ และ HB = 1.0 × 10⁻⁸ ข้อใดสรุปถูกต้อง?',
        en: '8. Given Ka(HA) = 1.0 × 10⁻⁵ and Ka(HB) = 1.0 × 10⁻⁸, which statement is correct?'
      },
      options: {
        th: ['HA แตกตัวได้ดีกว่าและเป็นกรดแรงกว่า HB', 'HB แตกตัวได้ดีกว่าและเป็นกรดแรงกว่า HA', 'HA และ HB แตกตัวได้เท่ากัน', 'ค่า Ka ไม่เกี่ยวข้องกับความแรงของกรด'],
        en: ['HA ionizes more and is a stronger acid than HB', 'HB ionizes more and is a stronger acid than HA', 'HA and HB ionize equally', 'Ka is unrelated to acid strength']
      },
      ans: 0,
      explain: {
        th: 'ค่า Ka ยิ่งมาก แสดงว่ากรดแตกตัวให้ H₃O⁺ ได้มาก จึงมีความแรงของกรดมากกว่า (10⁻⁵ > 10⁻⁸)',
        en: 'A larger Ka means greater ionization into H₃O⁺, so HA is the stronger acid (10⁻⁵ > 10⁻⁸).'
      }
    },
    {
      ch: 'ch11',
      q: {
        th: '9. เลขออกซิเดชันของโครเมียม (Cr) ในไอออน Cr₂O₇²⁻ มีค่าเท่าใด?',
        en: '9. What is the oxidation number of chromium (Cr) in Cr₂O₇²⁻?'
      },
      options: {
        th: ['+3', '+5', '+6', '+7'],
        en: ['+3', '+5', '+6', '+7']
      },
      ans: 2,
      explain: {
        th: 'ให้เลขออกซิเดชันของ Cr = x จะได้ 2x + 7(-2) = -2 → 2x = +12 → x = +6',
        en: 'Let Cr = x: 2x + 7(-2) = -2 → 2x = +12 → x = +6.'
      }
    },
    {
      ch: 'ch11',
      q: {
        th: '10. ในปฏิกิริยา Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s) สารใดทำหน้าที่เป็น “ตัวรีดิวซ์”?',
        en: '10. In Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s), which species is the reducing agent?'
      },
      options: {
        th: ['Zn(s)', 'Cu²⁺(aq)', 'Zn²⁺(aq)', 'Cu(s)'],
        en: ['Zn(s)', 'Cu²⁺(aq)', 'Zn²⁺(aq)', 'Cu(s)']
      },
      ans: 0,
      explain: {
        th: 'Zn(s) มีเลขออกซิเดชันเพิ่มจาก 0 เป็น +2 (ให้อิเล็กตรอน / เกิดออกซิเดชัน) จึงทำหน้าที่เป็นตัวรีดิวซ์',
        en: 'Zn(s) is oxidized from 0 to +2 (loses electrons), so it acts as the reducing agent.'
      }
    },
    {
      ch: 'ch11',
      q: {
        th: '11. ในเซลล์กัลวานิก (Galvanic Cell) อิเล็กตรอนจะไหลผ่านลวดตัวนำภายนอกในทิศทางใด?',
        en: '11. In a galvanic cell, in which direction do electrons flow through the external wire?'
      },
      options: {
        th: ['จากขั้วแคโทดไปยังขั้วแอโนด', 'จากขั้วแอโนดไปยังขั้วแคโทด', 'จากสะพานเกลือไปยังขั้วแอโนด', 'ไม่มีการไหลของอิเล็กตรอน'],
        en: ['From cathode to anode', 'From anode to cathode', 'From salt bridge to anode', 'No electron flow occurs']
      },
      ans: 1,
      explain: {
        th: 'ขั้วแอโนดเกิดปฏิกิริยาออกซิเดชัน (จ่าย e⁻) อิเล็กตรอนจึงไหลจากแอโนดผ่านลวดตัวนำไปยังแคโทดซึ่งเกิดรีดักชัน (รับ e⁻)',
        en: 'Oxidation (electron loss) happens at the anode, so electrons flow from the anode to the cathode.'
      }
    },
    {
      ch: 'ch11',
      q: {
        th: '12. กำหนด E°(Cu²⁺/Cu) = +0.34 V และ E°(Zn²⁺/Zn) = -0.76 V ค่า E°cell ของเซลล์ Zn|Zn²⁺||Cu²⁺|Cu เท่ากับกี่โวลต์?',
        en: '12. Given E°(Cu²⁺/Cu) = +0.34 V and E°(Zn²⁺/Zn) = -0.76 V, what is E°cell for Zn|Zn²⁺||Cu²⁺|Cu?'
      },
      options: {
        th: ['+0.42 V', '-0.42 V', '+1.10 V', '-1.10 V'],
        en: ['+0.42 V', '-0.42 V', '+1.10 V', '-1.10 V']
      },
      ans: 2,
      explain: {
        th: 'E°cell = E°cathode - E°anode = (+0.34) - (-0.76) = +1.10 V (ค่าเป็นบวก แสดงว่าปฏิกิริยาเกิดเองได้)',
        en: 'E°cell = E°cathode - E°anode = (+0.34) - (-0.76) = +1.10 V (positive value indicates a spontaneous reaction).'
      }
    },
    {
      ch: 'ch11',
      q: {
        th: '13. หน้าที่หลักของ “สะพานเกลือ” (Salt Bridge) ในเซลล์กัลวานิกคือข้อใด?',
        en: '13. What is the main function of a salt bridge in a galvanic cell?'
      },
      options: {
        th: ['เป็นแหล่งจ่ายกระแสไฟฟ้าเสริม', 'ป้องกันไม่ให้ขั้วไฟฟ้าละลาย', 'รักษาดุลประจุไฟฟ้าในครึ่งเซลล์ทั้งสองและทำให้วงจรครบสมบูรณ์', 'เร่งปฏิกิริยาเคมีให้เร็วขึ้นเหมือนตัวเร่งปฏิกิริยา'],
        en: ['Supply extra electric current', 'Prevent the electrodes from dissolving', 'Maintain electrical neutrality in both half-cells and complete the circuit', 'Act as a catalyst to speed up the reaction']
      },
      ans: 2,
      explain: {
        th: 'สะพานเกลือยอมให้ไอออนเคลื่อนที่ผ่านเพื่อรักษาสมดุลประจุบวกและลบในครึ่งเซลล์ทั้งสอง ทำให้กระแสไฟฟ้าไหลได้อย่างต่อเนื่อง',
        en: 'The salt bridge allows ions to migrate between half-cells, maintaining charge balance and completing the electrical circuit.'
      }
    },
    {
      ch: 'ch11',
      q: {
        th: '14. ข้อใดคือความแตกต่างที่ถูกต้องระหว่างเซลล์กัลวานิกกับเซลล์อิเล็กโทรลิติก?',
        en: '14. Which statement correctly distinguishes a galvanic cell from an electrolytic cell?'
      },
      options: {
        th: ['เซลล์กัลวานิกเปลี่ยนพลังงานไฟฟ้าเป็นเคมี', 'เซลล์อิเล็กโทรลิติกเกิดปฏิกิริยาได้เองโดยไม่ต้องใช้แหล่งจ่ายไฟ', 'เซลล์อิเล็กโทรลิติกใช้พลังงานไฟฟ้าทำให้เกิดปฏิกิริยาเคมีที่ไม่เกิดเองได้', 'ในเซลล์อิเล็กโทรลิติก ปฏิกิริยาออกซิเดชันเกิดที่ขั้วแคโทด'],
        en: ['Galvanic cells convert electrical energy into chemical energy', 'Electrolytic cells run spontaneously without a power source', 'Electrolytic cells use electrical energy to drive non-spontaneous chemical reactions', 'In electrolytic cells, oxidation occurs at the cathode']
      },
      ans: 2,
      explain: {
        th: 'เซลล์อิเล็กโทรลิติกเปลี่ยนพลังงานไฟฟ้าเป็นพลังงานเคมีเพื่อขับเคลื่อนปฏิกิริยาที่ไม่เกิดเองได้ โดยออกซิเดชันยังคงเกิดที่แอโนดเสมอ',
        en: 'Electrolytic cells use external electrical energy to drive non-spontaneous reactions; oxidation still occurs at the anode.'
      }
    },
    {
      ch: 'ch11',
      q: {
        th: '15. ในการชุบช้อนเหล็กด้วยโลหะเงิน (Ag) โดยวิธีอิเล็กโทรลิซิส ควรต่อช้อนเหล็กไว้ที่ขั้วใด?',
        en: '15. When electroplating an iron spoon with silver (Ag), which electrode should the spoon be connected to?'
      },
      options: {
        th: ['ขั้วแอโนด (ขั้วบวก)', 'ขั้วแคโทด (ขั้วลบ)', 'ต่อขั้วใดก็ได้ผลเหมือนกัน', 'ไม่ต้องต่อกับแหล่งกำเนิดไฟฟ้า'],
        en: ['Anode (positive terminal)', 'Cathode (negative terminal)', 'Either electrode works the same', 'No power source is needed']
      },
      ans: 1,
      explain: {
        th: 'ชิ้นงานที่ต้องการชุบต้องต่อที่ขั้วแคโทด (ขั้วลบ) เพื่อให้ Ag⁺ ในสารละลายมารับอิเล็กตรอน (รีดักชัน) แล้วเคลือบติดบนผิวช้อน',
        en: 'The object to be plated must be the cathode (−) so Ag⁺ ions gain electrons (reduction) and deposit onto the spoon.'
      }
    },
    {
      ch: 'ch11',
      q: {
        th: '16. วิธีป้องกันการผุกร่อนของท่อเหล็กใต้ดินโดยผูกติดกับแท่งโลหะแมกนีเซียม (Mg) อาศัยหลักการใด?',
        en: '16. Protecting an underground iron pipe by attaching a magnesium (Mg) block relies on which principle?'
      },
      options: {
        th: ['Mg มีค่า E° สูงกว่า Fe จึงรับอิเล็กตรอนแทน', 'Mg มีค่า E° ต่ำกว่า Fe จึงเสียอิเล็กตรอนผุกร่อนแทนเหล็ก (Cathodic Protection)', 'Mg เคลือบผิวเหล็กไม่ให้สัมผัสน้ำโดยตรง', 'Mg ทำให้ดินรอบท่อมีสมบัติเป็นกรดมากขึ้น'],
        en: ['Mg has a higher E° than Fe and gains electrons instead', 'Mg has a lower E° than Fe and corrodes sacrificially to protect iron (Cathodic Protection)', 'Mg physically coats the entire pipe surface', 'Mg makes the surrounding soil more acidic']
      },
      ans: 1,
      explain: {
        th: 'Mg มีค่า E° (-2.37 V) ต่ำกว่า Fe (-0.44 V) จึงทำหน้าที่เป็นแอโนดเสียสละ (Sacrificial Anode) จ่ายอิเล็กตรอนแทนเหล็ก ทำให้เหล็กไม่เป็นสนิม',
        en: 'Mg has a lower E° (-2.37 V) than Fe (-0.44 V), so it acts as a sacrificial anode, oxidizing instead of the iron pipe.'
      }
    }
  ];

  function initQuiz() {
    const container = document.getElementById('quizContainer');
    if (!container) return;

    // Default to Graded 10-Question Test (5 from Ch.10 + 5 from Ch.11)
    const EXAM10_INDICES = [0, 1, 2, 4, 6, 8, 9, 10, 11, 14];
    let currentFilter = 'exam10';
    let userAnswers = {};

    function getFilteredItems() {
      if (currentFilter === 'exam10') {
        return EXAM10_INDICES.map(function (idx) { return QUIZ_QUESTIONS[idx]; });
      }
      return QUIZ_QUESTIONS.filter(function (item) {
        return currentFilter === 'all' || item.ch === currentFilter;
      });
    }

    function getGradeInfo(score, total, en) {
      const pct = total ? Math.round((score / total) * 100) : 0;
      if (pct >= 90) return { pct: pct, label: en ? '🌟 Excellent (' + pct + '%)' : '🌟 ดีเยี่ยม (' + pct + '%)' };
      if (pct >= 70) return { pct: pct, label: en ? '✅ Good / Pass (' + pct + '%)' : '✅ ดี / ผ่านเกณฑ์ (' + pct + '%)' };
      if (pct >= 50) return { pct: pct, label: en ? '📘 Fair (' + pct + '%)' : '📘 พอใช้ (' + pct + '%)' };
      return { pct: pct, label: en ? '🔄 Needs Review (' + pct + '%)' : '🔄 ควรทบทวน (' + pct + '%)' };
    }

    function getStats(items) {
      let score = 0;
      let answered = 0;
      items.forEach(function (item) {
        const key = item.q.th;
        if (userAnswers[key] !== undefined) {
          answered++;
          if (userAnswers[key] === item.ans) score++;
        }
      });
      return { score: score, answered: answered, total: items.length };
    }

    function updateBanner(items) {
      const en = getLang() === 'en';
      const st = getStats(items);
      const grade = getGradeInfo(st.score, st.total, en);

      const scoreEl = document.getElementById('quizScore');
      const progEl = document.getElementById('quizProgress');
      const badgeEl = document.getElementById('quizGradeBadge');
      const barEl = document.getElementById('quizProgressBar');

      if (scoreEl) scoreEl.textContent = st.score + ' / ' + st.total;
      if (st.answered > 0) {
        localStorage.setItem('chem4-last-quiz', st.score + ' / ' + st.total + ' (' + grade.pct + '%)');
      }
      if (progEl) {
        progEl.textContent = en
          ? 'Answered ' + st.answered + ' of ' + st.total + ' questions'
          : 'ทำไปแล้ว ' + st.answered + ' จาก ' + st.total + ' ข้อ';
      }
      if (badgeEl) {
        badgeEl.textContent = st.answered > 0 ? grade.label : '0%';
      }
      if (barEl) {
        barEl.style.width = (st.total ? Math.round((st.answered / st.total) * 100) : 0) + '%';
      }
    }

    function renderQuiz() {
      const en = getLang() === 'en';
      const langKey = en ? 'en' : 'th';
      const prefixes = en ? ['A. ', 'B. ', 'C. ', 'D. '] : ['ก. ', 'ข. ', 'ค. ', 'ง. '];
      const items = getFilteredItems();

      container.innerHTML = '';
      updateBanner(items);

      items.forEach(function (item, displayIdx) {
        const key = item.q.th;
        const chosen = userAnswers[key];

        const card = document.createElement('div');
        card.className = 'quiz-item';

        const tag = document.createElement('span');
        tag.className = 'chapter-tag ' + (item.ch === 'ch10' ? 'tag-ch10' : 'tag-ch11');
        tag.textContent = item.ch === 'ch10'
          ? (en ? 'Chapter 10: Acids & Bases' : 'บทที่ 10 กรด-เบส')
          : (en ? 'Chapter 11: Electrochemistry' : 'บทที่ 11 เคมีไฟฟ้า');
        card.appendChild(tag);

        const qEl = document.createElement('div');
        qEl.className = 'quiz-q';
        const cleanQ = item.q[langKey].replace(/^\d+\.\s*/, '');
        qEl.textContent = (displayIdx + 1) + '. ' + cleanQ;
        card.appendChild(qEl);

        const optsWrap = document.createElement('div');
        optsWrap.className = 'quiz-options';

        const explainEl = document.createElement('div');
        explainEl.className = 'quiz-explain' + (chosen !== undefined ? ' show' : '');
        explainEl.innerHTML = '<strong>' + (en ? 'Explanation:' : 'เฉลย:') + '</strong> ' + item.explain[langKey];

        item.options[langKey].forEach(function (optText, idx) {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'quiz-opt';
          btn.textContent = prefixes[idx] + optText;

          if (chosen !== undefined) {
            btn.disabled = true;
            if (idx === item.ans) btn.classList.add('correct');
            else if (idx === chosen) btn.classList.add('wrong');
          }

          btn.addEventListener('click', function () {
            if (userAnswers[key] !== undefined) return;
            userAnswers[key] = idx;
            renderQuiz();
          });

          optsWrap.appendChild(btn);
        });

        card.appendChild(optsWrap);
        card.appendChild(explainEl);
        container.appendChild(card);
      });
    }

    // One-click submit quiz score to localStorage + Google Sheets ID
    const submitScoreBtn = document.getElementById('quizSubmitScoreBtn');
    const submitStatus = document.getElementById('quizSubmitStatus');
    if (submitScoreBtn && submitStatus) {
      submitScoreBtn.addEventListener('click', function () {
        const en = getLang() === 'en';
        const items = getFilteredItems();
        const st = getStats(items);
        const grade = getGradeInfo(st.score, st.total, en);

        const stuNo = (document.getElementById('quizStuNo').value || '').trim();
        const stuName = (document.getElementById('quizStuName').value || '').trim();
        const stuClass = (document.getElementById('quizStuClass').value || '').trim();

        submitStatus.style.display = 'block';
        if (!stuName) {
          submitStatus.innerHTML = en
            ? '⚠️ Please enter your <strong>Full Name</strong> in the Student Info box above before submitting your score.'
            : '⚠️ กรุณากรอก <strong>ชื่อ - นามสกุล</strong> ในช่องข้อมูลผู้ทำแบบทดสอบด้านบนก่อนกดบันทึกคะแนนครับ';
          document.getElementById('quizStuName').focus();
          return;
        }

        const modeLabel = currentFilter === 'exam10'
          ? 'แบบทดสอบเก็บคะแนน 10 ข้อ'
          : currentFilter === 'ch10'
            ? 'แบบทดสอบบทที่ 10 (8 ข้อ)'
            : currentFilter === 'ch11'
              ? 'แบบทดสอบบทที่ 11 (8 ข้อ)'
              : 'แบบทดสอบรวม (16 ข้อ)';

        const record = {
          timestamp: new Date().toLocaleString('th-TH', { hour12: false }),
          studentId: stuNo || '-',
          fullName: stuName,
          classRoom: stuClass || '-',
          topic: modeLabel,
          score: st.score + '/' + st.total + ' (' + grade.pct + '%)',
          note: grade.label,
          synced: false
        };

        let rows = [];
        try { rows = JSON.parse(localStorage.getItem('chem4-student-records') || '[]'); } catch (e) {}
        rows.unshift(record);
        localStorage.setItem('chem4-student-records', JSON.stringify(rows));

        const DEFAULT_SHEET_ID = '1zKacU-BNAERCLZ0anw4mxDDfmjsIPkCBMX7O1EWCaLo';
        const OLD_GS_WEBAPP = 'https://script.google.com/macros/s/AKfycbxBcTZoQeLtAZ2P7RNeYYZqYnBnWYM7IsIraEio-j4A2KK5mcgrNomCiiBW2gS3n2Xd/exec';
        const DEFAULT_GS_WEBAPP = 'https://script.google.com/macros/s/AKfycbziXQEDJ7q_-aEHkLzHezVJDCVhWB0u3PIcattxC1S_veZh2qCJ92K_haRHbReJw68U/exec';
        let gsCfg = {};
        try { gsCfg = JSON.parse(localStorage.getItem('chem4-gs-config') || '{}'); } catch (e) {}
        const targetSheetId = gsCfg.sheetId || DEFAULT_SHEET_ID;
        const targetWebAppUrl = (!gsCfg.webAppUrl || gsCfg.webAppUrl === OLD_GS_WEBAPP) ? DEFAULT_GS_WEBAPP : gsCfg.webAppUrl;

        if (targetWebAppUrl) {
          submitStatus.innerHTML = en ? '⏳ Submitting score to Google Sheets...' : '⏳ กำลังส่งคะแนนไปยัง Google Sheets...';
          fetch(targetWebAppUrl, {
            method: 'POST',
            mode: 'no-cors',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify({
              sheetId: targetSheetId,
              sheetName: gsCfg.sheetName || 'Sheet1',
              timestamp: record.timestamp,
              studentId: record.studentId,
              fullName: record.fullName,
              classRoom: record.classRoom,
              topic: record.topic,
              score: record.score,
              note: record.note
            })
          }).then(function () {
            record.synced = true;
            localStorage.setItem('chem4-student-records', JSON.stringify(rows));
            submitStatus.innerHTML = en
              ? '✅ Score <strong>' + record.score + '</strong> (' + grade.label + ') saved and sent to Google Sheets! <a href="students.html">View Student Table →</a>'
              : '✅ บันทึกคะแนน <strong>' + record.score + '</strong> (' + grade.label + ') และส่งเข้า Google Sheets เรียบร้อยแล้ว! <a href="students.html">ดูตารางคะแนนนักเรียน →</a>';
          }).catch(function () {
            submitStatus.innerHTML = en
              ? '⚠️ Score <strong>' + record.score + '</strong> saved locally. <a href="students.html">Check Google Sheets Settings →</a>'
              : '⚠️ บันทึกคะแนน <strong>' + record.score + '</strong> ในเครื่องแล้ว (ยังไม่สามารถส่งเข้า Google Sheets) <a href="students.html">ตรวจสอบการตั้งค่า →</a>';
          });
        } else {
          submitStatus.innerHTML = en
            ? '✅ Score <strong>' + record.score + '</strong> (' + grade.label + ') saved to Student Records! <a href="students.html">Open Student Records / Google Sheets →</a>'
            : '✅ บันทึกคะแนน <strong>' + record.score + '</strong> (' + grade.label + ') ลงระบบนักเรียนเรียบร้อยแล้ว! <a href="students.html">ดูตารางนักเรียน / ตั้งค่า Google Sheets →</a>';
        }
      });
    }

    const filterBtns = document.querySelectorAll('[data-quiz-filter]');
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterBtns.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        currentFilter = btn.getAttribute('data-quiz-filter');
        renderQuiz();
      });
    });

    const resetBtn = document.getElementById('quizResetBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        userAnswers = {};
        if (submitStatus) submitStatus.style.display = 'none';
        renderQuiz();
      });
    }

    langListeners.push(renderQuiz);
    renderQuiz();
  }

  // =========================================================================
  // Offline Q&A Chatbot (Strictly Website Content Only • All Pages)
  // =========================================================================
  const BOT_KB = [
    {
      keywords: ['ครู', 'ผู้สอน', 'ผู้จัดทำ', 'ศินีนาถ', 'จันดี', 'อาจารย์', 'teacher', 'instructor', 'author', 'sineenat'],
      th: 'ครูผู้สอนประจำรายวิชาเคมี เล่ม 4 บนเว็บไซต์นี้คือ <strong>ครูศินีนาถ จันดี</strong> ครับ 👩‍🏫',
      en: 'The instructor for this Chemistry Vol. 4 learning hub is <strong>Kru Sineenat Chandee</strong> 👩‍🏫.',
      link: 'index.html',
      linkTh: 'ไปที่หน้าหลัก →',
      linkEn: 'Go to Home →'
    },
    {
      keywords: ['เว็บ', 'รายวิชา', 'เคมี เล่ม 4', 'มีอะไรบ้าง', 'เนื้อหา', 'ภาพรวม', 'สารบัญ', 'overview', 'about', 'website', 'chemistry 4', 'menu', 'สวัสดี', 'hello', 'hi', 'ช่วย'],
      th: 'เว็บไซต์นี้เป็นสื่อการเรียนรู้รายวิชา <strong>เคมี เล่ม 4 (ม.5 สสวท.)</strong> ประกอบด้วย 6 หน้าหลัก:<br>• <strong>บทที่ 10 กรด-เบส</strong> (10.1–10.9 + กิจกรรม สสวท. 10.1–10.5 + วิดีโอ)<br>• <strong>บทที่ 11 เคมีไฟฟ้า</strong> (11.1–11.5 + กิจกรรม สสวท. 11.1–11.5 + วิดีโอ)<br>• <strong>แผนการสอน 6E + BCG Model</strong><br>• <strong>เครื่องมือคำนวณ &amp; รวมสูตร</strong> และ <strong>แบบทดสอบ 16 ข้อ</strong>',
      en: 'This website is a <strong>Chemistry Vol. 4 (Grade 11 IPST)</strong> learning hub featuring:<br>• <strong>Ch.10 Acids &amp; Bases</strong> (10.1–10.9 + IPST labs + videos)<br>• <strong>Ch.11 Electrochemistry</strong> (11.1–11.5 + IPST labs + videos)<br>• <strong>6E + BCG Lesson Plans</strong><br>• <strong>Calculators &amp; Formula Sheet</strong> and a <strong>16-question Quiz</strong>.',
      link: 'index.html',
      linkTh: 'ไปที่หน้าหลัก →',
      linkEn: 'Go to Home →'
    },
    {
      keywords: ['ทฤษฎีกรด', 'อาร์เรเนียส', 'เบรินสเตด', 'ลาวรี', 'ลิวอิส', '10.1', 'arrhenius', 'bronsted', 'brønsted', 'lewis', 'acid-base theor'],
      th: '<strong>10.1 ทฤษฎีกรด-เบส</strong> ในบทที่ 10 มี 3 ทฤษฎี:<br>1) <strong>อาร์เรเนียส:</strong> กรดแตกตัวให้ H<sup>+</sup>, เบสให้ OH<sup>-</sup> (ในน้ำเท่านั้น)<br>2) <strong>เบรินสเตด-ลาวรี:</strong> กรดคือผู้ให้โปรตอน (H<sup>+</sup>), เบสคือผู้รับโปรตอน<br>3) <strong>ลิวอิส:</strong> กรดรับคู่อิเล็กตรอน, เบสให้คู่อิเล็กตรอน (ครอบคลุมกว้างที่สุด)',
      en: '<strong>10.1 Acid-Base Theories:</strong><br>1) <strong>Arrhenius:</strong> Acids yield H<sup>+</sup>, bases yield OH<sup>-</sup> in water.<br>2) <strong>Brønsted-Lowry:</strong> Acids donate H<sup>+</sup>; bases accept H<sup>+</sup>.<br>3) <strong>Lewis:</strong> Acids accept electron pairs; bases donate electron pairs.',
      link: 'chapter10.html#s10-1',
      linkTh: 'อ่านหัวข้อ 10.1 →',
      linkEn: 'Read Section 10.1 →'
    },
    {
      keywords: ['คู่กรด', 'คู่เบส', 'แอมโฟเทอริก', '10.2', 'conjugate', 'amphoteric'],
      th: '<strong>10.2 คู่กรด-เบส:</strong> เมื่อกรดให้ H<sup>+</sup> จะกลายเป็น<em>คู่เบส</em> และเมื่อเบสรับ H<sup>+</sup> จะกลายเป็น<em>คู่กรด</em> โดยมีโปรตอนต่างกัน 1 H<sup>+</sup> เสมอ (เช่น CH<sub>3</sub>COOH / CH<sub>3</sub>COO<sup>-</sup>) ส่วนสารที่เป็นได้ทั้งกรดและเบสเรียกว่า<strong>สารแอมโฟเทอริก</strong> เช่น H<sub>2</sub>O, HCO<sub>3</sub><sup>-</sup>, H<sub>2</sub>PO<sub>4</sub><sup>-</sup>',
      en: '<strong>10.2 Conjugate Acid-Base Pairs:</strong> Differ by exactly one H<sup>+</sup> (e.g., CH<sub>3</sub>COOH / CH<sub>3</sub>COO<sup>-</sup>). Species that act as both acid and base (H<sub>2</sub>O, HCO<sub>3</sub><sup>-</sup>, H<sub>2</sub>PO<sub>4</sub><sup>-</sup>) are <strong>amphoteric</strong>.',
      link: 'chapter10.html#s10-2',
      linkTh: 'อ่านหัวข้อ 10.2 →',
      linkEn: 'Read Section 10.2 →'
    },
    {
      keywords: ['การแตกตัว', 'กรดแก่', 'กรดอ่อน', 'เบสแก่', 'เบสอ่อน', 'ka', 'kb', 'kw', 'ร้อยละการแตกตัว', '10.3', 'ionization', 'weak acid', 'strong acid'],
      th: '<strong>10.3 การแตกตัวของกรด เบส และน้ำ:</strong><br>• กรดแก่/เบสแก่แตกตัว 100% ส่วนกรดอ่อน/เบสอ่อนแตกตัวบางส่วน<br>• K<sub>w</sub> = [H<sub>3</sub>O<sup>+</sup>][OH<sup>-</sup>] = 1.0 × 10<sup>-14</sup> (ที่ 25 °C) และ K<sub>a</sub> × K<sub>b</sub> = K<sub>w</sub><br>• สูตรประมาณกรดอ่อน: [H<sub>3</sub>O<sup>+</sup>] ≈ √(K<sub>a</sub> · C<sub>a</sub>) และเมื่อเจือจางลง ร้อยละการแตกตัวจะเพิ่มขึ้น (กิจกรรม สสวท. 10.1)',
      en: '<strong>10.3 Ionization:</strong> Strong acids/bases ionize 100%; weak ones reach equilibrium.<br>• K<sub>w</sub> = [H<sub>3</sub>O<sup>+</sup>][OH<sup>-</sup>] = 1.0 × 10<sup>-14</sup> (25 °C) and K<sub>a</sub> × K<sub>b</sub> = K<sub>w</sub>.<br>• Weak acid approx: [H<sub>3</sub>O<sup>+</sup>] ≈ √(K<sub>a</sub> · C<sub>a</sub>); dilution increases % ionization (IPST Activity 10.1).',
      link: 'chapter10.html#s10-3',
      linkTh: 'อ่านหัวข้อ 10.3 →',
      linkEn: 'Read Section 10.3 →'
    },
    {
      keywords: ['เกลือ', 'ไฮโดรลิซิส', '10.4', 'nh4cl', 'nacl', 'ch3coona', 'salt', 'hydrolysis'],
      th: '<strong>10.4 สมบัติกรด-เบสของเกลือ (ไฮโดรลิซิส):</strong><br>• กรดแก่ + เบสแก่ (NaCl, KNO<sub>3</sub>) → เป็นกลาง (pH = 7)<br>• กรดแก่ + เบสอ่อน (NH<sub>4</sub>Cl) → เป็นกรด (pH &lt; 7)<br>• กรดอ่อน + เบสแก่ (CH<sub>3</sub>COONa, NaF) → เป็นเบส (pH &gt; 7)<br>• กรดอ่อน + เบสอ่อน → เทียบค่า K<sub>a</sub> กับ K<sub>b</sub>',
      en: '<strong>10.4 Salt Hydrolysis:</strong><br>• Strong acid + Strong base (NaCl) → Neutral (pH = 7)<br>• Strong acid + Weak base (NH<sub>4</sub>Cl) → Acidic (pH &lt; 7)<br>• Weak acid + Strong base (CH<sub>3</sub>COONa) → Basic (pH &gt; 7)<br>• Weak + Weak → Compare K<sub>a</sub> vs K<sub>b</sub>.',
      link: 'chapter10.html#s10-4',
      linkTh: 'อ่านหัวข้อ 10.4 →',
      linkEn: 'Read Section 10.4 →'
    },
    {
      keywords: ['ph', 'poh', 'อินดิเคเตอร์', 'สเกล', 'ฟีนอล์ฟทาลีน', '10.5', 'indicator', 'scale', 'คำนวณ ph'],
      th: '<strong>10.5 ค่า pH และอินดิเคเตอร์:</strong><br>• pH = -log[H<sub>3</sub>O<sup>+</sup>], pOH = -log[OH<sup>-</sup>], และ <strong>pH + pOH = 14</strong> (ที่ 25 °C)<br>• อินดิเคเตอร์สำคัญ: เมทิลออเรนจ์ (3.1–4.4), บรอมอไทมอลบลู (6.0–7.6), ฟีนอล์ฟทาลีน (8.3–10.0)<br>สามารถทดลองเลื่อนสเกล pH และคำนวณอัตโนมัติได้ในหน้าเครื่องมือ!',
      en: '<strong>10.5 pH &amp; Indicators:</strong><br>• pH = -log[H<sub>3</sub>O<sup>+</sup>], pOH = -log[OH<sup>-</sup>], and <strong>pH + pOH = 14</strong> (25 °C).<br>• Try the interactive pH scale and strong acid/base calculator on the Tools page!',
      link: 'tools.html#ph-scale',
      linkTh: 'เปิดสเกล pH & เครื่องคำนวณ →',
      linkEn: 'Open pH Scale & Calculator →'
    },
    {
      keywords: ['สะเทิน', 'ปฏิกิริยาระหว่างกรด', '10.6', 'neutralization'],
      th: '<strong>10.6 ปฏิกิริยาสะเทิน (Neutralization):</strong> ปฏิกิริยาระหว่างกรดกับเบสโดยทั่วไปจะได้เกลือและน้ำ เช่น HCl + NaOH → NaCl + H<sub>2</sub>O โดยมีสมการไอออนิกสุทธิคือ H<sub>3</sub>O<sup>+</sup>(aq) + OH<sup>-</sup>(aq) → 2H<sub>2</sub>O(l)',
      en: '<strong>10.6 Neutralization:</strong> Acid + Base → Salt + Water (e.g., HCl + NaOH → NaCl + H<sub>2</sub>O). Net ionic equation: H<sub>3</sub>O<sup>+</sup>(aq) + OH<sup>-</sup>(aq) → 2H<sub>2</sub>O(l).',
      link: 'chapter10.html#s10-6',
      linkTh: 'อ่านหัวข้อ 10.6 →',
      linkEn: 'Read Section 10.6 →'
    },
    {
      keywords: ['ไทเทรต', 'จุดสมมูล', 'จุดยุติ', '10.7', 'titration', 'equivalence', 'endpoint'],
      th: '<strong>10.7 การไทเทรตกรด-เบส:</strong><br>• <strong>จุดสมมูล:</strong> โมล H<sub>3</sub>O<sup>+</sup> พอดีกับ OH<sup>-</sup> ใช้สูตร <strong>aC<sub>a</sub>V<sub>a</sub> = bC<sub>b</sub>V<sub>b</sub></strong><br>• <strong>จุดยุติ:</strong> จุดที่อินดิเคเตอร์เปลี่ยนสี (ควรเลือกช่วง pH ครอบคลุมจุดสมมูล)<br>• กรดอ่อน + เบสแก่ มีจุดสมมูลที่ pH &gt; 7 จึงนิยมใช้ฟีนอล์ฟทาลีน',
      en: '<strong>10.7 Acid-Base Titration:</strong><br>• <strong>Equivalence point:</strong> Stoichiometric match using <strong>aC<sub>a</sub>V<sub>a</sub> = bC<sub>b</sub>V<sub>b</sub></strong>.<br>• <strong>End point:</strong> Indicator color change; weak acid + strong base has equivalence pH &gt; 7 (use phenolphthalein).',
      link: 'chapter10.html#s10-7',
      linkTh: 'ดูกราฟไทเทรต & หัวข้อ 10.7 →',
      linkEn: 'View Titration Curve (10.7) →'
    },
    {
      keywords: ['บัฟเฟอร์', 'เฮนเดอร์สัน', '10.8', '10.9', 'เลือด', 'ดินเปรี้ยว', 'ยาลดกรด', 'buffer', 'henderson'],
      th: '<strong>10.8 – 10.9 สารละลายบัฟเฟอร์และการประยุกต์ใช้:</strong><br>• บัฟเฟอร์ควบคุมค่า pH ให้เปลี่ยนน้อยมาก ประกอบด้วยกรดอ่อน+เกลือ (CH<sub>3</sub>COOH/CH<sub>3</sub>COONa) หรือเบสอ่อน+เกลือ (NH<sub>3</sub>/NH<sub>4</sub>Cl)<br>• สูตร: <strong>pH = pK<sub>a</sub> + log([A<sup>-</sup>]/[HA])</strong><br>• การประยุกต์: บัฟเฟอร์เลือด (pH 7.35–7.45), ปูนขาวแก้ดินเปรี้ยว, ยาลดกรด',
      en: '<strong>10.8 – 10.9 Buffers &amp; Applications:</strong><br>• Buffers resist pH changes (weak acid + conjugate base salt, or weak base + conjugate acid salt).<br>• <strong>pH = pK<sub>a</sub> + log([A<sup>-</sup>]/[HA])</strong>.<br>• Applications: blood pH (7.35–7.45), liming acidic soil, antacids.',
      link: 'chapter10.html#s10-8',
      linkTh: 'อ่านหัวข้อ 10.8 – 10.9 →',
      linkEn: 'Read Sections 10.8 – 10.9 →'
    },
    {
      keywords: ['เลขออกซิเดชัน', 'รีดอกซ์', 'ออกซิเดชัน', 'รีดักชัน', 'ตัวรีดิวซ์', 'ตัวออกซิไดส์', '11.1', 'oxidation', 'reduction', 'redox', 'oil rig'],
      th: '<strong>11.1 เลขออกซิเดชันและปฏิกิริยารีดอกซ์:</strong><br>• <strong>ออกซิเดชัน:</strong> จ่าย e<sup>-</sup>, เลขออกซิเดชัน<em>เพิ่ม</em> → เป็น<strong>ตัวรีดิวซ์</strong><br>• <strong>รีดักชัน:</strong> รับ e<sup>-</sup>, เลขออกซิเดชัน<em>ลด</em> → เป็น<strong>ตัวออกซิไดส์</strong><br>• หลักจำเร็ว: “จ่าย-เพิ่ม-รีดิวซ์ / รับ-ลด-ออกซิไดส์” (ธาตุอิสระ = 0, หมู่ 1A = +1, หมู่ 2A = +2, F = -1)',
      en: '<strong>11.1 Oxidation Numbers &amp; Redox:</strong><br>• <strong>Oxidation:</strong> Loss of e<sup>-</sup>, oxidation number increases (Reducing Agent).<br>• <strong>Reduction:</strong> Gain of e<sup>-</sup>, oxidation number decreases (Oxidizing Agent).<br>• Tip: <strong>OIL RIG</strong> (Oxidation Is Loss, Reduction Is Gain).',
      link: 'chapter11.html#s11-1',
      linkTh: 'อ่านหัวข้อ 11.1 →',
      linkEn: 'Read Section 11.1 →'
    },
    {
      keywords: ['ดุลสมการ', 'ครึ่งปฏิกิริยา', '11.2', 'balancing', 'half-reaction'],
      th: '<strong>11.2 การดุลสมการรีดอกซ์:</strong> ต้องดุลทั้งจำนวนอะตอมและประจุไฟฟ้าให้เท่ากัน ทำได้ 2 วิธี:<br>1) <strong>วิธีเลขออกซิเดชัน:</strong> คูณไขว้เลขออกซิเดชันที่เพิ่มและลดให้เท่ากัน แล้วดุล O ด้วย H<sub>2</sub>O และ H ด้วย H<sup>+</sup>/OH<sup>-</sup><br>2) <strong>วิธีครึ่งปฏิกิริยา:</strong> แยกครึ่งออกซิเดชัน-รีดักชัน ดุลอะตอมและ e<sup>-</sup> ในแต่ละครึ่งแล้วรวมกัน',
      en: '<strong>11.2 Balancing Redox Equations:</strong> Conserves both atoms and charge using either the <strong>Oxidation Number Method</strong> or the <strong>Half-Reaction Method</strong> (balancing with H<sub>2</sub>O, H<sup>+</sup>/OH<sup>-</sup>, and e<sup>-</sup>).',
      link: 'chapter11.html#s11-2',
      linkTh: 'อ่านหัวข้อ 11.2 →',
      linkEn: 'Read Section 11.2 →'
    },
    {
      keywords: ['กัลวานิก', 'อิเล็กโทรลิติก', 'เซลล์เคมีไฟฟ้า', 'สะพานเกลือ', 'แอโนด', 'แคโทด', 'e°', 'ecell', 'ศักย์ไฟฟ้า', '11.3', 'galvanic', 'electrolytic', 'salt bridge', 'anode', 'cathode'],
      th: '<strong>11.3 เซลล์เคมีไฟฟ้าและค่า E°:</strong><br>• <strong>เซลล์กัลวานิก:</strong> เคมี → ไฟฟ้า (เกิดเอง, E°<sub>cell</sub> &gt; 0), แอโนด(−), แคโทด(+)<br>• <strong>เซลล์อิเล็กโทรลิติก:</strong> ไฟฟ้า → เคมี (ต้องใช้แหล่งจ่ายไฟ), แอโนด(+), แคโทด(−)<br>• <strong>สูตร:</strong> E°<sub>cell</sub> = E°<sub>cathode</sub> − E°<sub>anode</sub> และ e<sup>-</sup> ไหลจากแอโนด → แคโทดเสมอ<br>• สะพานเกลือช่วยรักษาดุลประจุและทำให้วงจรครบสมบูรณ์',
      en: '<strong>11.3 Electrochemical Cells &amp; E°:</strong><br>• <strong>Galvanic:</strong> Chemical → Electrical (spontaneous, E°<sub>cell</sub> &gt; 0); Anode(−), Cathode(+).<br>• <strong>Electrolytic:</strong> Electrical → Chemical; Anode(+), Cathode(−).<br>• <strong>Formula:</strong> E°<sub>cell</sub> = E°<sub>cathode</sub> − E°<sub>anode</sub>; electrons always flow Anode → Cathode.',
      link: 'tools.html#ecell-calc',
      linkTh: 'เปิดเครื่องคำนวณ E°cell →',
      linkEn: 'Open E°cell Calculator →'
    },
    {
      keywords: ['แบตเตอรี่', 'ชุบโลหะ', 'ผุกร่อน', 'สนิม', 'เซลล์เชื้อเพลิง', 'โซลิดสเตต', '11.4', '11.5', 'battery', 'electroplating', 'corrosion', 'fuel cell', 'solid-state'],
      th: '<strong>11.4 – 11.5 ประโยชน์และเทคโนโลยีเคมีไฟฟ้า:</strong><br>• <strong>แบตเตอรี่:</strong> ปฐมภูมิ (ใช้แล้วทิ้ง) และทุติยภูมิ (ชาร์จได้ เช่น ลิเทียมไอออน)<br>• <strong>การชุบโลหะ:</strong> ต่อชิ้นงานที่<em>แคโทด (−)</em> และโลหะที่ใช้ชุบที่<em>แอโนด (+)</em><br>• <strong>ป้องกันสนิม:</strong> วิธีแคโทดิกใช้โลหะ E° ต่ำกว่า (Mg, Zn) เป็นแอโนดเสียสละ<br>• <strong>เทคโนโลยีใหม่:</strong> เซลล์เชื้อเพลิง H<sub>2</sub>, แบตเตอรี่โซลิดสเตต, อิเล็กโทรไดอะลิซิส',
      en: '<strong>11.4 – 11.5 Applications &amp; Tech:</strong><br>• Primary &amp; rechargeable (Li-ion) batteries, H<sub>2</sub> fuel cells.<br>• <strong>Electroplating:</strong> Object at cathode (−), plating metal at anode (+).<br>• <strong>Cathodic protection:</strong> Sacrificial Mg/Zn anodes prevent iron rusting.',
      link: 'chapter11.html#s11-4',
      linkTh: 'อ่านหัวข้อ 11.4 – 11.5 →',
      linkEn: 'Read Sections 11.4 – 11.5 →'
    },
    {
      keywords: ['ทดลอง', 'กิจกรรม', 'สสวท', 'lab', 'experiment', 'activity', '10.1', '10.2', '10.3', '10.4', '10.5', '11.1', '11.2', '11.3', '11.4', '11.5'],
      th: 'เว็บไซต์นี้มี<strong>กิจกรรมการทดลองตามแนว สสวท. ครบทั้ง 10 กิจกรรม</strong> (พับ/กางอ่านได้ในหน้าบทเรียน):<br>• <strong>บทที่ 10:</strong> 10.1 ร้อยละการแตกตัว, 10.2 สมบัติเกลือ, 10.3–10.4 การไทเทรต, 10.5 บัฟเฟอร์<br>• <strong>บทที่ 11:</strong> 11.1–11.2 รีดอกซ์โลหะ, 11.3 วัดศักย์เซลล์กัลวานิก, 11.4 ชุบเหล็กด้วยสังกะสี, 11.5 แยก KI ด้วยไฟฟ้า',
      en: 'This site includes all <strong>10 official IPST lab activities</strong> inside collapsible cards:<br>• <strong>Ch.10:</strong> 10.1 % Ionization, 10.2 Salt Hydrolysis, 10.3–10.4 Titration, 10.5 Buffers.<br>• <strong>Ch.11:</strong> 11.1–11.2 Metal Redox, 11.3 Galvanic Voltage, 11.4 Zn Electroplating, 11.5 KI Electrolysis.',
      link: 'chapter10.html#s10-3',
      linkTh: 'ดูกิจกรรมทดลองบทที่ 10 →',
      linkEn: 'View Ch.10 Lab Activities →'
    },
    {
      keywords: ['6e', 'bcg', 'แผนการสอน', 'แผนการจัดการเรียนรู้', 'engage', 'explore', 'explain', 'engineer', 'enrich', 'evaluate', 'bio', 'circular', 'green', 'rubric', 'lesson plan'],
      th: '<strong>แผนการจัดการเรียนรู้ 6E + BCG Model (ครบ 8 แผนละเอียด • 21 ชม.):</strong><br>• <strong>บทที่ 10 (แผนที่ 1–4):</strong> 10.1–10.2 ทฤษฎีกรด-เบส, 10.3–10.4 การแตกตัวและเกลือ, 10.5–10.7 อินดิเคเตอร์ธรรมชาติและการไทเทรต, 10.8–10.9 บัฟเฟอร์ไฮโดรโปนิกส์<br>• <strong>บทที่ 11 (แผนที่ 5–8):</strong> 11.1–11.2 รีดอกซ์และสารต้านออกซิเดชัน, 11.3 แบตเตอรี่ชีวภาพ, 11.4 ชุบโลหะและกันสนิม, 11.5 แบตเตอรี่ EV และรีไซเคิล<br>• ทุกแผนมีผลการเรียนรู้ จุดประสงค์ K-P-A สื่ออุปกรณ์ ขั้นตอน 6E ครบ 6 ขั้น และปุ่มพิมพ์ PDF',
      en: '<strong>8 Detailed 6E + BCG Lesson Plans (21 hours):</strong> 4 topic plans for Ch.10 (10.1–10.9) and 4 topic plans for Ch.11 (11.1–11.5), each with IPST standards, K-P-A objectives, BCG links, materials, all 6E steps, and print/PDF support.',
      link: 'lesson-plan.html',
      linkTh: 'เปิดหน้าแผนการสอน 8 เรื่อง →',
      linkEn: 'Open All 8 Lesson Plans →'
    },
    {
      keywords: ['สูตร', 'เครื่องมือ', 'เครื่องคำนวณ', 'formula', 'calculator', 'tool', 'cheat sheet'],
      th: 'หน้า<strong>เครื่องมือ &amp; สูตร</strong> มี 4 ฟังก์ชันหลัก:<br>1) แถบสเกล pH โต้ตอบ (0–14)<br>2) เครื่องคำนวณ pH/pOH กรดแก่-เบสแก่<br>3) เครื่องคำนวณ E°<sub>cell</sub> พร้อมระบุแอโนด-แคโทดและแผนภาพเซลล์<br>4) การ์ดรวมสูตรสำคัญกรองตามบทได้',
      en: 'The <strong>Tools &amp; Formulas</strong> page includes: (1) Interactive pH Scale 0–14, (2) Strong Acid/Base pH Calculator, (3) Galvanic E°<sub>cell</sub> Calculator, and (4) Filterable Formula Cheat Sheet.',
      link: 'tools.html',
      linkTh: 'เปิดหน้าเครื่องมือ & สูตร →',
      linkEn: 'Open Tools & Formulas →'
    },
    {
      keywords: ['แบบฝึกหัด', 'โจทย์', 'ฝึกทำ', 'เฉลยวิธีทำ', 'exercise', 'practice problem', 'worksheet'],
      th: 'เว็บไซต์มี<strong>แบบฝึกหัดท้ายบทตามแนว สสวท.</strong> ครบทั้ง 2 บท (บทละ 6 ข้อ รวม 12 ข้อ) พร้อมปุ่มกดดูวิธีทำและเฉลยทีละขั้น:<br>• <strong>บทที่ 10:</strong> คู่กรด-เบส, คำนวณ K<sub>a</sub>, ไฮโดรลิซิสเกลือ, pH ของ Ba(OH)<sub>2</sub>, ไทเทรต H<sub>2</sub>SO<sub>4</sub> และบัฟเฟอร์<br>• <strong>บทที่ 11:</strong> หาเลขออกซิเดชัน, ตัวรีดิวซ์/ออกซิไดส์, ดุลสมการรีดอกซ์, คำนวณ E°<sub>cell</sub>, ชุบโลหะ และวิธีแคโทดิก',
      en: 'Each chapter includes <strong>6 IPST-style practice exercises</strong> (12 total) with collapsible step-by-step solutions covering equations, stoichiometry, pH, titration, buffers, redox balancing, E°<sub>cell</sub>, electroplating, and cathodic protection.',
      link: 'chapter10.html#s10-exercises',
      linkTh: 'ไปทำแบบฝึกหัดบทที่ 10 →',
      linkEn: 'Open Ch.10 Exercises →'
    },
    {
      keywords: ['google sheet', 'google sheets', 'sheet id', 'นักเรียน', 'บันทึกคะแนน', 'ส่งคะแนน', 'ข้อมูลนักเรียน', 'csv', 'student', 'record'],
      th: 'หน้า<strong>บันทึกนักเรียน (Google Sheets ID)</strong> ใช้สำหรับบันทึกชื่อ-สกุล เลขที่ ห้อง คะแนนแบบทดสอบ และผลการเรียนรู้ สามารถกรอก <strong>Google Sheets ID</strong> เพื่อดึงข้อมูลจากชีต เชื่อมต่อ Apps Script เพื่อส่งข้อมูลอัตโนมัติ หรือส่งออกเป็นไฟล์ CSV ได้ทันที',
      en: 'The <strong>Students (Google Sheets ID)</strong> page records student names, IDs, classes, and quiz scores—supporting live Sheet ID reading, Apps Script auto-saving, local backup, and CSV export.',
      link: 'students.html',
      linkTh: 'เปิดระบบบันทึกนักเรียน →',
      linkEn: 'Open Student Records →'
    },
    {
      keywords: ['แบบทดสอบ', 'ข้อสอบ', 'คำถาม', 'คะแนน', 'quiz', 'test', 'exam'],
      th: 'หน้า<strong>แบบทดสอบท้ายบท</strong> มีข้อสอบปรนัยทั้งหมด <strong>16 ข้อ</strong> (บทที่ 10 จำนวน 8 ข้อ + บทที่ 11 จำนวน 8 ข้อ) สามารถเลือกกรองเฉพาะบท ตรวจคะแนนทันทีพร้อมเฉลยละเอียด และสลับภาษาไทย/อังกฤษได้ระหว่างทำข้อสอบ',
      en: 'The <strong>Review Quiz</strong> has <strong>16 multiple-choice questions</strong> (8 for Ch.10 + 8 for Ch.11) with chapter filters, instant scoring, and detailed explanations in both Thai and English.',
      link: 'quiz.html',
      linkTh: 'ไปทำแบบทดสอบ →',
      linkEn: 'Start Review Quiz →'
    },
    {
      keywords: ['การ์ตูน', 'แอนิเมชัน', 'เสียงพากย์', 'cartoon', 'animation', 'voiceover'],
      th: 'เว็บไซต์มี<strong>วิดีโอการ์ตูนแอนิเมชันประกอบบทเรียนพร้อมเสียงพากย์ ไทย/อังกฤษ</strong> จำนวน 2 ตอน (ตอนละ 4 ฉาก ทำงานแบบ Offline ได้):<br>• <strong>ตอนที่ 1 (บทที่ 10):</strong> การผจญภัยของน้องโปรตอน H⁺ กับแก๊งกรด-เบส<br>• <strong>ตอนที่ 2 (บทที่ 11):</strong> ภารกิจวิ่งผลัดอิเล็กตรอน e⁻ ในเซลล์ไฟฟ้า',
      en: 'Watch <strong>2 interactive animated cartoon episodes</strong> (4 scenes each, with TH/EN voiceover &amp; offline support):<br>• <strong>Ep.1 (Ch.10):</strong> Adventures of Proton H⁺ &amp; The Acid-Base Squad<br>• <strong>Ep.2 (Ch.11):</strong> Electron e⁻ Relay Mission in Electrochemistry',
      link: 'chapter10.html#s10-cartoon',
      linkTh: '▶️ ชมการ์ตูนตอนที่ 1 →',
      linkEn: '▶️ Watch Cartoon Ep.1 →'
    },
    {
      keywords: ['วิดีโอ', 'คลิป', 'youtube', 'project 14', 'proj14', 'video'],
      th: 'เว็บไซต์มี<strong>วิดีโอการสอนจาก Project 14 (สสวท.) ครบทุกหัวข้อรวม 18 คลิป</strong>:<br>• <strong>บทที่ 10 (10 คลิป • 10.1–10.9):</strong> ทฤษฎีกรด-เบส, คู่กรด-เบส, การแตกตัวกรด-เบสแก่/อ่อน, สมบัติเกลือ, pH, ปฏิกิริยากรด-เบส, ไทเทรต, บัฟเฟอร์ และการประยุกต์ใช้<br>• <strong>บทที่ 11 (8 คลิป • 11.1–11.5):</strong> เลขออกซิเดชัน, ดุลสมการ 2 วิธี, เซลล์เคมีไฟฟ้า, แบตเตอรี่, ชุบโลหะ, แยกสลายด้วยไฟฟ้า และเทคโนโลยีเคมีไฟฟ้า',
      en: 'The site embeds <strong>18 official IPST Project 14 YouTube videos covering every topic</strong>: 10 videos for Chapter 10 (10.1–10.9) and 8 videos for Chapter 11 (11.1–11.5).',
      link: 'chapter10.html#s10-videos',
      linkTh: 'ดูวิดีโอบทที่ 10 (10 คลิป) →',
      linkEn: 'Watch Ch.10 Videos (10) →'
    },
    {
      keywords: ['ธีม', 'โหมด', 'กลางวัน', 'กลางคืน', 'ภาษา', 'ตัวอักษร', 'template', 'dark', 'light', 'font', 'theme', 'language'],
      th: 'คุณสามารถปรับแต่งเว็บไซต์ได้จากแถบด้านบนทุกหน้า:<br>• <strong>ภาษา:</strong> ปุ่ม <code>🌐 EN / ไทย</code><br>• <strong>โหมดสี:</strong> ปุ่ม <code>🌙 กลางคืน / ☀️ กลางวัน</code><br>• <strong>ขนาดตัวอักษร:</strong> ปุ่ม <code>A− / A+ / ปกติ</code> (80%–140%)<br>• <strong>รูปแบบเว็บ:</strong> เลือกได้ 5 Templates (ห้องแล็บ, วิชาการ, นีออน, มินิมอล, ธรรมชาติ BCG)',
      en: 'Customize the site anytime from the top bar:<br>• <strong>Language:</strong> <code>🌐 EN / ไทย</code><br>• <strong>Theme:</strong> <code>🌙 Night / ☀️ Day</code><br>• <strong>Font Size:</strong> <code>A− / A+ / Reset</code> (80%–140%)<br>• <strong>Templates:</strong> 5 themes (Modern Lab, Academic, Neon, Minimal, Pastel BCG).',
      link: 'index.html',
      linkTh: 'กลับหน้าหลัก →',
      linkEn: 'Back to Home →'
    }
  ];

  const BOT_CHIPS = [
    { th: 'ทฤษฎีกรด-เบส', en: 'Acid-Base Theories' },
    { th: 'สูตรคำนวณ pH', en: 'pH Formulas' },
    { th: 'เซลล์กัลวานิก vs อิเล็กโทรลิติก', en: 'Galvanic vs Electrolytic' },
    { th: 'แผนการสอน 6E + BCG', en: '6E + BCG Plan' },
    { th: 'กิจกรรมทดลอง สสวท.', en: 'IPST Labs' }
  ];

  function searchBotAnswer(query) {
    const q = (query || '').toLowerCase().trim();
    if (!q) return null;

    let bestItem = null;
    let bestScore = 0;

    BOT_KB.forEach(function (item) {
      let score = 0;
      item.keywords.forEach(function (kw) {
        const k = kw.toLowerCase();
        if (q.indexOf(k) !== -1) {
          score += k.length >= 4 ? 3 : 2;
        }
      });
      if (score > bestScore) {
        bestScore = score;
        bestItem = item;
      }
    });

    return bestScore >= 2 ? bestItem : null;
  }

  function initOfflineChatbot() {
    // Launcher button
    const launcher = document.createElement('button');
    launcher.type = 'button';
    launcher.id = 'chemBotToggle';
    launcher.className = 'chem-bot-launcher no-print';
    document.body.appendChild(launcher);

    // Chat window
    const win = document.createElement('section');
    win.id = 'chemBotWindow';
    win.className = 'chem-bot-window no-print';
    win.setAttribute('role', 'dialog');
    document.body.appendChild(win);

    const history = [];

    function addMessage(sender, html) {
      history.push({ sender: sender, html: html });
      renderMessages();
    }

    function addWelcome() {
      const en = getLang() === 'en';
      history.length = 0;
      history.push({
        sender: 'bot',
        html: en
          ? 'Hello! I am the <strong>Offline Chemistry Vol. 4 Assistant</strong>. I answer questions strictly from this website’s content (Ch.10 Acids &amp; Bases, Ch.11 Electrochemistry, IPST labs, 6E+BCG plans, formulas, and videos). Try asking or click a topic below!'
          : 'สวัสดีครับ! ผมคือ<strong>ผู้ช่วยถาม-ตอบ เคมี เล่ม 4 (แบบ Offline)</strong> ตอบเฉพาะเนื้อหาที่มีในเว็บไซต์นี้เท่านั้น (บทที่ 10 กรด-เบส, บทที่ 11 เคมีไฟฟ้า, กิจกรรม สสวท., แผน 6E+BCG, สูตร และวิดีโอ) พิมพ์คำถามหรือกดหัวข้อแนะนำด้านล่างได้เลยครับ!'
      });
    }

    function renderMessages() {
      const box = win.querySelector('#chemBotMessages');
      if (!box) return;
      box.innerHTML = '';
      history.forEach(function (m) {
        const div = document.createElement('div');
        div.className = 'bot-msg ' + m.sender;
        div.innerHTML = m.html;
        box.appendChild(div);
      });
      box.scrollTop = box.scrollHeight;
    }

    function handleQuery(text) {
      const clean = (text || '').trim();
      if (!clean) return;
      const en = getLang() === 'en';
      const escaped = clean.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      addMessage('user', escaped);

      const match = searchBotAnswer(clean);
      if (match) {
        const body = en ? match.en : match.th;
        const linkLabel = en ? match.linkEn : match.linkTh;
        addMessage('bot', body + '<br><a href="' + match.link + '">' + linkLabel + '</a>');
      } else {
        addMessage(
          'bot',
          en
            ? 'Sorry, I can only answer questions based on the content of this <strong>Chemistry Vol. 4</strong> website. Try asking about <em>acid-base theories, pH, titration, buffers, redox, E°cell, IPST labs, or 6E+BCG plans</em>.'
            : 'ขออภัยครับ แชตบอทนี้ทำงานแบบ <strong>Offline</strong> และตอบได้เฉพาะข้อมูลที่มีอยู่ในเว็บไซต์ <strong>เคมี เล่ม 4</strong> นี้เท่านั้น ลองถามเกี่ยวกับ <em>ทฤษฎีกรด-เบส, ค่า pH, ไทเทรต, บัฟเฟอร์, รีดอกซ์, E°cell, กิจกรรม สสวท., หรือแผน 6E+BCG</em> นะครับ'
        );
      }
    }

    function renderChrome() {
      const en = getLang() === 'en';
      launcher.textContent = en ? '💬 Chem Q&A' : '💬 ถาม-ตอบเคมี';
      launcher.setAttribute('aria-label', en ? 'Open Offline Chemistry Q&A Chatbot' : 'เปิดแชตบอทถาม-ตอบเคมีแบบออฟไลน์');

      const chipsHtml = BOT_CHIPS.map(function (c) {
        const label = en ? c.en : c.th;
        return '<button type="button" class="bot-chip" data-bot-chip="' + label + '">' + label + '</button>';
      }).join('');

      win.innerHTML =
        '<div class="chem-bot-header">' +
          '<div>' +
            '<div class="chem-bot-title">' + (en ? 'Chemistry Vol. 4 Q&A' : 'ผู้ช่วยถาม-ตอบ เคมี เล่ม 4') + '</div>' +
            '<div class="chem-bot-sub">' + (en ? 'Offline • Website Content Only' : 'Offline • ตอบเฉพาะเนื้อหาในเว็บไซต์นี้') + '</div>' +
          '</div>' +
          '<div class="chem-bot-hbtns">' +
            '<button type="button" class="chem-bot-hbtn" id="chemBotReset" title="' + (en ? 'Clear chat' : 'ล้างการสนทนา') + '">↺</button>' +
            '<button type="button" class="chem-bot-hbtn" id="chemBotClose" title="' + (en ? 'Close' : 'ปิด') + '">✕</button>' +
          '</div>' +
        '</div>' +
        '<div class="chem-bot-messages" id="chemBotMessages"></div>' +
        '<div class="chem-bot-chips">' + chipsHtml + '</div>' +
        '<form class="chem-bot-form" id="chemBotForm">' +
          '<input type="text" id="chemBotInput" autocomplete="off" placeholder="' + (en ? 'Ask about this website...' : 'พิมพ์คำถามเกี่ยวกับเนื้อหาในเว็บ...') + '">' +
          '<button type="submit">' + (en ? 'Send' : 'ส่ง') + '</button>' +
        '</form>';

      win.querySelector('#chemBotClose').addEventListener('click', function () {
        win.classList.remove('open');
      });
      win.querySelector('#chemBotReset').addEventListener('click', function () {
        addWelcome();
        renderMessages();
      });
      win.querySelectorAll('[data-bot-chip]').forEach(function (chip) {
        chip.addEventListener('click', function () {
          handleQuery(chip.getAttribute('data-bot-chip'));
        });
      });
      win.querySelector('#chemBotForm').addEventListener('submit', function (e) {
        e.preventDefault();
        const inp = win.querySelector('#chemBotInput');
        handleQuery(inp.value);
        inp.value = '';
      });

      if (!history.length) addWelcome();
      renderMessages();
    }

    launcher.addEventListener('click', function () {
      win.classList.toggle('open');
      if (win.classList.contains('open')) {
        const inp = win.querySelector('#chemBotInput');
        if (inp) inp.focus();
      }
    });

    langListeners.push(function () {
      if (history.length <= 1) addWelcome();
      renderChrome();
    });

    renderChrome();
  }
})();
