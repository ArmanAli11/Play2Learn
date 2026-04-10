/**
 * Result page - shows quiz score, points earned, and links to leaderboard.
 */
import { useParams, useLocation, useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useEffect, useState } from 'react'
import { quiz as quizApi } from '../api/client'
import topicsBySubject from '../data/topics'
import subjects from '../data/subjects'
import { upsertTopicProgress } from '../utils/storage'

function Result() {
  const { topicId } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  const { user } = useAuth()
  const [submitting, setSubmitting] = useState(false)

  const { score = 0, totalQuestions = 0, answers = [], points = 0 } = location.state || {}

  const topic = Object.values(topicsBySubject)
    .flat()
    .find((t) => t.id === topicId)

  const subject = subjectIdFromTopic(topic)

  function subjectIdFromTopic(t) {
    if (!t) return null
    return t.subjectId || null
  }

  useEffect(() => {
    if (!location.state) {
      navigate('/subjects', { replace: true })
      return
    }
    // Always track progress locally
    if (topic) {
      updateLocalProgress()
    }
    // Only send to backend when logged in
    if (user) {
      submitScore()
    }
  }, [])

  async function submitScore() {
    if (!user || submitting) return
    setSubmitting(true)
    try {
      await quizApi.complete({
        topicId,
        score,
        totalQuestions,
        points,
      })
    } catch (err) {
      console.error('Failed to submit score', err)
    } finally {
      setSubmitting(false)
    }
  }

  function updateLocalProgress() {
    const subjectId = subjectIdFromTopic(topic)
    const subjectMeta = subjects.find((s) => s.id === subjectId)
    upsertTopicProgress({
      topicId,
      topicName: topic?.name || '',
      subjectId,
      subjectName: subjectMeta?.name || '',
      percentage,
    })
  }

  const percentage = totalQuestions > 0 ? Math.round((score / totalQuestions) * 100) : 0
  const isExcellent = percentage >= 90
  const isGood = percentage >= 70
  const isPass = percentage >= 50

  return (
    <div className="result-page">
      <div className="container">
        <div className="result-card card">
          <div className={`result-icon ${isExcellent ? 'result-icon-excellent' : isGood ? 'result-icon-good' : isPass ? 'result-icon-pass' : 'result-icon-fail'}`}>
            {isExcellent ? '🏆' : isGood ? '⭐' : isPass ? '✓' : '📚'}
          </div>
          <h1 className="result-title">
            {isExcellent ? 'Excellent!' : isGood ? 'Great Job!' : isPass ? 'Good Try!' : 'Keep Learning!'}
          </h1>
          <div className="result-score">
            <div className="result-score-main">
              {score} / {totalQuestions}
            </div>
            <div className="result-score-percentage">{percentage}%</div>
          </div>
          {user && (
            <div className="result-points">
              <span className="result-points-label">Points Earned:</span>
              <span className="result-points-value">+{points}</span>
            </div>
          )}
          <p className="result-message">
            {isExcellent
              ? `Outstanding! You got all questions right!`
              : isGood
              ? `Well done! You're doing great!`
              : isPass
              ? `Good effort! Practice more to improve.`
              : `Don't worry! Review the topics and try again.`}
          </p>
        </div>

        <div className="result-actions">
          <Link to={`/quiz/${topicId}`} className="btn btn-secondary">
            Retake Quiz
          </Link>
          <Link to={`/subjects/${topic?.subjectId || 'math'}/topics`} className="btn btn-secondary">
            More Topics
          </Link>
          {user && (
            <Link to="/leaderboard" className="btn btn-primary">
              View Leaderboard
            </Link>
          )}
        </div>

        {!user && (
          <div className="result-signup card">
            <h3>Want to save your progress?</h3>
            <p>Sign up to track your scores, earn points, and compete on the leaderboard!</p>
            <Link to="/register" className="btn btn-primary">
              Create free account
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}

export default Result
