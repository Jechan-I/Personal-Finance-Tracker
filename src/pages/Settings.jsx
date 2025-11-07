import React from 'react'
import CategoryManager from '../components/finance/CategoryManager'
import Button from '../components/common/Button'
import { useUiStore } from '../stores/uiStore'
import './Pages.css'

const Settings = () => {
  const { theme, toggleTheme } = useUiStore()

  return (
    <div className="settings-page">
      <h1>Settings</h1>

      <div className="card">
        <h2 className="card-title">Theme</h2>
        <p>Current theme: {theme}</p>
        <Button className="btn-secondary" onClick={toggleTheme}>
          Toggle {theme === 'light' ? 'Dark' : 'Light'} Mode
        </Button>
      </div>

      <div className="card">
        <h2 className="card-title">Manage Categories</h2>
        <CategoryManager />
      </div>
    </div>
  )
}

export default Settings