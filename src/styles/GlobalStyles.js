// 全局样式定义
export const colors = {
  primary: '#1e3c72',
  secondary: '#4CAF50',
  danger: '#F44336',
  warning: '#FF9800',
  info: '#2196F3',
  light: '#f5f5f5',
  dark: '#333333',
  gray: '#666666',
  lightGray: '#f0f0f0',
  borderColor: '#ced4da',
  success: '#4CAF50',
  error: '#F44336'
}

export const spacing = {
  xs: '4px',
  sm: '8px',
  md: '16px',
  lg: '20px',
  xl: '30px'
}

export const borderRadius = {
  sm: '4px',
  md: '8px',
  lg: '12px'
}

export const boxShadow = '0 2px 4px rgba(0, 0, 0, 0.1)'

export const transition = '0.3s ease'

// 统一的按钮样式
export const buttonStyles = {
  primary: {
    padding: `${spacing.sm} ${spacing.md}`,
    backgroundColor: colors.primary,
    color: 'white',
    border: 'none',
    borderRadius: borderRadius.sm,
    cursor: 'pointer',
    fontSize: '16px',
    fontWeight: '500',
    transition: `background-color ${transition}`
  },
  secondary: {
    padding: `${spacing.sm} ${spacing.md}`,
    backgroundColor: colors.secondary,
    color: 'white',
    border: 'none',
    borderRadius: borderRadius.sm,
    cursor: 'pointer',
    fontSize: '16px',
    fontWeight: '500',
    transition: `background-color ${transition}`
  },
  danger: {
    padding: `${spacing.sm} ${spacing.md}`,
    backgroundColor: colors.danger,
    color: 'white',
    border: 'none',
    borderRadius: borderRadius.sm,
    cursor: 'pointer',
    fontSize: '16px',
    fontWeight: '500',
    transition: `background-color ${transition}`
  },
  outline: {
    padding: `${spacing.sm} ${spacing.md}`,
    backgroundColor: 'white',
    color: colors.primary,
    border: `1px solid ${colors.primary}`,
    borderRadius: borderRadius.sm,
    cursor: 'pointer',
    fontSize: '16px',
    fontWeight: '500',
    transition: `all ${transition}`
  },
  small: {
    padding: `${spacing.xs} ${spacing.sm}`,
    fontSize: '14px'
  }
}

// 统一的卡片样式
export const cardStyle = {
  backgroundColor: 'white',
  borderRadius: borderRadius.md,
  padding: spacing.lg,
  boxShadow: boxShadow,
  transition: `transform ${transition}, box-shadow ${transition}`
}

// 统一的输入框样式
export const inputStyle = {
  width: '100%',
  padding: spacing.md,
  border: `1px solid ${colors.borderColor}`,
  borderRadius: borderRadius.sm,
  fontSize: '16px'
}

// 统一的导航项样式
export const navItemStyle = {
  padding: spacing.md,
  borderRadius: borderRadius.sm,
  marginBottom: spacing.sm,
  cursor: 'pointer',
  transition: `background-color ${transition}`
}

// 统一的表格样式
export const tableStyle = {
  width: '100%',
  borderCollapse: 'collapse'
}

export const tableHeaderStyle = {
  padding: spacing.md,
  textAlign: 'left',
  color: colors.gray,
  borderBottom: `2px solid ${colors.lightGray}`
}

export const tableCellStyle = {
  padding: spacing.md,
  borderBottom: `1px solid ${colors.lightGray}`
}

// 统一的标题样式
export const headingStyles = {
  h1: {
    fontSize: '24px',
    color: colors.dark,
    marginBottom: spacing.lg
  },
  h2: {
    fontSize: '18px',
    color: colors.dark,
    marginBottom: spacing.md
  },
  h3: {
    fontSize: '16px',
    color: colors.gray,
    marginBottom: spacing.sm
  }
}

// 统一的空状态样式
export const emptyStateStyle = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '40px',
  textAlign: 'center',
  color: colors.gray
}

// 统一的通知样式
export const notificationStyles = {
  success: {
    backgroundColor: '#E8F5E9',
    color: '#2E7D32',
    borderLeft: `4px solid ${colors.success}`
  },
  error: {
    backgroundColor: '#FFEBEE',
    color: '#C62828',
    borderLeft: `4px solid ${colors.error}`
  },
  warning: {
    backgroundColor: '#FFF3E0',
    color: '#E65100',
    borderLeft: `4px solid ${colors.warning}`
  },
  info: {
    backgroundColor: '#E3F2FD',
    color: '#1565C0',
    borderLeft: `4px solid ${colors.info}`
  }
}
