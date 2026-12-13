/* ==========================================================================
   เคมี เล่ม 4 - Student Records & Google Sheets ID Integration
   - Extract Sheet ID from full URL or raw ID
   - Write records to Google Sheets via Apps Script Web App (doPost)
   - Read live records from Google Sheets ID via Google GViz JSON API
   - Offline localStorage fallback + UTF-8 BOM CSV export
   ========================================================================== */

(function () {
  const LS_RECORDS = 'chem4-student-records';
  const LS_CONFIG = 'chem4-gs-config';
  const DEFAULT_SHEET_ID = '1zKacU-BNAERCLZ0anw4mxDDfmjsIPkCBMX7O1EWCaLo';
  const OLD_WEB_APP_URL = 'https://script.google.com/macros/s/AKfycbxBcTZoQeLtAZ2P7RNeYYZqYnBnWYM7IsIraEio-j4A2KK5mcgrNomCiiBW2gS3n2Xd/exec';
  const DEFAULT_WEB_APP_URL = 'https://script.google.com/macros/s/AKfycbziXQEDJ7q_-aEHkLzHezVJDCVhWB0u3PIcattxC1S_veZh2qCJ92K_haRHbReJw68U/exec';

  function getLang() {
    return document.documentElement.getAttribute('data-lang') === 'en' ? 'en' : 'th';
  }

  function extractSheetId(input) {
    const raw = (input || '').trim();
    const match = raw.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
    return match ? match[1] : raw;
  }

  function loadConfig() {
    try {
      const parsed = JSON.parse(localStorage.getItem(LS_CONFIG) || '{}');
      const url = (!parsed.webAppUrl || parsed.webAppUrl === OLD_WEB_APP_URL) ? DEFAULT_WEB_APP_URL : parsed.webAppUrl;
      return {
        sheetId: parsed.sheetId || DEFAULT_SHEET_ID,
        sheetName: parsed.sheetName || 'Sheet1',
        webAppUrl: url
      };
    } catch (e) {
      return { sheetId: DEFAULT_SHEET_ID, sheetName: 'Sheet1', webAppUrl: DEFAULT_WEB_APP_URL };
    }
  }

  function saveConfig(cfg) {
    localStorage.setItem(LS_CONFIG, JSON.stringify(cfg));
  }

  function loadRecords() {
    try {
      return JSON.parse(localStorage.getItem(LS_RECORDS) || '[]');
    } catch (e) {
      return [];
    }
  }

  function saveRecords(rows) {
    localStorage.setItem(LS_RECORDS, JSON.stringify(rows));
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('studentForm');
    if (!form) return;

    const sheetIdInput = document.getElementById('gsSheetId');
    const sheetNameInput = document.getElementById('gsSheetName');
    const webAppInput = document.getElementById('gsWebAppUrl');
    const openSheetLink = document.getElementById('openSheetLink');
    const gsStatusBox = document.getElementById('gsStatusBox');
    const formStatus = document.getElementById('stuFormStatus');
    const searchInput = document.getElementById('stuSearchInput');
    const tableBody = document.getElementById('stuTableBody');
    const summaryText = document.getElementById('stuSummaryText');

    // Pre-fill latest quiz score if available
    const lastQuiz = localStorage.getItem('chem4-last-quiz');
    if (lastQuiz) {
      const scoreField = document.getElementById('stuScore');
      if (scoreField && !scoreField.value) scoreField.value = lastQuiz;
    }

    // Restore saved Google Sheets config
    const cfg = loadConfig();
    if (cfg.sheetId) sheetIdInput.value = cfg.sheetId;
    if (cfg.sheetName) sheetNameInput.value = cfg.sheetName;
    if (cfg.webAppUrl) webAppInput.value = cfg.webAppUrl;

    function updateSheetUi() {
      const en = getLang() === 'en';
      const id = extractSheetId(sheetIdInput.value);
      const url = (webAppInput.value || '').trim();

      if (id) {
        openSheetLink.href = 'https://docs.google.com/spreadsheets/d/' + encodeURIComponent(id) + '/edit';
      } else {
        openSheetLink.href = 'https://sheets.new';
      }

      if (id && url) {
        gsStatusBox.innerHTML = en
          ? '✅ <strong>Connected:</strong> Sheet ID <code>' + escapeHtml(id) + '</code> + Apps Script Web App ready (auto-sync enabled).'
          : '✅ <strong>พร้อมเชื่อมต่อ:</strong> Sheet ID <code>' + escapeHtml(id) + '</code> + Apps Script Web App (บันทึกเข้าชีตอัตโนมัติ)';
      } else if (url) {
        gsStatusBox.innerHTML = en
          ? '✅ <strong>Apps Script Connected:</strong> Student records and quiz scores will auto-submit to Google Sheets! (Optional: add Sheet ID to load rows back here.)'
          : '✅ <strong>เชื่อมต่อ Apps Script แล้ว:</strong> ข้อมูลนักเรียนและคะแนนสอบจะส่งเข้า Google Sheets อัตโนมัติทันที! (หากต้องการดึงตารางกลับมาแสดง ให้กรอก Sheet ID เพิ่มได้ครับ)';
      } else if (id) {
        gsStatusBox.innerHTML = en
          ? 'ℹ️ <strong>Sheet ID saved:</strong> <code>' + escapeHtml(id) + '</code> — You can load rows from this Sheet ID. Add Apps Script URL to enable automatic writing.'
          : 'ℹ️ <strong>บันทึก Sheet ID แล้ว:</strong> <code>' + escapeHtml(id) + '</code> — ดึงข้อมูลจากชีตได้ทันที หากต้องการเขียนลงชีตอัตโนมัติให้เพิ่ม Web App URL ด้วยครับ';
      } else {
        gsStatusBox.innerHTML = en
          ? '💾 <strong>Local Mode:</strong> No Google Sheets ID configured yet. Records are saved safely in this browser and can be exported to CSV.'
          : '💾 <strong>โหมดเก็บในเครื่อง:</strong> ยังไม่ได้กรอก Google Sheets ID ข้อมูลจะถูกบันทึกไว้ในเบราว์เซอร์นี้และส่งออกเป็น CSV นำเข้า Google Sheets ได้ทันที';
      }
    }

    function renderTable() {
      const en = getLang() === 'en';
      const q = (searchInput.value || '').toLowerCase().trim();
      const rows = loadRecords();
      const filtered = rows.filter(function (r) {
        if (!q) return true;
        return (
          (r.studentId || '').toLowerCase().indexOf(q) !== -1 ||
          (r.fullName || '').toLowerCase().indexOf(q) !== -1 ||
          (r.classRoom || '').toLowerCase().indexOf(q) !== -1 ||
          (r.topic || '').toLowerCase().indexOf(q) !== -1
        );
      });

      summaryText.textContent = en
        ? 'Showing ' + filtered.length + ' of ' + rows.length + ' student records'
        : 'แสดง ' + filtered.length + ' จากทั้งหมด ' + rows.length + ' รายการ';

      if (!filtered.length) {
        tableBody.innerHTML =
          '<tr><td colspan="8" style="text-align:center;color:var(--text-muted);padding:1.5rem;">' +
          (en ? 'No student records yet. Submit a record above or load from your Google Sheet ID.' : 'ยังไม่มีข้อมูลนักเรียน กรอกฟอร์มด้านบนเพื่อบันทึก หรือกด “ดึงข้อมูลจาก Sheet ID”') +
          '</td></tr>';
        return;
      }

      tableBody.innerHTML = filtered.map(function (r) {
        const badge = r.synced
          ? '<span style="color:#10b981;font-weight:700;">☁️ Sheet</span>'
          : '<span style="color:var(--text-muted);">💾 Local</span>';
        return (
          '<tr>' +
            '<td>' + escapeHtml(r.timestamp) + '</td>' +
            '<td>' + escapeHtml(r.studentId) + '</td>' +
            '<td><strong>' + escapeHtml(r.fullName) + '</strong></td>' +
            '<td>' + escapeHtml(r.classRoom) + '</td>' +
            '<td>' + escapeHtml(r.topic) + '</td>' +
            '<td>' + escapeHtml(r.score) + '</td>' +
            '<td>' + escapeHtml(r.note) + '</td>' +
            '<td>' + badge + '</td>' +
          '</tr>'
        );
      }).join('');
    }

    // Save Google Sheets Config
    document.getElementById('saveGsConfigBtn').addEventListener('click', function () {
      const id = extractSheetId(sheetIdInput.value);
      sheetIdInput.value = id;
      saveConfig({
        sheetId: id,
        sheetName: (sheetNameInput.value || 'Sheet1').trim(),
        webAppUrl: (webAppInput.value || '').trim()
      });
      updateSheetUi();
    });

    // Submit Student Record
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const en = getLang() === 'en';
      const now = new Date();
      const ts = now.toLocaleString('th-TH', { hour12: false });
      const currentCfg = loadConfig();

      const record = {
        timestamp: ts,
        studentId: document.getElementById('stuNo').value.trim(),
        fullName: document.getElementById('stuName').value.trim(),
        classRoom: document.getElementById('stuClass').value.trim(),
        topic: document.getElementById('stuTopic').value,
        score: document.getElementById('stuScore').value.trim() || '-',
        note: document.getElementById('stuNote').value.trim() || '-',
        synced: false
      };

      const rows = loadRecords();
      rows.unshift(record);
      saveRecords(rows);
      renderTable();

      formStatus.style.display = 'block';

      if (currentCfg.webAppUrl) {
        formStatus.innerHTML = en ? '⏳ Sending record to Google Sheets...' : '⏳ กำลังส่งข้อมูลไปยัง Google Sheets...';
        fetch(currentCfg.webAppUrl, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({
            sheetId: currentCfg.sheetId || DEFAULT_SHEET_ID,
            sheetName: currentCfg.sheetName || 'Sheet1',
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
          saveRecords(rows);
          renderTable();
          formStatus.innerHTML = en
            ? '✅ Saved locally and sent to Google Sheets successfully!'
            : '✅ บันทึกข้อมูลและส่งเข้า Google Sheets เรียบร้อยแล้ว!';
        }).catch(function () {
          formStatus.innerHTML = en
            ? '⚠️ Saved locally, but could not reach Apps Script URL. Check internet or URL settings.'
            : '⚠️ บันทึกในเครื่องแล้ว แต่ไม่สามารถส่งไปยัง Apps Script URL ได้ กรุณาตรวจสอบอินเทอร์เน็ตหรือ URL';
        });
      } else {
        formStatus.innerHTML = en
          ? '✅ Record saved locally! Configure Google Sheets ID &amp; Apps Script URL on the right for automatic cloud sync.'
          : '✅ บันทึกข้อมูลลงตารางในเครื่องเรียบร้อยแล้ว! (หากต้องการให้ส่งเข้า Google Sheets อัตโนมัติ ให้กรอก Sheet ID และ Apps Script URL ด้านขวา)';
      }

      form.reset();
    });

    // Load live records from Google Sheets ID via GViz API
    document.getElementById('syncFromSheetBtn').addEventListener('click', function () {
      const en = getLang() === 'en';
      const id = extractSheetId(sheetIdInput.value);
      const sheetName = (sheetNameInput.value || 'Sheet1').trim();
      if (!id) {
        gsStatusBox.innerHTML = en ? '⚠️ Please enter a Google Sheets ID first.' : '⚠️ กรุณากรอก Google Sheets ID ก่อนครับ';
        return;
      }
      sheetIdInput.value = id;
      saveConfig({ sheetId: id, sheetName: sheetName, webAppUrl: (webAppInput.value || '').trim() });

      gsStatusBox.innerHTML = en ? '⏳ Loading data from Google Sheets...' : '⏳ กำลังดึงข้อมูลจาก Google Sheets...';
      const gvizUrl = 'https://docs.google.com/spreadsheets/d/' + encodeURIComponent(id) + '/gviz/tq?tqx=out:json&sheet=' + encodeURIComponent(sheetName);

      fetch(gvizUrl)
        .then(function (res) { return res.text(); })
        .then(function (text) {
          const jsonStr = text.substring(text.indexOf('{'), text.lastIndexOf('}') + 1);
          const data = JSON.parse(jsonStr);
          const tableRows = (data.table && data.table.rows) ? data.table.rows : [];
          const imported = tableRows.map(function (row) {
            const c = row.c || [];
            function val(i) { return (c[i] && c[i].v !== null && c[i].v !== undefined) ? String(c[i].f || c[i].v) : ''; }
            return {
              timestamp: val(0),
              studentId: val(1),
              fullName: val(2),
              classRoom: val(3),
              topic: val(4),
              score: val(5),
              note: val(6),
              synced: true
            };
          }).filter(function (r) {
            return r.fullName && r.fullName.toLowerCase() !== 'fullname' && r.studentId.toLowerCase() !== 'studentid';
          });

          saveRecords(imported.reverse());
          renderTable();
          gsStatusBox.innerHTML = en
            ? '✅ Loaded <strong>' + imported.length + '</strong> rows from Google Sheet ID <code>' + escapeHtml(id) + '</code>.'
            : '✅ ดึงข้อมูลจาก Google Sheet ID <code>' + escapeHtml(id) + '</code> สำเร็จ (' + imported.length + ' รายการ)';
        })
        .catch(function () {
          gsStatusBox.innerHTML = en
            ? '⚠️ Could not read Sheet ID. Make sure the Google Sheet sharing is set to “Anyone with the link → Viewer”.'
            : '⚠️ ไม่สามารถอ่านข้อมูลจาก Sheet ID ได้ กรุณาตรวจสอบว่าแชร์ชีตเป็น “ทุกคนที่มีลิงก์ → ผู้มีสิทธิ์อ่าน (Viewer)” แล้ว';
        });
    });

    // Copy Apps Script button
    document.getElementById('copyAppsScriptBtn').addEventListener('click', function () {
      const code = document.getElementById('appsScriptCode').textContent;
      const btn = this;
      const prev = btn.innerHTML;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(code);
      }
      btn.textContent = getLang() === 'en' ? '✓ Copied!' : '✓ คัดลอกโค้ดแล้ว!';
      setTimeout(function () { btn.innerHTML = prev; }, 1800);
    });

    // Export CSV (UTF-8 with BOM for Thai Excel & Google Sheets)
    document.getElementById('exportCsvBtn').addEventListener('click', function () {
      const rows = loadRecords();
      const header = ['Timestamp', 'StudentID', 'FullName', 'Class', 'Topic', 'Score', 'Note'];
      const lines = [header.join(',')].concat(rows.map(function (r) {
        return [r.timestamp, r.studentId, r.fullName, r.classRoom, r.topic, r.score, r.note].map(function (cell) {
          return '"' + String(cell || '').replace(/"/g, '""') + '"';
        }).join(',');
      }));
      const blob = new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'chemistry4-student-records.csv';
      a.click();
      URL.revokeObjectURL(a.href);
    });

    // Clear Local Records
    document.getElementById('clearLocalStuBtn').addEventListener('click', function () {
      const en = getLang() === 'en';
      if (!confirm(en ? 'Clear all locally stored student records?' : 'ต้องการล้างข้อมูลนักเรียนที่เก็บในเครื่องนี้ทั้งหมดหรือไม่?')) return;
      saveRecords([]);
      renderTable();
    });

    searchInput.addEventListener('input', renderTable);

    const observer = new MutationObserver(function () {
      updateSheetUi();
      renderTable();
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-lang'] });

    updateSheetUi();
    renderTable();
  });
})();
