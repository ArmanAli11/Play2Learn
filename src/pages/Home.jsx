/**
 * Landing / Home page - hero, features, and call-to-action.
 */
import { Link } from 'react-router-dom'

function Home() {
  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="container hero-inner">
          <h1 className="hero-title">
            Learn by <span className="hero-highlight">playing</span>
          </h1>
          <p className="hero-subtitle">
            Play2Learn brings gamified learning to rural education. Choose subjects, take quizzes, earn rewards, and climb the leaderboard—all in one place.
          </p>
          <div className="hero-ctas">
            <Link to="/register" className="btn btn-primary hero-cta-primary">
              Get started free
            </Link>
            <Link to="/login" className="btn btn-secondary hero-cta-secondary">
              I already have an account
            </Link>
          </div>
          <div className="hero-stats">
            <span>Subjects</span>
            <span>Quizzes</span>
            <span>Rewards & leaderboard</span>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section how-it-works">
        <div className="container">
          <h2 className="section-title" style={{ textAlign: 'center' }}>How it works</h2>
          <p className="section-subtitle" style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            Pick a subject, master topics with quizzes, and track your progress.
          </p>
          <div className="feature-cards">
            <div className="card feature-card">
              <div className="feature-icon">1</div>
              <h3 className="feature-title">Choose a subject</h3>
              <p className="feature-desc">Math, science, language, and more. Pick what you want to learn.</p>
              <Link to="/subjects" className="feature-link">Browse subjects →</Link>
            </div>
            <div className="card feature-card">
              <div className="feature-icon">2</div>
              <h3 className="feature-title">Take quizzes</h3>
              <p className="feature-desc">Answer questions, get instant feedback, and unlock topics.</p>
              <Link to="/dashboard" className="feature-link">Go to dashboard →</Link>
            </div>
            <div className="card feature-card">
              <div className="feature-icon">3</div>
              <h3 className="feature-title">Earn & compete</h3>
              <p className="feature-desc">Collect rewards and see your name on the leaderboard.</p>
              <Link to="/leaderboard" className="feature-link">View leaderboard →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA strip */}
      <section className="cta-strip">
        <div className="container cta-strip-inner">
          <h2 className="cta-strip-title">Ready to start learning?</h2>
          <p className="cta-strip-subtitle">Join Play2Learn and make studying fun.</p>
          <Link to="/register" className="btn btn-primary cta-strip-btn">Create free account</Link>
        </div>
      </section>
    </>
  )
}

export default Home
