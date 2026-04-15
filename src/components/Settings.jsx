import React, { useState } from 'react'
import { useData } from '../contexts/DataContext.jsx'
import { useLanguage } from '../contexts/LanguageContext.jsx'
import Notification from './Notification.jsx'
import { buttonStyles, cardStyle, inputStyle, headingStyles } from '../styles/GlobalStyles.js'

const Settings = () => {
  const { settings, updateSettings, resetSettings } = useData()
  const { language, toggleLanguage, t } = useLanguage()
  
  // 本地表单状态
  const [formData, setFormData] = useState({
    highEnergyThreshold: settings.highEnergyThreshold,
    highCostThreshold: settings.highCostThreshold,
    defaultExportFilename: settings.defaultExportFilename
  })
  
  // 通知状态
  const [notification, setNotification] = useState(null)

  // 处理表单输入变化
  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: name === 'highEnergyThreshold' || name === 'highCostThreshold' ? parseFloat(value) : value
    }))
  }

  // 处理保存
  const handleSave = () => {
    updateSettings(formData)
    setNotification({ type: 'success', message: '保存成功' })
  }

  // 处理重置
  const handleReset = () => {
    resetSettings()
    setFormData({
      highEnergyThreshold: 15,
      highCostThreshold: 10,
      defaultExportFilename: 'energy_data'
    })
    setNotification({ type: 'success', message: '保存成功' })
  }

  return (
    <div style={{ display: 'flex', height: '100vh', backgroundColor: '#f5f5f5' }}>
      {/* 左侧导航栏 */}
      <div style={{
        width: '250px',
        backgroundColor: '#1e3c72',
        color: 'white',
        padding: '20px',
        boxShadow: '2px 0 5px rgba(0, 0, 0, 0.1)'
      }}>
        <div style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '30px', textAlign: 'center' }}>
          Energy Monitoring
        </div>
        <nav>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <li style={navItemStyle}>
              <span style={{ marginRight: '10px' }}>📊</span>
              <a href="/dashboard" style={{ color: 'white', textDecoration: 'none' }}>{t('dashboard')}</a>
            </li>
            <li style={navItemStyle}>
              <span style={{ marginRight: '10px' }}>⚡</span>
              <a href="/energy-usage" style={{ color: 'white', textDecoration: 'none' }}>{t('energyUsage')}</a>
            </li>
            <li style={navItemStyle}>
              <span style={{ marginRight: '10px' }}>📈</span>
              <a href="/reports" style={{ color: 'white', textDecoration: 'none' }}>Reports</a>
            </li>
            <li style={navItemStyle}>
              <span style={{ marginRight: '10px' }}>🔧</span>
              <a href="/devices" style={{ color: 'white', textDecoration: 'none' }}>Devices</a>
            </li>
            <li style={navItemStyle}>
              <span style={{ marginRight: '10px' }}>⚠️</span>
              <a href="/alerts" style={{ color: 'white', textDecoration: 'none' }}>{t('alerts')}</a>
            </li>
            <li style={{ ...navItemStyle, backgroundColor: 'rgba(255, 255, 255, 0.1)' }}>
              <span style={{ marginRight: '10px' }}>⚙️</span>
              <a href="/settings" style={{ color: 'white', textDecoration: 'none' }}>{t('settings')}</a>
            </li>
          </ul>
        </nav>
      </div>

      {/* 右侧主内容 */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* 顶部标题栏 */}
        <div style={{
          backgroundColor: 'white',
          padding: '20px',
          boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <h1 style={{ fontSize: '24px', color: '#333' }}>{t('settings')}</h1>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <span style={{ marginRight: '20px' }}>{t('welcome')}</span>
            <button style={buttonStyles.secondary} onClick={toggleLanguage}>
              {language === 'zh' ? 'EN' : '中文'}
            </button>
            <button style={buttonStyles.primary}>
              {t('logout')}
            </button>
          </div>
        </div>

        {/* 主要内容区域 */}
        <div style={{ flex: 1, padding: '20px', overflowY: 'auto' }}>
          {notification && (
            <Notification
              type={notification.type}
              message={notification.message}
              onClose={() => setNotification(null)}
            />
          )}
          <div style={{ ...cardStyle, padding: '30px' }}>
            <h2 style={headingStyles.h2}>{t('systemSettings')}</h2>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '20px', maxWidth: '600px' }}>
              {/* 高能耗阈值 */}
              <div>
                <label style={{ display: 'block', marginBottom: '8px', color: '#666', fontSize: '16px' }}>
                  {t('highEnergyThreshold')}
                </label>
                <input
                  type="number"
                  name="highEnergyThreshold"
                  value={formData.highEnergyThreshold}
                  onChange={handleInputChange}
                  step="0.1"
                  min="0"
                  style={inputStyle}
                />
                <p style={{ marginTop: '5px', fontSize: '12px', color: '#999' }}>
                  {t('energyConsumptionAbove')}
                </p>
              </div>
              
              {/* 高成本阈值 */}
              <div>
                <label style={{ display: 'block', marginBottom: '8px', color: '#666', fontSize: '16px' }}>
                  {t('highCostThreshold')}
                </label>
                <input
                  type="number"
                  name="highCostThreshold"
                  value={formData.highCostThreshold}
                  onChange={handleInputChange}
                  step="0.01"
                  min="0"
                  style={inputStyle}
                />
                <p style={{ marginTop: '5px', fontSize: '12px', color: '#999' }}>
                  {t('energyCostAbove')}
                </p>
              </div>
              
              {/* 默认导出文件名 */}
              <div>
                <label style={{ display: 'block', marginBottom: '8px', color: '#666', fontSize: '16px' }}>
                  {t('defaultExportFilename')}
                </label>
                <input
                  type="text"
                  name="defaultExportFilename"
                  value={formData.defaultExportFilename}
                  onChange={handleInputChange}
                  style={inputStyle}
                  placeholder="energy_data"
                />
                <p style={{ marginTop: '5px', fontSize: '12px', color: '#999' }}>
                  {t('defaultPrefixForExported')}
                </p>
              </div>
              
              {/* 按钮区域 */}
              <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
                <button
                  onClick={handleSave}
                  style={{ ...buttonStyles.primary, flex: 1 }}
                >
                  {t('saveSettings')}
                </button>
                <button
                  onClick={handleReset}
                  style={{ ...buttonStyles.secondary, flex: 1 }}
                >
                  {t('resetToDefault')}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// 样式定义
const navItemStyle = {
  padding: '12px',
  borderRadius: '4px',
  marginBottom: '8px',
  cursor: 'pointer',
  transition: 'background-color 0.3s ease'
}



export default Settings