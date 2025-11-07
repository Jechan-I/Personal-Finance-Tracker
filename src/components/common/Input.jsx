import React from 'react'
import './Common.css'

/**
 * A reusable Input component with a label.
 * @param {object} props
 * @param {string} props.label - The label text.
 * @param {string} props.id - The id, used for 'htmlFor' on the label.
 * @param {string} props.type - Input type (e.g., 'text', 'number', 'date').
 * @param {string} props.value - The current value.
 * @param {function} props.onChange - Change event handler.
 * @param {string} props.placeholder - Placeholder text.
 * @param {boolean} props.required - Whether the field is required.
 * @param {string} props.error - An error message to display.
 * @param {object} props.otherProps - Any other props to pass to the input element.
 */
const Input = ({
  label,
  id,
  type = 'text',
  value,
  onChange,
  placeholder,
  required = false,
  error,
  ...otherProps
}) => {
  return (
    <div className="form-group">
      {label && <label htmlFor={id}>{label}</label>}
      <input
        type={type}
        id={id}
        name={id}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        {...otherProps}
      />
      {error && (
        <span id={`${id}-error`} className="form-error-message">
          {error}
        </span>
      )}
    </div>
  )
}

export default Input