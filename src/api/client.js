/**
 * API client for Play2Learn backend.
 */
const BASE = import.meta.env.VITE_API_URL || ''

function getToken() {
  return localStorage.getItem('play2learn_token')
}

export async function api(path, options = {}) {
  const url = path.startsWith('http') ? path : `${BASE}${path}`
  const headers = { 'Content-Type': 'application/json', ...options.headers }
  const token = getToken()
  if (token) headers.Authorization = `Bearer ${token}`
  let res
  try {
    res = await fetch(url, { ...options, headers })
  } catch (err) {
    throw new Error('Cannot reach server. Is the API running? Run: npm run server')
  }
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.error || res.statusText || 'Request failed')
  return data
}

export const auth = {
  register: (body) => api('/api/auth/register', { method: 'POST', body: JSON.stringify(body) }),
  registerTeacher: (body) => api('/api/auth/register-teacher', { method: 'POST', body: JSON.stringify(body) }),
  login: (body) => api('/api/auth/login', { method: 'POST', body: JSON.stringify(body) }),
  getTeachers: () => api('/api/auth/teachers'),
}

export const me = () => api('/api/me')

export const leaderboard = {
  get: (location = null) => {
    const url = location ? `/api/leaderboard?location=${encodeURIComponent(location)}` : '/api/leaderboard'
    return api(url)
  },
  getLocations: () => api('/api/leaderboard/locations'),
}

export const quiz = {
  complete: (body) => api('/api/quiz/complete', { method: 'POST', body: JSON.stringify(body) }),
}

export const help = {
  submitQuestion: (body) =>
    api('/api/help/questions', { method: 'POST', body: JSON.stringify(body) }),
  listQuestions: (status = 'open') =>
    api(`/api/help/questions?status=${encodeURIComponent(status)}`),
  listMyQuestions: () => api('/api/help/my'),
  answerQuestion: (questionId, body) =>
    api(`/api/help/questions/${encodeURIComponent(questionId)}/answer`, {
      method: 'POST',
      body: JSON.stringify(body),
    }),
}

export const topicNotes = {
  get: (topicId) => api(`/api/topic-notes/${encodeURIComponent(topicId)}`),
  set: (topicId, body) =>
    api(`/api/topic-notes/${encodeURIComponent(topicId)}`, {
      method: 'POST',
      body: JSON.stringify(body),
    }),
}
