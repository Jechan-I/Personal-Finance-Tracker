import React from 'react'
import './Common.css'

/**
 * A reusable Select component with a label.
 * @param {object} props
 * @param {string} props.label - The label text.
 * @param {string} props.id - The id, used for 'htmlFor' on the label.
 *_@param {string} props.name - The name attribute for the select.
 * @param {string} props.value - The current selected value.
 * @param {function} props.onChange - Change event handler.
 * @param {Array<object>} props.options - Array of {value, label} objects.
 * @param {boolean} props.required - Whether the field is required.
 * @param {string} props.error - An error message to display.
 */
const Select = ({
  label,
  id,
  name,
  value,
  onChange,
  options = [],
  required = false,
  error,
  ...otherProps
}) => {
  return (
    <div className="form-group">
      {label && <label htmlFor={id}>{label}</label>}
      <select
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        {...otherProps}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && (
        <span id={`${id}-error`} className="form-error-message">
          {error}
        </span>
      )}
    </div>
  )
}

export default Select