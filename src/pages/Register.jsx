import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Auth.css'

export default function Register() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [activateCode, setActivateCode] = useState('')
  const [verificationCode, setVerificationCode] = useState('')
  const [codeSent, setCodeSent] = useState(false)
  const [countdown, setCountdown] = useState(0)

  const handleSendCode = () => {
    if (!email || countdown > 0) return
    // TODO: call API to send verification code
    setCodeSent(true)
    setCountdown(60)
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer)
          return 0
        }
        return prev - 1
      })
    }, 1000)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // TODO: handle registration
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-brand">What4Dinner</div>
        <h1>Create account</h1>
        <p className="auth-subtitle">Get started with What4Dinner</p>

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="email">Email</label>
            <div className="input-wrapper">
              <i className="bi-envelope input-icon" />
              <input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <button
            type="button"
            className="send-code-btn"
            disabled={!email || countdown > 0}
            onClick={handleSendCode}
          >
            <i className="bi-send" />
            {countdown > 0 ? `Resend in ${countdown}s` : codeSent ? 'Resend code' : 'Send verification code'}
          </button>

          <div className="input-group">
            <label htmlFor="verification-code">Verification code</label>
            <div className="input-wrapper">
              <i className="bi-shield-check input-icon" />
              <input
                id="verification-code"
                type="text"
                placeholder="Enter the code sent to your email"
                value={verificationCode}
                onChange={(e) => setVerificationCode(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="input-group">
            <label htmlFor="password">Password</label>
            <div className="input-wrapper">
              <i className="bi-lock input-icon" />
              <input
                id="password"
                type="password"
                placeholder="Create a password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="input-group">
            <label htmlFor="confirm-password">Confirm password</label>
            <div className="input-wrapper">
              <i className="bi-lock input-icon" />
              <input
                id="confirm-password"
                type="password"
                placeholder="Confirm your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="input-group">
            <label htmlFor="activate-code">Activation code</label>
            <div className="input-wrapper">
              <i className="bi-key input-icon" />
              <input
                id="activate-code"
                type="text"
                placeholder="Enter your activation code"
                value={activateCode}
                onChange={(e) => setActivateCode(e.target.value)}
                required
              />
            </div>
          </div>

          <button type="submit" className="auth-submit">Create account</button>
        </form>

        <p className="auth-footer">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </div>
    </div>
  )
}
