/**
 * Admin Inbox (Teacher)
 * - View student questions
 * - Answer questions
 * - Add topic notes + optional PDF URL overrides
 */
import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import subjects from '../data/subjects'
import topicsBySubject from '../data/topics'
import { useAuth } from '../context/AuthContext'
import { auth as authApi, help as helpApi, topicNotes as topicNotesApi } from '../api/client'

function AdminAddQuestion() {
  const { user } = useAuth()
  const navigate = useNavigate()

  const [questions, setQuestions] = useState([])
  const [loading, setLoading] = useState(true)

  const [answerDrafts, setAnswerDrafts] = useState({})
  const [saveNoteStatus, setSaveNoteStatus] = useState('')
  const [teachers, setTeachers] = useState([])

  const allTopics = useMemo(() => {
    const list = []
    for (const subj of subjects) {
      const topics = topicsBySubject[subj.id] || []
      for (const t of topics) list.push({ ...t, subjectName: subj.name })
    }
    return list
  }, [])

  const [topicId, setTopicId] = useState(allTopics[0]?.id || '')
  const [note, setNote] = useState('')
  const [pdfUrl, setPdfUrl] = useState('')

  useEffect(() => {
    if (!user) {
      navigate('/teacher/login', { replace: true })
      return
    }
    if (user.role !== 'teacher') {
      navigate('/support', { replace: true })
    }
  }, [user, navigate])

  async function loadQuestions() {
    try {
      const data = await helpApi.listQuestions('open')
      setQuestions(data.questions || [])
    } catch {
      setQuestions([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (!user) return
    authApi
      .getTeachers()
      .then(({ teachers: t }) => setTeachers(t || []))
      .catch(() => setTeachers([]))
    loadQuestions()
  }, [user])

  useEffect(() => {
    if (!topicId) return
    topicNotesApi
      .get(topicId)
      .then((data) => {
        setNote(data.note || '')
        setPdfUrl(data.pdfUrl || '')
      })
      .catch(() => {
        setNote('')
        setPdfUrl('')
      })
  }, [topicId])

  async function handleAnswer(questionId) {
    const answer = (answerDrafts[questionId] || '').trim()
    if (!answer) return
    await helpApi.answerQuestion(questionId, { answer })
    setAnswerDrafts((prev) => ({ ...prev, [questionId]: '' }))
    await loadQuestions()
  }

  async function handleSaveTopicNotes() {
    if (!topicId) return
    setSaveNoteStatus('Saving…')
    try {
      await topicNotesApi.set(topicId, { note, pdfUrl })
      setSaveNoteStatus('Saved!')
      setTimeout(() => setSaveNoteStatus(''), 1200)
    } catch {
      setSaveNoteStatus('Failed to save')
      setTimeout(() => setSaveNoteStatus(''), 1600)
    }
  }

  return (
    <div className="admin-page">
      <div className="container">
        <section style={{ marginTop: '1.5rem' }}>
          <h1 className="leaderboard-title" style={{ marginBottom: 0 }}>
            Teacher Chat Inbox
          </h1>
          <p className="section-subtitle" style={{ marginTop: '0.5rem', textAlign: 'left' }}>
            Reply to student questions and add notes/PDF resources per topic.
          </p>
        </section>

        <section className="card" style={{ marginTop: '1rem', padding: '1rem 1.25rem' }}>
          <h3 style={{ marginBottom: '0.5rem' }}>Registered teachers</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {teachers.map((t) => (
              <span
                key={t.id}
                style={{
                  padding: '0.25rem 0.6rem',
                  borderRadius: 999,
                  background: 'rgba(14,165,233,0.08)',
                  color: 'var(--color-primary)',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                }}
              >
                {t.name}{t.specialization ? ` (${t.specialization})` : ''}
              </span>
            ))}
          </div>
        </section>

        <section className="card" style={{ marginTop: '1.25rem', padding: '1.25rem' }}>
          <h2 className="section-title" style={{ fontSize: '1.3rem', marginBottom: '0.75rem' }}>
            Open Questions
          </h2>
          {loading ? (
            <p style={{ color: 'var(--color-text-muted)' }}>Loading…</p>
          ) : questions.length === 0 ? (
            <p style={{ color: 'var(--color-text-muted)' }}>No open questions right now.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {questions.map((q) => (
                <div key={q.id} className="card" style={{ padding: '1rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
                    <div>
                      <div style={{ fontWeight: 800 }}>
                        {q.topicName || 'Topic'} <span style={{ color: 'var(--color-text-muted)', fontWeight: 600 }}>· {q.subjectName || 'Subject'}</span>
                      </div>
                      <div style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', marginTop: '0.25rem' }}>
                        {q.userName || q.userEmail} {q.location ? `· ${q.location}` : ''}
                      </div>
                      <div style={{ marginTop: '0.75rem', color: 'var(--color-text)', lineHeight: 1.5 }}>
                        {q.message}
                      </div>
                    </div>
                    <div style={{ fontWeight: 700, color: 'var(--color-warning)' }}>Open</div>
                  </div>

                  <div style={{ marginTop: '0.9rem' }}>
                    <label className="auth-label">
                      Reply
                      <textarea
                        className="auth-input"
                        rows={4}
                        value={answerDrafts[q.id] || ''}
                        onChange={(e) => setAnswerDrafts((prev) => ({ ...prev, [q.id]: e.target.value }))}
                        placeholder="Write a clear explanation for the student."
                      />
                    </label>
                    <button
                      type="button"
                      className="btn btn-primary"
                      style={{ marginTop: '0.75rem' }}
                      onClick={() => handleAnswer(q.id)}
                    >
                      Send reply
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="card" style={{ marginTop: '1.25rem', padding: '1.25rem' }}>
          <h2 className="section-title" style={{ fontSize: '1.3rem', marginBottom: '0.75rem' }}>
            Topic Notes & PDF Resource
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <label className="auth-label">
              Choose topic
              <select className="auth-input" value={topicId} onChange={(e) => setTopicId(e.target.value)}>
                {allTopics.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.subjectName} - {t.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="auth-label">
              Teacher note
              <textarea
                className="auth-input"
                rows={4}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Add explanation/extra guidance for the topic."
              />
            </label>

            <label className="auth-label">
              PDF URL (optional)
              <input
                className="auth-input"
                value={pdfUrl}
                onChange={(e) => setPdfUrl(e.target.value)}
                placeholder="Example: /pdfs/physics-motion-speed.pdf or https://...pdf"
              />
            </label>

            <button type="button" className="btn btn-primary" onClick={handleSaveTopicNotes}>
              Save note
            </button>
            {saveNoteStatus && <div style={{ color: 'var(--color-text-muted)' }}>{saveNoteStatus}</div>}
          </div>
        </section>
      </div>
    </div>
  )
}

export default AdminAddQuestion
