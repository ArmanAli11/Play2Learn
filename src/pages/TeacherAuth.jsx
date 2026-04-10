import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { auth as authApi } from '../api/client'
import { useAuth } from '../context/AuthContext'

function TeacherAuth() {
  const [mode, setMode] = useState('login')
  const [name, setName] = useState('')
  const [specialization, setSpecialization] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const navigate = useNavigate()
  const { login } = useAuth()

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      if (mode === 'register') {
        await authApi.registerTeacher({ name: name.trim(), specialization: specialization.trim(), email: email.trim(), password })
      }
      const u = await login(email.trim(), password)
      if (u.role !== 'teacher') {
        setError('This account is not a teacher account.')
        return
      }
      navigate('/teacher/chat', { replace: true })
    } catch (err) {
      setError(err.message || 'Failed')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card card">
        <h1 className="auth-title">{mode === 'login' ? 'Teacher Login' : 'Teacher Registration'}</h1>
        <p className="auth-subtitle">For teachers only</p>
        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
          <button type="button" className={`btn ${mode === 'login' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setMode('login')}>Login</button>
          <button type="button" className={`btn ${mode === 'register' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setMode('register')}>Register</button>
        </div>
        <form className="auth-form" onSubmit={handleSubmit}>
          {error && <div className="auth-error">{error}</div>}
          {mode === 'register' && (
            <>
              <label className="auth-label">
                Teacher name
                <input className="auth-input" value={name} onChange={(e) => setName(e.target.value)} required />
              </label>
              <label className="auth-label">
                Specialization
                <input className="auth-input" value={specialization} onChange={(e) => setSpecialization(e.target.value)} placeholder="Math / Science / English" />
              </label>
            </>
          )}
          <label className="auth-label">
            Email
            <input type="email" className="auth-input" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </label>
          <label className="auth-label">
            Password
            <input type="password" className="auth-input" value={password} onChange={(e) => setPassword(e.target.value)} minLength={6} required />
          </label>
          <button className="btn btn-primary auth-submit" disabled={submitting}>
            {submitting ? 'Please wait…' : mode === 'login' ? 'Login as Teacher' : 'Register & Continue'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default TeacherAuth

