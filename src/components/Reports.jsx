import React from 'react'
import { useData } from '../contexts/DataContext.jsx'
import { useLanguage } from '../contexts/LanguageContext.jsx'
import EmptyState from './EmptyState.jsx'
import { buttonStyles, cardStyle, inputStyle, headingStyles, tableStyle, tableHeaderStyle, tableCellStyle } from '../styles/GlobalStyles.js'

const Reports = () => {
  const { 
    filters, 
    updateFilters, 
    resetFilters, 
    getFilteredData, 
    getStatistics, 
    getAreas, 
    getDevices,
    exportCSV
  } = useData()
  
  const { language, toggleLanguage, t } = useLanguage()
  
  const filteredData = getFilteredData()
  const statistics = getStatistics()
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
  
  // 计算 Top Area
  const getTopAreas = () => {
    const areaData = {}
    filteredData.forEach(item => {
      if (item.area) {
        if (!areaData[item.area]) {
          areaData[item.area] = 0
        }
        areaData[item.area] += item.energy_kwh
      }
    })
    return Object.entries(areaData)
      .map(([area, energy]) => ({ area, energy }))
      .sort((a, b) => b.energy - a.energy)
      .slice(0, 5)
  }
  
  // 计算 Top Device
  const getTopDevices = () => {
    const deviceData = {}
    filteredData.forEach(item => {
      if (item.device_name) {
        if (!deviceData[item.device_name]) {
          deviceData[item.device_name] = 0
        }
        deviceData[item.device_name] += item.energy_kwh
      }
    })
    return Object.entries(deviceData)
      .map(([device, energy]) => ({ device, energy }))
      .sort((a, b) => b.energy - a.energy)
      .slice(0, 5)
  }
  
  const topAreas = getTopAreas()
  const topDevices = getTopDevices()
  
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
            <li style={{ ...navItemStyle, backgroundColor: 'rgba(255, 255, 255, 0.1)' }}>
              <span style={{ marginRight: '10px' }}>📈</span>
              <a href="/reports" style={{ color: 'white', textDecoration: 'none' }}>{t('reports')}</a>
            </li>
            <li style={navItemStyle}>
              <span style={{ marginRight: '10px' }}>🔧</span>
              <a href="/devices" style={{ color: 'white', textDecoration: 'none' }}>Devices</a>
            </li>
            <li style={navItemStyle}>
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
          <h1 style={{ fontSize: '24px', color: '#333' }}>{t('reports')}</h1>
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
            <h2 style={headingStyles.h2}>{t('filter')}</h2>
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
                <label style={{ display: 'block', marginBottom: '5px', color: '#666' }}>{t('areaFilter')}</label>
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
                <label style={{ display: 'block', marginBottom: '5px', color: '#666' }}>{t('deviceFilter')}</label>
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
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: '10px' }}>
                <button
                  onClick={handleResetFilters}
                  style={buttonStyles.primary}
                >
                  {t('resetFilters')}
                </button>
                <button
                  onClick={exportCSV}
                  style={buttonStyles.secondary}
                >
                  {t('exportCSV')}
                </button>
              </div>
            </div>
          </div>

          {/* 统计卡片区域 */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '30px' }}>
            <div style={cardStyle}>
              <h3 style={headingStyles.h3}>{t('totalEnergy')}</h3>
              <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#1e3c72' }}>{statistics.totalEnergy.toFixed(2)} kWh</p>
            </div>
            <div style={cardStyle}>
              <h3 style={headingStyles.h3}>{t('totalCost')}</h3>
              <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#1e3c72' }}>${statistics.totalCost.toFixed(2)}</p>
            </div>
            <div style={cardStyle}>
              <h3 style={headingStyles.h3}>{t('totalDevices')}</h3>
              <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#1e3c72' }}>{statistics.deviceCount}</p>
            </div>
            <div style={cardStyle}>
              <h3 style={headingStyles.h3}>{t('totalAnomalies')}</h3>
              <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#F44336' }}>{statistics.anomalyCount}</p>
            </div>
          </div>

          {/* Top Area 和 Top Device 表格 */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            {/* Top Area */}
            <div style={cardStyle}>
              <h2 style={headingStyles.h2}>{t('topAreas')}</h2>
              <div style={{ overflowX: 'auto' }}>
                <table style={tableStyle}>
                  <thead>
                    <tr style={{ borderBottom: '2px solid #f0f0f0' }}>
                      <th style={tableHeaderStyle}>{t('area')}</th>
                      <th style={tableHeaderStyle}>{t('energy')} (kWh)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {topAreas.length > 0 ? (
                      topAreas.map((item, index) => (
                        <tr key={index} style={{ borderBottom: '1px solid #f0f0f0' }}>
                          <td style={tableCellStyle}>{item.area}</td>
                          <td style={tableCellStyle}>{item.energy.toFixed(2)}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="2" style={{ padding: '40px', textAlign: 'center', color: '#666' }}>
                          <EmptyState message="暂无数据" icon="📊" />
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Top Device */}
            <div style={cardStyle}>
              <h2 style={headingStyles.h2}>{t('topDevices')}</h2>
              <div style={{ overflowX: 'auto' }}>
                <table style={tableStyle}>
                  <thead>
                    <tr style={{ borderBottom: '2px solid #f0f0f0' }}>
                      <th style={tableHeaderStyle}>{t('deviceName')}</th>
                      <th style={tableHeaderStyle}>{t('energy')} (kWh)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {topDevices.length > 0 ? (
                      topDevices.map((item, index) => (
                        <tr key={index} style={{ borderBottom: '1px solid #f0f0f0' }}>
                          <td style={tableCellStyle}>{item.device}</td>
                          <td style={tableCellStyle}>{item.energy.toFixed(2)}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="2" style={{ padding: '40px', textAlign: 'center', color: '#666' }}>
                          <EmptyState message="暂无数据" icon="🔧" />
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



export default Reports