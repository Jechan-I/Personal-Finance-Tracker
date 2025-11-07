import React, { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useAuthStore } from '../stores/authStore'
import Button from '../components/common/Button'
import Input from '../components/common/Input'
import './Pages.css'

const Login = () => {
  const [username, setUsername] = useState('user')
  const [password, setPassword] = useState('pass123')
  const [error, setError] = useState('')
  const login = useAuthStore(state => state.login)
  const navigate = useNavigate()
  const location = useLocation()

  // Memoize the login function to prevent infinite re-renders
  const memoizedLogin = React.useCallback(login, [])

  const from = location.state?.from?.pathname || '/'

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    const loggedIn = memoizedLogin(username, password)
    if (loggedIn) {
      navigate(from, { replace: true })
    } else {
      setError('Invalid username or password. (Hint: user / pass123)')
    }
  }

  return (
    <div className="login-container">
      <form className="login-form card" onSubmit={handleSubmit}>
        <h1 className="card-title text-center">FinTrack Login</h1>
        <p className="text-center">Use `user` and `pass123` to log in.</p>
        {error && <div className="form-error">{error}</div>}
        <Input
          label="Username"
          id="username"
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <Input
          label="Password"
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <Button type="submit" className="btn-primary btn-block">
          Login
        </Button>
      </form>
    </div>
  )
}

export default Login