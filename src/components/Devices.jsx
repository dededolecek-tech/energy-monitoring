import React from 'react'
import { useData } from '../contexts/DataContext.jsx'
import { useLanguage } from '../contexts/LanguageContext.jsx'
import EmptyState from './EmptyState.jsx'
import { buttonStyles, cardStyle, inputStyle, headingStyles, tableStyle, tableHeaderStyle, tableCellStyle } from '../styles/GlobalStyles.js'

const Devices = () => {
  const { 
    filters, 
    updateFilters, 
    resetFilters, 
    getFilteredData, 
    getAreas, 
    getDevices,
    isAnomaly
  } = useData()
  
  const { language, toggleLanguage, t } = useLanguage()
  
  const filteredData = getFilteredData()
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
  
  // 设备汇总逻辑
  const getDeviceSummary = () => {
    const deviceMap = new Map()
    
    filteredData.forEach(item => {
      if (item.device_name) {
        if (!deviceMap.has(item.device_name)) {
          deviceMap.set(item.device_name, {
            deviceName: item.device_name,
            totalEnergy: 0,
            totalCost: 0,
            recordCount: 0,
            anomalyCount: 0
          })
        }
        
        const device = deviceMap.get(item.device_name)
        device.totalEnergy += item.energy_kwh
        device.totalCost += item.cost
        device.recordCount += 1
        if (isAnomaly(item)) {
          device.anomalyCount += 1
        }
      }
    })
    
    return Array.from(deviceMap.values())
  }
  
  // 计算 Top Devices
  const getTopDevices = () => {
    return getDeviceSummary()
      .sort((a, b) => b.totalEnergy - a.totalEnergy)
      .slice(0, 5)
  }
  
  const deviceSummary = getDeviceSummary()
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
            <li style={navItemStyle}>
              <span style={{ marginRight: '10px' }}>📈</span>
              <a href="/reports" style={{ color: 'white', textDecoration: 'none' }}>{t('reports')}</a>
            </li>
            <li style={{ ...navItemStyle, backgroundColor: 'rgba(255, 255, 255, 0.1)' }}>
              <span style={{ marginRight: '10px' }}>🔧</span>
              <a href="/devices" style={{ color: 'white', textDecoration: 'none' }}>{t('devices')}</a>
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
          <h1 style={{ fontSize: '24px', color: '#333' }}>{t('devices')}</h1>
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

          {/* 设备汇总表格 */}
          <div style={{ ...cardStyle, marginBottom: '30px' }}>
            <h2 style={headingStyles.h2}>{t('deviceSummary')}</h2>
            <div style={{ overflowX: 'auto' }}>
              <table style={tableStyle}>
                <thead>
                  <tr style={{ borderBottom: '2px solid #f0f0f0' }}>
                    <th style={tableHeaderStyle}>{t('deviceName')}</th>
                    <th style={tableHeaderStyle}>{t('totalEnergy')}</th>
                    <th style={tableHeaderStyle}>{t('totalCost')}</th>
                    <th style={tableHeaderStyle}>{t('recordCount')}</th>
                    <th style={tableHeaderStyle}>{t('anomalyCount')}</th>
                    <th style={tableHeaderStyle}>{t('status')}</th>
                  </tr>
                </thead>
                <tbody>
                  {deviceSummary.length > 0 ? (
                    deviceSummary.map((device, index) => {
                      const status = device.anomalyCount > 0 ? 'Warning' : 'Normal'
                      return (
                        <tr key={index} style={{ borderBottom: '1px solid #f0f0f0' }}>
                          <td style={tableCellStyle}>{device.deviceName}</td>
                          <td style={tableCellStyle}>{device.totalEnergy.toFixed(2)} kWh</td>
                          <td style={tableCellStyle}>${device.totalCost.toFixed(2)}</td>
                          <td style={tableCellStyle}>{device.recordCount}</td>
                          <td style={{ ...tableCellStyle, color: device.anomalyCount > 0 ? '#F44336' : '#333' }}>{device.anomalyCount}</td>
                          <td style={tableCellStyle}>
                            <span style={{
                              padding: '4px 8px',
                              borderRadius: '4px',
                              backgroundColor: status === 'Normal' ? '#4CAF50' : '#FF9800',
                              color: 'white',
                              fontSize: '12px'
                            }}>
                              {status}
                            </span>
                          </td>
                        </tr>
                      )
                    })
                  ) : (
                    <tr>
                      <td colSpan="6" style={{ padding: '40px', textAlign: 'center', color: '#666' }}>
                        <EmptyState message="暂无数据" icon="🔧" />
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Top Devices 区域 */}
          <div style={cardStyle}>
            <h2 style={headingStyles.h2}>{t('topDevices')}</h2>
            <div style={{ overflowX: 'auto' }}>
              <table style={tableStyle}>
                <thead>
                  <tr style={{ borderBottom: '2px solid #f0f0f0' }}>
                    <th style={tableHeaderStyle}>Rank</th>
                    <th style={tableHeaderStyle}>{t('deviceName')}</th>
                    <th style={tableHeaderStyle}>{t('totalEnergy')}</th>
                    <th style={tableHeaderStyle}>{t('totalCost')}</th>
                  </tr>
                </thead>
                <tbody>
                  {topDevices.length > 0 ? (
                    topDevices.map((device, index) => (
                      <tr key={index} style={{ borderBottom: '1px solid #f0f0f0' }}>
                        <td style={{ ...tableCellStyle, fontWeight: 'bold' }}>{index + 1}</td>
                        <td style={tableCellStyle}>{device.deviceName}</td>
                        <td style={tableCellStyle}>{device.totalEnergy.toFixed(2)} kWh</td>
                        <td style={tableCellStyle}>${device.totalCost.toFixed(2)}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="4" style={{ padding: '40px', textAlign: 'center', color: '#666' }}>
                        <EmptyState message="暂无数据" icon="🏆" />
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
  padding: '12px 20px',
  margin: '5px 10px',
  borderRadius: '4px',
  transition: 'background-color 0.3s'
}



export default Devices