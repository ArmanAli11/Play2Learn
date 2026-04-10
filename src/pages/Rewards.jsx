/**
 * Rewards & Badges page - shows user achievements, points, and badges.
 */
import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { Link } from 'react-router-dom'
import { me } from '../api/client'

function Rewards() {
  const { user } = useAuth()
  const [score, setScore] = useState({ totalPoints: 0, quizzesCompleted: 0 })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (user) {
      loadScore()
    } else {
      setLoading(false)
    }
  }, [user])

  async function loadScore() {
    try {
      const { score: s } = await me()
      setScore(s)
    } catch (err) {
      console.error('Failed to load score', err)
    } finally {
      setLoading(false)
    }
  }

  function getBadges() {
    const badges = []
    if (score.quizzesCompleted >= 1) {
      badges.push({ id: 'first-quiz', name: 'First Steps', emoji: '🌱', description: 'Completed your first quiz!' })
    }
    if (score.quizzesCompleted >= 5) {
      badges.push({ id: 'quiz-master', name: 'Quiz Master', emoji: '🎯', description: 'Completed 5 quizzes!' })
    }
    if (score.quizzesCompleted >= 10) {
      badges.push({ id: 'dedicated', name: 'Dedicated Learner', emoji: '🔥', description: 'Completed 10 quizzes!' })
    }
    if (score.totalPoints >= 500) {
      badges.push({ id: 'high-scorer', name: 'High Scorer', emoji: '⭐', description: 'Earned 500 points!' })
    }
    if (score.totalPoints >= 1000) {
      badges.push({ id: 'champion', name: 'Champion', emoji: '🏆', description: 'Earned 1000 points!' })
    }
    return badges
  }

  const badges = getBadges()

  if (!user) {
    return (
      <div className="rewards-page">
        <div className="container">
          <div className="rewards-signup card">
            <h2>Rewards & Badges</h2>
            <p>Sign in to see your achievements, points, and badges!</p>
            <Link to="/login" className="btn btn-primary">
              Log in
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="rewards-page">
      <div className="container">
        <section className="rewards-header">
          <h1 className="rewards-title">🏆 Your Rewards</h1>
          <p className="rewards-subtitle">Track your achievements and see how you're doing!</p>
        </section>

        {/* Points Summary */}
        <div className="rewards-summary">
          <div className="card rewards-points-card">
            <div className="rewards-points-icon">💎</div>
            <div className="rewards-points-value">{score.totalPoints.toLocaleString()}</div>
            <div className="rewards-points-label">Total Points</div>
          </div>
          <div className="card rewards-quizzes-card">
            <div className="rewards-quizzes-icon">📝</div>
            <div className="rewards-quizzes-value">{score.quizzesCompleted}</div>
            <div className="rewards-quizzes-label">Quizzes Completed</div>
          </div>
        </div>

        {/* Badges */}
        <section className="rewards-badges-section">
          <h2 className="rewards-section-title">Badges Earned</h2>
          {badges.length === 0 ? (
            <div className="rewards-no-badges card">
              <span className="rewards-no-badges-icon">🎖️</span>
              <h3>No badges yet</h3>
              <p>Complete quizzes to earn your first badge!</p>
              <Link to="/subjects" className="btn btn-primary">
                Start Learning
              </Link>
            </div>
          ) : (
            <div className="rewards-badges-grid">
              {badges.map((badge) => (
                <div key={badge.id} className="card rewards-badge-card">
                  <div className="rewards-badge-emoji">{badge.emoji}</div>
                  <h3 className="rewards-badge-name">{badge.name}</h3>
                  <p className="rewards-badge-desc">{badge.description}</p>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Progress */}
        <section className="rewards-progress-section">
          <h2 className="rewards-section-title">Your Progress</h2>
          <div className="card rewards-progress-card">
            <div className="rewards-progress-item">
              <span className="rewards-progress-label">Next Badge:</span>
              <span className="rewards-progress-value">
                {score.quizzesCompleted < 5
                  ? `Complete ${5 - score.quizzesCompleted} more quiz${5 - score.quizzesCompleted > 1 ? 'zes' : ''} to earn "Quiz Master" badge!`
                  : score.quizzesCompleted < 10
                  ? `Complete ${10 - score.quizzesCompleted} more quiz${10 - score.quizzesCompleted > 1 ? 'zes' : ''} to earn "Dedicated Learner" badge!`
                  : score.totalPoints < 500
                  ? `Earn ${500 - score.totalPoints} more points to earn "High Scorer" badge!`
                  : score.totalPoints < 1000
                  ? `Earn ${1000 - score.totalPoints} more points to earn "Champion" badge!`
                  : 'You\'ve earned all badges! 🎉'}
              </span>
            </div>
          </div>
        </section>

        {/* Quick Actions */}
        <div className="rewards-actions">
          <Link to="/subjects" className="btn btn-primary">
            Take More Quizzes
          </Link>
          <Link to="/leaderboard" className="btn btn-secondary">
            View Leaderboard
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Rewards
