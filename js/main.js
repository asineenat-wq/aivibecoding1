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
    initPlanFilter();
    initPhScale();
    initPhCalculator();
    initEcellCalculator();
    initFormulaFilter();
    initQuiz();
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
            '<span class="toolbar-label">' + (en ? '🔤 Font Size:' : '🔤 ขนาดตัวอักษร:') + '</span>' +
            '<button type="button" class="tb-btn" id="fontDecBtn" title="' + (en ? 'Decrease font size' : 'ลดขนาดตัวอักษร') + '">A−</button>' +
            '<span class="tb-scale-badge" id="fontScaleValue">' + Math.round(currentFontScale * 100) + '%</span>' +
            '<button type="button" class="tb-btn" id="fontIncBtn" title="' + (en ? 'Increase font size' : 'เพิ่มขนาดตัวอักษร') + '">A+</button>' +
            '<button type="button" class="tb-btn" id="fontResetBtn">' + (en ? 'Reset' : 'ปกติ') + '</button>' +
          '</div>' +
          '<div class="toolbar-group">' +
            '<span class="toolbar-label">' + (en ? '🎨 Template:' : '🎨 รูปแบบเว็บ:') + '</span>' +
            tplButtons +
          '</div>' +
        '</div>';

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
    }

    langListeners.push(renderToolbar);
    renderToolbar();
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

    let currentFilter = 'all';
    let userAnswers = {};

    function updateBanner(items) {
      const en = getLang() === 'en';
      const total = items.length;
      let score = 0;
      let answered = 0;
      items.forEach(function (item) {
        const key = item.q.th;
        if (userAnswers[key] !== undefined) {
          answered++;
          if (userAnswers[key] === item.ans) score++;
        }
      });

      const scoreEl = document.getElementById('quizScore');
      const progEl = document.getElementById('quizProgress');
      if (scoreEl) scoreEl.textContent = score + ' / ' + total;
      if (progEl) {
        progEl.textContent = en
          ? 'Answered ' + answered + ' of ' + total + ' questions'
          : 'ทำไปแล้ว ' + answered + ' จาก ' + total + ' ข้อ';
      }
    }

    function renderQuiz() {
      const en = getLang() === 'en';
      const langKey = en ? 'en' : 'th';
      const prefixes = en ? ['A. ', 'B. ', 'C. ', 'D. '] : ['ก. ', 'ข. ', 'ค. ', 'ง. '];

      const items = QUIZ_QUESTIONS.filter(function (item) {
        return currentFilter === 'all' || item.ch === currentFilter;
      });

      container.innerHTML = '';
      updateBanner(items);

      items.forEach(function (item) {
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
        qEl.textContent = item.q[langKey];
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
        renderQuiz();
      });
    }

    langListeners.push(renderQuiz);
    renderQuiz();
  }
})();
