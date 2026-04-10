/**
 * Topic List - shows topics for a selected subject.
 */
import { Link, useParams, Navigate } from 'react-router-dom'
import { useEffect, useMemo, useState } from 'react'
import subjects from '../data/subjects'
import topicsBySubject from '../data/topics'
import { topicNotes as topicNotesApi } from '../api/client'

function TopicList() {
  const { subjectId } = useParams()
  const subject = subjects.find((s) => s.id === subjectId)
  const topics = topicsBySubject[subjectId] || []

  const [notesByTopicId, setNotesByTopicId] = useState({})

  const topicIds = useMemo(() => topics.map((t) => t.id), [topics])

  useEffect(() => {
    let cancelled = false
    async function loadNotes() {
      const next = {}
      await Promise.all(
        topicIds.map(async (tid) => {
          try {
            const data = await topicNotesApi.get(tid)
            next[tid] = data
          } catch {
            next[tid] = { note: '', pdfUrl: '' }
          }
        }),
      )
      if (!cancelled) setNotesByTopicId(next)
    }
    loadNotes()
    return () => {
      cancelled = true
    }
  }, [topicIds])

  if (!subject) {
    return <Navigate to="/subjects" replace />
  }

  return (
    <div className="topics-page">
      <div className="container">
        <Link to="/subjects" className="topics-back">
          ← Back to subjects
        </Link>

        <section className="topics-header">
          <div className="topics-subject-icon">{subject.icon}</div>
          <h1 className="topics-title">{subject.name}</h1>
          <p className="topics-subtitle">
            Choose a topic to start learning. Each topic shows difficulty and a place for PDF resources.
          </p>
        </section>

        {topics.length === 0 ? (
          <div className="topics-empty card">
            <p>No topics available for this subject yet.</p>
          </div>
        ) : (
          <div className="topics-grid">
            {topics.map((topic, index) => (
              <div key={topic.id} className="card topic-card">
                <div className="topic-number">{index + 1}</div>
                <h2 className="topic-name">{topic.name}</h2>
                {topic.difficulty && (
                  <div className={`topic-difficulty topic-difficulty-${topic.difficulty}`}>
                    {topic.difficulty === 'easy' && 'Easy'}
                    {topic.difficulty === 'medium' && 'Medium'}
                    {topic.difficulty === 'hard' && 'Hard'}
                  </div>
                )}
                <p className="topic-description">Take quiz to test your knowledge</p>

                <div className="topic-resources">
                  <div className="topic-resources-label">PDF resources:</div>
                  {Array.isArray(topic.resources) && topic.resources.length > 0 && topic.resources.some((r) => r.url) ? (
                    <ul className="topic-resources-list">
                      {topic.resources.map((res) =>
                        res.url ? (
                          <li key={res.title}>
                            <a
                              href={res.url}
                              target="_blank"
                              rel="noreferrer"
                              className="topic-resources-link"
                            >
                              {res.title}
                            </a>
                          </li>
                        ) : null
                      )}
                    </ul>
                  ) : (
                    <p className="topic-resources-hint">
                      (Teacher can attach a PDF for this topic later.)
                    </p>
                  )}
                </div>

                {notesByTopicId[topic.id]?.note ? (
                  <div className="topic-teacher-note">
                    <div className="topic-resources-label" style={{ marginTop: '0.75rem' }}>
                      Teacher note:
                    </div>
                    <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', lineHeight: 1.55 }}>
                      {notesByTopicId[topic.id].note}
                    </p>
                  </div>
                ) : null}

                {notesByTopicId[topic.id]?.pdfUrl ? (
                  <div className="topic-teacher-pdf" style={{ marginTop: '0.5rem' }}>
                    <div className="topic-resources-label">Teacher PDF:</div>
                    <a
                      href={notesByTopicId[topic.id].pdfUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="topic-resources-link"
                    >
                      Open teacher PDF →
                    </a>
                  </div>
                ) : null}

                <Link to={`/quiz/${topic.id}`} className="topic-link">
                  Start quiz →
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default TopicList
