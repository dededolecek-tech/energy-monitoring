import React from 'react'
import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <div style={{ 
      minHeight: '100vh', 
      backgroundImage: `url('/微信图片_20260414165245_17_89.jpg')`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative'
    }}>
      <div style={{ 
        position: 'absolute', 
        top: 0, 
        left: 0, 
        right: 0, 
        bottom: 0, 
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        zIndex: 1
      }} />
      <div style={{ 
        zIndex: 2, 
        maxWidth: '800px', 
        padding: '60px 40px', 
        textAlign: 'center',
        color: 'white'
      }}>
        <h1 style={{ fontSize: '48px', marginBottom: '30px', fontWeight: 'bold' }}>Energy Monitoring and Optimization System</h1>
        <p style={{ fontSize: '20px', marginBottom: '40px', lineHeight: '1.6' }}>
          Energy is the foundation of modern society's development, and efficient energy management is crucial for the sustainable development of businesses and society.
          Our system helps you through real-time monitoring, data analysis, and intelligent optimization:
        </p>
        <ul style={{ 
          textAlign: 'left', 
          marginBottom: '50px', 
          fontSize: '18px', 
          lineHeight: '1.8',
          marginLeft: 'auto',
          marginRight: 'auto',
          maxWidth: '600px'
        }}>
          <li>Reduce energy consumption and operating costs</li>
          <li>Optimize energy usage and improve energy efficiency</li>
          <li>Reduce carbon emissions and achieve green sustainable development</li>
          <li>Monitor energy anomalies in real-time and prevent potential failures</li>
          <li>Make data-driven decisions and develop scientific energy strategies</li>
        </ul>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap' }}>
          <Link to="/signin">
            <button className="button button-primary" style={{ fontSize: '18px', padding: '12px 30px' }}>Sign In</button>
          </Link>
          <Link to="/signup">
            <button className="button button-secondary" style={{ fontSize: '18px', padding: '12px 30px' }}>Sign Up</button>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Home