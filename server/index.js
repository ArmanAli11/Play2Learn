import express from 'express'
import cors from 'cors'
import authRoutes from './routes/auth.js'
import meRoutes from './routes/me.js'
import leaderboardRoutes from './routes/leaderboard.js'
import quizRoutes from './routes/quiz.js'
import helpRoutes from './routes/help.js'
import topicNotesRoutes from './routes/topicNotes.js'

const app = express()
const PORT = Number(process.env.PORT) || 3001

app.use(cors({ origin: true, credentials: true }))
app.use(express.json())

app.use('/api/auth', authRoutes)
app.use('/api/me', meRoutes)
app.use('/api/leaderboard', leaderboardRoutes)
app.use('/api/quiz', quizRoutes)
app.use('/api/help', helpRoutes)
app.use('/api/topic-notes', topicNotesRoutes)

app.get('/api/health', (req, res) => {
  res.json({ ok: true })
})

app.listen(PORT, () => {
  console.log(`Play2Learn API running at http://localhost:${PORT}`)
}).on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`\nPort ${PORT} is in use. Run "npm run server" again (it will free the port first), or: lsof -ti :3001 | xargs kill -9\n`)
    process.exit(1)
  }
  throw err
})
