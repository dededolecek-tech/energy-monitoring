import React from 'react'
import { emptyStateStyle } from '../styles/GlobalStyles.js'

const EmptyState = ({ message, icon = '📊' }) => {
  return (
    <div style={emptyStateStyle}>
      <div style={{ fontSize: '48px', marginBottom: '16px' }}>{icon}</div>
      <h3 style={{ marginBottom: '8px', color: '#666' }}>{message}</h3>
      <p style={{ color: '#999' }}>No data available at the moment</p>
    </div>
  )
}

export default EmptyState
