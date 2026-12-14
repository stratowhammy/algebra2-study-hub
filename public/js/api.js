async function apiFetch(url, options = {}) {
  const res = await fetch(url, {
    credentials: 'same-origin',
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {})
    },
    ...options
  });
  const text = await res.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : {};
  } catch {
    data = { raw: text };
  }
  if (!res.ok) {
    const err = new Error(data?.error || `Request failed (${res.status})`);
    err.status = res.status;
    err.data = data;
    throw err;
  }
  return data;
}

export const API = {
  me: () => apiFetch('/api/auth/me'),
  studentLogin: (accountNumber, password) =>
    apiFetch('/api/auth/student-login', { method: 'POST', body: JSON.stringify({ accountNumber, password }) }),
  teacherLogin: (username, password) =>
    apiFetch('/api/auth/teacher-login', { method: 'POST', body: JSON.stringify({ username, password }) }),
  adminLogin: (username, password) =>
    apiFetch('/api/auth/admin-login', { method: 'POST', body: JSON.stringify({ username, password }) }),
  logout: () => apiFetch('/api/auth/logout', { method: 'POST' }),

  listModules: () => apiFetch('/api/modules'),
  getModule: (modId) => apiFetch(`/api/modules/${encodeURIComponent(modId)}`),
  checkPractice: (payload) =>
    apiFetch('/api/practice/check', { method: 'POST', body: JSON.stringify(payload) }),
  saveChecklist: (modId, checklist) =>
    apiFetch(`/api/modules/${encodeURIComponent(modId)}/checklist`, { method: 'POST', body: JSON.stringify({ checklist }) }),
  checkDiagnosticStep: (payload) =>
    apiFetch('/api/diagnostic/check-step', { method: 'POST', body: JSON.stringify(payload) }),
  submitAssessment: (payload) =>
    apiFetch('/api/assessments/submit', { method: 'POST', body: JSON.stringify(payload) }),
  getAttempt: (attemptId) => apiFetch(`/api/assessments/${encodeURIComponent(attemptId)}`),
  getProfile: () => apiFetch('/api/profile'),

  // Admin APIs
  adminOverview: () => apiFetch('/api/admin/overview'),
  adminCreateTeacher: (username, displayName, password) =>
    apiFetch('/api/admin/teachers', { method: 'POST', body: JSON.stringify({ username, displayName, password }) }),
  adminResetTeacherPassword: (teacherId) =>
    apiFetch(`/api/admin/teachers/${encodeURIComponent(teacherId)}/reset-password`, { method: 'POST' }),
  adminToggleTeacherActive: (teacherId) =>
    apiFetch(`/api/admin/teachers/${encodeURIComponent(teacherId)}/toggle-active`, { method: 'POST' }),
  adminCreateClass: (name, teacherIds) =>
    apiFetch('/api/admin/classes', { method: 'POST', body: JSON.stringify({ name, teacherIds }) }),
  adminAssignTeacherToClass: (classId, teacherId) =>
    apiFetch(`/api/admin/classes/${encodeURIComponent(classId)}/teachers`, { method: 'POST', body: JSON.stringify({ teacherId }) }),
  adminRemoveTeacherFromClass: (classId, teacherId) =>
    apiFetch(`/api/admin/classes/${encodeURIComponent(classId)}/teachers/${encodeURIComponent(teacherId)}`, { method: 'DELETE' }),
  adminGenerateAccounts: (count, classId = null) =>
    apiFetch('/api/admin/accounts/generate', { method: 'POST', body: JSON.stringify({ count, classId }) }),
  adminAssignStudentClass: (accountNumber, classId) =>
    apiFetch(`/api/admin/accounts/${encodeURIComponent(accountNumber)}/assign-class`, { method: 'POST', body: JSON.stringify({ classId }) }),
  adminResetPassword: (accountNumber) =>
    apiFetch(`/api/admin/accounts/${encodeURIComponent(accountNumber)}/reset-password`, { method: 'POST' }),
  adminAdjustPoints: (accountNumber, delta, reason) =>
    apiFetch(`/api/admin/accounts/${encodeURIComponent(accountNumber)}/points`, {
      method: 'POST',
      body: JSON.stringify({ delta, reason })
    }),
  adminBatchCsv: (csvText, reason, dryRun) =>
    apiFetch('/api/admin/points/batch-csv', {
      method: 'POST',
      body: JSON.stringify({ csvText, reason, dryRun })
    }),
  adminAccountStats: (accountNumber) =>
    apiFetch(`/api/admin/accounts/${encodeURIComponent(accountNumber)}/stats`),
  adminChangePassword: (currentPassword, newPassword) =>
    apiFetch('/api/admin/change-password', {
      method: 'POST',
      body: JSON.stringify({ currentPassword, newPassword })
    }),

  // Teacher APIs
  teacherOverview: () => apiFetch('/api/teacher/overview'),
  teacherCreateClass: (name, coTeacherIds) =>
    apiFetch('/api/teacher/classes', { method: 'POST', body: JSON.stringify({ name, coTeacherIds }) }),
  teacherAssignCoTeacher: (classId, teacherId) =>
    apiFetch(`/api/teacher/classes/${encodeURIComponent(classId)}/teachers`, { method: 'POST', body: JSON.stringify({ teacherId }) }),
  teacherRemoveCoTeacher: (classId, teacherId) =>
    apiFetch(`/api/teacher/classes/${encodeURIComponent(classId)}/teachers/${encodeURIComponent(teacherId)}`, { method: 'DELETE' }),
  teacherGenerateAccounts: (classId, count) =>
    apiFetch(`/api/teacher/classes/${encodeURIComponent(classId)}/accounts/generate`, { method: 'POST', body: JSON.stringify({ count }) }),
  teacherClassActivity: (classId) =>
    apiFetch(`/api/teacher/classes/${encodeURIComponent(classId)}/activity`),
  teacherAccountStats: (accountNumber) =>
    apiFetch(`/api/teacher/accounts/${encodeURIComponent(accountNumber)}/stats`),
  teacherResetStudentPassword: (accountNumber) =>
    apiFetch(`/api/teacher/accounts/${encodeURIComponent(accountNumber)}/reset-password`, { method: 'POST' }),
  teacherAdjustPoints: (accountNumber, delta, reason) =>
    apiFetch(`/api/teacher/accounts/${encodeURIComponent(accountNumber)}/points`, {
      method: 'POST',
      body: JSON.stringify({ delta, reason })
    }),
  teacherBatchCsv: (csvText, reason, dryRun) =>
    apiFetch('/api/teacher/points/batch-csv', {
      method: 'POST',
      body: JSON.stringify({ csvText, reason, dryRun })
    }),
  teacherChangePassword: (currentPassword, newPassword) =>
    apiFetch('/api/teacher/change-password', {
      method: 'POST',
      body: JSON.stringify({ currentPassword, newPassword })
    })
};
