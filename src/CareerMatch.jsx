import './CareerMatch.css'

function CareerMatch({ onBack }) {
  return (
    <div className="career-match-page">

      {/* NAVBAR */}

      <nav className="career-match-navbar">

        <div className="career-match-logo">
          Skill<span>Sense</span>
        </div>

        <button
          className="career-back-button"
          onClick={onBack}
        >
          ← Dashboard
        </button>

      </nav>


      {/* MAIN */}

      <main className="career-match-container">

        {/* HEADER */}

        <div className="career-match-heading">

          <div className="career-match-badge">
            PERSONALIZED CAREER ANALYSIS
          </div>

          <h1>
            Your Career Match
          </h1>

          <p>
            Based on your interests, strengths, skills and
            assessment responses, SkillSense identified the
            career paths that best match your profile.
          </p>

        </div>


        {/* MAIN CAREER */}

        <section className="career-result-card">

          <div className="career-result-left">

            <span className="recommended-label">
              TOP RECOMMENDATION
            </span>

            <h2>
              Software Engineer
            </h2>

            <p className="career-description">
              Your profile shows strong logical thinking,
              problem-solving ability and interest in
              technology. Software engineering is a strong
              match for your current strengths.
            </p>


            <div className="career-tags">

              <span>
                Technology
              </span>

              <span>
                Problem Solving
              </span>

              <span>
                Programming
              </span>

            </div>

          </div>


          {/* MATCH SCORE */}

          <div className="career-match-score">

            <div className="match-circle">

              <strong>
                94%
              </strong>

              <span>
                MATCH
              </span>

            </div>

            <p>
              Excellent career fit
            </p>

          </div>

        </section>


        {/* WHY MATCH */}

        <section className="career-section">

          <div className="section-heading">

            <span>
              WHY THIS CAREER
            </span>

            <h2>
              Why Software Engineering?
            </h2>

          </div>


          <div className="reason-grid">


            <div className="reason-card">

              <div className="reason-number">
                01
              </div>

              <h3>
                Strong Problem Solving
              </h3>

              <p>
                Your assessment indicates strong analytical
                and logical problem-solving abilities.
              </p>

            </div>


            <div className="reason-card">

              <div className="reason-number">
                02
              </div>

              <h3>
                Technical Interest
              </h3>

              <p>
                You show a strong interest in technology,
                programming and building digital solutions.
              </p>

            </div>


            <div className="reason-card">

              <div className="reason-number">
                03
              </div>

              <h3>
                Growth Potential
              </h3>

              <p>
                Your current skills provide a strong
                foundation for developing into a software
                engineering role.
              </p>

            </div>

          </div>

        </section>


        {/* SKILLS */}

        <section className="career-section">

          <div className="section-heading">

            <span>
              SKILL ANALYSIS
            </span>

            <h2>
              Your Current Skill Fit
            </h2>

          </div>


          <div className="skill-analysis-card">


            {/* PROGRAMMING */}

            <div className="career-skill">

              <div className="career-skill-top">

                <span>
                  Programming
                </span>

                <strong>
                  85%
                </strong>

              </div>

              <div className="career-progress">

                <div
                  style={{
                    width: '85%',
                  }}
                ></div>

              </div>

              <small>
                Strong
              </small>

            </div>


            {/* PROBLEM SOLVING */}

            <div className="career-skill">

              <div className="career-skill-top">

                <span>
                  Problem Solving
                </span>

                <strong>
                  92%
                </strong>

              </div>

              <div className="career-progress">

                <div
                  style={{
                    width: '92%',
                  }}
                ></div>

              </div>

              <small>
                Excellent
              </small>

            </div>


            {/* COMMUNICATION */}

            <div className="career-skill">

              <div className="career-skill-top">

                <span>
                  Communication
                </span>

                <strong>
                  78%
                </strong>

              </div>

              <div className="career-progress">

                <div
                  style={{
                    width: '78%',
                  }}
                ></div>

              </div>

              <small>
                Good
              </small>

            </div>


            {/* LEADERSHIP */}

            <div className="career-skill">

              <div className="career-skill-top">

                <span>
                  Leadership
                </span>

                <strong>
                  68%
                </strong>

              </div>

              <div className="career-progress">

                <div
                  style={{
                    width: '68%',
                  }}
                ></div>

              </div>

              <small>
                Needs Improvement
              </small>

            </div>

          </div>

        </section>


        {/* SKILLS TO DEVELOP */}

        <section className="career-section">

          <div className="section-heading">

            <span>
              DEVELOPMENT PLAN
            </span>

            <h2>
              Skills You Should Develop
            </h2>

          </div>


          <div className="development-grid">


            <div className="development-card">

              <div className="development-icon">
                JS
              </div>

              <div>

                <h3>
                  Advanced JavaScript
                </h3>

                <p>
                  Improve your JavaScript fundamentals,
                  ES6+, asynchronous programming and
                  modern development practices.
                </p>

                <span>
                  HIGH PRIORITY
                </span>

              </div>

            </div>


            <div className="development-card">

              <div className="development-icon">
                R
              </div>

              <div>

                <h3>
                  React.js
                </h3>

                <p>
                  Learn components, props, state, hooks
                  and modern React application development.
                </p>

                <span>
                  HIGH PRIORITY
                </span>

              </div>

            </div>


            <div className="development-card">

              <div className="development-icon">
                C
              </div>

              <div>

                <h3>
                  Communication
                </h3>

                <p>
                  Improve confidence, clarity, eye contact
                  and professional speaking skills.
                </p>

                <span>
                  MEDIUM PRIORITY
                </span>

              </div>

            </div>


            <div className="development-card">

              <div className="development-icon">
                G
              </div>

              <div>

                <h3>
                  Git & GitHub
                </h3>

                <p>
                  Learn version control and build a strong
                  developer portfolio.
                </p>

                <span>
                  MEDIUM PRIORITY
                </span>

              </div>

            </div>

          </div>

        </section>


        {/* OTHER CAREERS */}

        <section className="career-section">

          <div className="section-heading">

            <span>
              OTHER MATCHES
            </span>

            <h2>
              Alternative Career Paths
            </h2>

          </div>


          <div className="alternative-grid">


            <div className="alternative-card">

              <div>
                <h3>
                  Data Analyst
                </h3>

                <p>
                  Data & Analytics
                </p>
              </div>

              <strong>
                87%
              </strong>

            </div>


            <div className="alternative-card">

              <div>
                <h3>
                  Business Analyst
                </h3>

                <p>
                  Business & Technology
                </p>
              </div>

              <strong>
                82%
              </strong>

            </div>


            <div className="alternative-card">

              <div>
                <h3>
                  Product Manager
                </h3>

                <p>
                  Product & Leadership
                </p>
              </div>

              <strong>
                76%
              </strong>

            </div>

          </div>

        </section>


        {/* ACTION */}

        <section className="career-action">

          <div>

            <span>
              NEXT STEP
            </span>

            <h2>
              Ready to build your career?
            </h2>

            <p>
              Follow your personalized roadmap and
              start developing the skills required for
              your target career.
            </p>

          </div>

          <button
            onClick={onBack}
          >
            View Roadmap →
          </button>

        </section>

      </main>

    </div>
  )
}

export default CareerMatch
