import { useState } from 'react'
import './App.css'
import Assessment from './Assessment'
import Results from './Results'
import Dashboard from './Dashboard'
import Auth from './Auth'

function App() {
  const [showAssessment, setShowAssessment] = useState(false)
  const [showResults, setShowResults] = useState(false)
  const [showDashboard, setShowDashboard] = useState(false)
  const [showAuth, setShowAuth] = useState(false)
  const [answers, setAnswers] = useState([])

  // =========================
  // AUTHENTICATION
  // =========================

  if (showAuth) {
    return (
      <Auth
        onLogin={() => {
          setShowAuth(false)

          // After login, start the assessment
          setShowAssessment(true)
        }}
        onBack={() => {
          setShowAuth(false)
        }}
      />
    )
  }


  // =========================
  // ASSESSMENT
  // =========================

  if (showAssessment) {
    return (
      <Assessment
        onComplete={(completedAnswers) => {
          setAnswers(completedAnswers)
          setShowAssessment(false)
          setShowResults(true)
        }}
      />
    )
  }


  // =========================
  // RESULTS
  // =========================

  if (showResults) {
    return (
      <Results
        answers={answers}

        onBackHome={() => {
          setShowResults(false)
        }}

        onDashboard={() => {
          setShowResults(false)
          setShowDashboard(true)
        }}
      />
    )
  }


  // =========================
  // DASHBOARD
  // =========================

  if (showDashboard) {
    return (
      <Dashboard
        onBackHome={() => {
          setShowDashboard(false)
        }}
      />
    )
  }


  // =========================
  // HOME PAGE
  // =========================

  return (
    <div className="app">

      {/* ================= NAVBAR ================= */}

      <nav className="navbar">

        <div className="logo">
          Skill<span>Sense</span>
        </div>


        <div className="nav-links">

          <a href="#home">
            Home
          </a>

          <a href="#features">
            Features
          </a>

          <a href="#about">
            About
          </a>

        </div>


        <div className="nav-buttons">

          <button
            className="login-btn"
            onClick={() => setShowAuth(true)}
          >
            Log in
          </button>


          <button
            className="signup-btn"
            onClick={() => setShowAuth(true)}
          >
            Get Started
          </button>

        </div>

      </nav>


      {/* ================= HERO ================= */}

      <main
        id="home"
        className="hero-section"
      >

        <div className="hero-content">

          <div className="badge">
            AI-POWERED CAREER GUIDANCE
          </div>


          <h1>
            Discover the career
            <br />
            <span>that fits you.</span>
          </h1>


          <p>
            SkillSense helps students understand their
            strengths, discover suitable careers, and build
            a personalized roadmap for their future.
          </p>


          <div className="hero-buttons">

            <button
              className="primary-btn"
              onClick={() => setShowAuth(true)}
            >
              Start Your Assessment →
            </button>


            <button className="secondary-btn">
              Explore Careers
            </button>

          </div>


          {/* STATS */}

          <div className="stats">

            <div>
              <strong>
                50+
              </strong>

              <span>
                Career Paths
              </span>
            </div>


            <div>
              <strong>
                AI
              </strong>

              <span>
                Powered Analysis
              </span>
            </div>


            <div>
              <strong>
                100%
              </strong>

              <span>
                Personalized
              </span>
            </div>

          </div>

        </div>


        {/* ================= NEW USER CARD ================= */}

        <div className="hero-card">

          <div className="card-header">

            <span className="status-dot"></span>

            Skill Analysis

          </div>


          <div className="profile-circle">
            S
          </div>


          <h2>
            Your Career Profile
          </h2>


          <p>
            Complete your assessment to discover your profile
          </p>


          {/* PROBLEM SOLVING */}

          <div className="skill">

            <div>

              <span>
                Problem Solving
              </span>

              <strong>
                --%
              </strong>

            </div>


            <div className="progress">

              <div
                className="progress-fill"
                style={{
                  width: '0%',
                }}
              ></div>

            </div>

          </div>


          {/* COMMUNICATION */}

          <div className="skill">

            <div>

              <span>
                Communication
              </span>

              <strong>
                --%
              </strong>

            </div>


            <div className="progress">

              <div
                className="progress-fill"
                style={{
                  width: '0%',
                }}
              ></div>

            </div>

          </div>


          {/* LEADERSHIP */}

          <div className="skill">

            <div>

              <span>
                Leadership
              </span>

              <strong>
                --%
              </strong>

            </div>


            <div className="progress">

              <div
                className="progress-fill"
                style={{
                  width: '0%',
                }}
              ></div>

            </div>

          </div>


          {/* CAREER MATCH */}

          <div className="career-match">

            <div>

              <small>
                Top Career Match
              </small>

              <strong>
                Complete Assessment
              </strong>

            </div>


            <span>
              --%
            </span>

          </div>

        </div>

      </main>


      {/* ================= FEATURES ================= */}

      <section
        id="features"
        className="features-section"
      >

        <div className="section-heading">

          <div className="badge">
            WHY SKILLSENSE?
          </div>


          <h2>
            Everything you need to find your path.
          </h2>


          <p>
            From discovering your strengths to building
            your career roadmap, SkillSense guides you
            at every step.
          </p>

        </div>


        <div className="feature-grid">


          {/* FEATURE 1 */}

          <div className="feature-card">

            <div className="feature-icon">
              ✦
            </div>

            <h3>
              AI Career Guidance
            </h3>

            <p>
              Get personalized career recommendations
              based on your skills, interests and strengths.
            </p>

          </div>


          {/* FEATURE 2 */}

          <div className="feature-card">

            <div className="feature-icon">
              ◉
            </div>

            <h3>
              Skill Assessment
            </h3>

            <p>
              Understand your strengths and identify the
              skills you need to improve.
            </p>

          </div>


          {/* FEATURE 3 */}

          <div className="feature-card">

            <div className="feature-icon">
              ↗
            </div>

            <h3>
              Career Roadmap
            </h3>

            <p>
              Receive a step-by-step roadmap with skills,
              courses and actions for your chosen career.
            </p>

          </div>


          {/* FEATURE 4 */}

          <div className="feature-card">

            <div className="feature-icon">
              ◎
            </div>

            <h3>
              Communication Analysis
            </h3>

            <p>
              Improve your communication and confidence
              with AI-powered practice and feedback.
            </p>

          </div>

        </div>

      </section>

    </div>
  )
}

export default App