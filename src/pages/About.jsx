/**
 * About page - what Play2Learn is and who it’s for.
 */
import { Link } from 'react-router-dom'

function About() {
  return (
    <div className="about-page">
      <div className="container">
        <section className="about-hero">
          <h1 className="about-title">About Play2Learn</h1>
          <p className="about-lead">
            A gamified learning platform built for rural education. We make studying fun with quizzes, rewards, and friendly competition.
          </p>
        </section>
        <section className="about-section">
          <h2 className="section-title">What we do</h2>
          <p className="about-text">
            Play2Learn lets students choose subjects, work through topics with interactive quizzes, and earn rewards. Progress and leaderboards encourage consistency and help teachers and families see how learning is going—even when internet or devices are limited.
          </p>
        </section>
        <section className="about-section">
          <h2 className="section-title">Who it’s for</h2>
          <p className="about-text">
            The platform is designed for learners in rural or low-connectivity areas. It runs on simple devices, uses minimal data, and works offline where possible. Whether you’re a student, teacher, or parent, you can get started with a free account and begin learning in minutes.
          </p>
        </section>
        <section className="about-cta">
          <Link to="/register" className="btn btn-primary">Create free account</Link>
          <Link to="/" className="btn btn-secondary">Back to home</Link>
        </section>
      </div>
    </div>
  )
}

export default About
