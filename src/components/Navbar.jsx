/**
 * Site navigation - shows different links when logged in vs out.
 */
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/')
  }

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="navbar-logo">
          <span className="navbar-logo-icon">▶</span>
          Play2Learn
        </Link>
        <nav className="navbar-links">
          <Link to="/">Home</Link>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/about">About</Link>
          {user?.role === 'teacher' ? <Link to="/teacher/chat">Teacher Chat</Link> : <Link to="/support">Teacher Support</Link>}
          {user ? (
            <>
              <span className="navbar-user">{user.name || user.email}</span>
              <button type="button" onClick={handleLogout} className="navbar-logout">
                Log out
              </button>
            </>
          ) : (
            <>
              <Link to="/teacher/login">Teacher Login</Link>
              <Link to="/login" className="navbar-link-login">Log in</Link>
              <Link to="/register" className="btn btn-primary navbar-cta">Sign up</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  )
}

export default Navbar
