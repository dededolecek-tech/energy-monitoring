import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const SignUp = () => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (password !== confirmPassword) {
      alert('Passwords do not match')
      return
    }
    
    try {
      // 从 localStorage 读取现有用户
      const existingUsers = JSON.parse(localStorage.getItem('users') || '[]')
      
      // 检查用户名是否已存在
      const userExists = existingUsers.some(user => user.username === username)
      if (userExists) {
        alert('Username already exists')
        return
      }
      
      // 添加新用户
      const newUser = { username, password }
      existingUsers.push(newUser)
      
      // 保存到 localStorage
      localStorage.setItem('users', JSON.stringify(existingUsers))
      
      alert('Registration successful')
      // 注册成功后跳转到登录页面
      window.location.href = '/signin'
    } catch (error) {
      console.error('Registration failed:', error)
      alert('Registration failed, please try again later')
    }
  }

  return (
    <div className="container">
      <div className="card" style={{ maxWidth: '400px', margin: '60px auto' }}>
        <h2 className="text-center mb-20">Sign Up</h2>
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
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input
              type="password"
              id="confirmPassword"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="button button-primary" style={{ width: '100%', marginTop: '20px' }}>
            Sign Up
          </button>
          <div className="text-center mt-20">
            <Link to="/signin" style={{ fontSize: '14px', color: '#007bff', textDecoration: 'none' }}>
              Already have an account? Sign In
            </Link>
          </div>
        </form>
      </div>
    </div>
  )
}

export default SignUp