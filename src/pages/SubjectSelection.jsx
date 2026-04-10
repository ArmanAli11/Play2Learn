/**
 * Subject Selection - browse and choose subjects to learn.
 */
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import subjects from '../data/subjects'

function SubjectSelection() {
  const { user } = useAuth()

  return (
    <div className="subjects-page">
      <div className="container">
        <section className="subjects-header">
          <h1 className="subjects-title">Choose a Subject</h1>
          <p className="subjects-subtitle">
            Pick what you want to learn. Each subject has multiple topics with quizzes.
          </p>
        </section>

        <div className="subjects-grid">
          {subjects.map((subject) => (
            <Link
              key={subject.id}
              to={`/subjects/${subject.id}/topics`}
              className="card subject-card"
            >
              <div className="subject-icon">{subject.icon}</div>
              <h2 className="subject-name">{subject.name}</h2>
              <p className="subject-description">{subject.description}</p>
              <span className="subject-link">View topics →</span>
            </Link>
          ))}
        </div>

        {!user && (
          <div className="subjects-cta card">
            <h3>Want to track your progress?</h3>
            <p>Sign up to save your scores and compete on the leaderboard!</p>
            <Link to="/register" className="btn btn-primary">
              Create free account
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}

export default SubjectSelection
