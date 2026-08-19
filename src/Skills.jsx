import './Skills.css'

function Skills({ onBack }) {
  return (
    <div className="skills-page">

      {/* NAVBAR */}

      <nav className="skills-navbar">

        <div className="skills-logo">
          Skill<span>Sense</span>
        </div>

        <button
          className="skills-back"
          onClick={onBack}
        >
          ← Dashboard
        </button>

      </nav>


      {/* MAIN */}

      <main className="skills-container">

        {/* HEADER */}

        <div className="skills-heading">

          <div className="skills-badge">
            SKILL ANALYSIS
          </div>

          <h1>
            Your Skills
          </h1>

          <p>
            SkillSense analyzes your current abilities and
            shows the skills you already have and the areas
            you should improve for your target career.
          </p>

        </div>


        {/* OVERALL SCORE */}

        <section className="skills-overview">

          <div>

            <span className="skills-label">
              OVERALL SKILL SCORE
            </span>

            <div className="overall-score">
              82
              <span>/100</span>
            </div>

            <p>
              You have a strong foundation. Continue
              developing your technical and communication
              skills to become career ready.
            </p>

          </div>


          <div className="score-ring">

            <div>

              <strong>
                82%
              </strong>

              <span>
                Overall
              </span>

            </div>

          </div>

        </section>


        {/* SKILL CATEGORIES */}

        <section className="skills-section">

          <div className="skills-section-heading">

            <span>
              SKILL BREAKDOWN
            </span>

            <h2>
              Your Current Skills
            </h2>

          </div>


          <div className="skills-list">


            {/* PROBLEM SOLVING */}

            <div className="skill-card">

              <div className="skill-card-top">

                <div className="skill-name">

                  <div className="skill-icon">
                    PS
                  </div>

                  <div>

                    <h3>
                      Problem Solving
                    </h3>

                    <span>
                      Cognitive Skill
                    </span>

                  </div>

                </div>

                <strong>
                  92%
                </strong>

              </div>


              <div className="skill-progress">

                <div
                  style={{
                    width: '92%',
                  }}
                ></div>

              </div>


              <div className="skill-status excellent">
                Excellent
              </div>

            </div>


            {/* PROGRAMMING */}

            <div className="skill-card">

              <div className="skill-card-top">

                <div className="skill-name">

                  <div className="skill-icon">
                    PR
                  </div>

                  <div>

                    <h3>
                      Programming
                    </h3>

                    <span>
                      Technical Skill
                    </span>

                  </div>

                </div>

                <strong>
                  85%
                </strong>

              </div>


              <div className="skill-progress">

                <div
                  style={{
                    width: '85%',
                  }}
                ></div>

              </div>


              <div className="skill-status strong">
                Strong
              </div>

            </div>


            {/* COMMUNICATION */}

            <div className="skill-card">

              <div className="skill-card-top">

                <div className="skill-name">

                  <div className="skill-icon">
                    CO
                  </div>

                  <div>

                    <h3>
                      Communication
                    </h3>

                    <span>
                      Soft Skill
                    </span>

                  </div>

                </div>

                <strong>
                  78%
                </strong>

              </div>


              <div className="skill-progress">

                <div
                  style={{
                    width: '78%',
                  }}
                ></div>

              </div>


              <div className="skill-status good">
                Good
              </div>

            </div>


            {/* LEADERSHIP */}

            <div className="skill-card">

              <div className="skill-card-top">

                <div className="skill-name">

                  <div className="skill-icon">
                    LE
                  </div>

                  <div>

                    <h3>
                      Leadership
                    </h3>

                    <span>
                      Soft Skill
                    </span>

                  </div>

                </div>

                <strong>
                  68%
                </strong>

              </div>


              <div className="skill-progress">

                <div
                  style={{
                    width: '68%',
                  }}
                ></div>

              </div>


              <div className="skill-status improve">
                Needs Improvement
              </div>

            </div>


            {/* JAVASCRIPT */}

            <div className="skill-card">

              <div className="skill-card-top">

                <div className="skill-name">

                  <div className="skill-icon">
                    JS
                  </div>

                  <div>

                    <h3>
                      JavaScript
                    </h3>

                    <span>
                      Technical Skill
                    </span>

                  </div>

                </div>

                <strong>
                  74%
                </strong>

              </div>


              <div className="skill-progress">

                <div
                  style={{
                    width: '74%',
                  }}
                ></div>

              </div>


              <div className="skill-status good">
                Good
              </div>

            </div>


            {/* REACT */}

            <div className="skill-card">

              <div className="skill-card-top">

                <div className="skill-name">

                  <div className="skill-icon">
                    RE
                  </div>

                  <div>

                    <h3>
                      React.js
                    </h3>

                    <span>
                      Technical Skill
                    </span>

                  </div>

                </div>

                <strong>
                  61%
                </strong>

              </div>


              <div className="skill-progress">

                <div
                  style={{
                    width: '61%',
                  }}
                ></div>

              </div>


              <div className="skill-status improve">
                Developing
              </div>

            </div>

          </div>

        </section>


        {/* STRENGTHS + IMPROVEMENT */}

        <section className="skills-two-column">


          {/* STRENGTHS */}

          <div className="skills-panel">

            <div className="panel-heading">

              <span>
                YOUR STRENGTHS
              </span>

              <h2>
                What you're good at
              </h2>

            </div>


            <div className="strength-item">

              <div className="check">
                ✓
              </div>

              <div>

                <strong>
                  Analytical Thinking
                </strong>

                <p>
                  You perform well when solving logical
                  and complex problems.
                </p>

              </div>

            </div>


            <div className="strength-item">

              <div className="check">
                ✓
              </div>

              <div>

                <strong>
                  Problem Solving
                </strong>

                <p>
                  Your strongest skill and an important
                  advantage for software engineering.
                </p>

              </div>

            </div>


            <div className="strength-item">

              <div className="check">
                ✓
              </div>

              <div>

                <strong>
                  Technical Learning
                </strong>

                <p>
                  You show good potential for learning
                  new technologies.
                </p>

              </div>

            </div>

          </div>


          {/* IMPROVEMENT */}

          <div className="skills-panel">

            <div className="panel-heading">

              <span>
                FOCUS AREAS
              </span>

              <h2>
                Skills to improve
              </h2>

            </div>


            <div className="improvement-item">

              <div className="priority">
                01
              </div>

              <div>

                <strong>
                  Leadership
                </strong>

                <p>
                  Practice teamwork, decision-making
                  and taking initiative.
                </p>

              </div>

              <span>
                HIGH
              </span>

            </div>


            <div className="improvement-item">

              <div className="priority">
                02
              </div>

              <div>

                <strong>
                  Communication
                </strong>

                <p>
                  Improve confidence, clarity and
                  professional speaking.
                </p>

              </div>

              <span>
                MEDIUM
              </span>

            </div>


            <div className="improvement-item">

              <div className="priority">
                03
              </div>

              <div>

                <strong>
                  React.js
                </strong>

                <p>
                  Build more projects to strengthen
                  your practical development skills.
                </p>

              </div>

              <span>
                MEDIUM
              </span>

            </div>

          </div>

        </section>


        {/* CAREER CONNECTION */}

        <section className="skills-career-card">

          <div>

            <span>
              CONNECTED TO YOUR CAREER
            </span>

            <h2>
              Software Engineer
            </h2>

            <p>
              Your current skills give you a
              <strong> 94% match </strong>
              with the Software Engineer career path.
              Improving React.js, communication and
              leadership will increase your readiness.
            </p>

          </div>


          <div className="career-match-number">
            94%
            <span>
              Career Match
            </span>
          </div>

        </section>

      </main>

    </div>
  )
}

export default Skills