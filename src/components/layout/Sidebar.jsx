import React from 'react'
import { NavLink } from 'react-router-dom'
import './Layout.css'

const Sidebar = () => {
  return (
    <nav className="app-sidebar">
      <ul>
        <li>
          <NavLink
            to="/dashboard"
            className={({ isActive }) => (isActive ? 'active' : '')}
          >
            Dashboard
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/transactions"
            className={({ isActive }) => (isActive ? 'active' : '')}
          >
            Transactions
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/reports"
            className={({ isActive }) => (isActive ? 'active' : '')}
          >
            Reports
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/settings"
            className={({ isActive }) => (isActive ? 'active' : '')}
          >
            Settings
          </NavLink>
        </li>
      </ul>
    </nav>
  )
}

export default Sidebar