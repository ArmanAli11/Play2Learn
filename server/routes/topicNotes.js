import { Router } from 'express'
import { authMiddleware } from '../middleware/auth.js'
import { getTopicNote, setTopicNote } from '../store.js'

const router = Router()

// Public read (students can see notes)
router.get('/:topicId', (req, res) => {
  try {
    const { topicId } = req.params
    const note = getTopicNote(topicId)
    res.json({ topicId, ...note })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Failed to load topic note' })
  }
})

// Teacher/admin write
router.post('/:topicId', authMiddleware, (req, res) => {
  try {
    const { topicId } = req.params
    const { note, pdfUrl } = req.body || {}
    const updated = setTopicNote(topicId, {
      teacherId: req.userId,
      note: note || '',
      pdfUrl: pdfUrl || '',
    })
    res.json({ topicId, ...updated })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Failed to save topic note' })
  }
})

export default router

