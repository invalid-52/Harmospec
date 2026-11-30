import React from 'react'

export default function Toast({ message, type = 'info', onClose }) {
  if (!message) return null

  return (
    <div className={`toastContainer toast-${type}`} role="alert" aria-live="polite">
      <div className="toastContent">
        <span className="toastDot" />
        <span className="toastMessage">{message}</span>
      </div>
      {onClose && (
        <button className="toastClose" onClick={onClose} aria-label="Dismiss toast">
          &times;
        </button>
      )}
    </div>
  )
}
