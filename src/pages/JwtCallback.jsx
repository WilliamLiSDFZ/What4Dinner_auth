import { useEffect, useState, useRef } from 'react'
import { useSearchParams, Link } from 'react-router-dom'

export default function JwtCallback() {
  const [searchParams] = useSearchParams()
  const code = searchParams.get('code')
  const [error, setError] = useState(() => code ? '' : 'Missing code parameter.')
  const fetched = useRef(false)

  useEffect(() => {
    if (!code || fetched.current) return
    fetched.current = true

    fetch(`/api/v1/exchange-code?${new URLSearchParams({ code })}`)
      .then((res) => {
        if (!res.ok) throw new Error('Token exchange failed')
        return res.json()
      })
      .then((data) => {
        localStorage.setItem('token', data.token)
        window.location.href = 'https://dash.what4dinner.today/'
      })
      .catch(() => {
        setError('Unable to complete sign-in. Please try again.')
      })
  }, [code])

  if (error) {
    return (
      <div className="auth-page">
        <div className="auth-card">
          <p>{error}</p>
          <Link to="/login">Back to login</Link>
        </div>
      </div>
    )
  }

  return null
}
