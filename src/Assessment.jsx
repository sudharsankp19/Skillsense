import { useState } from 'react'
import './Assessment.css'

const questions = [
  {
    question: 'Which activity do you enjoy the most?',
    options: [
      'Solving technical problems',
      'Helping and communicating with people',
      'Creating designs or content',
      'Managing teams and projects',
    ],
  },
  {
    question: 'What is your strongest skill?',
    options: [
      'Logical thinking',
      'Communication',
      'Creativity',
      'Leadership',
    ],
  },
  {
    question: 'Which type of work interests you?',
    options: [
      'Programming and technology',
      'Business and management',
      'Design and media',
      'Research and analysis',
    ],
  },
  {
    question: 'How do you prefer to solve problems?',
    options: [
      'Analyze the problem step by step',
      'Discuss it with others',
      'Try creative solutions',
      'Take responsibility and make decisions',
    ],
  },
  {
    question: 'What is your career goal?',
    options: [
      'Become a technology professional',
      'Build a business or lead teams',
      'Work in a creative field',
      'Become a specialist or researcher',
    ],
  },
]

function Assessment({ onComplete }) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState([])

  const question = questions[currentQuestion]

  function selectAnswer(answer) {
    const newAnswers = [...answers]
    newAnswers[currentQuestion] = answer
    setAnswers(newAnswers)
  }

  function nextQuestion() {
    if (!answers[currentQuestion]) {
      alert('Please select an option')
      return
    }

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
    onComplete(answers)
    }
  }

  function previousQuestion() {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  return (
    <div className="assessment-page">

      <div className="assessment-header">
        <div className="assessment-logo">
          Skill<span>Sense</span>
        </div>

        <div className="progress-text">
          Question {currentQuestion + 1} of {questions.length}
        </div>
      </div>

      <div className="assessment-container">

        <div className="progress-bar">
          <div
            className="progress-value"
            style={{
              width: `${((currentQuestion + 1) / questions.length) * 100}%`,
            }}
          />
        </div>

        <div className="question-card">

          <div className="question-number">
            0{currentQuestion + 1}
          </div>

          <h1>{question.question}</h1>

          <p className="question-subtitle">
            Choose the option that best describes you.
          </p>

          <div className="options">
            {question.options.map((option, index) => (
              <button
                key={option}
                className={
                  answers[currentQuestion] === option
                    ? 'option selected'
                    : 'option'
                }
                onClick={() => selectAnswer(option)}
              >
                <span className="option-number">
                  {String.fromCharCode(65 + index)}
                </span>

                <span>{option}</span>

                {answers[currentQuestion] === option && (
                  <span className="check">✓</span>
                )}
              </button>
            ))}
          </div>

          <div className="assessment-actions">

            <button
              className="back-button"
              onClick={previousQuestion}
              disabled={currentQuestion === 0}
            >
              ← Back
            </button>

            <button
              className="next-button"
              onClick={nextQuestion}
            >
              {currentQuestion === questions.length - 1
                ? 'Finish Assessment'
                : 'Next Question →'}
            </button>

          </div>

        </div>

      </div>
    </div>
  )
}

export default Assessment