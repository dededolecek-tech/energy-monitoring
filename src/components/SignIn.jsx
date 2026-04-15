import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const SignIn = () => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    try {
      // 从 localStorage 读取用户
      const existingUsers = JSON.parse(localStorage.getItem('users') || '[]')
      
      // 查找用户
      const user = existingUsers.find(user => user.username === username)
      if (!user) {
        alert('Invalid username or password')
        return
      }
      
      // 验证密码
      if (user.password !== password) {
        alert('Invalid username or password')
        return
      }
      
      alert('Login successful')
      // 登录成功后存储登录状态到 localStorage
      localStorage.setItem('isLoggedIn', 'true')
      // 跳转到 Dashboard 页面
      navigate('/dashboard')
    } catch (error) {
      console.error('Login failed:', error)
      alert('Login failed, please try again later')
    }
  }

  return (
    <div className="container">
      <div className="card" style={{ maxWidth: '400px', margin: '60px auto' }}>
        <h2 className="text-center mb-20">Sign In</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <label htmlFor="password">Password</label>
              <Link to="/signup" style={{ fontSize: '14px', color: '#007bff', textDecoration: 'none' }}>
                Sign Up
              </Link>
            </div>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="button button-primary" style={{ width: '100%', marginTop: '20px' }}>
            Sign In
          </button>
        </form>
      </div>
    </div>
  )
}

export default SignIn