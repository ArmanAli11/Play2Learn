import { Router } from 'express'
import { findUserById, getUserScore } from '../store.js'
import { authMiddleware } from '../middleware/auth.js'

const router = Router()

router.get('/', authMiddleware, (req, res) => {
  const user = findUserById(req.userId)
  if (!user) {
    return res.status(404).json({ error: 'User not found' })
  }
  const score = getUserScore(req.userId)
  res.json({
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      location: user.location,
      role: user.role || 'student',
      specialization: user.specialization || '',
      createdAt: user.createdAt,
    },
    score,
  })
})

export default router
