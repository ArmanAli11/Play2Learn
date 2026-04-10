/**
 * Leaderboard - location-based rankings with professional UI.
 */
import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { leaderboard as leaderboardApi } from '../api/client'

function Leaderboard() {
  const { user } = useAuth()
  const [leaderboard, setLeaderboard] = useState([])
  const [locations, setLocations] = useState([])
  const [selectedLocation, setSelectedLocation] = useState(user?.location || 'all')
  const [userRank, setUserRank] = useState(null)
  const [userScore, setUserScore] = useState({ totalPoints: 0, quizzesCompleted: 0 })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    loadLeaderboard()
    loadLocations()
  }, [selectedLocation])

  async function loadLeaderboard() {
    setLoading(true)
    setError('')
    try {
      const location = selectedLocation === 'all' ? null : selectedLocation
      const data = await leaderboardApi.get(location)
      setLeaderboard(data.leaderboard)
      setUserRank(data.userRank)
      setUserScore(data.userScore)
    } catch (err) {
      setError(err.message || 'Failed to load leaderboard')
    } finally {
      setLoading(false)
    }
  }

  async function loadLocations() {
    try {
      const { locations: locs } = await leaderboardApi.getLocations()
      setLocations(locs)
    } catch (err) {
      console.error('Failed to load locations', err)
    }
  }

  function getRankBadge(rank) {
    if (rank === 1) return { emoji: '🥇', color: '#FFD700' }
    if (rank === 2) return { emoji: '🥈', color: '#C0C0C0' }
    if (rank === 3) return { emoji: '🥉', color: '#CD7F32' }
    return { emoji: `#${rank}`, color: 'var(--color-text-muted)' }
  }

  function formatPoints(points) {
    return points.toLocaleString()
  }

  return (
    <div className="leaderboard-page">
      <div className="container">
        <section className="leaderboard-header">
          <h1 className="leaderboard-title">🏆 Leaderboard</h1>
          <p className="leaderboard-subtitle">
            Compete with learners in your area. See who's leading the way!
          </p>
        </section>

        {/* Location Filter */}
        <div className="leaderboard-filters">
          <label className="leaderboard-filter-label">
            <span className="leaderboard-filter-icon">📍</span>
            Filter by location:
          </label>
          <select
            value={selectedLocation}
            onChange={(e) => setSelectedLocation(e.target.value)}
            className="leaderboard-filter-select"
          >
            <option value="all">All Locations</option>
            {locations.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
        </div>

        {/* User's Rank Card */}
        {userRank && userRank > 0 && (
          <div className="leaderboard-user-card card">
            <div className="leaderboard-user-rank">
              <span className="leaderboard-user-rank-badge">
                {getRankBadge(userRank).emoji}
              </span>
              <div>
                <div className="leaderboard-user-rank-label">Your Rank</div>
                <div className="leaderboard-user-rank-value">
                  #{userRank} {selectedLocation !== 'all' && `in ${selectedLocation}`}
                </div>
              </div>
            </div>
            <div className="leaderboard-user-stats">
              <div className="leaderboard-stat">
                <span className="leaderboard-stat-value">{formatPoints(userScore.totalPoints)}</span>
                <span className="leaderboard-stat-label">Points</span>
              </div>
              <div className="leaderboard-stat">
                <span className="leaderboard-stat-value">{userScore.quizzesCompleted}</span>
                <span className="leaderboard-stat-label">Quizzes</span>
              </div>
            </div>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="leaderboard-error card" role="alert">
            ⚠️ {error}
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="leaderboard-loading">
            <div className="leaderboard-loading-spinner"></div>
            <p>Loading leaderboard...</p>
          </div>
        )}

        {/* Leaderboard Table */}
        {!loading && !error && (
          <>
            {leaderboard.length === 0 ? (
              <div className="leaderboard-empty card">
                <span className="leaderboard-empty-icon">📊</span>
                <h3>No entries yet</h3>
                <p>
                  {selectedLocation === 'all'
                    ? 'Be the first to complete a quiz and appear on the leaderboard!'
                    : `No learners from ${selectedLocation} yet. Start learning to be first!`}
                </p>
              </div>
            ) : (
              <div className="leaderboard-table card">
                <div className="leaderboard-table-header">
                  <div className="leaderboard-table-col-rank">Rank</div>
                  <div className="leaderboard-table-col-name">Name</div>
                  <div className="leaderboard-table-col-location">Location</div>
                  <div className="leaderboard-table-col-points">Points</div>
                  <div className="leaderboard-table-col-quizzes">Quizzes</div>
                </div>
                <div className="leaderboard-table-body">
                  {leaderboard.map((entry, index) => {
                    const rank = index + 1
                    const badge = getRankBadge(rank)
                    const isCurrentUser = entry.userId === user?.id
                    return (
                      <div
                        key={entry.userId}
                        className={`leaderboard-table-row ${isCurrentUser ? 'leaderboard-table-row-current' : ''}`}
                      >
                        <div className="leaderboard-table-col-rank">
                          <span
                            className="leaderboard-rank-badge"
                            style={{ color: badge.color }}
                          >
                            {badge.emoji}
                          </span>
                        </div>
                        <div className="leaderboard-table-col-name">
                          <strong>{entry.name}</strong>
                          {isCurrentUser && <span className="leaderboard-you-badge">You</span>}
                        </div>
                        <div className="leaderboard-table-col-location">
                          <span className="leaderboard-location-icon">📍</span>
                          {entry.location}
                        </div>
                        <div className="leaderboard-table-col-points">
                          <strong>{formatPoints(entry.totalPoints)}</strong>
                        </div>
                        <div className="leaderboard-table-col-quizzes">
                          {entry.quizzesCompleted}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            )}
          </>
        )}

        {/* Info Box */}
        <div className="leaderboard-info card">
          <h3 className="leaderboard-info-title">💡 How to climb the leaderboard</h3>
          <ul className="leaderboard-info-list">
            <li>Complete quizzes to earn points</li>
            <li>Higher scores = more points</li>
            <li>Compete with learners in your village or city</li>
            <li>Stay active to maintain your rank!</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default Leaderboard
