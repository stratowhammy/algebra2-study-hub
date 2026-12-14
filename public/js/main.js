import { API } from './api.js';
import { mountStudentApp } from './student-app.js';
import { mountTeacherApp } from './teacher-app.js';
import { mountAdminApp } from './admin-app.js';

let ToastTimer = null;
function showToast(msg) {
  const el = document.getElementById('app-toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  if (ToastTimer) clearTimeout(ToastTimer);
  ToastTimer = setTimeout(() => el.classList.remove('show'), 4500);
}

function openModal(title, contentNodeOrHtml) {
  document.getElementById('modal-title').textContent = title;
  const body = document.getElementById('modal-body');
  body.innerHTML = '';
  if (typeof contentNodeOrHtml === 'string') {
    body.innerHTML = contentNodeOrHtml;
  } else if (contentNodeOrHtml) {
    body.appendChild(contentNodeOrHtml);
  }
  document.getElementById('app-modal').classList.add('show');
}

function closeModal() {
  document.getElementById('app-modal').classList.remove('show');
}

document.getElementById('modal-close-btn').onclick = closeModal;

async function handleLogout() {
  await API.logout();
  renderLoginScreen('student');
}

function renderLoginScreen(mode = 'student') {
  const root = document.getElementById('app-root');
  root.innerHTML = `
    <div class="login-shell">
      <div class="login-card">
        <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px">
          <span class="brand-badge">Algebra 2</span>
          <h1 style="margin:0;font-size:1.15rem">Algebra 2 Study &amp; Practice</h1>
        </div>
        <p style="font-size:0.86rem;color:var(--text-muted);margin:0 0 18px">
          ${mode === 'student'
            ? 'Sign in with your 5-digit account number and password to start practicing.'
            : mode === 'teacher'
            ? 'Sign in with your teacher username and password.'
            : 'Sign in with your administrator username and password.'}
        </p>

        <div class="login-tabs">
          <button class="login-tab ${mode === 'student' ? 'active' : ''}" id="lt-stu">Student</button>
          <button class="login-tab ${mode === 'teacher' ? 'active' : ''}" id="lt-tch">Teacher</button>
          <button class="login-tab ${mode === 'admin' ? 'active' : ''}" id="lt-adm">Admin</button>
        </div>

        <form id="login-form">
          ${mode === 'student' ? `
            <div class="form-group">
              <label for="inp-acct">5-Digit Account Number</label>
              <input id="inp-acct" type="text" inputmode="numeric" maxlength="5" pattern="[0-9]{5}" placeholder="e.g., 48291" required>
            </div>
            <div class="form-group">
              <label for="inp-pw">Password</label>
              <input id="inp-pw" type="password" placeholder="Enter your password" required>
            </div>
          ` : mode === 'teacher' ? `
            <div class="form-group">
              <label for="inp-user">Teacher Username</label>
              <input id="inp-user" type="text" placeholder="e.g., jsmith" required>
            </div>
            <div class="form-group">
              <label for="inp-pw">Teacher Password</label>
              <input id="inp-pw" type="password" placeholder="Enter teacher password" required>
            </div>
          ` : `
            <div class="form-group">
              <label for="inp-user">Admin Username</label>
              <input id="inp-user" type="text" value="admin" required>
            </div>
            <div class="form-group">
              <label for="inp-pw">Admin Password</label>
              <input id="inp-pw" type="password" placeholder="Enter admin password" required>
            </div>
          `}
          <div id="login-err" class="feedback err" style="margin-bottom:12px"></div>
          <button type="submit" class="btn btn-primary" style="width:100%;padding:11px;font-size:0.95rem">
            ${mode === 'student' ? 'Sign In →' : mode === 'teacher' ? 'Sign In to Teacher View →' : 'Sign In to Admin View →'}
          </button>
        </form>
      </div>
    </div>`;

  root.querySelector('#lt-stu').onclick = () => renderLoginScreen('student');
  root.querySelector('#lt-tch').onclick = () => renderLoginScreen('teacher');
  root.querySelector('#lt-adm').onclick = () => renderLoginScreen('admin');

  if (mode === 'student') {
    const acctInp = root.querySelector('#inp-acct');
    acctInp.addEventListener('input', () => {
      acctInp.value = acctInp.value.replace(/\D/g, '').slice(0, 5);
    });
  }

  root.querySelector('#login-form').onsubmit = async (e) => {
    e.preventDefault();
    const errEl = root.querySelector('#login-err');
    errEl.classList.remove('show');
    try {
      const pw = root.querySelector('#inp-pw').value;
      if (mode === 'student') {
        const acct = root.querySelector('#inp-acct').value.trim();
        const user = await API.studentLogin(acct, pw);
        await mountStudentApp(user, { onLogout: handleLogout, showToast, openModal, closeModal });
      } else if (mode === 'teacher') {
        const uname = root.querySelector('#inp-user').value.trim();
        const user = await API.teacherLogin(uname, pw);
        await mountTeacherApp(user, { onLogout: handleLogout, showToast, openModal, closeModal });
      } else {
        const uname = root.querySelector('#inp-user').value.trim();
        const user = await API.adminLogin(uname, pw);
        await mountAdminApp(user, { onLogout: handleLogout, showToast, openModal, closeModal });
      }
    } catch (err) {
      errEl.textContent = err.message;
      errEl.classList.add('show');
    }
  };
}

async function boot() {
  try {
    const me = await API.me();
    if (me.role === 'student') {
      await mountStudentApp(me, { onLogout: handleLogout, showToast, openModal, closeModal });
    } else if (me.role === 'teacher') {
      await mountTeacherApp(me, { onLogout: handleLogout, showToast, openModal, closeModal });
    } else if (me.role === 'admin') {
      await mountAdminApp(me, { onLogout: handleLogout, showToast, openModal, closeModal });
    } else {
      renderLoginScreen('student');
    }
  } catch {
    renderLoginScreen('student');
  }
}

boot();
