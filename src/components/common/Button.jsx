import React from 'react'
import './Common.css'

/**
 * A reusable Button component.
 * @param {object} props
 * @param {React.ReactNode} props.children - The content inside the button.
 * @param {function} props.onClick - Click event handler.
 * @param {string} props.type - Button type (e.g., 'button', 'submit').
 * @param {string} props.className - Additional CSS classes (e.g., 'btn-primary', 'btn-secondary').
 * @param {boolean} props.disabled - Whether the button is disabled.
 * @param {object} props.otherProps - Any other props to pass to the button element.
 */
const Button = ({
  children,
  onClick,
  type = 'button',
  className = 'btn-primary',
  disabled = false,
  ...otherProps
}) => {
  return (
    <button
      type={type}
      className={`btn ${className}`}
      onClick={onClick}
      disabled={disabled}
      {...otherProps}
    >
      {children}
    </button>
  )
}

export default Button