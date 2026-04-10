import { Router } from 'express'
import { updateUserScore } from '../store.js'
import { authMiddleware } from '../middleware/auth.js'

const router = Router()

router.post('/complete', authMiddleware, (req, res) => {
  try {
    const { topicId, score, totalQuestions, points } = req.body
    if (typeof score !== 'number' || typeof totalQuestions !== 'number' || typeof points !== 'number') {
      return res.status(400).json({ error: 'Invalid score data' })
    }
    // Award points based on performance (points already calculated on frontend)
    updateUserScore(req.userId, points, true)
    res.json({ success: true, pointsAwarded: points })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Failed to save score' })
  }
})

export default router
