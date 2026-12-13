/* ==========================================================================
   AI Tutor — Google Gemini Free-Tier Q&A Assistant
   Supports Chemistry Vol. 4 (Ch.10, Ch.11, 6E+BCG) & General Knowledge
   ========================================================================== */

(function () {
  const DEFAULT_API_KEY = '';
  const STORAGE_KEY_HISTORY = 'chem4-tutor-history-v1';
  const STORAGE_KEY_API = 'chem4-tutor-apikey-v1';
  const STORAGE_KEY_MODEL = 'chem4-tutor-model-v1';

  // Ordered fallback chain of verified working latest free-tier models
  const FALLBACK_MODELS = [
    'gemini-3.6-flash',
    'gemini-flash-lite-latest',
    'gemini-3-flash-preview',
    'gemini-3.1-flash-lite'
  ];

  const MODEL_LABELS = {
    'gemini-3.6-flash': 'Gemini 3.6 Flash',
    'gemini-flash-lite-latest': 'Gemini Flash-Lite Latest',
    'gemini-3-flash-preview': 'Gemini 3 Flash Preview',
    'gemini-3.1-flash-lite': 'Gemini 3.1 Flash Lite'
  };

  const TOPIC_PROMPTS = {
    all: {
      system:
        'คุณคือ "AI Tutor" ติวเตอร์อัจฉริยะประจำเว็บไซต์การเรียนรู้ เคมี เล่ม 4 (ม.5 สสวท.) ของครูศินีนาถ จันดี ' +
        'คุณสามารถตอบคำถามได้ทุกเรื่อง ทั้งเคมี ม.5 (บทที่ 10 กรด-เบส, บทที่ 11 เคมีไฟฟ้า, การคำนวณ pH/Ka/Kb/บัฟเฟอร์/E°cell, แผนการสอน 6E+BCG) ' +
        'และเนื้อหาความรู้ทั่วไปทุกวิชา (วิทยาศาสตร์ คณิตศาสตร์ ภาษา อื่นๆ) ' +
        'จงอธิบายอย่างเป็นมิตร ชัดเจน เป็นลำดับขั้นตอน ใช้หัวข้อหรือรายการย่อยให้อ่านง่าย ยกตัวอย่างประกอบเมื่อเหมาะสม ' +
        'และตอบเป็นภาษาเดียวกับที่ผู้เรียนถาม (ภาษาไทยหรือภาษาอังกฤษ)',
      chipsTh: [
        'สรุปทฤษฎีกรด-เบส 3 ทฤษฎีแบบเข้าใจง่าย',
        'คำนวณ pH ของ HCl เข้มข้น 0.01 M ให้ดูทีละขั้น',
        'เซลล์กัลวานิกต่างจากเซลล์อิเล็กโทรลิติกอย่างไร?',
        'ออกข้อสอบฝึกทำเรื่องเคมีไฟฟ้า 3 ข้อพร้อมเฉลย'
      ],
      chipsEn: [
        'Summarize the 3 acid-base theories simply',
        'Calculate the pH of 0.01 M HCl step by step',
        'How does a galvanic cell differ from an electrolytic cell?',
        'Give me 3 practice questions on electrochemistry with answers'
      ]
    },
    ch10: {
      system:
        'คุณคือ AI Tutor ผู้เชี่ยวชาญบทที่ 10 กรด-เบส (เคมี ม.5 สสวท.) ครอบคลุมทฤษฎีกรด-เบส (อาร์เรเนียส, เบรินสเตด-ลาวรี, ลิวอิส), คู่กรด-เบส, การแตกตัว Ka/Kb/Kw, ไฮโดรลิซิสของเกลือ, ค่า pH/pOH, อินดิเคเตอร์, การไทเทรต และสารละลายบัฟเฟอร์ อธิบายเข้าใจง่าย พร้อมสมการเคมีและตัวอย่าง',
      chipsTh: [
        'คู่กรด-เบส คืออะไร ดูยังไงให้ไม่พลาด?',
        'สารละลายบัฟเฟอร์ทำงานยังไงในการรักษาค่า pH?',
        'เกลือ CH3COONa ละลายน้ำแล้วเป็นกรดหรือเบส เพราะอะไร?',
        'การเลือกอินดิเคเตอร์ในการไทเทรตมีหลักการอย่างไร?'
      ],
      chipsEn: [
        'How do I identify conjugate acid-base pairs easily?',
        'How does a buffer solution resist pH changes?',
        'Is aqueous CH3COONa acidic or basic, and why?',
        'How do we choose the right indicator for titration?'
      ]
    },
    ch11: {
      system:
        'คุณคือ AI Tutor ผู้เชี่ยวชาญบทที่ 11 เคมีไฟฟ้า (เคมี ม.5 สสวท.) ครอบคลุมเลขออกซิเดชัน, ปฏิกิริยารีดอกซ์, การดุลสมการรีดอกซ์ (วิธีเลขออกซิเดชันและครึ่งปฏิกิริยา), เซลล์กัลวานิก, ค่า E°cell, เซลล์อิเล็กโทรลิติก, การชุบโลหะ, การป้องกันสนิม และแบตเตอรี่สมัยใหม่ อธิบายเป็นขั้นตอนชัดเจน',
      chipsTh: [
        'วิธีหาเลขออกซิเดชันของธาตุใน MnO4- ทำอย่างไร?',
        'สูตรคำนวณ E°cell และวิธีดูว่าปฏิกิริยาเกิดเองได้ไหม',
        'หลักการชุบช้อนด้วยเงินในเซลล์อิเล็กโทรลิติก',
        'วิธีป้องกันการผุกร่อนของเหล็กแบบแคโทดิกคืออะไร?'
      ],
      chipsEn: [
        'How to find the oxidation number of Mn in MnO4-?',
        'How to calculate E°cell and check spontaneity?',
        'Explain silver electroplating of a spoon',
        'How does cathodic protection prevent iron rusting?'
      ]
    },
    calc: {
      system:
        'คุณคือ AI Tutor ด้านการแก้โจทย์คำนวณเคมีและวิทยาศาสตร์ จงแสดงวิธีทำเป็นขั้นตอนชัดเจน: (1) สิ่งที่โจทย์กำหนด (2) สูตรที่ใช้ (3) แทนค่าและคำนวณ (4) สรุปคำตอบพร้อมหน่วยที่ถูกต้อง',
      chipsTh: [
        'หาค่า pH ของ CH3COOH 0.1 M (Ka = 1.8 × 10^-5)',
        'คำนวณ E°cell ของเซลล์ Zn | Zn2+ || Cu2+ | Cu',
        'ผสม HCl 0.1 M 20 mL กับ NaOH 0.1 M 10 mL ได้ pH เท่าไร?',
        'ดุลสมการรีดอกซ์ Fe2+ + MnO4- -> Fe3+ + Mn2+ ในกรด'
      ],
      chipsEn: [
        'Find pH of 0.1 M CH3COOH (Ka = 1.8 × 10^-5)',
        'Calculate E°cell for Zn | Zn2+ || Cu2+ | Cu',
        'Mix 20 mL of 0.1 M HCl with 10 mL of 0.1 M NaOH: find pH',
        'Balance Fe2+ + MnO4- -> Fe3+ + Mn2+ in acidic medium'
      ]
    },
    bcg: {
      system:
        'คุณคือ AI Tutor ผู้เชี่ยวชาญด้านการออกแบบการเรียนรู้แบบ Active Learning 6E Model (Engage, Explore, Explain, Elaborate, Evaluate, Extend) บูรณาการเศรษฐกิจ BCG (Bio, Circular, Green Economy) สำหรับครูและนักเรียน ช่วยออกแบบกิจกรรม คำถามชวนคิด และโครงงานได้อย่างสร้างสรรค์',
      chipsTh: [
        '6E Model ต่างจาก 5E Model อย่างไร?',
        'ยกตัวอย่างกิจกรรมเคมีไฟฟ้าที่เชื่อมโยง BCG Economy',
        'ช่วยออกแบบคำถามขั้น Engage เรื่องอินดิเคเตอร์จากดอกอัญชัน',
        'แนวคิด Green Chemistry นำมาใช้ในห้องเรียนได้อย่างไร?'
      ],
      chipsEn: [
        'How does the 6E Model differ from the 5E Model?',
        'Give an electrochemistry classroom activity linked to BCG Economy',
        'Design an Engage question using butterfly pea natural indicator',
        'How can Green Chemistry be applied in school labs?'
      ]
    },
    general: {
      system:
        'คุณคือ AI Tutor ผู้รอบรู้ที่พร้อมตอบคำถามทุกเรื่อง ทุกสาขาวิชา (วิทยาศาสตร์ คณิตศาสตร์ ประวัติศาสตร์ เทคโนโลยี ภาษา ทักษะการเรียน ฯลฯ) อย่างถูกต้อง ชัดเจน เป็นมิตร และเข้าใจง่าย',
      chipsTh: [
        'ช่วยวางตารางอ่านหนังสือเตรียมสอบปลายภาคแบบได้ผล',
        'อธิบายหลักการทำงานของ AI และ Machine Learning แบบง่ายๆ',
        'เทคนิคการจำแบบ Active Recall กับ Spaced Repetition คืออะไร?',
        'ทำไมท้องฟ้าตอนกลางวันเป็นสีฟ้าแต่ตอนเย็นเป็นสีส้ม?'
      ],
      chipsEn: [
        'Help me build an effective final exam study schedule',
        'Explain how AI and Machine Learning work simply',
        'What are Active Recall and Spaced Repetition?',
        'Why is the sky blue during the day and orange at sunset?'
      ]
    }
  };

  let currentTopic = 'all';
  let isSending = false;
  let chatHistory = []; // Array of { role: 'user'|'model', text: string, model?: string, time?: string }

  function getLang() {
    return document.documentElement.getAttribute('data-lang') === 'en' ? 'en' : 'th';
  }

  function getApiKey() {
    const saved = (localStorage.getItem(STORAGE_KEY_API) || '').trim();
    return saved || DEFAULT_API_KEY;
  }

  function getSelectedModel() {
    const select = document.getElementById('tutorModelSelect');
    if (select && select.value) return select.value;
    return localStorage.getItem(STORAGE_KEY_MODEL) || FALLBACK_MODELS[0];
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatInlineMarkdown(text) {
    let html = text;
    // Inline code
    html = html.replace(/`([^`]+)`/g, '<code>$1</code>');
    // Bold
    html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    // Italic
    html = html.replace(/(^|[^*])\*([^*\n]+)\*/g, '$1<em>$2</em>');
    return html;
  }

  function renderMarkdown(rawText) {
    const safe = escapeHtml(rawText || '');
    const codeBlocks = [];

    // Extract fenced code blocks first
    const withPlaceholders = safe.replace(/```([a-zA-Z0-9_-]*)\n?([\s\S]*?)```/g, function (_, _lang, code) {
      const idx = codeBlocks.length;
      codeBlocks.push('<pre><code>' + code.trim() + '</code></pre>');
      return '@@CODEBLOCK_' + idx + '@@';
    });

    const lines = withPlaceholders.split('\n');
    const out = [];
    let inUl = false;
    let inOl = false;
    let inTable = false;
    let tableRows = [];

    function closeLists() {
      if (inUl) { out.push('</ul>'); inUl = false; }
      if (inOl) { out.push('</ol>'); inOl = false; }
    }

    function flushTable() {
      if (!inTable || tableRows.length === 0) return;
      let html = '<table>';
      tableRows.forEach(function (row, idx) {
        const cells = row.replace(/^\||\|$/g, '').split('|').map(function (c) { return c.trim(); });
        // Skip markdown separator row (e.g. |---|---|)
        if (idx === 1 && cells.every(function (c) { return /^:?-{2,}:?$/.test(c); })) {
          return;
        }
        const tag = idx === 0 ? 'th' : 'td';
        html += '<tr>' + cells.map(function (c) {
          return '<' + tag + '>' + formatInlineMarkdown(c) + '</' + tag + '>';
        }).join('') + '</tr>';
      });
      html += '</table>';
      out.push(html);
      tableRows = [];
      inTable = false;
    }

    lines.forEach(function (line) {
      const trimmed = line.trim();

      // Code block placeholder
      if (/^@@CODEBLOCK_\d+@@$/.test(trimmed)) {
        closeLists();
        flushTable();
        out.push(trimmed);
        return;
      }

      // Table row
      if (trimmed.startsWith('|') && trimmed.endsWith('|') && trimmed.length > 2) {
        closeLists();
        inTable = true;
        tableRows.push(trimmed);
        return;
      } else if (inTable) {
        flushTable();
      }

      // Blank line
      if (!trimmed) {
        closeLists();
        return;
      }

      // Headings
      const hMatch = trimmed.match(/^(#{1,4})\s+(.+)$/);
      if (hMatch) {
        closeLists();
        const level = hMatch[1].length <= 2 ? 'h3' : 'h4';
        out.push('<' + level + '>' + formatInlineMarkdown(hMatch[2]) + '</' + level + '>');
        return;
      }

      // Unordered list
      const ulMatch = trimmed.match(/^[-*•]\s+(.+)$/);
      if (ulMatch) {
        if (inOl) { out.push('</ol>'); inOl = false; }
        if (!inUl) { out.push('<ul>'); inUl = true; }
        out.push('<li>' + formatInlineMarkdown(ulMatch[1]) + '</li>');
        return;
      }

      // Ordered list
      const olMatch = trimmed.match(/^\d+[.)]\s+(.+)$/);
      if (olMatch) {
        if (inUl) { out.push('</ul>'); inUl = false; }
        if (!inOl) { out.push('<ol>'); inOl = true; }
        out.push('<li>' + formatInlineMarkdown(olMatch[1]) + '</li>');
        return;
      }

      closeLists();
      out.push('<p>' + formatInlineMarkdown(trimmed) + '</p>');
    });

    closeLists();
    flushTable();

    let result = out.join('');
    codeBlocks.forEach(function (block, idx) {
      result = result.replace('@@CODEBLOCK_' + idx + '@@', block);
    });
    return result;
  }

  function nowTimeLabel() {
    const d = new Date();
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  function saveHistory() {
    try {
      const trimmed = chatHistory.slice(-30);
      localStorage.setItem(STORAGE_KEY_HISTORY, JSON.stringify(trimmed));
    } catch (_) {
      // Ignore storage quota errors
    }
  }

  function loadHistory() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_HISTORY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  function updateStatusLabel(modelId) {
    const el = document.getElementById('tutorActiveModelLabel');
    if (!el) return;
    const label = MODEL_LABELS[modelId] || modelId;
    const lang = getLang();
    el.textContent = lang === 'en'
      ? label + ' • Ready for any question'
      : label + ' • พร้อมตอบคำถามทุกเรื่อง';
  }

  function renderQuickChips() {
    const bar = document.getElementById('tutorQuickBar');
    if (!bar) return;
    const lang = getLang();
    const topicCfg = TOPIC_PROMPTS[currentTopic] || TOPIC_PROMPTS.all;
    const chips = lang === 'en' ? topicCfg.chipsEn : topicCfg.chipsTh;

    bar.innerHTML = '';
    chips.forEach(function (text) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'tutor-chip';
      btn.textContent = text;
      btn.addEventListener('click', function () {
        const input = document.getElementById('tutorInput');
        if (input) {
          input.value = text;
          sendMessage(text);
        }
      });
      bar.appendChild(btn);
    });
  }

  function updateInputPlaceholder() {
    const input = document.getElementById('tutorInput');
    if (!input) return;
    input.placeholder = getLang() === 'en'
      ? 'Ask anything: pH calculations, galvanic cells, 6E+BCG, or general knowledge...'
      : 'พิมพ์คำถามที่อยากรู้ได้เลย เช่น วิธีคำนวณค่า pH, หลักการเซลล์กัลวานิก หรือเรื่องทั่วไป...';
  }

  function createMessageNode(msg) {
    const isUser = msg.role === 'user';
    const wrapper = document.createElement('div');
    wrapper.className = 'tutor-msg ' + (isUser ? 'user' : 'bot');

    const icon = document.createElement('div');
    icon.className = 'tutor-msg-icon';
    icon.textContent = isUser ? '👤' : '🤖';

    const contentCol = document.createElement('div');
    contentCol.style.minWidth = '0';

    const bubble = document.createElement('div');
    bubble.className = 'tutor-bubble';
    if (isUser) {
      bubble.innerHTML = '<p>' + escapeHtml(msg.text).replace(/\n/g, '<br>') + '</p>';
    } else if (msg.isError) {
      bubble.innerHTML = '<div class="tutor-error-box">' + escapeHtml(msg.text) + '</div>';
    } else {
      bubble.innerHTML = renderMarkdown(msg.text);
    }

    const meta = document.createElement('div');
    meta.className = 'tutor-msg-meta';
    const timeSpan = document.createElement('span');
    timeSpan.textContent = (msg.time || '') + (msg.model ? ' • ' + (MODEL_LABELS[msg.model] || msg.model) : '');
    meta.appendChild(timeSpan);

    if (!isUser && !msg.isError && msg.text) {
      const copyBtn = document.createElement('button');
      copyBtn.type = 'button';
      copyBtn.className = 'tutor-mini-btn';
      copyBtn.textContent = getLang() === 'en' ? '📋 Copy' : '📋 คัดลอก';
      copyBtn.addEventListener('click', function () {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(msg.text).then(function () {
            copyBtn.textContent = getLang() === 'en' ? '✅ Copied' : '✅ คัดลอกแล้ว';
            setTimeout(function () {
              copyBtn.textContent = getLang() === 'en' ? '📋 Copy' : '📋 คัดลอก';
            }, 1500);
          });
        }
      });
      meta.appendChild(copyBtn);

      if ('speechSynthesis' in window) {
        const speakBtn = document.createElement('button');
        speakBtn.type = 'button';
        speakBtn.className = 'tutor-mini-btn';
        speakBtn.textContent = getLang() === 'en' ? '🔊 Listen' : '🔊 อ่านออกเสียง';
        speakBtn.addEventListener('click', function () {
          if (window.speechSynthesis.speaking) {
            window.speechSynthesis.cancel();
            return;
          }
          const utter = new SpeechSynthesisUtterance(msg.text.replace(/[#*`]/g, ''));
          utter.lang = /[ก-๛]/.test(msg.text) ? 'th-TH' : 'en-US';
          window.speechSynthesis.speak(utter);
        });
        meta.appendChild(speakBtn);
      }
    }

    contentCol.appendChild(bubble);
    contentCol.appendChild(meta);
    wrapper.appendChild(icon);
    wrapper.appendChild(contentCol);
    return wrapper;
  }

  function renderWelcomeMessage() {
    const lang = getLang();
    const text = lang === 'en'
      ? 'Hello! I am your **AI Tutor** powered by **Google Gemini**.\n\nYou can ask me about **any topic** — including:\n- **Chapter 10:** Acids & Bases, pH, Ka/Kb, Titration, Buffers\n- **Chapter 11:** Electrochemistry, Redox Balancing, Galvanic & Electrolytic Cells, E°cell\n- **6E + BCG Lesson Plans** and **General Knowledge** across all subjects\n\nType your question below or tap a quick prompt to get started!'
      : 'สวัสดีครับ! ผมคือ **AI Tutor** ผู้ช่วยสอนอัจฉริยะ (ขับเคลื่อนด้วย **Google Gemini**)\n\nสามารถถาม-ตอบได้ **ทุกเรื่อง** ไม่ว่าจะเป็น:\n- **บทที่ 10 กรด-เบส:** ทฤษฎีกรด-เบส, คู่กรด-เบส, การคำนวณ pH/Ka/Kb, การไทเทรต และบัฟเฟอร์\n- **บทที่ 11 เคมีไฟฟ้า:** เลขออกซิเดชัน, ดุลสมการรีดอกซ์, เซลล์กัลวานิก, ค่า E°cell และเซลล์อิเล็กโทรลิติก\n- **แผนการสอน 6E + BCG** รวมถึง **ความรู้ทั่วไปทุกสาขาวิชา**\n\nพิมพ์คำถามด้านล่าง หรือคลิกคำถามตัวอย่างเพื่อเริ่มต้นได้เลยครับ!';

    return createMessageNode({
      role: 'model',
      text: text,
      time: nowTimeLabel(),
      model: getSelectedModel()
    });
  }

  function renderAllMessages() {
    const container = document.getElementById('tutorMessages');
    if (!container) return;
    container.innerHTML = '';

    if (chatHistory.length === 0) {
      container.appendChild(renderWelcomeMessage());
    } else {
      chatHistory.forEach(function (msg) {
        container.appendChild(createMessageNode(msg));
      });
    }
    container.scrollTop = container.scrollHeight;
  }

  function addTypingIndicator() {
    const container = document.getElementById('tutorMessages');
    if (!container) return null;

    const wrapper = document.createElement('div');
    wrapper.className = 'tutor-msg bot';
    wrapper.id = 'tutorTypingNode';

    const icon = document.createElement('div');
    icon.className = 'tutor-msg-icon';
    icon.textContent = '🤖';

    const bubble = document.createElement('div');
    bubble.className = 'tutor-bubble';
    bubble.innerHTML = '<div class="tutor-typing" aria-label="กำลังคิดคำตอบ"><span></span><span></span><span></span></div>';

    wrapper.appendChild(icon);
    wrapper.appendChild(bubble);
    container.appendChild(wrapper);
    container.scrollTop = container.scrollHeight;
    return wrapper;
  }

  function removeTypingIndicator() {
    const node = document.getElementById('tutorTypingNode');
    if (node && node.parentNode) {
      node.parentNode.removeChild(node);
    }
  }

  async function callGeminiModel(modelId, apiKey, systemText, contents) {
    const url = 'https://generativelanguage.googleapis.com/v1beta/models/' +
      encodeURIComponent(modelId) + ':generateContent?key=' + encodeURIComponent(apiKey);

    const controller = new AbortController();
    const timeoutId = setTimeout(function () { controller.abort(); }, 25000);

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: systemText }]
          },
          contents: contents,
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 2048
          }
        })
      });

      const data = await response.json().catch(function () { return {}; });
      if (!response.ok) {
        const errMsg = (data && data.error && data.error.message) ? data.error.message : ('HTTP ' + response.status);
        const err = new Error(errMsg);
        err.status = response.status;
        throw err;
      }

      const candidate = data && data.candidates && data.candidates[0];
      const parts = candidate && candidate.content && candidate.content.parts;
      if (!parts || !parts.length) {
        throw new Error('Empty response from model');
      }

      const text = parts.map(function (p) { return p.text || ''; }).join('').trim();
      if (!text) {
        throw new Error('Model returned no text');
      }
      return { text: text, model: modelId };
    } finally {
      clearTimeout(timeoutId);
    }
  }

  async function requestTutorReply() {
    const apiKey = getApiKey();
    if (!apiKey) {
      const en = getLang() === 'en';
      throw new Error(
        en
          ? 'Please enter your Google AI API Key in the "Google API Key Settings" panel on the left and click Save Key (stored safely in your browser only).'
          : 'กรุณาวาง Google API Key ในช่อง "🔑 ตั้งค่า Google API Key" ด้านซ้ายแล้วกด "บันทึกคีย์" ก่อนเริ่มถาม (ระบบเก็บคีย์ไว้เฉพาะในเบราว์เซอร์ของคุณอย่างปลอดภัย)'
      );
    }
    const primaryModel = getSelectedModel();
    const topicCfg = TOPIC_PROMPTS[currentTopic] || TOPIC_PROMPTS.all;

    // Build ordered model attempt list (selected first, then fallbacks)
    const modelsToTry = [primaryModel].concat(
      FALLBACK_MODELS.filter(function (m) { return m !== primaryModel; })
    );

    // Build multi-turn contents from recent valid messages (up to last 12 turns)
    const recent = chatHistory
      .filter(function (m) { return !m.isError && m.text; })
      .slice(-12);

    const contents = recent.map(function (m) {
      return {
        role: m.role === 'user' ? 'user' : 'model',
        parts: [{ text: m.text }]
      };
    });

    let lastError = null;
    for (let i = 0; i < modelsToTry.length; i++) {
      const mId = modelsToTry[i];
      try {
        const result = await callGeminiModel(mId, apiKey, topicCfg.system, contents);
        return result;
      } catch (err) {
        lastError = err;
        // If invalid API key (400/401/403), don't waste retries on other models
        if (err && (err.status === 401 || err.status === 403)) {
          throw err;
        }
      }
    }
    throw lastError || new Error('Unable to reach Google Gemini API');
  }

  async function sendMessage(rawText) {
    const text = (rawText || '').trim();
    if (!text || isSending) return;

    const input = document.getElementById('tutorInput');
    const sendBtn = document.getElementById('tutorSendBtn');
    const container = document.getElementById('tutorMessages');

    isSending = true;
    if (input) {
      input.value = '';
      input.style.height = 'auto';
    }
    if (sendBtn) sendBtn.disabled = true;

    // If first message, clear welcome placeholder
    if (chatHistory.length === 0 && container) {
      container.innerHTML = '';
    }

    const userMsg = { role: 'user', text: text, time: nowTimeLabel() };
    chatHistory.push(userMsg);
    saveHistory();

    if (container) {
      container.appendChild(createMessageNode(userMsg));
      container.scrollTop = container.scrollHeight;
    }

    addTypingIndicator();

    try {
      const reply = await requestTutorReply();
      removeTypingIndicator();

      const botMsg = {
        role: 'model',
        text: reply.text,
        model: reply.model,
        time: nowTimeLabel()
      };
      chatHistory.push(botMsg);
      saveHistory();
      updateStatusLabel(reply.model);

      if (container) {
        container.appendChild(createMessageNode(botMsg));
        container.scrollTop = container.scrollHeight;
      }
    } catch (err) {
      removeTypingIndicator();
      const lang = getLang();
      const detail = err && err.message ? err.message : 'Unknown error';
      const friendly = lang === 'en'
        ? 'Could not get a response from Google Gemini right now (' + detail + '). Please check your internet connection or API key and try again.'
        : 'ไม่สามารถเชื่อมต่อ Google Gemini ได้ในขณะนี้ (' + detail + ') กรุณาตรวจสอบการเชื่อมต่ออินเทอร์เน็ตหรือ API Key แล้วลองใหม่อีกครั้ง';

      const errMsg = { role: 'model', text: friendly, isError: true, time: nowTimeLabel() };
      if (container) {
        container.appendChild(createMessageNode(errMsg));
        container.scrollTop = container.scrollHeight;
      }
    } finally {
      isSending = false;
      if (sendBtn) sendBtn.disabled = false;
      if (input) input.focus();
    }
  }

  function initTutor() {
    const form = document.getElementById('tutorForm');
    if (!form) return;

    // Restore saved model selection
    const modelSelect = document.getElementById('tutorModelSelect');
    const savedModel = localStorage.getItem(STORAGE_KEY_MODEL);
    if (modelSelect && savedModel && MODEL_LABELS[savedModel]) {
      modelSelect.value = savedModel;
    }
    updateStatusLabel(getSelectedModel());

    if (modelSelect) {
      modelSelect.addEventListener('change', function () {
        localStorage.setItem(STORAGE_KEY_MODEL, modelSelect.value);
        updateStatusLabel(modelSelect.value);
      });
    }

    // API Key settings
    const keyInput = document.getElementById('tutorApiKeyInput');
    const saveKeyBtn = document.getElementById('tutorSaveKeyBtn');
    const resetKeyBtn = document.getElementById('tutorResetKeyBtn');
    const keyStatus = document.getElementById('tutorKeyStatus');

    if (keyInput) {
      keyInput.value = getApiKey();
    }
    if (saveKeyBtn && keyInput) {
      saveKeyBtn.addEventListener('click', function () {
        const val = keyInput.value.trim();
        if (val) {
          localStorage.setItem(STORAGE_KEY_API, val);
          if (keyStatus) {
            keyStatus.textContent = getLang() === 'en' ? '✅ API Key saved.' : '✅ บันทึก API Key เรียบร้อยแล้ว';
          }
        }
      });
    }
    if (resetKeyBtn && keyInput) {
      resetKeyBtn.addEventListener('click', function () {
        localStorage.removeItem(STORAGE_KEY_API);
        keyInput.value = DEFAULT_API_KEY;
        if (keyStatus) {
          keyStatus.textContent = getLang() === 'en' ? '🔄 Restored default API Key.' : '🔄 รีเซ็ตเป็น API Key เริ่มต้นแล้ว';
        }
      });
    }

    // Topic buttons
    const topicBtns = document.querySelectorAll('#tutorTopicList .tutor-topic-btn');
    topicBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        topicBtns.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        currentTopic = btn.getAttribute('data-topic') || 'all';
        renderQuickChips();
      });
    });

    // Clear chat
    const clearBtn = document.getElementById('tutorClearBtn');
    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        chatHistory = [];
        localStorage.removeItem(STORAGE_KEY_HISTORY);
        if ('speechSynthesis' in window) window.speechSynthesis.cancel();
        renderAllMessages();
      });
    }

    // Auto-resize textarea & Enter to send
    const input = document.getElementById('tutorInput');
    if (input) {
      input.addEventListener('input', function () {
        input.style.height = 'auto';
        input.style.height = Math.min(input.scrollHeight, 140) + 'px';
      });
      input.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' && !e.shiftKey) {
          e.preventDefault();
          sendMessage(input.value);
        }
      });
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (input) sendMessage(input.value);
    });

    // React to language toggle button
    const langBtn = document.getElementById('langToggle');
    if (langBtn) {
      langBtn.addEventListener('click', function () {
        setTimeout(function () {
          renderQuickChips();
          updateInputPlaceholder();
          updateStatusLabel(getSelectedModel());
          if (chatHistory.length === 0) {
            renderAllMessages();
          }
        }, 0);
      });
    }

    // Initial render
    chatHistory = loadHistory();
    renderQuickChips();
    updateInputPlaceholder();
    renderAllMessages();
  }

  document.addEventListener('DOMContentLoaded', initTutor);
})();
