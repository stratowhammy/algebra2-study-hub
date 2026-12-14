import { API } from './api.js';
import { escHtml } from './math-utils.js';

export const AdminApp = {
  user: null,
  overview: null,
  lastTeacherCreated: null,
  lastGenerated: [],
  batchCsvText: '',
  batchPreview: null,
  searchQuery: '',
  onLogout: null,
  showToast: null,
  openModal: null,
  closeModal: null
};

export async function mountAdminApp(user, helpers) {
  AdminApp.user = user;
  AdminApp.onLogout = helpers.onLogout;
  AdminApp.showToast = helpers.showToast;
  AdminApp.openModal = helpers.openModal;
  AdminApp.closeModal = helpers.closeModal;
  await refreshOverview();
  renderAdminShell();
}

async function refreshOverview() {
  AdminApp.overview = await API.adminOverview();
}

function downloadTextCSV(filename, text) {
  const blob = new Blob([text], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function renderAdminShell() {
  const root = document.getElementById('app-root');
  const ov = AdminApp.overview || {
    totalAccounts: 0, totalTeachers: 0, totalClasses: 0, totalPoints: 0, totalCertificates: 0, totalGoldCups: 0,
    accounts: [], teachers: [], classes: []
  };

  const filteredAccounts = (ov.accounts || []).filter(a =>
    !AdminApp.searchQuery ||
    a.account_number.includes(AdminApp.searchQuery.trim()) ||
    (a.class_name || '').toLowerCase().includes(AdminApp.searchQuery.trim().toLowerCase())
  );

  root.innerHTML = `
    <header class="app-header">
      <div class="header-inner" style="padding-bottom:12px">
        <div class="brand-row" style="margin-bottom:0">
          <div class="brand-title">
            <span class="brand-badge teal">Site Admin</span>
            <h1>Algebra 2 Teachers, Classes &amp; 5-Digit Student Accounts</h1>
          </div>
          <div class="header-actions">
            <span class="pill-stat">Account Numbers Only · 5-Digit IDs</span>
            <a class="btn btn-sm btn-teal" href="/api/admin/accounts/export-csv" download>⬇ Download All Students CSV</a>
            <button class="btn btn-sm" id="adm-chg-pw">🔑 Admin Password</button>
            <button class="btn btn-sm" id="adm-logout">Sign Out</button>
          </div>
        </div>
      </div>
    </header>

    <main class="main-container">
      <div class="section-hero">
        <div>
          <h2>System Administration</h2>
          <p>Create teacher accounts, organize classes with multiple co-teachers, generate 5-digit numeric student accounts, and batch adjust points.</p>
        </div>
        <div class="grid-4" style="gap:10px">
          <div class="organizer-box" style="background:#fff"><div class="box-label">Teachers</div><div style="font-size:1.2rem;font-weight:800">${ov.totalTeachers}</div></div>
          <div class="organizer-box" style="background:#fff"><div class="box-label">Classes</div><div style="font-size:1.2rem;font-weight:800">${ov.totalClasses}</div></div>
          <div class="organizer-box" style="background:#fff"><div class="box-label">5-Digit Students</div><div style="font-size:1.2rem;font-weight:800">${ov.totalAccounts}</div></div>
          <div class="organizer-box" style="background:#fff"><div class="box-label">Total Points</div><div style="font-size:1.2rem;font-weight:800">⭐ ${ov.totalPoints}</div></div>
        </div>
      </div>

      <div class="grid-2">
        <!-- 1. Teacher Accounts Management -->
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">1. Create &amp; Manage Teacher Accounts</h3>
            <span class="badge badge-indigo">Teachers</span>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px">
            <input type="text" id="t-uname" placeholder="Username (e.g., msmith)" style="flex:1;min-width:140px">
            <input type="text" id="t-dname" placeholder="Display name (e.g., Ms. Smith)" style="flex:1;min-width:150px">
            <input type="text" id="t-pw" placeholder="Password (optional)" style="width:150px">
            <button class="btn btn-primary" id="btn-create-teacher">+ Create Teacher</button>
          </div>

          ${AdminApp.lastTeacherCreated ? `
            <div class="feedback show ok" style="margin-bottom:12px">
              ✓ Created teacher <strong>${escHtml(AdminApp.lastTeacherCreated.displayName)}</strong>
              (username: <code>${escHtml(AdminApp.lastTeacherCreated.username)}</code>, password: <code>${escHtml(AdminApp.lastTeacherCreated.password)}</code>)
            </div>` : ''}

          ${(ov.teachers || []).length === 0 ? '<p style="font-size:0.84rem;color:var(--text-muted)">No teacher accounts created yet.</p>' : `
            <div style="max-height:240px;overflow-y:auto">
              <table class="data-table">
                <thead><tr><th>Teacher</th><th>Classes</th><th>Status</th><th>Actions</th></tr></thead>
                <tbody>
                  ${ov.teachers.map(t => `
                    <tr>
                      <td><strong>${escHtml(t.displayName)}</strong><br><span style="font-size:0.76rem;color:var(--text-muted)">@${escHtml(t.username)}</span></td>
                      <td style="font-size:0.8rem">${t.classes.length ? t.classes.map(c => escHtml(c.name)).join(', ') : 'None'}</td>
                      <td><span class="badge ${t.isActive ? 'badge-emerald' : 'badge-rose'}">${t.isActive ? 'Active' : 'Disabled'}</span></td>
                      <td>
                        <div style="display:flex;gap:4px">
                          <button class="btn btn-sm" data-trstpw="${t.id}">Reset PW</button>
                          <button class="btn btn-sm" data-ttog="${t.id}">${t.isActive ? 'Disable' : 'Enable'}</button>
                        </div>
                      </td>
                    </tr>`).join('')}
                </tbody>
              </table>
            </div>`}
        </div>

        <!-- 2. Classes & Multi-Teacher Assignment -->
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">2. Classes &amp; Multi-Teacher Assignment</h3>
            <span class="badge badge-teal">Co-Teaching Supported</span>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px">
            <input type="text" id="cl-name" placeholder="Class name (e.g., Alg 2 Period 1)" style="flex:1;min-width:190px">
            <button class="btn btn-primary" id="btn-create-class">+ Create Class</button>
          </div>
          ${(ov.classes || []).length === 0 ? '<p style="font-size:0.84rem;color:var(--text-muted)">No classes created yet.</p>' : `
            <div style="max-height:270px;overflow-y:auto;display:flex;flex-direction:column;gap:10px">
              ${ov.classes.map(cl => {
                const unassigned = (ov.teachers || []).filter(t => t.isActive && !cl.teachers.some(at => at.id === t.id));
                return `
                  <div style="border:1px solid var(--border);border-radius:8px;padding:10px 12px;background:#fff">
                    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
                      <strong>${escHtml(cl.name)}</strong>
                      <span class="pill-stat">${cl.studentCount} student(s)</span>
                    </div>
                    <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px">
                      ${cl.teachers.length === 0 ? '<span style="font-size:0.78rem;color:var(--text-muted)">No teachers assigned</span>' : cl.teachers.map(t => `
                        <span class="pill-stat" style="display:inline-flex;align-items:center;gap:5px">
                          ${escHtml(t.displayName)}
                          <button class="btn btn-sm" style="padding:1px 6px;font-size:0.7rem" data-rm-cl="${cl.id}" data-rm-t="${t.id}">✕</button>
                        </span>`).join('')}
                    </div>
                    ${unassigned.length ? `
                      <div style="display:flex;gap:6px;align-items:center">
                        <select data-add-sel="${cl.id}" style="font-size:0.8rem">
                          <option value="">-- Add teacher --</option>
                          ${unassigned.map(t => `<option value="${t.id}">${escHtml(t.displayName)} (@${escHtml(t.username)})</option>`).join('')}
                        </select>
                        <button class="btn btn-sm btn-teal" data-add-btn="${cl.id}">+ Assign</button>
                      </div>` : ''}
                  </div>`;
              }).join('')}
            </div>`}
        </div>
      </div>

      <div class="grid-2">
        <!-- 3. Generate 5-Digit Student Accounts -->
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">3. Generate 5-Digit Student Accounts</h3>
            <span class="badge badge-indigo">Digits Only (10000–99999)</span>
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:flex-end;margin-bottom:12px">
            <label style="font-size:0.82rem;font-weight:700">How many?<br>
              <input id="gen-cnt" class="compact" type="number" min="1" max="200" value="10">
            </label>
            <label style="font-size:0.82rem;font-weight:700">Assign to Class (optional)<br>
              <select id="gen-class">
                <option value="">Unassigned</option>
                ${(ov.classes || []).map(c => `<option value="${c.id}">${escHtml(c.name)}</option>`).join('')}
              </select>
            </label>
            <button class="btn btn-primary" id="btn-gen-accts">+ Generate 5-Digit Accounts</button>
          </div>
          <p style="font-size:0.82rem;color:var(--text-muted);margin:0 0 10px">
            Every generated student account is strictly a 5-digit number with no letters or symbols.
          </p>

          ${AdminApp.lastGenerated.length ? `
            <div style="background:var(--emerald-soft);border:1px solid #6EE7B7;border-radius:8px;padding:12px">
              <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px">
                <strong>✓ Created ${AdminApp.lastGenerated.length} 5-Digit Accounts</strong>
                <button class="btn btn-sm btn-teal" id="btn-dl-batch">⬇ Download New Batch CSV</button>
              </div>
              <div style="max-height:170px;overflow-y:auto;background:#fff;border-radius:6px;padding:6px">
                <table class="data-table">
                  <thead><tr><th>Account Number</th><th>Password</th><th>Class</th></tr></thead>
                  <tbody>
                    ${AdminApp.lastGenerated.map(a => `<tr><td style="font-family:var(--font-mono);font-weight:700">${escHtml(a.accountNumber)}</td><td style="font-family:var(--font-mono)">${escHtml(a.password)}</td><td>${escHtml(a.className || 'Unassigned')}</td></tr>`).join('')}
                  </tbody>
                </table>
              </div>
            </div>` : ''}
        </div>

        <!-- 4. Batch Points CSV Upload -->
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">4. Batch Add / Subtract Points via CSV</h3>
            <button class="btn btn-sm" id="btn-sample-csv">⬇ Sample CSV</button>
          </div>
          <p style="font-size:0.82rem;color:var(--text-muted);margin-top:0">
            <strong>Column A</strong> = 5-digit account number, <strong>Column B</strong> = points delta (positive adds, negative subtracts).
          </p>
          <div class="upload-box">
            <input type="file" id="csv-file-inp" accept=".csv,text/csv">
          </div>
          <div class="form-group">
            <label>Or paste CSV rows directly:</label>
            <textarea id="csv-text-inp" rows="3" style="width:100%;font-size:0.84rem" placeholder="account_number,points&#10;12345,25&#10;54321,-10">${escHtml(AdminApp.batchCsvText)}</textarea>
          </div>
          <div class="form-group">
            <label>Reason (no student names):</label>
            <input type="text" id="csv-reason" value="Admin CSV points update" style="width:100%">
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn btn-primary" id="btn-csv-preview">Preview Batch</button>
            ${AdminApp.batchPreview && AdminApp.batchPreview.validCount > 0 ? `<button class="btn btn-emerald" id="btn-csv-apply">✓ Apply to ${AdminApp.batchPreview.validCount} Account(s)</button>` : ''}
          </div>
          ${AdminApp.batchPreview ? `
            <div style="margin-top:10px">
              <div class="feedback show ${AdminApp.batchPreview.errorCount ? 'trap' : 'ok'}">
                Valid: <strong>${AdminApp.batchPreview.validCount}</strong> · Errors: <strong>${AdminApp.batchPreview.errorCount}</strong>
              </div>
              ${AdminApp.batchPreview.errors?.length ? `<ul style="font-size:0.8rem;color:var(--rose);margin:6px 0;padding-left:18px">${AdminApp.batchPreview.errors.map(er => `<li>Line ${er.line}: ${escHtml(er.error)}</li>`).join('')}</ul>` : ''}
            </div>` : ''}
        </div>
      </div>

      <!-- 5. All Student Accounts Table -->
      <div class="card">
        <div class="card-header">
          <h3 class="card-title">5. All 5-Digit Student Accounts &amp; Statistics (${filteredAccounts.length})</h3>
          <div style="display:flex;gap:8px;align-items:center">
            <input type="text" id="adm-search" placeholder="Filter # or class..." value="${escHtml(AdminApp.searchQuery)}" style="width:185px">
            <button class="btn btn-sm" id="adm-refresh">↻ Refresh</button>
          </div>
        </div>
        ${filteredAccounts.length === 0 ? '<p style="color:var(--text-muted);font-size:0.88rem">No student accounts yet.</p>' : `
          <div style="overflow-x:auto">
            <table class="data-table">
              <thead>
                <tr><th>Account #</th><th>Class</th><th>Points</th><th>Practice</th><th>Certs</th><th>Cups (G/S/B)</th><th>Tests</th><th>Actions</th></tr>
              </thead>
              <tbody>
                ${filteredAccounts.map(a => `
                  <tr>
                    <td style="font-family:var(--font-mono);font-weight:800">#${escHtml(a.account_number)}</td>
                    <td>
                      <select data-assign-stu="${a.account_number}" style="font-size:0.78rem;padding:4px 6px">
                        <option value="">Unassigned</option>
                        ${(ov.classes || []).map(c => `<option value="${c.id}" ${a.class_id === c.id ? 'selected' : ''}>${escHtml(c.name)}</option>`).join('')}
                      </select>
                    </td>
                    <td><strong>⭐ ${a.points}</strong></td>
                    <td>${a.practice_solved}</td>
                    <td>${a.cert_count} / 12</td>
                    <td>🥇${a.gold_cups} · 🥈${a.silver_cups} · 🥉${a.bronze_cups}</td>
                    <td>${a.assessment_count}</td>
                    <td>
                      <div style="display:flex;gap:6px;flex-wrap:wrap">
                        <button class="btn btn-sm btn-primary" data-pts="${a.account_number}">± Points</button>
                        <button class="btn btn-sm" data-stats="${a.account_number}">Stats</button>
                        <button class="btn btn-sm" data-rstpw="${a.account_number}">Reset PW</button>
                      </div>
                    </td>
                  </tr>`).join('')}
              </tbody>
            </table>
          </div>`}
      </div>
    </main>`;

  root.querySelector('#adm-logout').onclick = AdminApp.onLogout;
  root.querySelector('#adm-refresh').onclick = async () => { await refreshOverview(); renderAdminShell(); };
  root.querySelector('#adm-search').oninput = (e) => { AdminApp.searchQuery = e.target.value; renderAdminShell(); };

  root.querySelector('#btn-create-teacher').onclick = async () => {
    const username = root.querySelector('#t-uname').value.trim();
    const displayName = root.querySelector('#t-dname').value.trim() || username;
    const password = root.querySelector('#t-pw').value.trim();
    try {
      const res = await API.adminCreateTeacher(username, displayName, password);
      AdminApp.lastTeacherCreated = res;
      await refreshOverview();
      AdminApp.showToast(`✓ Created teacher @${res.username}.`);
      renderAdminShell();
    } catch (e) { AdminApp.showToast(e.message); }
  };

  root.querySelectorAll('[data-trstpw]').forEach(btn => btn.onclick = async () => {
    try {
      const res = await API.adminResetTeacherPassword(Number(btn.dataset.trstpw));
      const box = document.createElement('div');
      box.innerHTML = `<p style="margin-top:0">New password for teacher <strong>${escHtml(res.displayName)}</strong> (@${escHtml(res.username)}):</p><div class="math-block">${escHtml(res.password)}</div>`;
      AdminApp.openModal('Teacher Password Reset', box);
    } catch (e) { AdminApp.showToast(e.message); }
  });

  root.querySelectorAll('[data-ttog]').forEach(btn => btn.onclick = async () => {
    try {
      await API.adminToggleTeacherActive(Number(btn.dataset.ttog));
      await refreshOverview();
      renderAdminShell();
    } catch (e) { AdminApp.showToast(e.message); }
  });

  root.querySelector('#btn-create-class').onclick = async () => {
    const name = root.querySelector('#cl-name').value.trim();
    if (!name) return AdminApp.showToast('Enter a class name.');
    try {
      await API.adminCreateClass(name, []);
      await refreshOverview();
      AdminApp.showToast(`✓ Created class "${name}".`);
      renderAdminShell();
    } catch (e) { AdminApp.showToast(e.message); }
  };

  root.querySelectorAll('[data-add-btn]').forEach(btn => btn.onclick = async () => {
    const cid = Number(btn.dataset.addBtn);
    const tid = Number(root.querySelector(`[data-add-sel="${cid}"]`).value);
    if (!tid) return;
    try {
      await API.adminAssignTeacherToClass(cid, tid);
      await refreshOverview();
      renderAdminShell();
    } catch (e) { AdminApp.showToast(e.message); }
  });

  root.querySelectorAll('[data-rm-cl]').forEach(btn => btn.onclick = async () => {
    try {
      await API.adminRemoveTeacherFromClass(Number(btn.dataset.rmCl), Number(btn.dataset.rmT));
      await refreshOverview();
      renderAdminShell();
    } catch (e) { AdminApp.showToast(e.message); }
  });

  root.querySelector('#btn-gen-accts').onclick = async () => {
    const count = Number(root.querySelector('#gen-cnt').value) || 1;
    const classId = root.querySelector('#gen-class').value || null;
    try {
      const res = await API.adminGenerateAccounts(count, classId);
      AdminApp.lastGenerated = res.accounts || [];
      await refreshOverview();
      AdminApp.showToast(`✓ Generated ${res.count} 5-digit accounts.`);
      renderAdminShell();
    } catch (e) { AdminApp.showToast(e.message); }
  };

  const dlBatchBtn = root.querySelector('#btn-dl-batch');
  if (dlBatchBtn) {
    dlBatchBtn.onclick = () => {
      const lines = ['account_number,password,class_name', ...AdminApp.lastGenerated.map(a => `${a.accountNumber},${a.password},"${(a.className || 'Unassigned').replace(/"/g, '""')}"`)];
      downloadTextCSV(`new-5digit-accounts-${new Date().toISOString().slice(0, 10)}.csv`, lines.join('\r\n') + '\r\n');
    };
  }

  root.querySelectorAll('[data-assign-stu]').forEach(sel => sel.onchange = async () => {
    try {
      await API.adminAssignStudentClass(sel.dataset.assignStu, sel.value ? Number(sel.value) : null);
      await refreshOverview();
      AdminApp.showToast(`✓ Updated class for #${sel.dataset.assignStu}.`);
      renderAdminShell();
    } catch (e) { AdminApp.showToast(e.message); }
  });

  root.querySelector('#btn-sample-csv').onclick = () => {
    const sampleAcct = ov.accounts[0]?.account_number || '10001';
    downloadTextCSV('points-batch-sample.csv', `account_number,points\r\n${sampleAcct},25\r\n${sampleAcct},-10\r\n`);
  };
  root.querySelector('#csv-file-inp').onchange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => { AdminApp.batchCsvText = String(reader.result || ''); AdminApp.batchPreview = null; renderAdminShell(); };
    reader.readAsText(file);
  };
  root.querySelector('#csv-text-inp').oninput = (e) => { AdminApp.batchCsvText = e.target.value; AdminApp.batchPreview = null; };
  root.querySelector('#btn-csv-preview').onclick = async () => {
    try {
      AdminApp.batchPreview = await API.adminBatchCsv(root.querySelector('#csv-text-inp').value, root.querySelector('#csv-reason').value, true);
      renderAdminShell();
    } catch (e) { AdminApp.showToast(e.message); }
  };
  const applyBtn = root.querySelector('#btn-csv-apply');
  if (applyBtn) {
    applyBtn.onclick = async () => {
      try {
        const res = await API.adminBatchCsv(root.querySelector('#csv-text-inp').value, root.querySelector('#csv-reason').value, false);
        AdminApp.batchPreview = null; AdminApp.batchCsvText = '';
        await refreshOverview();
        AdminApp.showToast(`✓ Updated points for ${res.appliedCount} account(s).`);
        renderAdminShell();
      } catch (e) { AdminApp.showToast(e.message); }
    };
  }

  root.querySelectorAll('[data-pts]').forEach(btn => btn.onclick = () => {
    const acctNum = btn.dataset.pts;
    const body = document.createElement('div');
    body.innerHTML = `
      <div class="form-group"><label>Add / Subtract Points (+/-):</label><input id="adj-delta" type="number" value="10" style="width:100%"></div>
      <div class="form-group"><label>Reason (no student names):</label><input id="adj-reason" type="text" value="Admin adjustment" style="width:100%"></div>
      <button class="btn btn-primary" id="adj-save">Apply Adjustment</button>`;
    body.querySelector('#adj-save').onclick = async () => {
      try {
        const res = await API.adminAdjustPoints(acctNum, Number(body.querySelector('#adj-delta').value), body.querySelector('#adj-reason').value);
        AdminApp.closeModal();
        await refreshOverview();
        AdminApp.showToast(`Account #${acctNum}: ${res.previousPoints} → ${res.newPoints} pts`);
        renderAdminShell();
      } catch (e) { AdminApp.showToast(e.message); }
    };
    AdminApp.openModal(`Adjust Points · Account #${acctNum}`, body);
  });

  root.querySelectorAll('[data-rstpw]').forEach(btn => btn.onclick = async () => {
    try {
      const res = await API.adminResetPassword(btn.dataset.rstpw);
      const box = document.createElement('div');
      box.innerHTML = `<p style="margin-top:0">New password for <strong>Account #${escHtml(res.accountNumber)}</strong>:</p><div class="math-block">${escHtml(res.password)}</div>`;
      AdminApp.openModal(`Password Reset · #${res.accountNumber}`, box);
    } catch (e) { AdminApp.showToast(e.message); }
  });

  root.querySelectorAll('[data-stats]').forEach(btn => btn.onclick = async () => {
    const acctNum = btn.dataset.stats;
    try {
      const st = await API.adminAccountStats(acctNum);
      const box = document.createElement('div');
      box.innerHTML = `
        <div class="grid-3" style="margin-bottom:12px">
          <div class="organizer-box"><div class="box-label">Points</div><strong>⭐ ${st.points}</strong></div>
          <div class="organizer-box"><div class="box-label">Certificates</div><strong>${st.trophySummary.certificates}/12</strong></div>
          <div class="organizer-box"><div class="box-label">Cups</div><strong>🥇${st.trophySummary.gold} 🥈${st.trophySummary.silver} 🥉${st.trophySummary.bronze}</strong></div>
        </div>
        <h4>Recent Assessments</h4>
        ${st.assessments.length === 0 ? '<p style="font-size:0.84rem;color:var(--text-muted)">No assessments yet.</p>' : `
          <table class="data-table"><thead><tr><th>Module</th><th>Assessment</th><th>Score / Calibration</th><th>Date</th></tr></thead>
            <tbody>${st.assessments.map(a => {
              const fmtMod = `Module ${String(a.module_id || '').replace(/^mod/i, '')}`;
              const fmtType = a.assessment_type === 'section_quiz'
                ? `Section ${String(a.section_id || '').replace(/^sec/i, '')} Review`
                : a.assessment_type === 'diagnostic'
                ? 'Diagnostic'
                : a.assessment_type === 'testA'
                ? 'Practice Test A'
                : a.assessment_type === 'testB'
                ? 'Practice Test B'
                : a.assessment_type;
              let detail = `${a.score}/${a.total}`;
              if (a.assessment_type === 'diagnostic' && a.diagnosticSummary) {
                const ds = a.diagnosticSummary;
                const mc = ds.masteryCounts || {};
                detail = `<strong>${ds.readinessScore}% Ready</strong> (Original: ${mc.high || 0}, Bridge: ${mc.medium || 0}, Foundation: ${mc.easy || 0}, Needs Review: ${mc.none || 0})${ds.avgConfidence !== null && ds.avgConfidence !== undefined ? ` · Confidence ${ds.avgConfidence}/5` : ''}${ds.calibrationCounts?.misconceptionAlert ? ` · <span class="badge badge-rose">⚠ ${ds.calibrationCounts.misconceptionAlert} Double-Check</span>` : ''}`;
              }
              return `<tr><td>${escHtml(fmtMod)}</td><td>${escHtml(fmtType)}</td><td>${detail}</td><td>${new Date(a.submitted_at).toLocaleDateString()}</td></tr>`;
            }).join('')}</tbody>
          </table>`}
        ${(() => {
          const diags = st.assessments.filter(a => a.assessment_type === 'diagnostic' && a.diagnosticSummary);
          if (diags.length === 0) return '';
          const latest = diags[0];
          const ds = latest.diagnosticSummary;
          const tierWord = (lvl) => lvl === 'high' ? 'Original' : lvl === 'medium' ? 'Bridge' : lvl === 'easy' ? 'Foundation' : 'Needs Foundation Review';
          return `
            <div class="two-box-grid" style="margin-top:10px">
              <div class="organizer-box" style="background:#ECFDF5">
                <div class="box-label">Latest Diagnostic Strengths (Module ${escHtml(String(latest.module_id || '').replace(/^mod/i, ''))})</div>
                ${(ds.strengths || []).length === 0 ? '<div style="font-size:0.78rem;color:var(--text-muted)">None on Original questions yet</div>' : `
                  <ul style="margin:4px 0 0 15px;font-size:0.78rem">
                    ${ds.strengths.slice(0, 5).map(s => `<li>Question ${s.num} ${escHtml(s.skill)}${s.confidence !== null ? ` (${s.confidence}/5)` : ''}</li>`).join('')}
                  </ul>`}
              </div>
              <div class="organizer-box" style="background:#FFF1F2">
                <div class="box-label">Priority Topics to Review (${(ds.weaknesses || []).length})</div>
                ${(ds.weaknesses || []).length === 0 ? '<div style="font-size:0.78rem;color:#065F46">No gaps flagged!</div>' : `
                  <ul style="margin:4px 0 0 15px;font-size:0.78rem">
                    ${ds.weaknesses.slice(0, 5).map(w => `<li><strong>Question ${w.num}</strong> ${escHtml(w.skill)} · ${tierWord(w.masteredLevel)}${w.confidence !== null ? ` (Confidence ${w.confidence}/5)` : ''}${w.calibration === 'misconception_alert' ? ' ⚠' : ''}</li>`).join('')}
                  </ul>`}
              </div>
            </div>`;
        })()}`;
      AdminApp.openModal(`Account #${acctNum} Statistics`, box);
    } catch (e) { AdminApp.showToast(e.message); }
  });

  root.querySelector('#adm-chg-pw').onclick = () => {
    const box = document.createElement('div');
    box.innerHTML = `
      <div class="form-group"><label>Current Password</label><input id="cur-pw" type="password"></div>
      <div class="form-group"><label>New Password (min 6 chars)</label><input id="new-pw" type="password"></div>
      <button class="btn btn-primary" id="save-pw">Update Admin Password</button>`;
    box.querySelector('#save-pw').onclick = async () => {
      try {
        await API.adminChangePassword(box.querySelector('#cur-pw').value, box.querySelector('#new-pw').value);
        AdminApp.closeModal();
        AdminApp.showToast('✓ Admin password updated.');
      } catch (e) { AdminApp.showToast(e.message); }
    };
    AdminApp.openModal('Change Admin Password', box);
  };
}
