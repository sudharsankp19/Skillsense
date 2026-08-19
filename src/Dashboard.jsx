import { useState } from 'react'
import './Dashboard.css'
import Roadmap from './Roadmap'
import Communication from './Communication'
import CareerMatch from './CareerMatch'
import Skills from './Skills'

function Dashboard({ onBackHome }) {
  const [activePage, setActivePage] = useState('dashboard')

  // Career Roadmap
  if (activePage === 'roadmap') {
    return (
      <Roadmap
        onBack={() => setActivePage('dashboard')}
      />
    )
  }

  // Communication Analysis
  if (activePage === 'communication') {
    return (
      <Communication
        onBack={() => setActivePage('dashboard')}
      />
    )
  }

  // Career Match
  if (activePage === 'career') {
    return (
      <CareerMatch
        onBack={() => setActivePage('dashboard')}
      />
    )
  }

  // Skills
  if (activePage === 'skills') {
    return (
      <Skills
        onBack={() => setActivePage('dashboard')}
      />
    )
  }

  return (
    <div className="dashboard-page">

      {/* ================= SIDEBAR ================= */}

      <aside className="sidebar">

        <div className="dashboard-logo">
          Skill<span>Sense</span>
        </div>

        <div className="menu">

          {/* DASHBOARD */}

          <button
            className="menu-item active"
            onClick={() => setActivePage('dashboard')}
          >
            <span>⌂</span>
            Dashboard
          </button>


          {/* CAREER MATCH */}

          <button
            className="menu-item"
            onClick={() => setActivePage('career')}
          >
            <span>◎</span>
            Career Match
          </button>


          {/* SKILLS */}

          <button
            className="menu-item"
            onClick={() => setActivePage('skills')}
          >
            <span>◆</span>
            Skills
          </button>


          {/* CAREER ROADMAP */}

          <button
            className="menu-item"
            onClick={() => setActivePage('roadmap')}
          >
            <span>→</span>
            Career Roadmap
          </button>


          {/* COMMUNICATION */}

          <button
            className="menu-item"
            onClick={() => setActivePage('communication')}
          >
            <span>◉</span>
            Communication
          </button>

        </div>


        {/* BACK TO HOME */}

        <button
          className="logout-button"
          onClick={onBackHome}
        >
          ← Back to Home
        </button>

      </aside>


      {/* ================= MAIN DASHBOARD ================= */}

      <main className="dashboard-main">


        {/* HEADER */}

        <header className="dashboard-header">

          <div>

            <p className="welcome-small">
              WELCOME BACK
            </p>

            <h1>
              Your Dashboard
            </h1>

          </div>


          {/* PROFILE */}

          <div className="profile">

            <div className="profile-avatar">
              S
            </div>

            <div>

              <strong>
                Student
              </strong>

              <span>
                Career Explorer
              </span>

            </div>

          </div>

        </header>


        {/* ================= TOP CARDS ================= */}

        <section className="dashboard-grid">


          {/* CAREER MATCH */}

          <div className="dashboard-card career-card">

            <div className="card-title">

              <span>
                TOP CAREER MATCH
              </span>

              <span className="match-label">
                94%
              </span>

            </div>


            <h2>
              Software Engineer
            </h2>


            <p>
              Your skills, interests and problem-solving
              abilities strongly match a career in
              software development.
            </p>


            <div className="match-progress">

              <div></div>

            </div>


            <button
              onClick={() => setActivePage('career')}
            >
              View Career Details →
            </button>

          </div>


          {/* SKILL SCORE */}

          <div className="dashboard-card score-card">

            <span className="card-label">
              OVERALL SKILL SCORE
            </span>


            <div className="score-number">
              82
              <span>/100</span>
            </div>


            <p>
              Your technical foundation is strong.
              Keep improving communication and leadership.
            </p>


            <span className="positive">
              ↑ 8% this month
            </span>

          </div>

        </section>


        {/* ================= SKILLS + ROADMAP ================= */}

        <section className="dashboard-grid second-row">


          {/* SKILLS OVERVIEW */}

          <div className="dashboard-card">

            <div className="section-title">

              <div>

                <span className="card-label">
                  SKILLS
                </span>

                <h2>
                  Skills Overview
                </h2>

              </div>


              <button
                className="small-button"
                onClick={() => setActivePage('skills')}
              >
                View All
              </button>

            </div>


            {/* PROBLEM SOLVING */}

            <div className="skill-row">

              <div>

                <span>
                  Problem Solving
                </span>

                <strong>
                  92%
                </strong>

              </div>


              <div className="dashboard-progress">

                <div
                  style={{
                    width: '92%',
                  }}
                ></div>

              </div>

            </div>


            {/* PROGRAMMING */}

            <div className="skill-row">

              <div>

                <span>
                  Programming
                </span>

                <strong>
                  85%
                </strong>

              </div>


              <div className="dashboard-progress">

                <div
                  style={{
                    width: '85%',
                  }}
                ></div>

              </div>

            </div>


            {/* COMMUNICATION */}

            <div className="skill-row">

              <div>

                <span>
                  Communication
                </span>

                <strong>
                  78%
                </strong>

              </div>


              <div className="dashboard-progress">

                <div
                  style={{
                    width: '78%',
                  }}
                ></div>

              </div>

            </div>


            {/* LEADERSHIP */}

            <div className="skill-row">

              <div>

                <span>
                  Leadership
                </span>

                <strong>
                  68%
                </strong>

              </div>


              <div className="dashboard-progress">

                <div
                  style={{
                    width: '68%',
                  }}
                ></div>

              </div>

            </div>

          </div>


          {/* CAREER ROADMAP */}

          <div className="dashboard-card roadmap-card">

            <div className="section-title">

              <div>

                <span className="card-label">
                  YOUR PATH
                </span>

                <h2>
                  Career Roadmap
                </h2>

              </div>


              <button
                className="small-button"
                onClick={() => setActivePage('roadmap')}
              >
                View
              </button>

            </div>


            <div className="roadmap">


              {/* STEP 1 */}

              <div className="roadmap-item completed">

                <div className="roadmap-dot">
                  ✓
                </div>

                <div>

                  <strong>
                    Skill Assessment
                  </strong>

                  <span>
                    Completed
                  </span>

                </div>

              </div>


              <div className="roadmap-line"></div>


              {/* STEP 2 */}

              <div className="roadmap-item completed">

                <div className="roadmap-dot">
                  ✓
                </div>

                <div>

                  <strong>
                    Learn JavaScript
                  </strong>

                  <span>
                    Completed
                  </span>

                </div>

              </div>


              <div className="roadmap-line"></div>


              {/* STEP 3 */}

              <div className="roadmap-item current">

                <div className="roadmap-dot">
                  3
                </div>

                <div>

                  <strong>
                    Learn React.js
                  </strong>

                  <span>
                    In Progress
                  </span>

                </div>

              </div>


              <div className="roadmap-line"></div>


              {/* STEP 4 */}

              <div className="roadmap-item">

                <div className="roadmap-dot">
                  4
                </div>

                <div>

                  <strong>
                    Build Projects
                  </strong>

                  <span>
                    Upcoming
                  </span>

                </div>

              </div>

            </div>

          </div>

        </section>


        {/* ================= BOTTOM ================= */}

        <section className="bottom-grid">


          {/* COMMUNICATION */}

          <div className="dashboard-card communication-card">

            <div>

              <span className="card-label">
                COMMUNICATION
              </span>

              <h2>
                Communication Score
              </h2>

              <p>
                Practice speaking to improve your
                confidence, clarity and professional
                communication.
              </p>

            </div>


            <div className="communication-score">

              <strong>
                80
              </strong>

              <span>
                /100
              </span>

            </div>


            <button
              onClick={() =>
                setActivePage('communication')
              }
            >
              Start Practice →
            </button>

          </div>


          {/* RECOMMENDED */}

          <div className="dashboard-card next-card">

            <span className="card-label">
              RECOMMENDED FOR YOU
            </span>

            <h2>
              Learn React.js
            </h2>

            <p>
              React is an important skill for your
              recommended Software Engineer career.
            </p>


            <button
              onClick={() =>
                setActivePage('roadmap')
              }
            >
              Continue Learning →
            </button>

          </div>

        </section>

      </main>

    </div>
  )
}

export default Dashboard