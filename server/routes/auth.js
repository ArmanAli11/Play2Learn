import { Router } from 'express'
import bcrypt from 'bcryptjs'
import { createUser, findUserByEmail, listTeachers } from '../store.js'
import { signToken } from '../middleware/auth.js'

const router = Router()

router.post('/register', async (req, res) => {
  try {
    const email = req.body.email?.trim?.()
    const password = req.body.password
    const name = req.body.name?.trim?.()
    const location = req.body.location?.trim?.()
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' })
    }
    if (password.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters' })
    }
    if (!location) {
      return res.status(400).json({ error: 'Please select your village or city' })
    }
    if (findUserByEmail(email)) {
      return res.status(409).json({ error: 'An account with this email already exists' })
    }
    const passwordHash = await bcrypt.hash(password, 6)
    const user = createUser({ email, passwordHash, name: name || undefined, location, role: 'student' })
    const token = signToken(user.id)
    res.status(201).json({
      user: { id: user.id, email: user.email, name: user.name, location: user.location, role: user.role },
      token,
    })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Registration failed' })
  }
})

router.post('/login', async (req, res) => {
  try {
    const email = req.body.email?.trim?.()
    const password = req.body.password
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' })
    }
    const u = findUserByEmail(email)
    if (!u) {
      return res.status(401).json({ error: 'Invalid email or password' })
    }
    const ok = await bcrypt.compare(password, u.passwordHash)
    if (!ok) {
      return res.status(401).json({ error: 'Invalid email or password' })
    }
    const token = signToken(u.id)
    const user = { id: u.id, email: u.email, name: u.name, location: u.location, role: u.role || 'student' }
    res.json({ user, token })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Login failed' })
  }
})

router.post('/register-teacher', async (req, res) => {
  try {
    const email = req.body.email?.trim?.()
    const password = req.body.password
    const name = req.body.name?.trim?.()
    const specialization = req.body.specialization?.trim?.()
    if (!email || !password || !name) {
      return res.status(400).json({ error: 'Name, email and password are required' })
    }
    if (password.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters' })
    }
    if (findUserByEmail(email)) {
      return res.status(409).json({ error: 'An account with this email already exists' })
    }
    const passwordHash = await bcrypt.hash(password, 6)
    const teacher = createUser({
      email,
      passwordHash,
      name,
      location: 'Teacher',
      role: 'teacher',
      specialization: specialization || '',
    })
    const token = signToken(teacher.id)
    res.status(201).json({
      user: {
        id: teacher.id,
        email: teacher.email,
        name: teacher.name,
        role: teacher.role,
        specialization: teacher.specialization,
      },
      token,
    })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Teacher registration failed' })
  }
})

router.get('/teachers', (req, res) => {
  const teachers = listTeachers()
  res.json({ teachers })
})

export default router
