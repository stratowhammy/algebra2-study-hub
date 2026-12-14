import { API } from './api.js';
import { escHtml } from './math-utils.js';

export const TeacherApp = {
  user: null,
  overview: null,
  selectedClassId: null,
  classActivity: null,
  lastGenerated: [],
  batchCsvText: '',
  batchPreview: null,
  searchQuery: '',
  onLogout: null,
  showToast: null,
  openModal: null,
  closeModal: null
};

export async function mountTeacherApp(user, helpers) {
  TeacherApp.user = user;
  TeacherApp.onLogout = helpers.onLogout;
  TeacherApp.showToast = helpers.showToast;
  TeacherApp.openModal = helpers.openModal;
  TeacherApp.closeModal = helpers.closeModal;
  TeacherApp.selectedClassId = null;
  TeacherApp.classActivity = null;
  TeacherApp.lastGenerated = [];
  await refreshTeacherOverview();
  renderTeacherShell();
}

async function refreshTeacherOverview() {
  TeacherApp.overview = await API.teacherOverview();
  const classes = TeacherApp.overview.classes || [];
  if (classes.length > 0) {
    const stillExists = classes.some(c => c.id === TeacherApp.selectedClassId);
    if (!stillExists) TeacherApp.selectedClassId = classes[0].id;
    TeacherApp.classActivity = await API.teacherClassActivity(TeacherApp.selectedClassId);
  } else {
    TeacherApp.selectedClassId = null;
    TeacherApp.classActivity = null;
  }
}

async function selectClass(classId) {
  TeacherApp.selectedClassId = Number(classId);
  TeacherApp.lastGenerated = [];
  TeacherApp.classActivity = await API.teacherClassActivity(TeacherApp.selectedClassId);
  renderTeacherShell();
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

function renderTeacherShell() {
  const root = document.getElementById('app-root');
  const ov = TeacherApp.overview || { teacher: TeacherApp.user, classes: [], allTeachers: [], accounts: [] };
  const classes = ov.classes || [];
  const act = TeacherApp.classActivity;
  const activeClass = classes.find(c => c.id === TeacherApp.selectedClassId) || null;

  const filteredStudents = (act?.students || []).filter(s =>
    !TeacherApp.searchQuery || s.account_number.includes(TeacherApp.searchQuery.trim())
  );

  const otherTeachers = (ov.allTeachers || []).filter(t =>
    !activeClass || !activeClass.teachers.some(at => at.id === t.id)
  );

  root.innerHTML = `
    <header class="app-header">
      <div class="header-inner" style="padding-bottom:12px">
        <div class="brand-row" style="margin-bottom:0">
          <div class="brand-title">
            <span class="brand-badge teal">Teacher Portal</span>
            <h1>${escHtml(ov.teacher?.displayName || ov.teacher?.username || 'Teacher')} (@${escHtml(ov.teacher?.username || '')})</h1>
          </div>
          <div class="header-actions">
            <span class="pill-stat">${classes.length} Class(es) · ${(ov.accounts || []).length} Student(s)</span>
            <a class="btn btn-sm btn-teal" href="/api/teacher/accounts/export-csv" download>⬇ Export All My Classes CSV</a>
            <button class="btn btn-sm" id="tch-chg-pw">🔑 Password</button>
            <button class="btn btn-sm" id="tch-logout">Sign Out</button>
          </div>
        </div>
      </div>
    </header>

    <main class="main-container">
      <div class="grid-2">
        <!-- My Classes & Create Class -->
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">1. My Classes</h3>
            <span class="badge badge-indigo">Multi-Teacher Supported</span>
          </div>

          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px">
            <input type="text" id="new-class-name" placeholder="New class name (e.g., Period 2 Alg 2)" style="flex:1;min-width:200px">
            <button class="btn btn-primary" id="btn-create-class">+ Create Class</button>
          </div>

          ${classes.length === 0 ? `
            <div class="feedback show trap">You don’t have any classes yet. Create a class above or ask an admin to assign you to one!</div>
          ` : `
            <div style="display:flex;flex-direction:column;gap:8px">
              ${classes.map(cl => `
                <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;padding:11px 14px;border:1.5px solid ${cl.id === TeacherApp.selectedClassId ? 'var(--primary)' : 'var(--border)'};border-radius:10px;background:${cl.id === TeacherApp.selectedClassId ? 'var(--primary-soft)' : '#fff'};cursor:pointer" data-sel-class="${cl.id}">
                  <div>
                    <div style="font-weight:700;font-size:0.95rem">${escHtml(cl.name)}</div>
                    <div style="font-size:0.78rem;color:var(--text-muted)">
                      ${cl.studentCount} student(s) · ⭐ ${cl.totalPoints} pts · ${cl.totalAssessments} assessments · Teachers: ${cl.teachers.map(t => escHtml(t.displayName)).join(', ')}
                    </div>
                  </div>
                  <span class="badge ${cl.id === TeacherApp.selectedClassId ? 'badge-indigo' : 'badge-teal'}">${cl.id === TeacherApp.selectedClassId ? 'Selected' : 'View'}</span>
                </div>`).join('')}
            </div>`}
        </div>

        <!-- Generate 5-Digit Student Accounts & Export CSV -->
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">2. Generate 5-Digit Students &amp; Export CSV</h3>
            <span class="badge badge-teal">Digits Only (10000–99999)</span>
          </div>

          ${!activeClass ? '<p style="color:var(--text-muted);font-size:0.88rem">Select or create a class first to generate 5-digit student accounts.</p>' : `
            <p style="font-size:0.84rem;color:var(--text-muted);margin-top:0">
              Generating into <strong>${escHtml(activeClass.name)}</strong>. Every student gets a unique 5-digit numeric account number and readable password.
            </p>
            <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:flex-end;margin-bottom:14px">
              <label style="font-size:0.82rem;font-weight:700">How many students?<br>
                <input id="tch-gen-cnt" class="compact" type="number" min="1" max="200" value="10">
              </label>
              <button class="btn btn-primary" id="btn-tch-gen">+ Generate 5-Digit Accounts</button>
              <a class="btn btn-teal" href="/api/teacher/classes/${activeClass.id}/export-csv" download>⬇ Export Class CSV</a>
            </div>

            ${TeacherApp.lastGenerated.length ? `
              <div style="background:var(--emerald-soft);border:1px solid #6EE7B7;border-radius:8px;padding:12px">
                <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px">
                  <strong>✓ Generated ${TeacherApp.lastGenerated.length} 5-Digit Accounts</strong>
                  <button class="btn btn-sm btn-teal" id="btn-tch-dl-batch">⬇ Download New Batch CSV</button>
                </div>
                <div style="max-height:150px;overflow-y:auto;background:#fff;border-radius:6px;padding:6px">
                  <table class="data-table">
                    <thead><tr><th>Account #</th><th>Password</th></tr></thead>
                    <tbody>
                      ${TeacherApp.lastGenerated.map(a => `<tr><td style="font-family:var(--font-mono);font-weight:700">${escHtml(a.accountNumber)}</td><td style="font-family:var(--font-mono)">${escHtml(a.password)}</td></tr>`).join('')}
                    </tbody>
                  </table>
                </div>
              </div>` : ''}

            <div style="margin-top:16px;padding-top:14px;border-top:1px solid var(--border)">
              <div style="font-size:0.84rem;font-weight:700;margin-bottom:8px">Teachers Assigned to ${escHtml(activeClass.name)}:</div>
              <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px">
                ${activeClass.teachers.map(t => `
                  <span class="pill-stat" style="display:inline-flex;align-items:center;gap:6px">
                    ${escHtml(t.displayName)} (@${escHtml(t.username)})
                    ${activeClass.teachers.length > 1 ? `<button class="btn btn-sm" style="padding:1px 6px;font-size:0.72rem" data-rm-coteach="${t.id}" title="Remove teacher">✕</button>` : ''}
                  </span>`).join('')}
              </div>
              ${otherTeachers.length ? `
                <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
                  <select id="add-coteach-sel" style="font-size:0.84rem">
                    <option value="">-- Assign co-teacher --</option>
                    ${otherTeachers.map(t => `<option value="${t.id}">${escHtml(t.displayName)} (@${escHtml(t.username)})</option>`).join('')}
                  </select>
                  <button class="btn btn-sm btn-primary" id="btn-add-coteach">+ Add Co-Teacher</button>
                </div>` : '<div style="font-size:0.78rem;color:var(--text-muted)">All active teachers are already assigned to this class.</div>'}
            </div>
          `}
        </div>
      </div>

      ${activeClass && act ? `
        <!-- Class Summary & Activity -->
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">3. Class Stats &amp; Activity · ${escHtml(activeClass.name)}</h3>
            <button class="btn btn-sm" id="btn-refresh-act">↻ Refresh Activity</button>
          </div>
          <div class="grid-4" style="margin-bottom:18px">
            <div class="organizer-box"><div class="box-label">Students</div><strong style="font-size:1.2rem">${act.summary.studentCount}</strong></div>
            <div class="organizer-box"><div class="box-label">Total / Avg Points</div><strong style="font-size:1.2rem">⭐ ${act.summary.totalPoints} (${act.summary.avgPoints})</strong></div>
            <div class="organizer-box"><div class="box-label">Practice / Tests</div><strong style="font-size:1.2rem">${act.summary.totalPracticeSolved} / ${act.summary.totalAssessments}</strong></div>
            <div class="organizer-box"><div class="box-label">Certs &amp; Cups</div><strong style="font-size:1.05rem">${act.summary.totalCertificates} · 🥇${act.summary.goldCups} 🥈${act.summary.silverCups} 🥉${act.summary.bronzeCups}</strong></div>
          </div>

          <div class="grid-2">
            <div>
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;gap:8px">
                <strong>Class Student Roster &amp; Stats (${filteredStudents.length})</strong>
                <input type="text" id="tch-search" placeholder="Filter 5-digit #..." value="${escHtml(TeacherApp.searchQuery)}" style="width:155px">
              </div>
              ${filteredStudents.length === 0 ? '<p style="font-size:0.84rem;color:var(--text-muted)">No students in this class yet.</p>' : `
                <div style="overflow-x:auto;max-height:380px;overflow-y:auto">
                  <table class="data-table">
                    <thead><tr><th>Acct #</th><th>Pts</th><th>Prac</th><th>Certs / Cups</th><th>Tests</th><th>Actions</th></tr></thead>
                    <tbody>
                      ${filteredStudents.map(s => `
                        <tr>
                          <td style="font-family:var(--font-mono);font-weight:800">#${escHtml(s.account_number)}</td>
                          <td><strong>⭐ ${s.points}</strong></td>
                          <td>${s.practice_solved}</td>
                          <td>${s.cert_count} (🥇${s.gold_cups}🥈${s.silver_cups}🥉${s.bronze_cups})</td>
                          <td>${s.assessment_count}</td>
                          <td>
                            <div style="display:flex;gap:4px;flex-wrap:wrap">
                              <button class="btn btn-sm" data-tstats="${s.account_number}">Stats</button>
                              <button class="btn btn-sm btn-primary" data-tpts="${s.account_number}">± Pts</button>
                              <button class="btn btn-sm" data-trst="${s.account_number}">Reset PW</button>
                            </div>
                          </td>
                        </tr>`).join('')}
                    </tbody>
                  </table>
                </div>`}
            </div>

            <div>
              <strong style="display:block;margin-bottom:8px">Recent Class Activity</strong>
              ${act.recentActivity.length === 0 ? '<p style="font-size:0.84rem;color:var(--text-muted)">No class activity recorded yet.</p>' : `
                <div style="overflow-x:auto;max-height:380px;overflow-y:auto">
                  <table class="data-table">
                    <thead><tr><th>Account</th><th>Event</th><th>When</th></tr></thead>
                    <tbody>
                      ${act.recentActivity.map(ev => `
                        <tr>
                          <td style="font-family:var(--font-mono);font-weight:700">#${escHtml(ev.accountNumber)}</td>
                          <td style="font-size:0.82rem">
                            <span class="badge ${ev.kind === 'certificate' ? 'badge-amber' : ev.kind === 'assessment' ? 'badge-indigo' : 'badge-teal'}" style="margin-right:4px">${escHtml(ev.kind)}</span>
                            ${escHtml(ev.detail)}
                          </td>
                          <td style="font-size:0.75rem;white-space:nowrap">${new Date(ev.ts).toLocaleString()}</td>
                        </tr>`).join('')}
                    </tbody>
                  </table>
                </div>`}
            </div>
          </div>
        </div>

        <!-- Class-Scoped Batch CSV Points -->
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">4. Batch Add / Subtract Points for My Classes (CSV)</h3>
            <button class="btn btn-sm" id="tch-sample-csv">⬇ Sample CSV</button>
          </div>
          <div class="grid-2">
            <div>
              <input type="file" id="tch-csv-file" accept=".csv,text/csv" style="margin-bottom:8px">
              <textarea id="tch-csv-txt" rows="4" style="width:100%;font-size:0.84rem" placeholder="account_number,points&#10;12345,25&#10;54321,-10">${escHtml(TeacherApp.batchCsvText)}</textarea>
            </div>
            <div>
              <div class="form-group">
                <label>Reason (no student names):</label>
                <input type="text" id="tch-csv-reason" value="Class participation adjustment" style="width:100%">
              </div>
              <div style="display:flex;gap:8px;flex-wrap:wrap">
                <button class="btn btn-primary" id="tch-csv-prev">Preview Batch</button>
                ${TeacherApp.batchPreview && TeacherApp.batchPreview.validCount > 0 ? `<button class="btn btn-emerald" id="tch-csv-apply">✓ Apply to ${TeacherApp.batchPreview.validCount} Account(s)</button>` : ''}
              </div>
              ${TeacherApp.batchPreview ? `
                <div style="margin-top:10px;font-size:0.82rem">
                  <strong>Valid:</strong> ${TeacherApp.batchPreview.validCount} · <strong>Errors:</strong> ${TeacherApp.batchPreview.errorCount}
                  ${TeacherApp.batchPreview.errors?.length ? `<ul style="color:var(--rose);margin:6px 0;padding-left:16px">${TeacherApp.batchPreview.errors.map(er => `<li>Line ${er.line}: ${escHtml(er.error)}</li>`).join('')}</ul>` : ''}
                </div>` : ''}
            </div>
          </div>
        </div>
      ` : ''}
    </main>`;

  root.querySelector('#tch-logout').onclick = TeacherApp.onLogout;

  root.querySelectorAll('[data-sel-class]').forEach(el => {
    el.onclick = () => selectClass(Number(el.dataset.selClass));
  });

  root.querySelector('#btn-create-class').onclick = async () => {
    const name = root.querySelector('#new-class-name').value.trim();
    if (!name) return TeacherApp.showToast('Enter a class name first.');
    try {
      const cl = await API.teacherCreateClass(name, []);
      TeacherApp.selectedClassId = cl.id;
      await refreshTeacherOverview();
      TeacherApp.showToast(`✓ Created class "${cl.name}".`);
      renderTeacherShell();
    } catch (e) {
      TeacherApp.showToast(e.message);
    }
  };

  const genBtn = root.querySelector('#btn-tch-gen');
  if (genBtn && activeClass) {
    genBtn.onclick = async () => {
      const count = Number(root.querySelector('#tch-gen-cnt').value) || 1;
      try {
        const res = await API.teacherGenerateAccounts(activeClass.id, count);
        TeacherApp.lastGenerated = res.accounts || [];
        await refreshTeacherOverview();
        TeacherApp.showToast(`✓ Generated ${res.count} 5-digit accounts in ${activeClass.name}.`);
        renderTeacherShell();
      } catch (e) {
        TeacherApp.showToast(e.message);
      }
    };
  }

  const dlBatch = root.querySelector('#btn-tch-dl-batch');
  if (dlBatch) {
    dlBatch.onclick = () => {
      const lines = ['account_number,password,class_name', ...TeacherApp.lastGenerated.map(a => `${a.accountNumber},${a.password},"${activeClass.name.replace(/"/g, '""')}"`)];
      downloadTextCSV(`class-${activeClass.id}-new-accounts.csv`, lines.join('\r\n') + '\r\n');
    };
  }

  const addCoBtn = root.querySelector('#btn-add-coteach');
  if (addCoBtn && activeClass) {
    addCoBtn.onclick = async () => {
      const tid = Number(root.querySelector('#add-coteach-sel').value);
      if (!tid) return;
      try {
        await API.teacherAssignCoTeacher(activeClass.id, tid);
        await refreshTeacherOverview();
        TeacherApp.showToast('✓ Co-teacher assigned to class.');
        renderTeacherShell();
      } catch (e) {
        TeacherApp.showToast(e.message);
      }
    };
  }

  root.querySelectorAll('[data-rm-coteach]').forEach(btn => {
    btn.onclick = async (ev) => {
      ev.stopPropagation();
      try {
        await API.teacherRemoveCoTeacher(activeClass.id, Number(btn.dataset.rmCoteach));
        await refreshTeacherOverview();
        TeacherApp.showToast('Teacher removed from class.');
        renderTeacherShell();
      } catch (e) {
        TeacherApp.showToast(e.message);
      }
    };
  });

  const refBtn = root.querySelector('#btn-refresh-act');
  if (refBtn && activeClass) {
    refBtn.onclick = async () => {
      TeacherApp.classActivity = await API.teacherClassActivity(activeClass.id);
      renderTeacherShell();
    };
  }

  const searchInp = root.querySelector('#tch-search');
  if (searchInp) {
    searchInp.oninput = (e) => {
      TeacherApp.searchQuery = e.target.value;
      renderTeacherShell();
    };
  }

  root.querySelectorAll('[data-tstats]').forEach(btn => btn.onclick = async () => {
    const acctNum = btn.dataset.tstats;
    try {
      const st = await API.teacherAccountStats(acctNum);
      const box = document.createElement('div');
      box.innerHTML = `
        <div class="grid-3" style="margin-bottom:12px">
          <div class="organizer-box"><div class="box-label">Points</div><strong>⭐ ${st.points}</strong></div>
          <div class="organizer-box"><div class="box-label">Certificates</div><strong>${st.trophySummary.certificates}/12</strong></div>
          <div class="organizer-box"><div class="box-label">Cups</div><strong>🥇${st.trophySummary.gold} 🥈${st.trophySummary.silver} 🥉${st.trophySummary.bronze}</strong></div>
        </div>
        <h4>Assessments</h4>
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
        })()}
        <h4 style="margin-top:12px">Points History</h4>
        ${st.transactions.length === 0 ? '<p style="font-size:0.84rem;color:var(--text-muted)">No transactions yet.</p>' : `
          <table class="data-table"><thead><tr><th>Points</th><th>Reason</th><th>Date</th></tr></thead>
            <tbody>${st.transactions.map(t => `<tr><td>${t.delta >= 0 ? '+' + t.delta : t.delta}</td><td>${escHtml(t.reason)}</td><td>${new Date(t.created_at).toLocaleDateString()}</td></tr>`).join('')}</tbody>
          </table>`}`;
      TeacherApp.openModal(`Student #${acctNum} Stats & Activity`, box);
    } catch (e) {
      TeacherApp.showToast(e.message);
    }
  });

  root.querySelectorAll('[data-tpts]').forEach(btn => btn.onclick = () => {
    const acctNum = btn.dataset.tpts;
    const box = document.createElement('div');
    box.innerHTML = `
      <div class="form-group"><label>Add / Subtract Points (+/-)</label><input id="tp-d" type="number" value="10" style="width:100%"></div>
      <div class="form-group"><label>Reason (no student names)</label><input id="tp-r" type="text" value="Class bonus" style="width:100%"></div>
      <button class="btn btn-primary" id="tp-ok">Apply</button>`;
    box.querySelector('#tp-ok').onclick = async () => {
      try {
        await API.teacherAdjustPoints(acctNum, Number(box.querySelector('#tp-d').value), box.querySelector('#tp-r').value);
        TeacherApp.closeModal();
        await refreshTeacherOverview();
        TeacherApp.showToast(`✓ Updated points for #${acctNum}.`);
        renderTeacherShell();
      } catch (e) {
        TeacherApp.showToast(e.message);
      }
    };
    TeacherApp.openModal(`Adjust Points · #${acctNum}`, box);
  });

  root.querySelectorAll('[data-trst]').forEach(btn => btn.onclick = async () => {
    const acctNum = btn.dataset.trst;
    try {
      const res = await API.teacherResetStudentPassword(acctNum);
      const box = document.createElement('div');
      box.innerHTML = `<p style="margin-top:0">New password for <strong>#${escHtml(res.accountNumber)}</strong>:</p><div class="math-block">${escHtml(res.password)}</div>`;
      TeacherApp.openModal(`Reset Password · #${acctNum}`, box);
    } catch (e) {
      TeacherApp.showToast(e.message);
    }
  });

  const sampleBtn = root.querySelector('#tch-sample-csv');
  if (sampleBtn) {
    sampleBtn.onclick = () => {
      const ex = act?.students?.[0]?.account_number || '10001';
      downloadTextCSV('class-points-sample.csv', `account_number,points\r\n${ex},20\r\n${ex},-5\r\n`);
    };
  }
  const csvFile = root.querySelector('#tch-csv-file');
  if (csvFile) {
    csvFile.onchange = (e) => {
      const f = e.target.files?.[0];
      if (!f) return;
      const r = new FileReader();
      r.onload = () => { TeacherApp.batchCsvText = String(r.result || ''); TeacherApp.batchPreview = null; renderTeacherShell(); };
      r.readAsText(f);
    };
  }
  const csvTxt = root.querySelector('#tch-csv-txt');
  if (csvTxt) {
    csvTxt.oninput = (e) => { TeacherApp.batchCsvText = e.target.value; TeacherApp.batchPreview = null; };
  }
  const prevBtn = root.querySelector('#tch-csv-prev');
  if (prevBtn) {
    prevBtn.onclick = async () => {
      try {
        TeacherApp.batchPreview = await API.teacherBatchCsv(root.querySelector('#tch-csv-txt').value, root.querySelector('#tch-csv-reason').value, true);
        renderTeacherShell();
      } catch (e) { TeacherApp.showToast(e.message); }
    };
  }
  const appBtn = root.querySelector('#tch-csv-apply');
  if (appBtn) {
    appBtn.onclick = async () => {
      try {
        const res = await API.teacherBatchCsv(root.querySelector('#tch-csv-txt').value, root.querySelector('#tch-csv-reason').value, false);
        TeacherApp.batchPreview = null;
        TeacherApp.batchCsvText = '';
        await refreshTeacherOverview();
        TeacherApp.showToast(`✓ Applied points to ${res.appliedCount} student(s).`);
        renderTeacherShell();
      } catch (e) { TeacherApp.showToast(e.message); }
    };
  }

  root.querySelector('#tch-chg-pw').onclick = () => {
    const box = document.createElement('div');
    box.innerHTML = `
      <div class="form-group"><label>Current Password</label><input id="tc-cur" type="password"></div>
      <div class="form-group"><label>New Password (min 6 chars)</label><input id="tc-new" type="password"></div>
      <button class="btn btn-primary" id="tc-save">Update Password</button>`;
    box.querySelector('#tc-save').onclick = async () => {
      try {
        await API.teacherChangePassword(box.querySelector('#tc-cur').value, box.querySelector('#tc-new').value);
        TeacherApp.closeModal();
        TeacherApp.showToast('✓ Teacher password updated.');
      } catch (e) { TeacherApp.showToast(e.message); }
    };
    TeacherApp.openModal('Change Teacher Password', box);
  };
}
