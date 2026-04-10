/**
 * Teacher Support - students can submit questions to teacher/admin.
 * No video call; it's a Q&A + teacher replies workflow.
 */
import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import subjects from '../data/subjects'
import topicsBySubject from '../data/topics'
import { useAuth } from '../context/AuthContext'
import { auth as authApi, help as helpApi } from '../api/client'

function TeacherSupport() {
  const { user } = useAuth()
  const navigate = useNavigate()

  const [subjectId, setSubjectId] = useState(subjects[0]?.id || 'math')
  const topics = topicsBySubject[subjectId] || []
  const [topicId, setTopicId] = useState(topics[0]?.id || '')
  const [teachers, setTeachers] = useState([])
  const [teacherId, setTeacherId] = useState('')

  const [message, setMessage] = useState('')
  const [submitError, setSubmitError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const [myQuestions, setMyQuestions] = useState([])

  useEffect(() => {
    if (!user) {
      navigate('/login', { replace: true })
      return
    }
    if (user.role === 'teacher') {
      navigate('/teacher/chat', { replace: true })
    }
  }, [user, navigate])

  useEffect(() => {
    // When subject changes, reset topic options
    const nextTopics = topicsBySubject[subjectId] || []
    setTopicId(nextTopics[0]?.id || '')
  }, [subjectId])

  useEffect(() => {
    if (!user) return
    authLoadTeachers()
    helpApi
      .listMyQuestions()
      .then(({ questions }) => setMyQuestions(questions || []))
      .catch(() => setMyQuestions([]))
  }, [user])

  async function authLoadTeachers() {
    try {
      const { teachers: t } = await authApi.getTeachers()
      setTeachers(t || [])
      if (t?.length) setTeacherId(t[0].id)
    } catch {
      setTeachers([])
    }
  }

  const selectedTopic = useMemo(() => topics.find((t) => t.id === topicId), [topics, topicId])
  const selectedSubject = useMemo(() => subjects.find((s) => s.id === subjectId), [subjectId])

  async function handleSubmit(e) {
    e.preventDefault()
    setSubmitError('')

    if (!teacherId || !topicId || !message.trim()) {
      setSubmitError('Please choose teacher, topic, and write your question.')
      return
    }

    setSubmitting(true)
    try {
      await helpApi.submitQuestion({
        teacherId,
        subjectId,
        topicId,
        subjectName: selectedSubject?.name || '',
        topicName: selectedTopic?.name || '',
        message: message.trim(),
      })
      setMessage('')
      const { questions } = await helpApi.listMyQuestions()
      setMyQuestions(questions || [])
    } catch (err) {
      setSubmitError(err.message || 'Failed to submit question')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="teacher-support-page">
      <div className="container">
        <section className="teacher-support-header">
          <h1 className="leaderboard-title" style={{ marginBottom: 0 }}>
            Support (Teacher Q&A)
          </h1>
          <p className="section-subtitle" style={{ marginTop: '0.5rem', textAlign: 'left' }}>
            Ask a question about any topic. The teacher can reply in the Admin Inbox.
          </p>
        </section>

        <div className="card teacher-support-card" style={{ marginTop: '1.25rem' }}>
          <h2 className="section-title" style={{ fontSize: '1.3rem', marginBottom: '0.75rem' }}>
            Ask a question
          </h2>
          <form onSubmit={handleSubmit} className="teacher-support-form">
            <label className="auth-label">
              Teacher
              <select className="auth-input" value={teacherId} onChange={(e) => setTeacherId(e.target.value)}>
                {teachers.length === 0 ? (
                  <option value="">No teacher registered yet</option>
                ) : (
                  teachers.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name}{t.specialization ? ` (${t.specialization})` : ''}
                    </option>
                  ))
                )}
              </select>
            </label>

            <label className="auth-label">
              Subject
              <select className="auth-input" value={subjectId} onChange={(e) => setSubjectId(e.target.value)}>
                {subjects.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="auth-label">
              Topic
              <select className="auth-input" value={topicId} onChange={(e) => setTopicId(e.target.value)}>
                {topics.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="auth-label">
              Your question
              <textarea
                className="auth-input"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Example: Why is the answer correct? Please explain."
                rows={5}
                required
              />
            </label>

            {submitError && (
              <div className="auth-error" role="alert" style={{ marginTop: '0.5rem' }}>
                {submitError}
              </div>
            )}

            <button type="submit" className="btn btn-primary" disabled={submitting} style={{ marginTop: '0.5rem' }}>
              {submitting ? 'Submitting…' : 'Submit question'}
            </button>
          </form>
        </div>

        <div className="teacher-support-my-questions">
          <h2 className="section-title" style={{ fontSize: '1.3rem', margin: '1.8rem 0 0.75rem' }}>
            Your questions
          </h2>

          {myQuestions.length === 0 ? (
            <div className="card" style={{ padding: '1.25rem' }}>
              <p style={{ color: 'var(--color-text-muted)' }}>No questions submitted yet.</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
              {myQuestions.map((q) => (
                <div key={q.id} className="card" style={{ padding: '1.25rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
                    <div>
                      <div style={{ fontWeight: 700 }}>{q.topicName || 'Topic'}</div>
                      <div style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
                        {q.subjectName || 'Subject'} · Teacher: {q.teacherName || '—'} · {new Date(q.createdAt).toLocaleString()}
                      </div>
                    </div>
                    <div
                      style={{
                        fontSize: '0.85rem',
                        fontWeight: 700,
                        color: q.status === 'answered' ? 'var(--color-success)' : 'var(--color-warning)',
                      }}
                    >
                      {q.status === 'answered' ? 'Answered' : 'Open'}
                    </div>
                  </div>

                  <div style={{ marginTop: '0.75rem', color: 'var(--color-text)', lineHeight: 1.5 }}>
                    {q.message}
                  </div>

                  {q.status === 'answered' && q.answer && (
                    <div style={{ marginTop: '0.9rem' }}>
                      <div style={{ fontWeight: 700, marginBottom: '0.3rem' }}>Teacher reply</div>
                      <div style={{ color: 'var(--color-text-muted)', lineHeight: 1.6 }}>{q.answer}</div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default TeacherSupport

