/**
 * Dashboard - welcome message and quick links. Shown only when logged in.
 */
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function formatMinutes(seconds) {
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  if (mins === 0) return `${secs}s`
  return `${mins}m ${secs}s`
}

function Dashboard() {
  const { user, sessionSeconds, totalStudySeconds } = useAuth()

  return (
    <div className="dashboard-page">
      <div className="container">
        <section className="dashboard-hero">
          <h1 className="dashboard-title">
            Hello, {user?.name || user?.email || 'Learner'}!
          </h1>
          <p className="dashboard-subtitle">
            Pick a subject and start a quiz, or check your progress and rewards.
          </p>
        </section>
        <div className="dashboard-grid">
          <Link to="/subjects" className="card dashboard-card">
            <span className="dashboard-card-icon">📐</span>
            <h2 className="dashboard-card-title">Subjects</h2>
            <p className="dashboard-card-desc">Choose math, science, English, and more.</p>
            <span className="dashboard-card-link">Browse subjects →</span>
          </Link>
          <Link to="/progress" className="card dashboard-card">
            <span className="dashboard-card-icon">📊</span>
            <h2 className="dashboard-card-title">Progress</h2>
            <p className="dashboard-card-desc">See your scores and completed topics.</p>
            <span className="dashboard-card-link">View progress →</span>
          </Link>
          <Link to="/rewards" className="card dashboard-card">
            <span className="dashboard-card-icon">🏆</span>
            <h2 className="dashboard-card-title">Rewards</h2>
            <p className="dashboard-card-desc">Badges and points you’ve earned.</p>
            <span className="dashboard-card-link">See rewards →</span>
          </Link>
          <Link to="/leaderboard" className="card dashboard-card">
            <span className="dashboard-card-icon">📈</span>
            <h2 className="dashboard-card-title">Leaderboard</h2>
            <p className="dashboard-card-desc">Compete with learners in your village or city.</p>
            <span className="dashboard-card-link">View leaderboard →</span>
          </Link>
          <div className="card dashboard-card">
            <span className="dashboard-card-icon">⏱️</span>
            <h2 className="dashboard-card-title">Study time</h2>
            <p className="dashboard-card-desc">
              This session: <strong>{formatMinutes(sessionSeconds)}</strong>
              <br />
              Total: <strong>{formatMinutes(totalStudySeconds)}</strong>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
