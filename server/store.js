/**
 * In-memory user store. Restart clears users (could add JSON file persistence later).
 */
const users = new Map()
const scores = new Map() // userId -> { totalPoints, quizzesCompleted, lastActivity }
let nextId = 1

// Help (student questions + teacher answers)
const helpQuestions = new Map() // questionId -> question
let nextQuestionId = 1

// Topic notes (teacher notes + optional pdf override)
const topicNotes = new Map() // topicId -> { note, pdfUrl, teacherId, updatedAt }

export function createUser({ email, passwordHash, name, location, role = 'student', specialization = '' }) {
  const id = String(nextId++)
  const user = {
    id,
    email,
    name: name || email.split('@')[0],
    location: location || 'Unknown',
    role,
    specialization,
    createdAt: new Date().toISOString(),
  }
  users.set(id, { ...user, passwordHash })
  if (role !== 'teacher') {
    scores.set(id, { totalPoints: 0, quizzesCompleted: 0, lastActivity: null })
  }
  return {
    id: user.id,
    email: user.email,
    name: user.name,
    location: user.location,
    role: user.role,
    specialization: user.specialization,
    createdAt: user.createdAt,
  }
}

export function findUserByEmail(email) {
  for (const [id, u] of users) {
    if (u.email.toLowerCase() === email.toLowerCase()) return { id, ...u }
  }
  return null
}

export function findUserById(id) {
  const u = users.get(id)
  if (!u) return null
  const { passwordHash, ...user } = u
  return user
}

export function updateUserScore(userId, points, quizCompleted = false) {
  const current = scores.get(userId) || { totalPoints: 0, quizzesCompleted: 0, lastActivity: null }
  scores.set(userId, {
    totalPoints: current.totalPoints + points,
    quizzesCompleted: current.quizzesCompleted + (quizCompleted ? 1 : 0),
    lastActivity: new Date().toISOString(),
  })
}

export function getLeaderboard(location = null) {
  const entries = []
  for (const [userId, score] of scores) {
    const user = findUserById(userId)
    if (!user) continue
    if (location && user.location !== location) continue
    entries.push({
      userId: user.id,
      name: user.name,
      location: user.location,
      totalPoints: score.totalPoints,
      quizzesCompleted: score.quizzesCompleted,
      lastActivity: score.lastActivity,
    })
  }
  return entries.sort((a, b) => {
    if (b.totalPoints !== a.totalPoints) return b.totalPoints - a.totalPoints
    return new Date(b.lastActivity || 0) - new Date(a.lastActivity || 0)
  })
}

export function getUserScore(userId) {
  return scores.get(userId) || { totalPoints: 0, quizzesCompleted: 0, lastActivity: null }
}

export function getAllLocations() {
  const locations = new Set()
  for (const [id, u] of users) {
    if (u.location) locations.add(u.location)
  }
  return Array.from(locations).sort()
}

export function listTeachers() {
  const result = []
  for (const [id, u] of users) {
    if (u.role === 'teacher') {
      result.push({
        id,
        name: u.name,
        email: u.email,
        specialization: u.specialization || '',
        location: u.location || '',
      })
    }
  }
  return result.sort((a, b) => a.name.localeCompare(b.name))
}

export function createHelpQuestion({ userId, teacherId, subjectId, topicId, subjectName, topicName, message }) {
  const id = String(nextQuestionId++)
  const user = findUserById(userId)
  const teacher = teacherId ? findUserById(teacherId) : null
  const question = {
    id,
    userId,
    userName: user?.name || '',
    userEmail: user?.email || '',
    location: user?.location || '',
    subjectId,
    topicId,
    subjectName: subjectName || '',
    topicName: topicName || '',
    message,
    teacherId: teacherId || null,
    teacherName: teacher?.name || '',
    answer: '',
    status: 'open', // open | answered
    createdAt: new Date().toISOString(),
    answeredAt: null,
    answeredByTeacherId: null,
  }
  helpQuestions.set(id, question)
  return question
}

export function listHelpQuestions({ status = 'open' } = {}) {
  const list = Array.from(helpQuestions.values())
  const filtered = status === 'all' ? list : list.filter((q) => q.status === status)
  return filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
}

export function listTeacherQuestions(teacherId, { status = 'open' } = {}) {
  const list = Array.from(helpQuestions.values()).filter((q) => q.teacherId === teacherId)
  const filtered = status === 'all' ? list : list.filter((q) => q.status === status)
  return filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
}

export function listMyQuestions(userId) {
  const list = Array.from(helpQuestions.values()).filter((q) => q.userId === userId)
  return list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
}

export function answerHelpQuestion(questionId, { teacherId, answer }) {
  const q = helpQuestions.get(String(questionId))
  if (!q) return null
  if (q.teacherId && q.teacherId !== teacherId) return null
  q.answer = answer
  q.status = 'answered'
  q.answeredAt = new Date().toISOString()
  q.answeredByTeacherId = teacherId
  helpQuestions.set(String(questionId), q)
  return q
}

export function getTopicNote(topicId) {
  const n = topicNotes.get(topicId)
  if (!n) return { note: '', pdfUrl: '', teacherId: null, updatedAt: null }
  return n
}

export function setTopicNote(topicId, { teacherId, note, pdfUrl }) {
  const updated = {
    note,
    pdfUrl,
    teacherId,
    updatedAt: new Date().toISOString(),
  }
  topicNotes.set(topicId, updated)
  return updated
}
