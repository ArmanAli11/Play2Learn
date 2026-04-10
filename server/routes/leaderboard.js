import { Router } from 'express'
import { getLeaderboard, getAllLocations, getUserScore } from '../store.js'
import { authMiddleware } from '../middleware/auth.js'

const router = Router()

router.get('/', authMiddleware, (req, res) => {
  const location = req.query.location || null
  const leaderboard = getLeaderboard(location)
  const userRank = leaderboard.findIndex((entry) => entry.userId === req.userId) + 1
  const userScore = getUserScore(req.userId)
  res.json({
    leaderboard,
    userRank: userRank || null,
    userScore,
    location: location || 'all',
  })
})

router.get('/locations', authMiddleware, (req, res) => {
  const locations = getAllLocations()
  res.json({ locations })
})

export default router
