import { Router } from 'express'
import { authMiddleware } from '../middleware/auth.js'
import {
  createHelpQuestion,
  listMyQuestions,
  answerHelpQuestion,
  findUserById,
  listTeacherQuestions,
} from '../store.js'

const router = Router()

// Student submits a question
router.post('/questions', authMiddleware, (req, res) => {
  try {
    const sender = findUserById(req.userId)
    if (!sender || sender.role === 'teacher') {
      return res.status(403).json({ error: 'Only students can submit questions' })
    }
    const { teacherId, subjectId, topicId, subjectName, topicName, message } = req.body || {}
    if (!teacherId || !topicId || !subjectId || !message) {
      return res.status(400).json({ error: 'teacherId, subjectId, topicId, and message are required' })
    }
    const q = createHelpQuestion({
      userId: req.userId,
      teacherId,
      subjectId,
      topicId,
      subjectName: subjectName || '',
      topicName: topicName || '',
      message,
    })
    return res.status(201).json({ question: q })
  } catch (err) {
    console.error(err)
    return res.status(500).json({ error: 'Failed to submit question' })
  }
})

// Teacher/admin lists questions
router.get('/questions', authMiddleware, (req, res) => {
  try {
    const user = findUserById(req.userId)
    if (!user || user.role !== 'teacher') {
      return res.status(403).json({ error: 'Only teachers can access teacher questions' })
    }
    const status = req.query.status || 'open'
    const questions = listTeacherQuestions(req.userId, { status })
    res.json({ questions })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Failed to load questions' })
  }
})

// Student lists their own questions
router.get('/my', authMiddleware, (req, res) => {
  try {
    const user = findUserById(req.userId)
    if (!user || user.role === 'teacher') {
      return res.status(403).json({ error: 'Only students can access this route' })
    }
    const questions = listMyQuestions(req.userId)
    res.json({ questions })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Failed to load your questions' })
  }
})

// Teacher/admin answers
router.post('/questions/:questionId/answer', authMiddleware, (req, res) => {
  try {
    const user = findUserById(req.userId)
    if (!user || user.role !== 'teacher') {
      return res.status(403).json({ error: 'Only teachers can answer' })
    }
    const { questionId } = req.params
    const { answer } = req.body || {}
    if (!answer || !answer.trim()) {
      return res.status(400).json({ error: 'answer is required' })
    }
    const updated = answerHelpQuestion(questionId, {
      teacherId: req.userId,
      answer: answer.trim(),
    })
    if (!updated) {
      return res.status(404).json({ error: 'Question not found or not assigned to you' })
    }
    res.json({ question: updated })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Failed to answer question' })
  }
})

export default router

