import './Roadmap.css'

function Roadmap({ onBack }) {
  const steps = [
    {
      number: '01',
      title: 'Master JavaScript',
      category: 'FOUNDATION',
      duration: '4 weeks',
      description:
        'Build a strong foundation in JavaScript fundamentals, ES6+, functions, objects and asynchronous programming.',
      skills: ['JavaScript', 'ES6+', 'Async Programming'],
      status: 'Completed',
    },
    {
      number: '02',
      title: 'Learn React.js',
      category: 'FRONTEND',
      duration: '5 weeks',
      description:
        'Learn how to build modern interactive web applications using React components, state, props and hooks.',
      skills: ['React', 'JSX', 'Hooks', 'Components'],
      status: 'In Progress',
    },
    {
      number: '03',
      title: 'Build Real Projects',
      category: 'PRACTICE',
      duration: '6 weeks',
      description:
        'Apply your skills by creating real-world projects that demonstrate your technical abilities to employers.',
      skills: ['Git', 'APIs', 'Projects', 'Deployment'],
      status: 'Upcoming',
    },
    {
      number: '04',
      title: 'Backend Development',
      category: 'FULL STACK',
      duration: '6 weeks',
      description:
        'Learn Node.js, Express and databases to build complete full-stack applications.',
      skills: ['Node.js', 'Express', 'MySQL', 'REST APIs'],
      status: 'Upcoming',
    },
    {
      number: '05',
      title: 'Career Preparation',
      category: 'JOB READY',
      duration: '3 weeks',
      description:
        'Prepare your resume, GitHub portfolio, interview skills and communication for your first role.',
      skills: ['Resume', 'GitHub', 'Interviews', 'Communication'],
      status: 'Upcoming',
    },
  ]

  return (
    <div className="roadmap-page">

      <nav className="roadmap-navbar">

        <div className="roadmap-logo">
          Skill<span>Sense</span>
        </div>

        <button onClick={onBack}>
          ← Dashboard
        </button>

      </nav>

      <main className="roadmap-container">

        <div className="roadmap-heading">

          <div className="roadmap-badge">
            YOUR PERSONALIZED PATH
          </div>

          <h1>
            Become a <span>Software Engineer</span>
          </h1>

          <p>
            Follow your personalized roadmap to build the skills,
            experience and confidence needed for your career goal.
          </p>

        </div>

        <div className="roadmap-summary">

          <div>
            <strong>5</strong>
            <span>Learning Stages</span>
          </div>

          <div>
            <strong>24</strong>
            <span>Weeks</span>
          </div>

          <div>
            <strong>12+</strong>
            <span>Skills</span>
          </div>

          <div>
            <strong>35%</strong>
            <span>Completed</span>
          </div>

        </div>

        <div className="roadmap-timeline">

          {steps.map((step) => (

            <div
              className={`roadmap-step ${step.status
                .toLowerCase()
                .replace(' ', '-')}`}
              key={step.number}
            >

              <div className="timeline-number">
                {step.status === 'Completed'
                  ? '✓'
                  : step.number}
              </div>

              <div className="timeline-content">

                <div className="step-top">

                  <div>
                    <span className="step-category">
                      {step.category}
                    </span>

                    <h2>{step.title}</h2>
                  </div>

                  <span className="step-status">
                    {step.status}
                  </span>

                </div>

                <p>{step.description}</p>

                <div className="step-bottom">

                  <div className="step-skills">

                    {step.skills.map((skill) => (
                      <span key={skill}>
                        {skill}
                      </span>
                    ))}

                  </div>

                  <span className="duration">
                    ⏱ {step.duration}
                  </span>

                </div>

              </div>

            </div>

          ))}

        </div>

      </main>

    </div>
  )
}

export default Roadmap