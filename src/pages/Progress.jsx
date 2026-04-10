/** Student Progress page - shows per-topic progress from localStorage. */
import { loadProgress } from '../utils/storage'
import subjects from '../data/subjects'

function groupProgressBySubject() {
  const progress = loadProgress()
  const bySubject = {}
  Object.values(progress).forEach((entry) => {
    const key = entry.subjectId || 'unknown'
    if (!bySubject[key]) {
      bySubject[key] = []
    }
    bySubject[key].push(entry)
  })
  return bySubject
}

function Progress() {
  const bySubject = groupProgressBySubject()
  const subjectLookup = Object.fromEntries(subjects.map((s) => [s.id, s.name]))

  const subjectIds = Object.keys(bySubject)

  return (
    <div className="progress-page">
      <div className="container">
        <h1 className="section-title" style={{ marginBottom: '0.5rem' }}>My Progress</h1>
        <p className="section-subtitle" style={{ marginBottom: '2rem', textAlign: 'left' }}>
          See how you are doing in each subject. Progress updates every time you finish a quiz.
        </p>

        {subjectIds.length === 0 ? (
          <div className="card" style={{ marginTop: '1rem' }}>
            <h3 style={{ marginBottom: '0.5rem' }}>No progress yet</h3>
            <p style={{ color: 'var(--color-text-muted)' }}>
              Take a quiz to start tracking your progress.
            </p>
          </div>
        ) : (
          subjectIds.map((subjectId) => {
            const entries = bySubject[subjectId]
            const subjectName = subjectLookup[subjectId] || 'Other'
            const completedTopics = entries.length
            const avgBest =
              Math.round(
                entries.reduce((sum, e) => sum + (e.bestScore || 0), 0) / Math.max(entries.length, 1),
              ) || 0

            return (
              <div key={subjectId} className="card" style={{ marginBottom: '1.5rem' }}>
                <h2 style={{ marginBottom: '0.25rem' }}>{subjectName}</h2>
                <p style={{ color: 'var(--color-text-muted)', marginBottom: '0.75rem' }}>
                  {completedTopics} topic{completedTopics !== 1 ? 's' : ''} practiced · Average best score {avgBest}%
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {entries.map((e) => (
                    <div key={e.topicId}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                        <span>{e.topicName}</span>
                        <span style={{ color: 'var(--color-text-muted)' }}>
                          Best: {e.bestScore || 0}% · Attempts: {e.attempts || 1}
                        </span>
                      </div>
                      <div
                        style={{
                          marginTop: '0.25rem',
                          height: 6,
                          borderRadius: 999,
                          background: 'var(--color-border)',
                          overflow: 'hidden',
                        }}
                      >
                        <div
                          style={{
                            width: `${Math.min(e.bestScore || 0, 100)}%`,
                            height: '100%',
                            background:
                              (e.bestScore || 0) >= 80
                                ? 'var(--color-success)'
                                : (e.bestScore || 0) >= 50
                                ? 'var(--color-primary)'
                                : 'var(--color-warning)',
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}

export default Progress
