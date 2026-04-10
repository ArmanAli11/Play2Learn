/**
 * Layout - navbar, main content area, and footer.
 */
import { Outlet } from 'react-router-dom'
import { Link } from 'react-router-dom'
import Navbar from './Navbar'

function Layout() {
  return (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <span className="navbar-logo-icon">▶</span>
            Play2Learn
          </div>
          <nav className="footer-links">
            <Link to="/">Home</Link>
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/about">About</Link>
            <Link to="/login">Log in</Link>
            <Link to="/register">Sign up</Link>
          </nav>
          <p className="footer-copy">
            Gamified learning for rural education. Learn by playing.
          </p>
        </div>
      </footer>
    </>
  )
}

export default Layout
