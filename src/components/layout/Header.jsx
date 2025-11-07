import React from 'react'
import { useAuthStore } from '../../stores/authStore'
import { useUiStore } from '../../stores/uiStore'
import Button from '../common/Button'
import './Layout.css'

const Header = () => {
  const logout = useAuthStore((state) => state.logout)
  // Use separate selectors for each value to prevent unnecessary re-renders
  const theme = useUiStore((state) => state.theme)
  const toggleTheme = useUiStore((state) => state.toggleTheme)

  // Memoize the logout and toggleTheme functions
  const memoizedLogout = React.useCallback(logout, [logout])
  const memoizedToggleTheme = React.useCallback(toggleTheme, [toggleTheme])

  return (
    <header className="app-header">
      <div className="header-brand">
        <h2>FinTrack</h2>
      </div>
      <div className="header-controls">
        <Button onClick={memoizedToggleTheme} className="btn-secondary btn-icon">
          {theme === 'light' ? '🌙' : '☀️'}
        </Button>
        <Button onClick={memoizedLogout} className="btn-secondary">
          Logout
        </Button>
      </div>
    </header>
  )
}

export default Header