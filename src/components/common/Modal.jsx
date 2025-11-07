import React, { useEffect } from 'react'
import ReactDOM from 'react-dom'
import { useUiStore } from '../../stores/uiStore'
import './Common.css'

const Modal = () => {
  const { modal, closeModal } = useUiStore()

  useEffect(() => {
    const handleEsc = (event) => {
      if (event.key === 'Escape') {
        closeModal()
      }
    }
    window.addEventListener('keydown', handleEsc)
    return () => window.removeEventListener('keydown', handleEsc)
  }, [closeModal])

  if (!modal.isOpen) return null

  return ReactDOM.createPortal(
    <div
      className="modal-overlay"
      onClick={closeModal}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 id="modal-title" className="modal-title">
            {modal.title}
          </h2>
          <button
            className="modal-close-btn"
            onClick={closeModal}
            aria-label="Close modal"
          >
            &times;
          </button>
        </div>
        <div className="modal-body">{modal.content}</div>
      </div>
    </div>,
    document.getElementById('modal-root'),
  )
}

export default Modal