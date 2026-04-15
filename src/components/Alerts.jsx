import React from 'react'
import { useData } from '../contexts/DataContext.jsx'
import { useLanguage } from '../contexts/LanguageContext.jsx'
import EmptyState from './EmptyState.jsx'
import { buttonStyles, cardStyle, inputStyle, headingStyles, tableStyle, tableHeaderStyle, tableCellStyle } from '../styles/GlobalStyles.js'

const Alerts = () => {
  const { 
    filters, 
    updateFilters, 
    resetFilters, 
    getAnomalies, 
    getAreas, 
    getDevices, 
    settings
  } = useData()
  
  const { language, toggleLanguage, t } = useLanguage()
  
  const anomalies = getAnomalies()
  const areas = getAreas()
  const devices = getDevices()

  // 处理筛选条件变化
  const handleFilterChange = (e) => {
    const { name, value } = e.target
    updateFilters({ [name]: value })
  }

  // 处理重置筛选
  const handleResetFilters = () => {
    resetFilters()
  }

  // 获取异常类型
  const getAnomalyType = (item) => {
    if (!item || typeof item.energy_kwh !== 'number' || typeof item.cost !== 'number') {
      return t('invalidData')
    }
    const { highEnergyThreshold, highCostThreshold } = settings
    if (item.energy_kwh > highEnergyThreshold && item.cost > highCostThreshold) {
      return t('highEnergyAndCost')
    } else if (item.energy_kwh > highEnergyThreshold) {
      return t('highEnergy')
    } else {
      return t('highCost')
    }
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
            <li style={{ ...navItemStyle, backgroundColor: 'rgba(255, 255, 255, 0.1)' }}>
              <span style={{ marginRight: '10px' }}>⚠️</span>
              <a href="/alerts" style={{ color: 'white', textDecoration: 'none' }}>{t('alerts')}</a>
            </li>
            <li style={navItemStyle}>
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
          <h1 style={{ fontSize: '24px', color: '#333' }}>{t('alerts')}</h1>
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
          {/* 筛选区域 */}
          <div style={{ ...cardStyle, marginBottom: '30px' }}>
            <h2 style={headingStyles.h2}>{t('filterAlerts')}</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', color: '#666' }}>{t('startDate')}</label>
                <input
                  type="date"
                  name="startDate"
                  value={filters.startDate}
                  onChange={handleFilterChange}
                  style={inputStyle}
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', color: '#666' }}>{t('endDate')}</label>
                <input
                  type="date"
                  name="endDate"
                  value={filters.endDate}
                  onChange={handleFilterChange}
                  style={inputStyle}
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', color: '#666' }}>{t('area')}</label>
                <select
                  name="area"
                  value={filters.area}
                  onChange={handleFilterChange}
                  style={inputStyle}
                >
                  <option value="">{t('allAreas')}</option>
                  {areas.map(area => (
                    <option key={area} value={area}>{area}</option>
                  ))}
                </select>
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', color: '#666' }}>{t('deviceName')}</label>
                <select
                  name="device_name"
                  value={filters.device_name}
                  onChange={handleFilterChange}
                  style={inputStyle}
                >
                  <option value="">{t('allDevices')}</option>
                  {devices.map(device => (
                    <option key={device} value={device}>{device}</option>
                  ))}
                </select>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-end' }}>
                <button
                  onClick={handleResetFilters}
                  style={buttonStyles.primary}
                >
                  {t('resetFilters')}
                </button>
              </div>
            </div>
          </div>

          {/* 异常数据表格 */}
          <div style={cardStyle}>
            <h2 style={headingStyles.h2}>{t('anomalyRecords')}</h2>
            <div style={{ overflowX: 'auto' }}>
              <table style={tableStyle}>
                <thead>
                  <tr style={{ borderBottom: '2px solid #f0f0f0' }}>
                    <th style={tableHeaderStyle}>{t('timestamp')}</th>
                    <th style={tableHeaderStyle}>{t('area')}</th>
                    <th style={tableHeaderStyle}>{t('deviceName')}</th>
                    <th style={tableHeaderStyle}>{t('energyKwh')}</th>
                    <th style={tableHeaderStyle}>{t('cost')}</th>
                    <th style={tableHeaderStyle}>{t('anomalyType')}</th>
                  </tr>
                </thead>
                <tbody>
                  {anomalies.length > 0 ? (
                    anomalies.map(item => {
                      // 检查数据是否有效
                      const isValid = item && 
                        typeof item.timestamp === 'string' &&
                        typeof item.area === 'string' &&
                        typeof item.device_name === 'string' &&
                        typeof item.energy_kwh === 'number' &&
                        typeof item.cost === 'number';
                      
                      return (
                        <tr key={item.id} style={{ borderBottom: '1px solid #f0f0f0', backgroundColor: '#FFF8F8' }}>
                          <td style={{ ...tableCellStyle, fontSize: '12px' }}>
                            {isValid ? new Date(item.timestamp).toLocaleString() : 'Invalid'}
                          </td>
                          <td style={tableCellStyle}>{isValid ? item.area : 'Invalid'}</td>
                          <td style={tableCellStyle}>{isValid ? item.device_name : 'Invalid'}</td>
                          <td style={{ 
                            ...tableCellStyle, 
                            color: isValid && item.energy_kwh > 15 ? '#F44336' : '#333' 
                          }}>
                            {isValid ? item.energy_kwh.toFixed(2) : 'Invalid'}
                          </td>
                          <td style={{ 
                            ...tableCellStyle, 
                            color: isValid && item.cost > 10 ? '#F44336' : '#333' 
                          }}>
                            {isValid ? `$${item.cost.toFixed(2)}` : 'Invalid'}
                          </td>
                          <td style={tableCellStyle}>
                            <span style={{ color: '#F44336', fontWeight: 'bold' }}>{getAnomalyType(item)}</span>
                          </td>
                        </tr>
                      )
                    })
                  ) : (
                    <tr>
                      <td colSpan="6" style={{ padding: '40px', textAlign: 'center', color: '#666' }}>
                        <EmptyState message="暂无异常" icon="⚠️" />
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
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



export default Alerts