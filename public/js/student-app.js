import { API } from './api.js';
import { escHtml, checkPracticeQuestionClient } from './math-utils.js';
import { buildCoordinateSVG, buildParabolaSVG, getGridCoordFromClick } from './svg-graphs.js';
import { renderManipulative } from './manipulatives.js';
import { trophyCupSVG, trophyLabel, renderCertificateCanvas, downloadCertificatePNG } from './certificate.js';

const DraftInputs = {};

function formatModuleName(modId) {
  const m = String(modId || '').match(/^mod(\d+)$/i);
  return m ? `Module ${m[1]}` : String(modId || '');
}

function formatAssessmentLabel(a) {
  const type = a?.assessment_type || a?.assessmentType;
  const secId = a?.section_id || a?.sectionId;
  if (type === 'section_quiz') {
    const sm = String(secId || '').match(/^sec(\d+)$/i);
    return sm ? `Section ${sm[1]} Review` : 'Section Review';
  }
  if (type === 'diagnostic') return 'Diagnostic';
  if (type === 'testA') return 'Practice Test A';
  if (type === 'testB') return 'Practice Test B';
  return String(type || '');
}

function formatDiagLevelName(lvl) {
  if (lvl === 'high') return 'Original';
  if (lvl === 'medium') return 'Bridge';
  if (lvl === 'easy') return 'Foundation';
  return 'Needs Practice';
}

export const StudentApp = {
  user: null,
  view: 'home', // 'home' | 'module' | 'profile' | 'review'
  modulesList: [],
  activeModId: 'mod3',
  activeModData: null, // { module, practiceState, checklist, certificates, attempts }
  modTab: 'roadmap',   // 'roadmap' | 'sec1' | 'sec2' | 'sec3' | 'diagnostic' | 'testA' | 'testB'
  secSubTab: {},       // modId -> { secId -> conceptId | 'quiz' }
  conceptFocus: {},    // `${modId}_${conceptId}` -> idx | 'all'
  assessmentDrafts: {}, // `${modId}_${type}_${secId}` -> { answers, flagged }
  diagnosticDrafts: {}, // `${modId}` -> { items: { qKey: state }, flagged: {} }
  activeReview: null,  // graded attempt object
  reviewMissedOnly: false,
  profileData: null,
  onLogout: null,
  showToast: null,
  openModal: null,
  closeModal: null
};

export async function mountStudentApp(user, helpers) {
  StudentApp.user = user;
  StudentApp.onLogout = helpers.onLogout;
  StudentApp.showToast = helpers.showToast;
  StudentApp.openModal = helpers.openModal;
  StudentApp.closeModal = helpers.closeModal;
  StudentApp.view = 'home';
  await refreshModulesList();
  renderStudentShell();
}

async function refreshModulesList() {
  const res = await API.listModules();
  StudentApp.modulesList = res.modules || [];
  StudentApp.user.points = res.points;
  StudentApp.user.trophySummary = res.trophySummary;
}

async function openModule(modId, targetTab = 'roadmap') {
  const res = await API.getModule(modId);
  StudentApp.activeModId = modId;
  StudentApp.activeModData = res;
  StudentApp.view = 'module';
  StudentApp.modTab = targetTab;
  StudentApp.activeReview = null;
  // Hydrate saved practice drafts
  for (const [qid, ps] of Object.entries(res.practiceState || {})) {
    if (ps.draft) DraftInputs[`${modId}_${qid}`] = ps.draft;
  }
  renderStudentShell();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

async function openProfile(tabSection = null) {
  StudentApp.profileData = await API.getProfile();
  StudentApp.user.points = StudentApp.profileData.points;
  StudentApp.user.trophySummary = StudentApp.profileData.trophySummary;
  StudentApp.view = 'profile';
  renderStudentShell();
  if (tabSection) {
    const el = document.getElementById(tabSection);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }
}

async function openAttemptReview(attemptId) {
  const data = await API.getAttempt(attemptId);
  StudentApp.activeReview = data;
  StudentApp.reviewMissedOnly = false;
  StudentApp.view = 'review';
  renderStudentShell();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// =========================================================================
// SHELL & HEADER
// =========================================================================
function renderStudentShell() {
  const root = document.getElementById('app-root');
  const u = StudentApp.user;
  const ts = u.trophySummary || { certificates: 0, gold: 0, silver: 0, bronze: 0 };

  let navTabsHtml = '';
  if (StudentApp.view === 'module' && StudentApp.activeModData) {
    const mod = StudentApp.activeModData.module;
    const t = StudentApp.modTab;
    navTabsHtml = `
      <nav class="nav-tabs" role="tablist">
        <button class="nav-tab ${t === 'roadmap' ? 'active' : ''}" data-mtab="roadmap">Study Guide</button>
        ${mod.sections.map(s => `<button class="nav-tab ${t === s.id ? 'active' : ''}" data-mtab="${s.id}">${escHtml(s.title)}</button>`).join('')}
        <button class="nav-tab ${t === 'diagnostic' ? 'active' : ''}" data-mtab="diagnostic">Diagnostic</button>
        <button class="nav-tab ${t === 'testA' ? 'active' : ''}" data-mtab="testA">Practice Test A</button>
        <button class="nav-tab ${t === 'testB' ? 'active' : ''}" data-mtab="testB">Practice Test B</button>
      </nav>`;
  }

  root.innerHTML = `
    <header class="app-header">
      <div class="header-inner">
        <div class="brand-row">
          <div class="brand-title" id="btn-home-brand">
            <span class="brand-badge">${StudentApp.view === 'module' && StudentApp.activeModData ? `Module ${StudentApp.activeModData.module.number}` : 'Algebra 2'}</span>
            <h1>${StudentApp.view === 'module' && StudentApp.activeModData ? escHtml(StudentApp.activeModData.module.shortTitle) : 'Algebra 2 Study Hub'}</h1>
          </div>
          <div class="header-actions">
            <span class="pill-stat">Account #${escHtml(u.accountNumber)}</span>
            <span class="pill-stat points" id="hdr-points">⭐ ${u.points} pts</span>
            <span class="pill-stat">🥇 ${ts.gold} · 🥈 ${ts.silver} · 🥉 ${ts.bronze}</span>
            <button class="btn btn-sm" id="btn-nav-home">Modules Home</button>
            <button class="btn btn-sm btn-teal" id="btn-nav-profile">🏆 Trophy Case &amp; Profile</button>
            <button class="btn btn-sm" id="btn-logout">Sign Out</button>
          </div>
        </div>
        ${navTabsHtml}
      </div>
    </header>
    <main class="main-container" id="student-main"></main>
  `;

  root.querySelector('#btn-home-brand').onclick = async () => { await refreshModulesList(); StudentApp.view = 'home'; renderStudentShell(); };
  root.querySelector('#btn-nav-home').onclick = async () => { await refreshModulesList(); StudentApp.view = 'home'; renderStudentShell(); };
  root.querySelector('#btn-nav-profile').onclick = () => openProfile();
  root.querySelector('#btn-logout').onclick = StudentApp.onLogout;

  root.querySelectorAll('[data-mtab]').forEach(btn => {
    btn.onclick = () => {
      StudentApp.modTab = btn.dataset.mtab;
      StudentApp.activeReview = null;
      renderStudentShell();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
  });

  const main = root.querySelector('#student-main');
  if (StudentApp.view === 'home') renderHomeView(main);
  else if (StudentApp.view === 'module') renderModuleView(main);
  else if (StudentApp.view === 'profile') renderProfileView(main);
  else if (StudentApp.view === 'review') renderStandaloneReview(main);
}

// =========================================================================
// DASHBOARD VIEW (ALL 4 MODULES)
// =========================================================================
function renderHomeView(main) {
  const ts = StudentApp.user.trophySummary || { certificates: 0, gold: 0, silver: 0, bronze: 0 };
  main.innerHTML = `
    <div class="section-hero">
      <div>
        <h2>Welcome, Account #${escHtml(StudentApp.user.accountNumber)}</h2>
        <p>Pick a module below to practice skills, earn Trophy Cups and Certificates, or take a Diagnostic or Practice Test.</p>
      </div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center">
        <div class="organizer-box" style="background:#fff;border-style:solid;border-color:#FCD34D">
          <div class="box-label">Points</div>
          <div style="font-size:1.25rem;font-weight:800;color:#92400E">⭐ ${StudentApp.user.points}</div>
        </div>
        <div class="organizer-box" style="background:#fff;border-style:solid;border-color:#A5B4FC">
          <div class="box-label">Certificates</div>
          <div style="font-size:1.25rem;font-weight:800;color:var(--primary-dark)">${ts.certificates} / 12</div>
        </div>
        <button class="btn btn-teal" id="home-trophy-btn">🏆 Open Trophy Case</button>
      </div>
    </div>

    <div class="grid-2">
      ${StudentApp.modulesList.map(m => {
        const pct = m.practiceTotal > 0 ? Math.round((m.practiceSolved / m.practiceTotal) * 100) : 0;
        const badgeCls = m.number === 1 ? 'badge-indigo' : m.number === 2 ? 'badge-teal' : m.number === 3 ? 'badge-amber' : 'badge-emerald';
        return `
          <div class="card">
            <div class="card-header">
              <span class="badge ${badgeCls}">Module ${m.number}</span>
              <div style="display:flex;gap:6px;align-items:center;font-size:0.8rem;font-weight:700">
                <span>Certificates: ${m.certificatesEarned}/${m.sectionCount}</span>
                <span>· 🥇 ${m.cups.gold} · 🥈 ${m.cups.silver} · 🥉 ${m.cups.bronze}</span>
              </div>
            </div>
            <h3 class="card-title">${escHtml(m.shortTitle)}</h3>
            <p style="font-size:0.86rem;color:var(--text-muted);margin:6px 0 14px">${escHtml(m.subtitle)}</p>
            <div style="font-size:0.82rem;font-weight:700">Practice Problems: ${m.practiceSolved} / ${m.practiceTotal} (${pct}%)</div>
            <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin:12px 0 14px;font-size:0.8rem">
              <span class="pill-stat">Diagnostic: ${m.diagnostic ? `${m.diagnostic.score}/${m.diagnostic.total}` : 'Not taken'}</span>
              <span class="pill-stat">Test A: ${m.testA ? `${m.testA.score}/${m.testA.total}` : '—'}</span>
              <span class="pill-stat">Test B: ${m.testB ? `${m.testB.score}/${m.testB.total}` : '—'}</span>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button class="btn btn-sm btn-primary" data-open-mod="${m.id}" data-open-tab="roadmap">Study Guide</button>
              <button class="btn btn-sm" data-open-mod="${m.id}" data-open-tab="sec1">Review Sections</button>
              <button class="btn btn-sm btn-teal" data-open-mod="${m.id}" data-open-tab="diagnostic">Diagnostic</button>
              <button class="btn btn-sm" data-open-mod="${m.id}" data-open-tab="testA">Test A</button>
              <button class="btn btn-sm" data-open-mod="${m.id}" data-open-tab="testB">Test B</button>
            </div>
          </div>`;
      }).join('')}
    </div>
  `;

  main.querySelector('#home-trophy-btn').onclick = () => openProfile();
  main.querySelectorAll('[data-open-mod]').forEach(btn => {
    btn.onclick = () => openModule(btn.dataset.openMod, btn.dataset.openTab);
  });
}

// =========================================================================
// MODULE VIEW (STUDY GUIDE, SECTIONS, DIAGNOSTIC, TEST A, TEST B)
// =========================================================================
function renderModuleView(main) {
  const { module: mod } = StudentApp.activeModData;
  const tab = StudentApp.modTab;
  if (tab === 'roadmap') {
    renderModuleStudyGuide(main);
  } else if (tab.startsWith('sec')) {
    const sec = mod.sections.find(s => s.id === tab) || mod.sections[0];
    renderSectionView(main, mod, sec);
  } else if (tab === 'diagnostic') {
    renderDiagnosticView(main, mod, mod.diagnostic);
  } else if (tab === 'testA') {
    renderAssessmentView(main, mod, 'testA', null, mod.testA.title, mod.testA.subtitle, mod.testA.items);
  } else if (tab === 'testB') {
    renderAssessmentView(main, mod, 'testB', null, mod.testB.title, mod.testB.subtitle, mod.testB.items);
  }
}

function renderModuleStudyGuide(main) {
  const { module: mod, practiceState, checklist, certificates, attempts } = StudentApp.activeModData;
  const bestOf = (type) => {
    const list = attempts.filter(a => a.assessment_type === type);
    return list.length ? list.reduce((b, c) => (c.score > b.score ? c : b), list[0]) : null;
  };
  const dBest = bestOf('diagnostic');
  const aBest = bestOf('testA');
  const bBest = bestOf('testB');

  main.innerHTML = `
    <div class="section-hero">
      <div>
        <h2>${escHtml(mod.title)}</h2>
        <p>${escHtml(mod.subtitle)}</p>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button class="btn btn-primary" id="sg-start-s1">Start Section 01 →</button>
        <button class="btn btn-teal" id="sg-diag">Diagnostic Test</button>
      </div>
    </div>

    <div class="grid-3">
      ${mod.sections.map(sec => {
        const solved = sec.practice.filter(p => practiceState[p.id]?.solved).length;
        const cert = certificates.find(c => c.section_id === sec.id);
        return `
          <div class="card">
            <div class="card-header">
              <span class="badge badge-indigo">${escHtml(sec.title.split('·')[0].trim())}</span>
              ${cert ? `<span class="badge ${cert.trophy_tier === 'gold' ? 'badge-amber' : cert.trophy_tier === 'silver' ? 'badge-indigo' : cert.trophy_tier === 'bronze' ? 'badge-amber' : 'badge-emerald'}">${trophyLabel(cert.trophy_tier)}</span>` : '<span class="badge badge-indigo">Not Yet Earned</span>'}
            </div>
            <h3 class="card-title">${escHtml(sec.title)}</h3>
            <p style="font-size:0.84rem;color:var(--text-muted);margin:6px 0 10px">${escHtml(sec.subtitle)}</p>
            <div style="font-size:0.82rem;font-weight:700">Practice: ${solved}/${sec.practice.length} · Review Quiz: ${cert ? `${cert.best_score}/${cert.total}` : '—'}</div>
            <div class="progress-track"><div class="progress-fill" style="width:${sec.practice.length ? Math.round((solved / sec.practice.length) * 100) : 0}%"></div></div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:10px">
              <button class="btn btn-sm btn-primary" data-jump-sec="${sec.id}">Open Practice</button>
              <button class="btn btn-sm btn-teal" data-jump-quiz="${sec.id}">Take Review Quiz</button>
            </div>
          </div>`;
      }).join('')}
    </div>

    <div class="grid-2">
      <div class="card">
        <div class="card-header"><h3 class="card-title">5 Things to Watch Out For</h3></div>
        ${mod.topTraps.map((t, i) => `
          <div class="trap-item">
            <div class="trap-num">${i + 1}</div>
            <div><strong>${escHtml(t.title)}</strong><br><span style="color:var(--text-muted)">${escHtml(t.desc)}</span></div>
          </div>`).join('')}
      </div>

      <div class="card">
        <div class="card-header"><h3 class="card-title">Readiness Checklist &amp; Tests</h3></div>
        ${mod.checklistItems.map((txt, idx) => `
          <label style="display:flex;align-items:center;gap:10px;padding:9px 12px;border:1px solid var(--border);border-radius:8px;margin-bottom:8px;cursor:pointer;font-size:0.86rem;background:${checklist[idx] ? 'var(--emerald-soft)' : '#fff'}">
            <input type="checkbox" data-chk="${idx}" ${checklist[idx] ? 'checked' : ''}>
            <span>${escHtml(txt)}</span>
          </label>`).join('')}
        <div style="margin-top:14px;padding-top:12px;border-top:1px solid var(--border);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;font-size:0.84rem">
          <div>
            <strong>Diagnostic:</strong> ${dBest ? `${dBest.score}/${dBest.total}` : '—'} ·
            <strong>Test A:</strong> ${aBest ? `${aBest.score}/${aBest.total}` : '—'} ·
            <strong>Test B:</strong> ${bBest ? `${bBest.score}/${bBest.total}` : '—'}
          </div>
          <div style="display:flex;gap:6px">
            <button class="btn btn-sm btn-teal" id="sg-tA">Test A</button>
            <button class="btn btn-sm btn-primary" id="sg-tB">Test B</button>
          </div>
        </div>
      </div>
    </div>`;

  main.querySelector('#sg-start-s1').onclick = () => { StudentApp.modTab = 'sec1'; renderStudentShell(); };
  main.querySelector('#sg-diag').onclick = () => { StudentApp.modTab = 'diagnostic'; renderStudentShell(); };
  main.querySelector('#sg-tA').onclick = () => { StudentApp.modTab = 'testA'; renderStudentShell(); };
  main.querySelector('#sg-tB').onclick = () => { StudentApp.modTab = 'testB'; renderStudentShell(); };
  main.querySelectorAll('[data-jump-sec]').forEach(b => b.onclick = () => { StudentApp.modTab = b.dataset.jumpSec; renderStudentShell(); });
  main.querySelectorAll('[data-jump-quiz]').forEach(b => b.onclick = () => {
    StudentApp.secSubTab[mod.id] = StudentApp.secSubTab[mod.id] || {};
    StudentApp.secSubTab[mod.id][b.dataset.jumpQuiz] = 'quiz';
    StudentApp.modTab = b.dataset.jumpQuiz;
    renderStudentShell();
  });
  main.querySelectorAll('[data-chk]').forEach(cb => cb.onchange = async () => {
    const idx = Number(cb.dataset.chk);
    checklist[idx] = cb.checked;
    await API.saveChecklist(mod.id, checklist);
    renderModuleStudyGuide(main);
  });
}

// =========================================================================
// SECTION CONCEPT WORKSPACE & SECTION REVIEW QUIZ
// =========================================================================
function renderSectionView(main, mod, sec) {
  if (!StudentApp.secSubTab[mod.id]) StudentApp.secSubTab[mod.id] = {};
  let sub = StudentApp.secSubTab[mod.id][sec.id];
  const validIds = [...sec.concepts.map(c => c.id), 'quiz'];
  if (!validIds.includes(sub)) {
    sub = sec.concepts[0].id;
    StudentApp.secSubTab[mod.id][sec.id] = sub;
  }

  const pState = StudentApp.activeModData.practiceState;
  const solvedCount = sec.practice.filter(q => pState[q.id]?.solved).length;
  const cert = StudentApp.activeModData.certificates.find(c => c.section_id === sec.id);

  main.innerHTML = `
    <div class="section-hero">
      <div>
        <h2>${escHtml(sec.title)}</h2>
        <p>${escHtml(sec.subtitle)}</p>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <span class="pill-stat">Practice: ${solvedCount}/${sec.practice.length}</span>
        <span class="pill-stat">${cert ? `Best Review: ${cert.best_score}/${cert.total} (${trophyLabel(cert.trophy_tier)})` : 'Review: Not submitted'}</span>
      </div>
    </div>
    <div class="sub-nav">
      ${sec.concepts.map(c => {
        const done = c.qIds.filter(id => pState[id]?.solved).length;
        return `<button class="sub-btn ${sub === c.id ? 'active' : ''}" data-sub="${c.id}">${escHtml(c.label)} (${done}/${c.qIds.length})</button>`;
      }).join('')}
      <button class="sub-btn ${sub === 'quiz' ? 'active' : ''}" data-sub="quiz">📝 ${sec.quiz.length}-Question Section Review</button>
    </div>
    <div id="sec-body"></div>`;

  main.querySelectorAll('[data-sub]').forEach(b => b.onclick = () => {
    StudentApp.secSubTab[mod.id][sec.id] = b.dataset.sub;
    StudentApp.activeReview = null;
    renderSectionView(main, mod, sec);
  });

  const body = main.querySelector('#sec-body');
  if (sub === 'quiz') {
    renderAssessmentView(
      body, mod, 'section_quiz', sec.id,
      `Section Review · ${sec.title}`,
      'Earn a Certificate of Completion! 0 wrong = Gold Cup, 1 wrong = Silver Cup, 2 wrong = Bronze Cup.',
      sec.quiz
    );
  } else {
    const concept = sec.concepts.find(c => c.id === sub) || sec.concepts[0];
    renderConceptWorkspace(body, mod, sec, concept);
  }
}

function renderConceptWorkspace(body, mod, sec, concept) {
  const questions = concept.qIds.map(id => sec.practice.find(q => q.id === id)).filter(Boolean);
  const focusKey = `${mod.id}_${concept.id}`;
  let focus = StudentApp.conceptFocus[focusKey];
  if (focus === undefined || (focus !== 'all' && (focus < 0 || focus >= questions.length))) {
    focus = 0;
    StudentApp.conceptFocus[focusKey] = 0;
  }
  const visibleQs = focus === 'all' ? questions : [questions[focus]];
  const pState = StudentApp.activeModData.practiceState;

  body.innerHTML = `
    <div class="concept-split">
      <div class="concept-manip-col" id="manip-col"></div>
      <div>
        <div class="q-stepper">
          <div class="q-step-pills">
            ${questions.map((q, idx) => {
              const solved = !!(pState[q.id]?.solved);
              return `<button class="q-step-pill ${focus === idx ? 'active' : ''} ${solved ? 'solved' : ''}" data-fidx="${idx}">Q${idx + 1}${solved ? ' ✓' : ''}</button>`;
            }).join('')}
            <button class="q-step-pill ${focus === 'all' ? 'active' : ''}" data-fidx="all">Show All (${questions.length})</button>
          </div>
          ${focus !== 'all' ? `
            <div style="display:flex;gap:6px">
              <button class="btn btn-sm" id="q-prev" ${focus <= 0 ? 'disabled' : ''}>← Prev</button>
              <button class="btn btn-sm btn-primary" id="q-next" ${focus >= questions.length - 1 ? 'disabled' : ''}>Next →</button>
            </div>` : ''}
        </div>
        <div id="practice-col">
          ${visibleQs.map(q => {
            const globalNum = sec.practice.findIndex(item => item.id === q.id) + 1;
            return renderPracticeCardHTML(mod.id, q, globalNum, !!(pState[q.id]?.solved));
          }).join('')}
        </div>
      </div>
    </div>`;

  const rerenderWorkspace = () => renderConceptWorkspace(body, mod, sec, concept);
  renderManipulative(concept.manipId, body.querySelector('#manip-col'), rerenderWorkspace);

  body.querySelectorAll('[data-fidx]').forEach(b => b.onclick = () => {
    StudentApp.conceptFocus[focusKey] = b.dataset.fidx === 'all' ? 'all' : Number(b.dataset.fidx);
    rerenderWorkspace();
  });
  const prevBtn = body.querySelector('#q-prev');
  const nextBtn = body.querySelector('#q-next');
  if (prevBtn) prevBtn.onclick = () => { StudentApp.conceptFocus[focusKey] = focus - 1; rerenderWorkspace(); };
  if (nextBtn) nextBtn.onclick = () => { StudentApp.conceptFocus[focusKey] = focus + 1; rerenderWorkspace(); };

  wirePracticeCardListeners(body, mod.id, sec.id, visibleQs, rerenderWorkspace);
}

function renderPracticeCardHTML(modId, q, num, solved) {
  const key = `${modId}_${q.id}`;
  const d = DraftInputs[key] || (DraftInputs[key] = {});
  let inner = '';

  if (q.type === 'multi_input') {
    inner = `
      ${q.svgPreview ? `<div style="margin-bottom:10px">${buildCoordinateSVG(q.svgPreview, 195)}</div>` : ''}
      <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:flex-end">
        ${q.fields.map(f => {
          const val = d[f.key] ?? '';
          if (f.kind === 'select') {
            return `<label style="font-size:0.82rem;font-weight:600">${escHtml(f.label)}<br>
              <select data-df="${key}" data-dk="${f.key}">
                ${f.options.map(op => `<option value="${escHtml(op)}" ${val === op ? 'selected' : ''}>${escHtml(op || '-- select --')}</option>`).join('')}
              </select></label>`;
          }
          return `<label style="font-size:0.82rem;font-weight:600">${escHtml(f.label)}<br>
            <input class="compact" type="text" placeholder="${escHtml(f.placeholder || '')}" value="${escHtml(val)}" data-df="${key}" data-dk="${f.key}"></label>`;
        }).join('')}
      </div>`;
  } else if (q.type === 'two_box_maxmin') {
    inner = `
      <div class="two-box-grid">
        <div class="organizer-box">
          <div class="box-label">Axis of Symmetry · x = -b / (2a)</div>
          <label style="font-size:0.82rem">x = <input class="compact" type="text" value="${escHtml(d.x || '')}" data-df="${key}" data-dk="x"></label>
        </div>
        <div class="organizer-box">
          <div class="box-label">Max / Min Value · Plug x into y</div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
            <select data-df="${key}" data-dk="kind">
              <option value="">-- Max/Min --</option>
              <option value="Maximum" ${d.kind === 'Maximum' ? 'selected' : ''}>Maximum</option>
              <option value="Minimum" ${d.kind === 'Minimum' ? 'selected' : ''}>Minimum</option>
            </select>
            <label style="font-size:0.82rem">y = <input class="compact" type="text" value="${escHtml(d.val || '')}" data-df="${key}" data-dk="val"></label>
          </div>
        </div>
      </div>`;
  } else if (q.type === 'area_box_std') {
    inner = `
      <div style="display:flex;flex-wrap:wrap;gap:16px;align-items:center">
        <div>
          <div class="area-box-wrap">
            <div></div><div class="area-header">${q.boxLabels.top[0]}</div><div class="area-header">${q.boxLabels.top[1]}</div>
            <div class="area-header">${q.boxLabels.side[0]}</div>
            <input class="compact" placeholder="?" value="${escHtml(d.b0 || '')}" data-df="${key}" data-dk="b0">
            <input class="compact" placeholder="?" value="${escHtml(d.b1 || '')}" data-df="${key}" data-dk="b1">
            <div class="area-header">${q.boxLabels.side[1]}</div>
            <input class="compact" placeholder="?" value="${escHtml(d.b2 || '')}" data-df="${key}" data-dk="b2">
            <input class="compact" placeholder="?" value="${escHtml(d.b3 || '')}" data-df="${key}" data-dk="b3">
          </div>
        </div>
        <div style="display:flex;gap:6px;align-items:center;font-family:var(--font-mono)">
          y = <input class="compact" placeholder="a" value="${escHtml(d.a || '')}" data-df="${key}" data-dk="a">x² +
          <input class="compact" placeholder="b" value="${escHtml(d.b || '')}" data-df="${key}" data-dk="b">x +
          <input class="compact" placeholder="c" value="${escHtml(d.c || '')}" data-df="${key}" data-dk="c">
        </div>
      </div>`;
  } else if (q.type === 'choice_grid') {
    inner = `
      <table class="table-5pt" style="max-width:480px">
        <thead><tr><th>Choice</th><th>Equation</th><th>Match?</th></tr></thead>
        <tbody>${q.choices.map(ch => `
          <tr>
            <td><strong>${ch.letter}</strong></td>
            <td style="font-family:var(--font-mono)">${escHtml(ch.eq)}</td>
            <td><select data-df="${key}" data-dk="${ch.letter}">
              <option value="">--</option>
              <option value="YES" ${d[ch.letter] === 'YES' ? 'selected' : ''}>YES</option>
              <option value="NO" ${d[ch.letter] === 'NO' ? 'selected' : ''}>NO</option>
            </select></td>
          </tr>`).join('')}</tbody>
      </table>`;
  } else if (q.type === 'aroc_steps') {
    inner = `
      <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:flex-end">
        <label style="font-size:0.82rem;font-weight:600">f(${q.x1}) =<br><input class="compact" value="${escHtml(d.f1 || '')}" data-df="${key}" data-dk="f1"></label>
        <label style="font-size:0.82rem;font-weight:600">f(${q.x2}) =<br><input class="compact" value="${escHtml(d.f2 || '')}" data-df="${key}" data-dk="f2"></label>
        <label style="font-size:0.82rem;font-weight:600">Average Rate of Change =<br><input class="compact" value="${escHtml(d.aroc || '')}" data-df="${key}" data-dk="aroc"></label>
      </div>`;
  } else if (q.type === 'factoring_ac') {
    inner = `
      <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:flex-end">
        <label style="font-size:0.82rem;font-weight:600">a·c =<br><input class="compact" value="${escHtml(d.ac || '')}" data-df="${key}" data-dk="ac"></label>
        <label style="font-size:0.82rem;font-weight:600">b =<br><input class="compact" value="${escHtml(d.b || '')}" data-df="${key}" data-dk="b"></label>
        <label style="font-size:0.82rem;font-weight:600">Root 1<br><input class="compact" placeholder="-5/2" value="${escHtml(d.r1 || '')}" data-df="${key}" data-dk="r1"></label>
        <label style="font-size:0.82rem;font-weight:600">Root 2<br><input class="compact" placeholder="1/3" value="${escHtml(d.r2 || '')}" data-df="${key}" data-dk="r2"></label>
      </div>`;
  } else if (q.type === 'factoring_gcf') {
    inner = `
      <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:flex-end">
        <label style="font-size:0.82rem;font-weight:600">Positive GCF<br><input class="compact" value="${escHtml(d.gcf || '')}" data-df="${key}" data-dk="gcf"></label>
        <label style="font-size:0.82rem;font-weight:600">Root 1<br><input class="compact" value="${escHtml(d.r1 || '')}" data-df="${key}" data-dk="r1"></label>
        <label style="font-size:0.82rem;font-weight:600">Root 2<br><input class="compact" value="${escHtml(d.r2 || '')}" data-df="${key}" data-dk="r2"></label>
      </div>`;
  } else if (q.type === 'cubic_factor') {
    inner = `<label style="font-size:0.84rem;font-weight:600">Completely Factored Form:<br><input class="wide" type="text" placeholder="e.g., 8x(2x+5)(x-1)" value="${escHtml(d.expr || '')}" data-df="${key}" data-dk="expr"></label>`;
  } else if (q.type === 'complex_sqrt') {
    inner = `
      <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:flex-end">
        <label style="font-size:0.82rem;font-weight:600">Isolated x² =<br><input class="compact" value="${escHtml(d.x2 || '')}" data-df="${key}" data-dk="x2"></label>
        <label style="font-size:0.82rem;font-weight:600">Final Answer<br><input style="width:170px" type="text" placeholder="±2i√5" value="${escHtml(d.final || '')}" data-df="${key}" data-dk="final" id="inp-${key}-final"></label>
        <button class="btn btn-sm" data-ins="${key}" data-sym="±">±</button>
        <button class="btn btn-sm" data-ins="${key}" data-sym="√">√</button>
      </div>`;
  } else if (q.type === 'cts_5row') {
    inner = `
      <div class="grid-4">
        <label style="font-size:0.8rem;font-weight:600">b/2<br><input class="compact" value="${escHtml(d.half || '')}" data-df="${key}" data-dk="half"></label>
        <label style="font-size:0.8rem;font-weight:600">(b/2)²<br><input class="compact" value="${escHtml(d.magic || '')}" data-df="${key}" data-dk="magic"></label>
        <label style="font-size:0.8rem;font-weight:600">Right Side<br><input class="compact" value="${escHtml(d.newc || '')}" data-df="${key}" data-dk="newc"></label>
        <label style="font-size:0.8rem;font-weight:600">Solutions<br><select data-df="${key}" data-dk="roots">
          <option value="">-- select --</option>
          ${q.ansChoices.map(c => `<option value="${escHtml(c)}" ${d.roots === c ? 'selected' : ''}>${escHtml(c)}</option>`).join('')}
        </select></label>
      </div>`;
  } else if (q.type === 'disc_step') {
    inner = `
      <div class="grid-4">
        <label style="font-size:0.8rem;font-weight:600">a<br><input class="compact" value="${escHtml(d.a || '')}" data-df="${key}" data-dk="a"></label>
        <label style="font-size:0.8rem;font-weight:600">b<br><input class="compact" value="${escHtml(d.b || '')}" data-df="${key}" data-dk="b"></label>
        <label style="font-size:0.8rem;font-weight:600">c<br><input class="compact" value="${escHtml(d.c || '')}" data-df="${key}" data-dk="c"></label>
        <label style="font-size:0.8rem;font-weight:600">Discriminant =<br><input class="compact" value="${escHtml(d.d || '')}" data-df="${key}" data-dk="d"></label>
      </div>
      <div style="margin-top:8px"><label style="font-size:0.8rem;font-weight:600">Solutions:
        <select data-df="${key}" data-dk="sol">
          <option value="">-- select --</option>
          <option value="2 real solutions" ${d.sol === '2 real solutions' ? 'selected' : ''}>2 real solutions</option>
          <option value="1 real solution" ${d.sol === '1 real solution' ? 'selected' : ''}>1 real solution</option>
          <option value="2 complex solutions" ${d.sol === '2 complex solutions' ? 'selected' : ''}>2 complex solutions</option>
        </select></label></div>`;
  } else if (q.type === 'graph_eq' || q.type === 'graph_ineq') {
    inner = renderInteractiveGraphWidgetHTML(key, q, d, false);
  }

  return `
    <div class="q-card ${solved ? 'correct' : ''}" id="card-${q.id}">
      <div class="q-meta">
        <span class="q-num">Question ${num} · ${escHtml(q.tag)}</span>
        ${solved ? '<span class="badge badge-emerald">✓ Solved (+5 pts)</span>' : '<span class="badge badge-indigo">Practice (+5 pts)</span>'}
      </div>
      <div class="q-prompt">${q.prompt}</div>
      ${inner}
      <div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap">
        <button class="btn btn-sm btn-primary" data-chk-p="${q.id}">Check Work</button>
        <button class="btn btn-sm" data-hint-p="${q.id}">💡 Hint</button>
      </div>
      <div class="hint-box" id="hint-${q.id}">${q.hint}</div>
      <div class="feedback" id="fb-${q.id}"></div>
    </div>`;
}

function wirePracticeCardListeners(root, modId, secId, visibleQs, rerender) {
  root.querySelectorAll('[data-df]').forEach(el => {
    const key = el.dataset.df, dk = el.dataset.dk;
    const evt = el.tagName === 'SELECT' ? 'change' : 'input';
    el.addEventListener(evt, () => {
      if (!DraftInputs[key]) DraftInputs[key] = {};
      DraftInputs[key][dk] = el.value;
    });
  });

  root.querySelectorAll('[data-ins]').forEach(btn => {
    btn.onclick = () => {
      const key = btn.dataset.ins;
      if (!DraftInputs[key]) DraftInputs[key] = {};
      DraftInputs[key].final = (DraftInputs[key].final || '') + btn.dataset.sym;
      rerender();
    };
  });

  root.querySelectorAll('[data-hint-p]').forEach(btn => {
    btn.onclick = () => {
      const h = root.querySelector(`#hint-${btn.dataset.hintP}`);
      if (h) h.classList.toggle('show');
    };
  });

  visibleQs.forEach(q => {
    if (q.type === 'graph_eq' || q.type === 'graph_ineq') {
      const key = `${modId}_${q.id}`;
      wireInteractiveGraphWidget(root, key, rerender);
    }
  });

  root.querySelectorAll('[data-chk-p]').forEach(btn => {
    btn.onclick = async () => {
      const qid = btn.dataset.chkP;
      const q = visibleQs.find(item => item.id === qid);
      const key = `${modId}_${qid}`;
      const d = DraftInputs[key] || {};
      const res = checkPracticeQuestionClient(q, d);

      const fb = root.querySelector(`#fb-${qid}`);
      fb.className = `feedback show ${res.ok ? 'ok' : res.trap ? 'trap' : 'err'}`;
      fb.innerHTML = `<strong>${res.ok ? '✓ Correct!' : res.trap ? '⚠️ Watch Out:' : '✗ Keep Trying:'}</strong> ${res.msg}`;

      try {
        const apiRes = await API.checkPractice({
          moduleId: modId,
          sectionId: secId,
          questionId: qid,
          draft: d,
          solved: res.ok
        });
        StudentApp.activeModData.practiceState[qid] = {
          solved: apiRes.solved,
          draft: d
        };
        StudentApp.user.points = apiRes.points;
        const ptsEl = document.getElementById('hdr-points');
        if (ptsEl) ptsEl.textContent = `⭐ ${apiRes.points} pts`;
        if (apiRes.pointsAwarded > 0) {
          StudentApp.showToast(`⭐ +${apiRes.pointsAwarded} points earned!`);
        }
        if (res.ok) {
          root.querySelector(`#card-${qid}`)?.classList.add('correct');
        }
      } catch (e) {
        StudentApp.showToast(e.message);
      }
    };
  });
}

// =========================================================================
// INTERACTIVE GRAPH WIDGET (MOD 3 Q18-Q20 & PRACTICE)
// =========================================================================
function renderInteractiveGraphWidgetHTML(key, q, d, disabled) {
  if (!d.table) d.table = Array.from({ length: 5 }, () => ({ x: '', y: '' }));
  if (!d.pts) d.pts = [];
  const isIneq = q.type === 'graph_ineq' || q.kind === 'graph_ineq';
  const disAttr = disabled ? 'disabled' : '';
  return `
    <div style="display:flex;flex-wrap:wrap;gap:16px;align-items:flex-start">
      <div style="flex:1;min-width:220px">
        <table class="table-5pt">
          <thead><tr><th>x</th><th>y</th><th>Note</th></tr></thead>
          <tbody>
            ${[0, 1, 2, 3, 4].map(r => `
              <tr class="${r === 2 ? 'vertex-row' : ''}">
                <td><input class="compact" style="width:54px" ${disAttr} value="${escHtml(d.table[r].x)}" data-gt="${key}" data-row="${r}" data-col="x"></td>
                <td><input class="compact" style="width:54px" ${disAttr} value="${escHtml(d.table[r].y)}" data-gt="${key}" data-row="${r}" data-col="y"></td>
                <td>${r === 2 ? 'VERTEX' : 'Mirror'}</td>
              </tr>`).join('')}
          </tbody>
        </table>
        ${isIneq ? `
          <div style="margin-top:10px;display:flex;flex-direction:column;gap:6px;font-size:0.82rem">
            <div><strong>Boundary:</strong>
              <select ${disAttr} data-gs="${key}" data-gk="line">
                <option value="">--</option>
                <option value="SOLID" ${d.line === 'SOLID' ? 'selected' : ''}>SOLID (≤, ≥)</option>
                <option value="DASHED" ${d.line === 'DASHED' ? 'selected' : ''}>DASHED (<, >)</option>
              </select>
            </div>
            <div><strong>Test (0, 0):</strong>
              <select ${disAttr} data-gs="${key}" data-gk="test">
                <option value="">--</option>
                <option value="TRUE" ${d.test === 'TRUE' ? 'selected' : ''}>TRUE</option>
                <option value="FALSE" ${d.test === 'FALSE' ? 'selected' : ''}>FALSE</option>
              </select>
            </div>
            <div><strong>Shade:</strong>
              <select ${disAttr} data-gs="${key}" data-gk="shade">
                <option value="">--</option>
                <option value="Inside" ${d.shade === 'Inside' ? 'selected' : ''}>Inside</option>
                <option value="Outside" ${d.shade === 'Outside' ? 'selected' : ''}>Outside</option>
              </select>
            </div>
          </div>` : ''}
      </div>
      <div class="svg-plot-wrap">
        <div style="${disabled ? 'pointer-events:none;opacity:0.92;' : ''}">
          ${buildParabolaSVG({
            a: q.a || 1, b: q.b || 0, c: q.c || 0, size: 235, range: 6,
            interactiveId: `plot-${key}`,
            userPoints: d.pts,
            drawUserCurve: d.pts.length >= 3,
            dashed: isIneq ? d.line === 'DASHED' : false,
            shade: isIneq && d.shade ? d.shade.toLowerCase() : null
          })}
        </div>
        <div style="display:flex;gap:8px;align-items:center;font-size:0.78rem;color:var(--text-muted)">
          <span>Click grid to plot (${d.pts.length}/5 pts)</span>
          <button class="btn btn-sm" ${disAttr} data-gclr="${key}">Clear</button>
        </div>
      </div>
    </div>`;
}

function wireInteractiveGraphWidget(root, key, rerender, onChange = null) {
  root.querySelectorAll(`[data-gt="${key}"]`).forEach(inp => {
    inp.addEventListener('input', () => {
      const d = DraftInputs[key] || (DraftInputs[key] = { table: Array.from({ length: 5 }, () => ({ x: '', y: '' })), pts: [] });
      d.table[Number(inp.dataset.row)][inp.dataset.col] = inp.value;
      if (onChange) onChange();
    });
  });
  root.querySelectorAll(`[data-gs="${key}"]`).forEach(sel => {
    sel.addEventListener('change', () => {
      const d = DraftInputs[key] || (DraftInputs[key] = { table: Array.from({ length: 5 }, () => ({ x: '', y: '' })), pts: [] });
      d[sel.dataset.gk] = sel.value;
      if (onChange) onChange();
      if (sel.dataset.gk === 'line' || sel.dataset.gk === 'shade') rerender();
    });
  });
  const clr = root.querySelector(`[data-gclr="${key}"]`);
  if (clr) {
    clr.onclick = () => {
      if (DraftInputs[key]) DraftInputs[key].pts = [];
      if (onChange) onChange();
      rerender();
    };
  }
  const svgEl = root.querySelector(`#plot-${key}`);
  if (svgEl) {
    svgEl.onclick = (ev) => {
      const pt = getGridCoordFromClick(svgEl, ev);
      if (!pt) return;
      const d = DraftInputs[key] || (DraftInputs[key] = { table: Array.from({ length: 5 }, () => ({ x: '', y: '' })), pts: [] });
      if (!d.pts) d.pts = [];
      const idx = d.pts.findIndex(p => p.x === pt.x && p.y === pt.y);
      if (idx >= 0) d.pts.splice(idx, 1);
      else d.pts.push(pt);
      if (onChange) onChange();
      rerender();
    };
  }
}

// =========================================================================
// ASSESSMENTS (SECTION REVIEW QUIZ, DIAGNOSTIC, TEST A, TEST B) & TEST REVIEW
// =========================================================================
const CONF_LABELS = [
  { val: 0, short: "Don't know" },
  { val: 1, short: 'Guess' },
  { val: 2, short: 'Unsure' },
  { val: 3, short: 'Somewhat' },
  { val: 4, short: 'Confident' },
  { val: 5, short: 'Know this' }
];

function createEmptyDiagItemState() {
  return {
    currentLevel: 'high',
    selections: { high: [], medium: [], easy: [] },
    confidences: { high: null, medium: null, easy: null },
    history: [],
    status: 'in_progress', // 'in_progress' | 'mastered' | 'incorrect'
    masteredLevel: null,
    lastFeedback: null
  };
}

function getDiagTargetForLevel(q, lvl) {
  if (lvl === 'high') return { ...q, level: 3, label: 'Original' };
  if (lvl === 'medium') return q.scaffolds?.medium || null;
  if (lvl === 'easy') return q.scaffolds?.easy || null;
  return null;
}

function buildDiagSubmissionEntry(q, st) {
  const activeLvl = st.masteredLevel && st.masteredLevel !== 'none' ? st.masteredLevel : st.currentLevel;
  const conf = st.confidences[activeLvl];
  const historyCopy = [...st.history];

  if (activeLvl === 'medium' || activeLvl === 'easy') {
    if (!historyCopy.some(h => h.level === 'high')) {
      historyCopy.unshift({
        level: 'high',
        skipped: true,
        confidence: st.confidences.high
      });
    }
  }
  if (activeLvl === 'easy') {
    if (!historyCopy.some(h => h.level === 'medium')) {
      const highIdx = historyCopy.findIndex(h => h.level === 'high');
      historyCopy.splice(highIdx + 1, 0, {
        level: 'medium',
        skipped: true,
        confidence: st.confidences.medium
      });
    }
  }

  const alreadyCheckedCurrent = historyCopy.some(h => h.level === st.currentLevel);
  if (!alreadyCheckedCurrent && st.status === 'in_progress') {
    const sel = st.selections[st.currentLevel] || [];
    if (sel.length > 0) {
      historyCopy.push({
        level: st.currentLevel,
        skipped: false,
        selectedAnswer: sel,
        confidence: conf
      });
    } else {
      historyCopy.push({
        level: st.currentLevel,
        skipped: true,
        confidence: conf
      });
    }
  }
  return {
    finalLevel: activeLvl,
    selectedAnswer: st.selections[activeLvl] || [],
    confidence: conf,
    gaveUp: st.masteredLevel === 'none' || st.status === 'incorrect',
    history: historyCopy
  };
}

function renderDiagnosticView(container, mod, items) {
  if (StudentApp.activeReview &&
      StudentApp.activeReview.moduleId === mod.id &&
      StudentApp.activeReview.assessmentType === 'diagnostic') {
    renderReviewResults(container, StudentApp.activeReview, mod, () => {
      StudentApp.activeReview = null;
      renderDiagnosticView(container, mod, items);
    });
    return;
  }

  const draft = StudentApp.diagnosticDrafts[mod.id] || (StudentApp.diagnosticDrafts[mod.id] = { items: {}, flagged: {} });
  const past = StudentApp.activeModData.attempts.filter(a => a.assessment_type === 'diagnostic');

  const getItemState = (qKey) => draft.items[qKey] || (draft.items[qKey] = createEmptyDiagItemState());

  const isRatedReady = (q) => {
    const st = getItemState(q.id || `q${q.num}`);
    const lvl = st.masteredLevel && st.masteredLevel !== 'none' ? st.masteredLevel : st.currentLevel;
    return st.confidences[lvl] !== null && st.confidences[lvl] !== undefined;
  };
  const ratedCount = items.filter(isRatedReady).length;

  const isLevelMissed = (st, lvl) => st.history.some(h => h.level === lvl && !h.skipped && !h.ok);
  const isLevelPassed = (st, lvl) => st.masteredLevel === lvl;

  const altPillClass = (st, lvl, baseCls) => {
    if (isLevelPassed(st, lvl)) return `alt-pill ${baseCls} passed`;
    if (isLevelMissed(st, lvl)) return `alt-pill ${baseCls} missed`;
    if (st.currentLevel === lvl) return `alt-pill ${baseCls} active`;
    return `alt-pill ${baseCls}`;
  };

  container.innerHTML = `
    <div class="section-hero">
      <div>
        <h2>Module ${mod.number} Diagnostic</h2>
        <p style="margin-top:6px"><strong>Directions: Answer the Original question if you can. If you get stuck, switch to Bridge. If that question is still too challenging, switch to Foundation. If you still cannot answer the Foundation question, mark it for review and move on. Be sure to rate how confident you feel (0&ndash;5) on every question.</strong></p>
      </div>
      ${past.length ? `
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
          <span class="pill-stat">Latest: ${past[0].score}/${past[0].total} original</span>
          <button class="btn btn-sm btn-teal" id="btn-review-latest">Review Latest Attempt</button>
        </div>` : ''}
    </div>

    <div class="test-toolbar">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px">
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
          <span class="badge badge-indigo">${items.length} Questions</span>
          <span id="diag-cnt" style="font-size:0.84rem;font-weight:700">Confidence Rated: ${ratedCount}/${items.length}</span>
          <span style="font-size:0.78rem;color:var(--text-muted)">0 = "I don't know" &rarr; 5 = "I already know this"</span>
        </div>
        <button class="btn btn-sm btn-primary" id="as-submit-top">Submit Answers</button>
      </div>
      <div class="test-nav-grid">
        ${items.map((q, idx) => {
          const qKey = q.id || `q${q.num || idx + 1}`;
          const num = q.num || idx + 1;
          const st = getItemState(qKey);
          const fl = !!draft.flagged[num];
          let cls = isRatedReady(q) ? 'answered' : '';
          if (st.masteredLevel === 'high') cls = 'resolved-high';
          else if (st.masteredLevel === 'medium') cls = 'resolved-med';
          else if (st.masteredLevel === 'easy') cls = 'resolved-easy';
          else if (st.status === 'incorrect' || st.masteredLevel === 'none') cls = 'resolved-none';
          return `<button class="nav-pill ${cls} ${fl ? 'flagged' : ''}" data-jmp="${num}">${num}</button>`;
        }).join('')}
      </div>
    </div>

    ${items.map((q, idx) => {
      const qKey = q.id || `q${q.num || idx + 1}`;
      const num = q.num || idx + 1;
      const st = getItemState(qKey);
      const fl = !!draft.flagged[num];
      const activeTarget = getDiagTargetForLevel(q, st.currentLevel) || getDiagTargetForLevel(q, 'high');
      const sel = st.selections[st.currentLevel] || [];
      const curConf = st.confidences[st.currentLevel];
      const locked = st.status !== 'in_progress';
      const hasMed = Boolean(q.scaffolds?.medium);
      const hasEasy = Boolean(q.scaffolds?.easy);

      let cardStatusCls = '';
      if (st.status === 'mastered') cardStatusCls = 'correct';
      else if (st.status === 'incorrect') cardStatusCls = 'incorrect';

      return `
        <div class="q-card ${cardStatusCls}" id="as-card-${num}">
          <div class="q-meta">
            <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
              <span class="q-num">Question ${num}</span>
              <span class="badge ${activeTarget.multi ? 'badge-amber' : 'badge-teal'}">${activeTarget.multi ? 'Select All That Apply' : 'Response'}</span>
              <div class="diag-alt-pills" role="group" aria-label="Choose question version for Question ${num}">
                <button type="button" class="${altPillClass(st, 'high', 'alt-pill-orig')}" data-diag-switch="${qKey}" data-to="high" ${(locked || isLevelMissed(st, 'high')) ? 'disabled' : ''}>Original</button>
                ${hasMed ? `<button type="button" class="${altPillClass(st, 'medium', 'alt-pill-1')}" data-diag-switch="${qKey}" data-to="medium" ${(locked || isLevelMissed(st, 'medium')) ? 'disabled' : ''}>Bridge</button>` : ''}
                ${hasEasy ? `<button type="button" class="${altPillClass(st, 'easy', 'alt-pill-2')}" data-diag-switch="${qKey}" data-to="easy" ${(locked || isLevelMissed(st, 'easy')) ? 'disabled' : ''}>Foundation</button>` : ''}
              </div>
            </div>
            <button class="btn btn-sm" data-flag="${num}">${fl ? '🚩 Flagged' : '🏳 Flag'}</button>
          </div>

          ${st.currentLevel !== 'high' ? `
            <div style="margin-bottom:8px;display:flex;gap:6px;align-items:center;flex-wrap:wrap">
              <span class="badge ${st.currentLevel === 'medium' ? 'badge-teal' : 'badge-amber'}">
                ${st.currentLevel === 'medium' ? 'Bridge' : 'Foundation'}
              </span>
              ${activeTarget.skill ? `<span class="badge badge-indigo">${escHtml(activeTarget.skill)}</span>` : ''}
            </div>` : ''}

          <div class="q-prompt">${activeTarget.prompt}</div>
          ${activeTarget.svgPrompt ? `<div style="margin-bottom:12px">${buildCoordinateSVG(activeTarget.svgPrompt, 200)}</div>` : ''}

          <div class="mc-options ${activeTarget.graphOptions ? 'graph-grid' : ''}">
            ${(activeTarget.options || []).map(op => `
              <div class="mc-opt ${sel.includes(op.id) ? 'selected' : ''}" data-diag-opt="${qKey}" data-opt-id="${op.id}" data-multi="${activeTarget.multi ? '1' : '0'}" style="${locked ? 'cursor:default;opacity:0.92' : ''}">
                <span class="mc-letter">${op.id}.</span>
                <div>${op.svg ? buildCoordinateSVG(op.svg, 155) : op.html}</div>
              </div>`).join('')}
          </div>

          <div class="conf-box">
            <div class="conf-header">
              <span>How confident are you in your answer? (0–5) <span style="color:var(--rose)">*</span></span>
              <span style="color:${curConf === null ? 'var(--rose)' : 'var(--primary-dark)'}">
                ${curConf === null ? 'Please choose 0–5' : `Selected: ${curConf}/5 (${CONF_LABELS[curConf].short})`}
              </span>
            </div>
            <div class="conf-bar">
              ${CONF_LABELS.map(c => `
                <button type="button" class="conf-btn ${curConf === c.val ? 'active' : ''}" data-diag-conf="${qKey}" data-conf-val="${c.val}" ${locked ? 'disabled' : ''}>
                  <strong>${c.val}</strong>
                  <span>${escHtml(c.short)}</span>
                </button>`).join('')}
            </div>
          </div>

          ${!locked ? `
            <div class="diag-actions">
              <div style="display:flex;gap:8px;flex-wrap:wrap">
                <button class="btn btn-sm btn-primary" data-diag-check="${qKey}">✓ Check Answer</button>
                ${st.currentLevel === 'high' && hasMed ? `<button class="btn btn-sm btn-teal" data-diag-step="${qKey}" data-to="medium">Switch to Bridge</button>` : ''}
                ${st.currentLevel === 'medium' && hasEasy ? `<button class="btn btn-sm btn-amber" data-diag-step="${qKey}" data-to="easy">Switch to Foundation</button>` : ''}
                ${st.currentLevel === 'easy' ? `<button class="btn btn-sm btn-rose" data-diag-giveup="${qKey}">Skip &amp; Mark for Review</button>` : ''}
              </div>
            </div>` : ''}

          ${st.lastFeedback ? `
            <div class="feedback show ${st.lastFeedback.type}" style="margin-top:10px">
              ${st.lastFeedback.type === 'ok' ? `
                <div><strong>✓ Correct on the ${formatDiagLevelName(st.masteredLevel)} question!</strong></div>
                <div style="margin-top:4px">${st.lastFeedback.explain}</div>
              ` : `
                ${st.lastFeedback.errorPointer ? `<div style="margin-bottom:6px"><strong>💡 Tip:</strong> ${escHtml(st.lastFeedback.errorPointer)}</div>` : ''}
                ${st.lastFeedback.canRollbackTo ? `
                  <div style="margin-top:8px">
                    <button class="btn btn-sm btn-teal" data-diag-rollback="${qKey}" data-to="${st.lastFeedback.canRollbackTo}">
                      ↓ Try the ${st.lastFeedback.canRollbackTo === 'medium' ? 'Bridge' : 'Foundation'} Question
                    </button>
                  </div>` : `
                  <div style="margin-top:4px">
                    <strong>✗ Marked for Review</strong>${st.lastFeedback.correctAnswer ? ` (Correct Answer: ${escHtml(st.lastFeedback.correctAnswer.join(', '))})` : ''}.
                    ${st.lastFeedback.explain ? `<div style="margin-top:4px">${st.lastFeedback.explain}</div>` : ''}
                  </div>`}
              `}
            </div>` : ''}
        </div>`;
    }).join('')}

    <div style="text-align:center;margin-top:18px">
      <button class="btn btn-primary" style="padding:12px 30px;font-size:1rem" id="as-submit-bot">Submit Answers (${items.length} Questions)</button>
    </div>`;

  const revBtn = container.querySelector('#btn-review-latest');
  if (revBtn && past[0]) revBtn.onclick = () => openAttemptReview(past[0].id);

  container.querySelectorAll('[data-jmp]').forEach(b => b.onclick = () => {
    container.querySelector(`#as-card-${b.dataset.jmp}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  container.querySelectorAll('[data-flag]').forEach(b => b.onclick = () => {
    const n = Number(b.dataset.flag);
    draft.flagged[n] = !draft.flagged[n];
    renderDiagnosticView(container, mod, items);
  });

  container.querySelectorAll('[data-diag-switch]').forEach(btn => btn.onclick = () => {
    const qKey = btn.dataset.diagSwitch;
    const toLevel = btn.dataset.to;
    const st = getItemState(qKey);
    if (st.status !== 'in_progress' || isLevelMissed(st, toLevel)) return;
    st.currentLevel = toLevel;
    st.lastFeedback = null;
    renderDiagnosticView(container, mod, items);
  });

  container.querySelectorAll('[data-diag-opt]').forEach(el => el.onclick = () => {
    const qKey = el.dataset.diagOpt;
    const st = getItemState(qKey);
    if (st.status !== 'in_progress') return;
    const oid = el.dataset.optId;
    const multi = el.dataset.multi === '1';
    const cur = st.selections[st.currentLevel] || [];
    st.selections[st.currentLevel] = multi
      ? (cur.includes(oid) ? cur.filter(x => x !== oid) : [...cur, oid])
      : [oid];
    renderDiagnosticView(container, mod, items);
  });

  container.querySelectorAll('[data-diag-conf]').forEach(btn => btn.onclick = () => {
    const qKey = btn.dataset.diagConf;
    const st = getItemState(qKey);
    if (st.status !== 'in_progress') return;
    st.confidences[st.currentLevel] = Number(btn.dataset.confVal);
    renderDiagnosticView(container, mod, items);
  });

  const recordSkipAndAdvance = (qKey, toLevel) => {
    const st = getItemState(qKey);
    if (st.status !== 'in_progress') return;
    const fromLevel = st.currentLevel;
    if (!st.history.some(h => h.level === fromLevel)) {
      st.history.push({
        level: fromLevel,
        skipped: true,
        confidence: st.confidences[fromLevel]
      });
    }
    st.currentLevel = toLevel;
    st.lastFeedback = null;
    renderDiagnosticView(container, mod, items);
  };

  container.querySelectorAll('[data-diag-step]').forEach(btn => btn.onclick = () => {
    recordSkipAndAdvance(btn.dataset.diagStep, btn.dataset.to);
  });

  container.querySelectorAll('[data-diag-rollback]').forEach(btn => btn.onclick = () => {
    const st = getItemState(btn.dataset.diagRollback);
    st.currentLevel = btn.dataset.to;
    st.lastFeedback = null;
    renderDiagnosticView(container, mod, items);
  });

  container.querySelectorAll('[data-diag-giveup]').forEach(btn => btn.onclick = () => {
    const qKey = btn.dataset.diagGiveup;
    const st = getItemState(qKey);
    if (st.confidences[st.currentLevel] === null) {
      StudentApp.showToast('Please select a confidence rating (0–5, e.g. 0 = Don\'t know) before marking incorrect.');
      return;
    }
    if (!st.history.some(h => h.level === st.currentLevel)) {
      st.history.push({
        level: st.currentLevel,
        skipped: true,
        confidence: st.confidences[st.currentLevel]
      });
    }
    st.status = 'incorrect';
    st.masteredLevel = 'none';
    st.lastFeedback = {
      type: 'err',
      level: st.currentLevel,
      exhausted: true,
      errorPointer: 'Marked for review — check your results after submitting to practice this skill.'
    };
    renderDiagnosticView(container, mod, items);
  });

  container.querySelectorAll('[data-diag-check]').forEach(btn => btn.onclick = async () => {
    const qKey = btn.dataset.diagCheck;
    const st = getItemState(qKey);
    const lvl = st.currentLevel;
    const sel = st.selections[lvl] || [];
    const conf = st.confidences[lvl];
    if (sel.length === 0) {
      StudentApp.showToast('Pick an answer choice first, or switch to Bridge or Foundation.');
      return;
    }
    if (conf === null || conf === undefined) {
      StudentApp.showToast('Please rate your confidence (0–5) before checking your answer!');
      return;
    }
    try {
      const res = await API.checkDiagnosticStep({
        moduleId: mod.id,
        qKey,
        level: lvl,
        answer: sel,
        confidence: conf
      });
      const existingIdx = st.history.findIndex(h => h.level === lvl);
      const stepRec = {
        level: lvl,
        skipped: false,
        selectedAnswer: [...sel],
        ok: res.ok,
        confidence: conf,
        errorPointer: res.errorPointer || null,
        explain: res.explain || null,
        skill: res.skill || null
      };
      if (existingIdx >= 0) st.history[existingIdx] = stepRec;
      else st.history.push(stepRec);

      if (res.ok) {
        st.status = 'mastered';
        st.masteredLevel = lvl;
        st.lastFeedback = {
          type: 'ok',
          level: lvl,
          explain: res.explain,
          correctAnswer: res.correctAnswer
        };
      } else if (res.exhausted) {
        st.status = 'incorrect';
        st.masteredLevel = 'none';
        st.lastFeedback = {
          type: 'err',
          level: lvl,
          exhausted: true,
          errorPointer: res.errorPointer,
          explain: res.explain,
          correctAnswer: res.correctAnswer
        };
      } else {
        st.lastFeedback = {
          type: 'err',
          level: lvl,
          errorPointer: res.errorPointer,
          canRollbackTo: res.canRollbackTo
        };
      }
      renderDiagnosticView(container, mod, items);
    } catch (e) {
      StudentApp.showToast(e.message);
    }
  });

  const doSubmit = async () => {
    const payload = {};
    for (const q of items) {
      const qKey = q.id || `q${q.num}`;
      const num = q.num;
      const st = getItemState(qKey);
      const activeLvl = st.masteredLevel && st.masteredLevel !== 'none' ? st.masteredLevel : st.currentLevel;
      if (st.confidences[activeLvl] === null || st.confidences[activeLvl] === undefined) {
        StudentApp.showToast(`Please rate your confidence (0–5) on Question ${num} before submitting.`);
        container.querySelector(`#as-card-${num}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }
      payload[qKey] = buildDiagSubmissionEntry(q, st);
    }
    try {
      const res = await API.submitAssessment({
        moduleId: mod.id,
        assessmentType: 'diagnostic',
        sectionId: null,
        answers: payload
      });
      StudentApp.user.points = res.points;
      StudentApp.user.trophySummary = res.trophySummary;
      const ptsEl = document.getElementById('hdr-points');
      if (ptsEl) ptsEl.textContent = `⭐ ${res.points} pts`;

      StudentApp.activeModData = await API.getModule(mod.id);
      StudentApp.activeReview = res;
      StudentApp.reviewMissedOnly = false;
      delete StudentApp.diagnosticDrafts[mod.id];

      if (res.pointsAwarded > 0) {
        StudentApp.showToast(`⭐ +${res.pointsAwarded} points awarded!`);
      }
      renderDiagnosticView(container, StudentApp.activeModData.module, StudentApp.activeModData.module.diagnostic);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (e) {
      StudentApp.showToast(e.message);
    }
  };

  container.querySelector('#as-submit-top').onclick = doSubmit;
  container.querySelector('#as-submit-bot').onclick = doSubmit;
}

function isAssessmentItemAnswered(draft, q) {
  const qKey = q.id || `q${q.num}`;
  const ans = draft.answers[qKey];
  if (q.kind === 'cubic_factor') return !!(ans && String(ans.expr || '').trim());
  if (q.kind === 'graph_eq' || q.kind === 'graph_ineq') {
    if (!ans) return false;
    return (ans.pts && ans.pts.length > 0) || (ans.table && ans.table.some(r => String(r.x || '').trim() !== '' || String(r.y || '').trim() !== '')) || !!(ans.line || ans.test || ans.shade);
  }
  return Array.isArray(ans) && ans.length > 0;
}

function renderAssessmentView(container, mod, assessmentType, sectionId, title, subtitle, items) {
  // If we have an active review matching this assessment, render the Test Review!
  if (StudentApp.activeReview &&
      StudentApp.activeReview.moduleId === mod.id &&
      StudentApp.activeReview.assessmentType === assessmentType &&
      (StudentApp.activeReview.sectionId || null) === (sectionId || null)) {
    renderReviewResults(container, StudentApp.activeReview, mod, () => {
      StudentApp.activeReview = null;
      renderAssessmentView(container, mod, assessmentType, sectionId, title, subtitle, items);
    });
    return;
  }

  const draftKey = `${mod.id}_${assessmentType}_${sectionId || 'all'}`;
  const draft = StudentApp.assessmentDrafts[draftKey] || (StudentApp.assessmentDrafts[draftKey] = { answers: {}, flagged: {} });

  // Past attempts banner
  const past = StudentApp.activeModData.attempts.filter(a => a.assessment_type === assessmentType && (a.section_id || null) === (sectionId || null));

  const answeredCount = items.filter(q => isAssessmentItemAnswered(draft, q)).length;

  container.innerHTML = `
    <div class="section-hero">
      <div>
        <h2>${escHtml(title)}</h2>
        <p>${escHtml(subtitle)}</p>
      </div>
      ${past.length ? `
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
          <span class="pill-stat">Latest: ${past[0].score}/${past[0].total} (${past[0].wrong_count} wrong)</span>
          <button class="btn btn-sm btn-teal" id="btn-review-latest">Review Latest Attempt</button>
        </div>` : ''}
    </div>

    <div class="test-toolbar">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px">
        <div style="display:flex;align-items:center;gap:10px">
          <span class="badge badge-indigo">${items.length} Questions</span>
          <span id="as-cnt" style="font-size:0.84rem;font-weight:700">Answered: ${answeredCount}/${items.length}</span>
        </div>
        <button class="btn btn-sm btn-primary" id="as-submit-top">Submit Answers</button>
      </div>
      <div class="test-nav-grid">
        ${items.map((q, idx) => {
          const num = q.num || idx + 1;
          const ansd = isAssessmentItemAnswered(draft, q);
          const fl = !!draft.flagged[num];
          return `<button class="nav-pill ${ansd ? 'answered' : ''} ${fl ? 'flagged' : ''}" data-jmp="${num}">${num}</button>`;
        }).join('')}
      </div>
    </div>

    ${items.map((q, idx) => {
      const qKey = q.id || `q${q.num || idx + 1}`;
      const num = q.num || idx + 1;
      const fl = !!draft.flagged[num];
      let bodyHTML = '';

      if (q.kind === 'cubic_factor') {
        const val = draft.answers[qKey]?.expr || '';
        bodyHTML = `<label style="font-size:0.84rem;font-weight:600">Completely Factored Polynomial:<br>
          <input class="wide" type="text" placeholder="e.g., 4x(4x+3)(x-1)" value="${escHtml(val)}" data-cubic="${qKey}"></label>`;
      } else if (q.kind === 'graph_eq' || q.kind === 'graph_ineq') {
        const gKey = `${draftKey}_${qKey}`;
        const gDraft = DraftInputs[gKey] || (DraftInputs[gKey] = draft.answers[qKey] || { table: Array.from({ length: 5 }, () => ({ x: '', y: '' })), pts: [] });
        draft.answers[qKey] = gDraft;
        bodyHTML = renderInteractiveGraphWidgetHTML(gKey, q, gDraft, false);
      } else {
        const sel = draft.answers[qKey] || [];
        bodyHTML = `
          ${q.svgPrompt ? `<div style="margin-bottom:12px">${buildCoordinateSVG(q.svgPrompt, 200)}</div>` : ''}
          <div class="mc-options ${q.graphOptions ? 'graph-grid' : ''}">
            ${(q.options || []).map(op => `
              <div class="mc-opt ${sel.includes(op.id) ? 'selected' : ''}" data-opt-q="${qKey}" data-opt-id="${op.id}" data-multi="${q.multi ? '1' : '0'}">
                <span class="mc-letter">${op.id}.</span>
                <div>${op.svg ? buildCoordinateSVG(op.svg, 155) : op.html}</div>
              </div>`).join('')}
          </div>`;
      }

      return `
        <div class="q-card" id="as-card-${num}">
          <div class="q-meta">
            <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">
              <span class="q-num">Question ${num}</span>
              ${q.multi ? '<span class="badge badge-amber">Select All That Apply</span>' : '<span class="badge badge-teal">Response</span>'}
            </div>
            <button class="btn btn-sm" data-flag="${num}">${fl ? '🚩 Flagged' : '🏳 Flag'}</button>
          </div>
          <div class="q-prompt">${q.prompt}</div>
          ${bodyHTML}
        </div>`;
    }).join('')}

    <div style="text-align:center;margin-top:18px">
      <button class="btn btn-primary" style="padding:12px 30px;font-size:1rem" id="as-submit-bot">Submit Answers (${items.length} Questions)</button>
    </div>`;

  const revBtn = container.querySelector('#btn-review-latest');
  if (revBtn && past[0]) revBtn.onclick = () => openAttemptReview(past[0].id);

  container.querySelectorAll('[data-jmp]').forEach(b => b.onclick = () => {
    container.querySelector(`#as-card-${b.dataset.jmp}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  container.querySelectorAll('[data-flag]').forEach(b => b.onclick = () => {
    const n = Number(b.dataset.flag);
    draft.flagged[n] = !draft.flagged[n];
    renderAssessmentView(container, mod, assessmentType, sectionId, title, subtitle, items);
  });

  container.querySelectorAll('[data-opt-q]').forEach(el => el.onclick = () => {
    const qKey = el.dataset.optQ, oid = el.dataset.optId, multi = el.dataset.multi === '1';
    const cur = draft.answers[qKey] || [];
    if (multi) {
      draft.answers[qKey] = cur.includes(oid) ? cur.filter(x => x !== oid) : [...cur, oid];
    } else {
      draft.answers[qKey] = [oid];
    }
    renderAssessmentView(container, mod, assessmentType, sectionId, title, subtitle, items);
  });

  container.querySelectorAll('[data-cubic]').forEach(inp => inp.oninput = () => {
    draft.answers[inp.dataset.cubic] = { expr: inp.value };
    const cnt = items.filter(q => isAssessmentItemAnswered(draft, q)).length;
    const cntEl = container.querySelector('#as-cnt');
    if (cntEl) cntEl.textContent = `Answered: ${cnt}/${items.length}`;
  });

  items.forEach(q => {
    if (q.kind === 'graph_eq' || q.kind === 'graph_ineq') {
      const qKey = q.id || `q${q.num}`;
      const gKey = `${draftKey}_${qKey}`;
      wireInteractiveGraphWidget(
        container,
        gKey,
        () => renderAssessmentView(container, mod, assessmentType, sectionId, title, subtitle, items),
        () => { draft.answers[qKey] = DraftInputs[gKey]; }
      );
    }
  });

  const doSubmit = async () => {
    try {
      const res = await API.submitAssessment({
        moduleId: mod.id,
        assessmentType,
        sectionId,
        answers: draft.answers
      });
      StudentApp.user.points = res.points;
      StudentApp.user.trophySummary = res.trophySummary;
      const ptsEl = document.getElementById('hdr-points');
      if (ptsEl) ptsEl.textContent = `⭐ ${res.points} pts`;

      // Refresh module attempts & certificates
      StudentApp.activeModData = await API.getModule(mod.id);
      StudentApp.activeReview = res;
      StudentApp.reviewMissedOnly = false;
      // Clear draft so retake starts fresh
      delete StudentApp.assessmentDrafts[draftKey];
      items.forEach(q => {
        const qKey = q.id || `q${q.num}`;
        delete DraftInputs[`${draftKey}_${qKey}`];
      });

      if (res.pointsAwarded > 0) {
        StudentApp.showToast(`⭐ +${res.pointsAwarded} points awarded!`);
      }
      renderAssessmentView(container, StudentApp.activeModData.module, assessmentType, sectionId, title, subtitle, items);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (e) {
      StudentApp.showToast(e.message);
    }
  };

  container.querySelector('#as-submit-top').onclick = doSubmit;
  container.querySelector('#as-submit-bot').onclick = doSubmit;
}

function renderStandaloneReview(main) {
  if (!StudentApp.activeReview) {
    StudentApp.view = 'profile';
    renderProfileView(main);
    return;
  }
  renderReviewResults(main, StudentApp.activeReview, null, () => openProfile());
}

function calibrationBadgeHTML(cal) {
  if (cal === 'true_strength') return '<span class="badge badge-emerald">Confident &amp; Correct</span>';
  if (cal === 'misconception_alert') return '<span class="badge badge-rose">⚠ Double-Check This Topic</span>';
  if (cal === 'fragile_mastery') return '<span class="badge badge-amber">Right — Keep Practicing</span>';
  if (cal === 'aware_of_gap') return '<span class="badge badge-indigo">Good Self-Check</span>';
  return '<span class="badge badge-teal">Growing Skill</span>';
}

function masteredTierBadgeHTML(lvl) {
  if (lvl === 'high') return '<span class="badge badge-emerald">Original ✓</span>';
  if (lvl === 'medium') return '<span class="badge badge-teal">Bridge ✓</span>';
  if (lvl === 'easy') return '<span class="badge badge-amber">Foundation ✓</span>';
  return '<span class="badge badge-rose">Needs Practice</span>';
}

function renderReviewResults(container, rev, modObj, onBackOrRetake) {
  const pct = rev.total > 0 ? Math.round((rev.score / rev.total) * 100) : 0;
  const isSectionQuiz = rev.assessmentType === 'section_quiz';
  const isDiag = rev.assessmentType === 'diagnostic' && rev.diagnosticAnalytics;
  const da = rev.diagnosticAnalytics || null;
  const showItems = StudentApp.reviewMissedOnly ? rev.results.filter(r => !r.ok) : rev.results;
  const weakSecs = (rev.sectionBreakdown || []).filter(sb => sb.correct < sb.total);

  container.innerHTML = `
    <div class="card" style="background:linear-gradient(135deg,#EEF2FF,#ECFDF5);border-color:#6EE7B7">
      <div class="card-header">
        <div>
          <span class="badge badge-emerald">${isSectionQuiz ? 'Section Review Results' : rev.assessmentType === 'diagnostic' ? 'Diagnostic Results' : 'Practice Test Results'}</span>
          <h3 class="card-title" style="font-size:1.35rem;margin-top:4px">
            ${isDiag
              ? `Readiness: ${da.readinessScore}% · Original Solved: ${rev.score}/${rev.total}${da.avgConfidence !== null ? ` · Average Confidence: ${da.avgConfidence}/5` : ''}`
              : `Score: ${rev.score} / ${rev.total} (${pct}%) · ${rev.wrongCount} Wrong`}
          </h3>
          ${rev.pointsAwarded ? `<div style="font-size:0.86rem;font-weight:700;color:#92400E;margin-top:4px">⭐ Earned +${rev.pointsAwarded} points!</div>` : ''}
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          ${rev.certificate ? `<button class="btn btn-teal" id="rev-dl-cert">📜 Download Certificate</button>` : ''}
          <button class="btn btn-primary" id="rev-retake">${modObj ? '↻ Try Again' : '← Back to Profile'}</button>
        </div>
      </div>

      ${isDiag ? `
        <div class="grid-4" style="margin-bottom:12px">
          <div class="organizer-box" style="background:#fff">
            <div class="box-label">Original Questions</div>
            <div style="font-size:1.15rem;font-weight:800;color:#065F46">${da.masteryCounts.high} / ${rev.total}</div>
          </div>
          <div class="organizer-box" style="background:#fff">
            <div class="box-label">Bridge Questions</div>
            <div style="font-size:1.15rem;font-weight:800;color:#115E59">${da.masteryCounts.medium}</div>
          </div>
          <div class="organizer-box" style="background:#fff">
            <div class="box-label">Foundation Questions</div>
            <div style="font-size:1.15rem;font-weight:800;color:#92400E">${da.masteryCounts.easy}</div>
          </div>
          <div class="organizer-box" style="background:#fff">
            <div class="box-label">Needs Practice</div>
            <div style="font-size:1.15rem;font-weight:800;color:#9F1239">${da.masteryCounts.none}</div>
          </div>
        </div>
        <div class="grid-4" style="margin-bottom:12px">
          <div class="organizer-box" style="background:#ECFDF5">
            <div class="box-label">Confident &amp; Correct</div>
            <strong>${da.calibrationCounts.trueStrength}</strong>
          </div>
          <div class="organizer-box" style="background:#FFF1F2">
            <div class="box-label">Tricky Spots</div>
            <strong style="color:#9F1239">${da.calibrationCounts.misconceptionAlert}</strong>
          </div>
          <div class="organizer-box" style="background:#FFFBEB">
            <div class="box-label">Right (Low Confidence)</div>
            <strong style="color:#92400E">${da.calibrationCounts.fragileMastery}</strong>
          </div>
          <div class="organizer-box" style="background:#EEF2FF">
            <div class="box-label">Knew It Was Tough</div>
            <strong>${da.calibrationCounts.awareOfGap}</strong>
          </div>
        </div>
        <div class="two-box-grid" style="margin-bottom:12px">
          <div class="organizer-box" style="background:#fff">
            <div class="box-label">💪 Your Strengths (${da.strengths.length})</div>
            ${da.strengths.length === 0 ? '<p style="font-size:0.82rem;color:var(--text-muted)">Answer Original questions to build your strengths list.</p>' : `
              <ul style="margin:4px 0 0 16px;font-size:0.82rem">
                ${da.strengths.slice(0, 6).map(s => `<li>Question ${s.num} (${escHtml(s.skill)})${s.confidence !== null ? ` · Confidence ${s.confidence}/5` : ''}</li>`).join('')}
              </ul>`}
          </div>
          <div class="organizer-box" style="background:#fff">
            <div class="box-label">🎯 Topics to Review Next (${da.weaknesses.length})</div>
            ${da.weaknesses.length === 0 ? '<p style="font-size:0.82rem;color:#065F46">Great job — you are ready across all topics!</p>' : `
              <ul style="margin:4px 0 0 16px;font-size:0.82rem">
                ${da.weaknesses.slice(0, 6).map(w => `
                  <li>
                    <strong>Question ${w.num}</strong> (${escHtml(w.skill)}) · ${w.masteredLevel === 'none' ? 'Needs Foundation Review' : `Solved ${formatDiagLevelName(w.masteredLevel)}`}${w.confidence !== null ? ` · Confidence ${w.confidence}/5` : ''}
                    ${w.calibration === 'misconception_alert' ? '<span class="badge badge-rose">Double-Check</span>' : ''}
                  </li>`).join('')}
              </ul>`}
          </div>
        </div>
      ` : ''}

      ${isSectionQuiz && rev.certificate ? `
        <div style="display:flex;align-items:center;gap:14px;background:#fff;padding:12px 16px;border-radius:10px;border:1px solid var(--border);margin-bottom:14px">
          ${trophyCupSVG(rev.attemptTier || rev.certificate.trophy_tier, 48)}
          <div>
            <strong>${trophyLabel(rev.attemptTier)}</strong>
            <div style="font-size:0.84rem;color:var(--text-muted)">
              0 wrong = Gold Cup · 1 wrong = Silver Cup · 2 wrong = Bronze Cup. Added to your Trophy Case!
            </div>
          </div>
        </div>` : ''}

      ${rev.sectionBreakdown && rev.sectionBreakdown.length > 1 ? `
        <div class="grid-3" style="margin-bottom:12px">
          ${rev.sectionBreakdown.map(sb => `
            <div class="organizer-box" style="background:#fff">
              <div class="box-label">${escHtml(sb.title)}</div>
              <div style="font-size:1.05rem;font-weight:800">${sb.correct} / ${sb.total}${sb.readinessPct !== undefined ? ` <span style="font-size:0.82rem;color:var(--text-muted)">(${sb.readinessPct}% ready)</span>` : ''}</div>
            </div>`).join('')}
        </div>` : ''}

      ${weakSecs.length > 0 && modObj ? `
        <div style="font-size:0.86rem;margin-bottom:8px">
          <strong>Recommended Review Sections:</strong>
          ${weakSecs.map(sb => `<button class="btn btn-sm" style="margin:2px" data-go-sec="${sb.sectionId}">Practice ${escHtml(sb.title)}</button>`).join('')}
        </div>` : ''}

      <div style="display:flex;gap:8px;align-items:center;margin-top:10px">
        <button class="btn btn-sm ${!StudentApp.reviewMissedOnly ? 'btn-primary' : ''}" id="rev-all">Show All (${rev.results.length})</button>
        <button class="btn btn-sm ${StudentApp.reviewMissedOnly ? 'btn-rose' : ''}" id="rev-missed">${isDiag ? `Needs Review (${rev.results.filter(r => !r.ok).length})` : `Missed Only (${rev.wrongCount})`}</button>
      </div>
    </div>

    ${showItems.length === 0 ? `<div class="card"><div class="feedback show ok">Awesome! No missed questions to review!</div></div>` : ''}

    ${showItems.map(r => {
      const dispPrompt = r.activePrompt || r.prompt;
      const dispSvg = r.activeSvgPrompt || r.svgPrompt;
      const dispOpts = r.activeOptions || r.options;
      const dispGraphOpts = r.activeOptions ? !!r.activeGraphOptions : !!r.graphOptions;
      let optsHTML = '';
      if (r.kind === 'mc' && Array.isArray(dispOpts)) {
        const userSel = Array.isArray(r.userAnswer) ? r.userAnswer : [];
        const corrArr = Array.isArray(r.correctAnswer) ? r.correctAnswer : [];
        optsHTML = `
          <div class="mc-options ${dispGraphOpts ? 'graph-grid' : ''}">
            ${dispOpts.map(op => {
              let cls = '';
              if (corrArr.includes(op.id)) cls = 'opt-correct';
              else if (userSel.includes(op.id)) cls = 'opt-wrong';
              return `<div class="mc-opt ${cls}" style="cursor:default">
                <span class="mc-letter">${op.id}.</span>
                <div>${op.svg ? buildCoordinateSVG(op.svg, 150) : op.html}</div>
              </div>`;
            }).join('')}
          </div>`;
      } else if (r.kind === 'cubic_factor') {
        const expr = typeof r.userAnswer === 'object' ? r.userAnswer?.expr : r.userAnswer;
        optsHTML = `<div class="math-block" style="text-align:left;font-size:0.9rem">Your answer: <strong>${escHtml(expr || '(blank)')}</strong> · Expected: <strong>${escHtml(r.correctDisplay)}</strong></div>`;
      } else {
        optsHTML = `<div class="math-block" style="text-align:left;font-size:0.88rem">Target: <strong>${escHtml(r.correctDisplay)}</strong></div>`;
      }

      const cardCls = isDiag
        ? (r.masteredLevel === 'high' ? 'correct' : r.masteredLevel === 'none' ? 'incorrect' : '')
        : (r.ok ? 'correct' : 'incorrect');

      const trailHTML = isDiag && Array.isArray(r.history) && r.history.length
        ? `<div style="font-size:0.78rem;color:var(--text-muted);margin-bottom:6px">
            <strong>Your Path:</strong> ${r.history.map(h => `${formatDiagLevelName(h.level)} ${h.skipped ? '⏭' : h.ok ? '✓' : '✗'}${h.confidence !== null && h.confidence !== undefined ? ` (confidence ${h.confidence}/5)` : ''}`).join(' &rarr; ')}
          </div>`
        : '';

      return `
        <div class="q-card ${cardCls}">
          <div class="q-meta">
            <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">
              <span class="q-num">Question ${r.num}</span>
              ${isDiag ? masteredTierBadgeHTML(r.masteredLevel) : `<span class="badge ${r.ok ? 'badge-emerald' : 'badge-rose'}">${r.ok ? '✓ Correct' : '✗ Missed'}</span>`}
              ${isDiag && r.confidence !== null && r.confidence !== undefined ? `<span class="badge badge-indigo">Confidence: ${r.confidence}/5</span>` : ''}
              ${isDiag && r.calibration ? calibrationBadgeHTML(r.calibration) : ''}
            </div>
          </div>
          ${trailHTML}
          <div class="q-prompt">${dispPrompt}</div>
          ${dispSvg ? `<div style="margin-bottom:10px">${buildCoordinateSVG(dispSvg, 190)}</div>` : ''}
          ${optsHTML}
          ${r.errorPointer ? `
            <div class="pointer-box">
              <strong>💡 What Happened:</strong> ${escHtml(r.errorPointer)}
            </div>` : ''}
          <div class="feedback show ${(isDiag ? r.masteredLevel !== 'none' : r.ok) ? 'ok' : 'err'}">
            <strong>${(isDiag ? r.masteredLevel !== 'none' : r.ok) ? `✓ Correct${r.activeSkill ? ` (${escHtml(r.activeSkill)})` : ''}!` : `Answer: ${escHtml(r.correctDisplay)}`}</strong> — ${r.explain}
          </div>
        </div>`;
    }).join('')}`;

  container.querySelector('#rev-retake').onclick = onBackOrRetake;
  container.querySelector('#rev-all').onclick = () => { StudentApp.reviewMissedOnly = false; renderReviewResults(container, rev, modObj, onBackOrRetake); };
  container.querySelector('#rev-missed').onclick = () => { StudentApp.reviewMissedOnly = true; renderReviewResults(container, rev, modObj, onBackOrRetake); };
  const dlBtn = container.querySelector('#rev-dl-cert');
  if (dlBtn && rev.certificate) dlBtn.onclick = () => downloadCertificatePNG(rev.certificate, StudentApp.user.accountNumber);
  container.querySelectorAll('[data-go-sec]').forEach(b => b.onclick = () => {
    StudentApp.activeReview = null;
    StudentApp.modTab = b.dataset.goSec;
    renderStudentShell();
  });
}

// =========================================================================
// PROFILE, TROPHY CASE & CERTIFICATE PREVIEW
// =========================================================================
function renderProfileView(main) {
  const p = StudentApp.profileData;
  const ts = p.trophySummary;

  main.innerHTML = `
    <div class="section-hero">
      <div>
        <h2>Your Profile · Account #${escHtml(p.accountNumber)}</h2>
        <p>View your Trophy Case, download your Certificates, review past tests, and check your points history.</p>
      </div>
      <div style="display:flex;gap:10px;flex-wrap:wrap">
        <div class="organizer-box" style="background:#fff;border-style:solid;border-color:#FCD34D">
          <div class="box-label">Total Points</div>
          <div style="font-size:1.3rem;font-weight:800;color:#92400E">⭐ ${p.points}</div>
        </div>
        <div class="organizer-box" style="background:#fff;border-style:solid;border-color:#F59E0B">
          <div class="box-label">Trophy Cups</div>
          <div style="font-size:1.05rem;font-weight:800">🥇 ${ts.gold} · 🥈 ${ts.silver} · 🥉 ${ts.bronze}</div>
        </div>
        <div class="organizer-box" style="background:#fff;border-style:solid;border-color:#A5B4FC">
          <div class="box-label">Certificates</div>
          <div style="font-size:1.3rem;font-weight:800;color:var(--primary-dark)">${ts.certificates} / 12</div>
        </div>
      </div>
    </div>

    <div class="card" id="trophy-case-section">
      <div class="card-header">
        <h3 class="card-title">🏆 Trophy Case &amp; Certificates of Completion</h3>
        <span style="font-size:0.82rem;color:var(--text-muted)">0 wrong = Gold Cup · 1 wrong = Silver Cup · 2 wrong = Bronze Cup</span>
      </div>
      <div class="trophy-grid">
        ${p.trophyCatalog.map(slot => {
          const c = slot.earned;
          if (!c) {
            return `
              <div class="trophy-card locked">
                <div style="display:flex;align-items:center;gap:10px">
                  <div style="opacity:0.35">${trophyCupSVG(null, 40)}</div>
                  <div>
                    <div class="badge badge-indigo">Module ${slot.moduleNumber}</div>
                    <div style="font-weight:700;font-size:0.88rem;margin-top:3px">${escHtml(slot.sectionTitle)}</div>
                  </div>
                </div>
                <div style="font-size:0.8rem;color:var(--text-muted)">Complete this Section Review Quiz to unlock its Certificate and Cup!</div>
                <button class="btn btn-sm" data-go-mod="${slot.moduleId}" data-go-sec="${slot.sectionId}">Go to Review →</button>
              </div>`;
          }
          const tierCls = c.trophy_tier || 'unlocked';
          return `
            <div class="trophy-card ${tierCls}">
              <div style="display:flex;align-items:center;gap:12px">
                ${trophyCupSVG(c.trophy_tier, 46)}
                <div>
                  <span class="badge ${c.trophy_tier === 'gold' ? 'badge-amber' : c.trophy_tier === 'silver' ? 'badge-indigo' : c.trophy_tier === 'bronze' ? 'badge-amber' : 'badge-emerald'}">${trophyLabel(c.trophy_tier)}</span>
                  <div style="font-weight:700;font-size:0.9rem;margin-top:3px">Module ${slot.moduleNumber} · ${escHtml(slot.sectionTitle)}</div>
                </div>
              </div>
              <div style="font-size:0.82rem;color:var(--text-muted)">
                Best Score: <strong>${c.best_score}/${c.total}</strong> (${c.best_wrong_count} wrong) · ${new Date(c.updated_at).toLocaleDateString()}
              </div>
              <div style="display:flex;gap:8px">
                <button class="btn btn-sm" data-prev-cert="${c.id}">👁 Preview</button>
                <button class="btn btn-sm btn-teal" data-dl-cert="${c.id}">⬇ Download</button>
              </div>
            </div>`;
        }).join('')}
      </div>
    </div>

    <div class="grid-2">
      <div class="card">
        <div class="card-header"><h3 class="card-title">📝 Past Tests &amp; Reviews</h3></div>
        ${p.recentAssessments.length === 0 ? '<p style="color:var(--text-muted);font-size:0.88rem">No tests or reviews submitted yet.</p>' : `
          <div style="overflow-x:auto">
            <table class="data-table">
              <thead><tr><th>Module</th><th>Assessment</th><th>Score</th><th>Date</th><th></th></tr></thead>
              <tbody>
                ${p.recentAssessments.map(a => `
                  <tr>
                    <td><strong>${escHtml(formatModuleName(a.module_id))}</strong></td>
                    <td>${escHtml(formatAssessmentLabel(a))}</td>
                    <td><strong>${a.score}/${a.total}</strong> (${a.wrong_count} wrong)</td>
                    <td style="font-size:0.78rem">${new Date(a.submitted_at).toLocaleDateString()}</td>
                    <td><button class="btn btn-sm btn-primary" data-rev-id="${a.id}">Review</button></td>
                  </tr>`).join('')}
              </tbody>
            </table>
          </div>`}
      </div>

      <div class="card">
        <div class="card-header"><h3 class="card-title">⭐ Points History</h3></div>
        ${p.transactions.length === 0 ? '<p style="color:var(--text-muted);font-size:0.88rem">No points earned yet.</p>' : `
          <div style="overflow-x:auto;max-height:380px;overflow-y:auto">
            <table class="data-table">
              <thead><tr><th>Points</th><th>Reason</th><th>Date</th></tr></thead>
              <tbody>
                ${p.transactions.map(t => `
                  <tr>
                    <td><span class="badge ${t.delta >= 0 ? 'badge-emerald' : 'badge-rose'}">${t.delta >= 0 ? '+' + t.delta : t.delta}</span></td>
                    <td style="font-size:0.82rem">${escHtml(t.reason)}</td>
                    <td style="font-size:0.76rem;white-space:nowrap">${new Date(t.created_at).toLocaleDateString()}</td>
                  </tr>`).join('')}
              </tbody>
            </table>
          </div>`}
      </div>
    </div>`;

  main.querySelectorAll('[data-go-mod]').forEach(b => b.onclick = async () => {
    const modId = b.dataset.goMod, secId = b.dataset.goSec;
    StudentApp.secSubTab[modId] = StudentApp.secSubTab[modId] || {};
    StudentApp.secSubTab[modId][secId] = 'quiz';
    await openModule(modId, secId);
  });

  main.querySelectorAll('[data-dl-cert]').forEach(b => b.onclick = () => {
    const cert = p.certificates.find(c => c.id === b.dataset.dlCert);
    if (cert) downloadCertificatePNG(cert, p.accountNumber);
  });

  main.querySelectorAll('[data-prev-cert]').forEach(b => b.onclick = () => {
    const cert = p.certificates.find(c => c.id === b.dataset.prevCert);
    if (!cert) return;
    const canvas = renderCertificateCanvas(cert, p.accountNumber);
    canvas.style.width = '100%';
    canvas.style.height = 'auto';
    canvas.style.borderRadius = '8px';
    canvas.style.border = '1px solid var(--border)';
    const wrap = document.createElement('div');
    wrap.appendChild(canvas);
    const actions = document.createElement('div');
    actions.style.cssText = 'display:flex;justify-content:flex-end;gap:8px;margin-top:12px';
    const dlBtn = document.createElement('button');
    dlBtn.className = 'btn btn-teal';
    dlBtn.textContent = '⬇ Download';
    dlBtn.onclick = () => downloadCertificatePNG(cert, p.accountNumber);
    actions.appendChild(dlBtn);
    wrap.appendChild(actions);
    StudentApp.openModal(`Certificate · ${cert.section_title}`, wrap);
  });

  main.querySelectorAll('[data-rev-id]').forEach(b => b.onclick = () => openAttemptReview(Number(b.dataset.revId)));
}
