import React, { useEffect } from 'react'
import ReactDOM from 'react-dom'
import { useUiStore } from '../../stores/uiStore'
import './Common.css'

const Toast = () => {
  const { toast, hideToast } = useUiStore()

  useEffect(() => {
    if (toast.isVisible) {
      const timer = setTimeout(() => {
        hideToast()
      }, 3000) // Auto-hide after 3 seconds
      return () => clearTimeout(timer)
    }
  }, [toast.isVisible, hideToast])

  if (!toast.isVisible) return null

  return ReactDOM.createPortal(
    <div className={`toast toast-${toast.type}`} role="alert">
      <p>{toast.message}</p>
      <button
        className="toast-close-btn"
        onClick={hideToast}
        aria-label="Close notification"
      >
        &times;
      </button>
    </div>,
    document.getElementById('toast-root'),
  )
}

export default Toast