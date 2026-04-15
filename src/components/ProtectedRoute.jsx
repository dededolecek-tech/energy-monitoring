import React from 'react'
import { Navigate, Outlet } from 'react-router-dom'

const ProtectedRoute = () => {
  // 检查 localStorage 中的登录状态
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true'

  // 如果未登录，重定向到登录页面
  if (!isLoggedIn) {
    return <Navigate to="/signin" replace />
  }

  // 如果已登录，渲染子组件
  return <Outlet />
}

export default ProtectedRoute