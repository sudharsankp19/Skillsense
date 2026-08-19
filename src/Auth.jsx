import { useState } from 'react'
import './Auth.css'

function Auth({ onLogin, onBack }) {
  const [isRegister, setIsRegister] = useState(false)

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  function handleSubmit(e) {
    e.preventDefault()

    if (!email || !password || (isRegister && !name)) {
      alert('Please fill in all fields')
      return
    }

    onLogin()
  }

  return (
    <div className="auth-page">

      <div className="auth-left">

        <div className="auth-brand">
          Skill<span>Sense</span>
        </div>

        <div className="auth-content">

          <div className="auth-badge">
            AI-POWERED CAREER GUIDANCE
          </div>

          <h1>
            Build a career
            <br />
            <span>that fits you.</span>
          </h1>

          <p>
            Discover your strengths, explore career opportunities,
            and build a personalized roadmap for your future.
          </p>

          <div className="auth-features">

            <div>
              <span>✓</span>
              Personalized career recommendations
            </div>

            <div>
              <span>✓</span>
              AI-powered skill analysis
            </div>

            <div>
              <span>✓</span>
              Personalized career roadmap
            </div>

          </div>

        </div>

      </div>

      <div className="auth-right">

        <button className="auth-back" onClick={onBack}>
          ← Back
        </button>

        <div className="auth-card">

          <div className="auth-card-header">

            <h2>
              {isRegister
                ? 'Create your account'
                : 'Welcome back'}
            </h2>

            <p>
              {isRegister
                ? 'Start discovering your career path.'
                : 'Continue your SkillSense journey.'}
            </p>

          </div>

          <form onSubmit={handleSubmit}>

            {isRegister && (
              <div className="input-group">

                <label>Full Name</label>

                <input
                  type="text"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />

              </div>
            )}

            <div className="input-group">

              <label>Email Address</label>

              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

            </div>

            <div className="input-group">

              <div className="password-label">
                <label>Password</label>

                {!isRegister && (
                  <button
                    type="button"
                    className="forgot"
                    onClick={() =>
                      alert('Password reset will be added later.')
                    }
                  >
                    Forgot password?
                  </button>
                )}
              </div>

              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

            </div>

            <button className="auth-submit" type="submit">
              {isRegister ? 'Create Account' : 'Log In'}
            </button>

          </form>

          <div className="auth-divider">
            <span>or</span>
          </div>

          <button
            className="google-button"
            onClick={() =>
              alert('Google authentication will be connected later.')
            }
          >
            <span>G</span>
            Continue with Google
          </button>

          <p className="switch-auth">

            {isRegister
              ? 'Already have an account?'
              : "Don't have an account?"}

            <button
              onClick={() => setIsRegister(!isRegister)}
            >
              {isRegister ? 'Log in' : 'Create account'}
            </button>

          </p>

        </div>

      </div>

    </div>
  )
}

export default Auth