const API_BASE = process.env.REACT_APP_API_BASE || 'http://localhost:4000/api';

export async function uploadResume(file) {
  const fd = new FormData();
  fd.append('resume', file);
  const r = await fetch(`${API_BASE}/resumes/upload`, { method: 'POST', body: fd });
  return r.json();
}

export async function listResumes() {
  const r = await fetch(`${API_BASE}/resumes`);
  return r.json();
}

export async function getResume(id) {
  const r = await fetch(`${API_BASE}/resumes/${id}`);
  return r.json();
}

