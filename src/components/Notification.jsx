import React, { useState, useEffect } from 'react'
import { notificationStyles } from '../styles/GlobalStyles.js'

const Notification = ({ type = 'info', message, duration = 3000, onClose }) => {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    if (duration > 0) {
      const timer = setTimeout(() => {
        setVisible(false)
        if (onClose) onClose()
      }, duration)
      return () => clearTimeout(timer)
    }
  }, [duration, onClose])

  if (!visible) return null

  return (
    <div 
      style={{
        ...notificationStyles[type],
        padding: '16px',
        marginBottom: '16px',
        borderRadius: '4px',
        boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}
    >
      <div>{message}</div>
      <button
        onClick={() => {
          setVisible(false)
          if (onClose) onClose()
        }}
        style={{
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          fontSize: '18px',
          marginLeft: '16px'
        }}
      >
        ×
      </button>
    </div>
  )
}

export default Notification
