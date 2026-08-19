import './Results.css'

function Results({ answers, onBackHome, onDashboard }) {

  // ==========================================
  // CATEGORY SCORES
  // ==========================================

  const scores = {
    technology: 0,
    business: 0,
    creative: 0,
    leadership: 0,
  }


  // ==========================================
  // ANALYZE EACH ANSWER
  // ==========================================

  answers.forEach((answer) => {

    if (!answer) return

    const text = answer.toLowerCase()


    // TECHNOLOGY

    if (
      text.includes('technical') ||
      text.includes('programming') ||
      text.includes('technology') ||
      text.includes('logical') ||
      text.includes('analyze the problem') ||
      text.includes('technology professional')
    ) {
      scores.technology += 1
    }


    // BUSINESS / LEADERSHIP

    if (
      text.includes('business') ||
      text.includes('management') ||
      text.includes('managing teams') ||
      text.includes('leadership') ||
      text.includes('responsibility') ||
      text.includes('make decisions') ||
      text.includes('lead teams')
    ) {
      scores.business += 1
    }


    // CREATIVE

    if (
      text.includes('design') ||
      text.includes('creative') ||
      text.includes('creativity') ||
      text.includes('media') ||
      text.includes('creative field')
    ) {
      scores.creative += 1
    }


    // COMMUNICATION / PEOPLE

    if (
      text.includes('communicating') ||
      text.includes('communication') ||
      text.includes('people') ||
      text.includes('discuss it with others') ||
      text.includes('research') ||
      text.includes('specialist')
    ) {
      scores.leadership += 1
    }

  })


  // ==========================================
  // FIND HIGHEST SCORE
  // ==========================================

  const highestCategory = Object.keys(scores).reduce(
    (best, category) => {

      if (scores[category] > scores[best]) {
        return category
      }

      return best
    },
    'technology'
  )


  // ==========================================
  // CAREER INFORMATION
  // ==========================================

  const careerData = {

    technology: {

      title: 'Software Engineer',

      description:
        'Your answers show strong logical thinking, technical interest and problem-solving ability. Software engineering is a strong match for your profile.',

      skills: [
        'JavaScript',
        'React.js',
        'Problem Solving',
        'Git',
      ],

      roadmap: [
        'Master JavaScript',
        'Learn React.js',
        'Build Real Projects',
        'Learn Backend Development',
        'Prepare for Interviews',
      ],

      colorClass: 'technology-result',

    },


    business: {

      title: 'Business Analyst',

      description:
        'Your answers indicate a strong interest in business, decision-making, management and organizing solutions.',

      skills: [
        'Business Analysis',
        'Data Analysis',
        'Excel',
        'Communication',
      ],

      roadmap: [
        'Learn Business Fundamentals',
        'Master Excel',
        'Learn Data Analysis',
        'Practice Business Cases',
        'Prepare for Interviews',
      ],

      colorClass: 'business-result',

    },


    creative: {

      title: 'UI/UX Designer',

      description:
        'Your creativity, interest in design and preference for creative problem-solving make UI/UX design a strong career direction.',

      skills: [
        'Figma',
        'UI Design',
        'UX Research',
        'Prototyping',
      ],

      roadmap: [
        'Learn Design Fundamentals',
        'Master Figma',
        'Learn UX Research',
        'Build Design Projects',
        'Create Your Portfolio',
      ],

      colorClass: 'creative-result',

    },


    leadership: {

      title: 'Product Manager',

      description:
        'Your communication, people skills, decision-making and leadership abilities are well suited to product management.',

      skills: [
        'Leadership',
        'Communication',
        'Product Strategy',
        'Agile',
      ],

      roadmap: [
        'Learn Product Fundamentals',
        'Understand Agile',
        'Practice Product Strategy',
        'Build Case Studies',
        'Prepare for Interviews',
      ],

      colorClass: 'leadership-result',

    },

  }


  // ==========================================
  // GET RESULT
  // ==========================================

  const result = careerData[highestCategory]


  // ==========================================
  // CALCULATE MATCH PERCENTAGE
  // ==========================================

  const highestScore = scores[highestCategory]

  let matchPercentage = 80 + highestScore * 4

  if (matchPercentage > 96) {
    matchPercentage = 96
  }


  // ==========================================
  // RESULT PAGE
  // ==========================================

  return (

    <div className="results-page">


      {/* NAVBAR */}

      <nav className="results-navbar">

        <div className="results-logo">
          Skill<span>Sense</span>
        </div>

        <button onClick={onBackHome}>
          Back to Home
        </button>

      </nav>


      {/* MAIN */}

      <main className="results-container">


        {/* HEADING */}

        <div className="results-heading">

          <div className="result-badge">
            ASSESSMENT COMPLETE
          </div>

          <h1>
            Your Career Match
          </h1>

          <p>
            SkillSense analyzed your answers and identified
            a career path that matches your strengths,
            interests and preferences.
          </p>

        </div>


        {/* RESULT CARD */}

        <div
          className={`result-card ${result.colorClass}`}
        >


          {/* MATCH CIRCLE */}

          <div className="match-circle">

            <strong>
              {matchPercentage}%
            </strong>

            <span>
              Match
            </span>

          </div>


          {/* RESULT INFORMATION */}

          <div className="result-info">

            <span className="recommended">
              RECOMMENDED CAREER
            </span>


            <h2>
              {result.title}
            </h2>


            <p>
              {result.description}
            </p>


            {/* SKILLS */}

            <div className="skills-section">

              <h3>
                Skills to Develop
              </h3>


              <div className="skills-list">

                {result.skills.map((skill) => (

                  <span key={skill}>
                    {skill}
                  </span>

                ))}

              </div>

            </div>

          </div>

        </div>


        {/* SCORE BREAKDOWN */}

        <div className="score-breakdown">

          <div>

            <span>
              TECHNOLOGY
            </span>

            <strong>
              {scores.technology}
            </strong>

          </div>


          <div>

            <span>
              BUSINESS
            </span>

            <strong>
              {scores.business}
            </strong>

          </div>


          <div>

            <span>
              CREATIVE
            </span>

            <strong>
              {scores.creative}
            </strong>

          </div>


          <div>

            <span>
              PEOPLE & LEADERSHIP
            </span>

            <strong>
              {scores.leadership}
            </strong>

          </div>

        </div>


        {/* NEXT STEP */}

        <div className="next-step-card">

          <div>

            <span>
              NEXT STEP
            </span>

            <h2>
              Build your personalized career roadmap
            </h2>

            <p>
              SkillSense has identified the learning path
              that can help you move toward your recommended
              career.
            </p>

          </div>


          <button onClick={onDashboard}>
            Open Dashboard →
          </button>

        </div>


      </main>

    </div>

  )
}

export default Results