import React from 'react'
import { useData } from '../contexts/DataContext.jsx'
import { useLanguage } from '../contexts/LanguageContext.jsx'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import EmptyState from './EmptyState.jsx'
import { buttonStyles, cardStyle, inputStyle, headingStyles, tableStyle, tableHeaderStyle, tableCellStyle } from '../styles/GlobalStyles.js'

const Dashboard = () => {
  const { 
    energyData, 
    getStatistics, 
    filters, 
    updateFilters, 
    resetFilters, 
    getFilteredData, 
    getAreas, 
    getDevices,
    exportCSV,
    getAnomalies
  } = useData()
  
  const { language, toggleLanguage, t } = useLanguage()
  
  const { totalEnergy, totalCost, anomalyCount, deviceCount } = getStatistics()
  const filteredData = getFilteredData()
  const anomalies = getAnomalies()
  const recentAnomalies = [...anomalies].sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp)).slice(0, 5)
  const areas = getAreas()
  const devices = getDevices()

  // 获取最近的5条数据（基于筛选后的数据）
  const recentData = [...filteredData].sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp)).slice(0, 5)

  // 处理图表数据（基于筛选后的数据）
  const chartData = [...filteredData]
    .sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp))
    .map(item => ({
      time: new Date(item.timestamp).toLocaleString(),
      energy: item.energy_kwh,
      cost: item.cost
    }))

  // 处理筛选条件变化
  const handleFilterChange = (e) => {
    const { name, value } = e.target
    updateFilters({ [name]: value })
  }

  // 处理重置筛选
  const handleResetFilters = () => {
    resetFilters()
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
            <li style={{ ...navItemStyle, backgroundColor: 'rgba(255, 255, 255, 0.1)' }}>
              <span style={{ marginRight: '10px' }}>📊</span>
              <a href="/dashboard" style={{ color: 'white', textDecoration: 'none' }}>{t('dashboard')}</a>
            </li>
            <li style={navItemStyle}>
              <span style={{ marginRight: '10px' }}>📋</span>
              <a href="/data-management" style={{ color: 'white', textDecoration: 'none' }}>{t('dataManagement')}</a>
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
          <h1 style={{ fontSize: '24px', color: '#333' }}>{t('dashboard')}</h1>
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
            <h2 style={headingStyles.h2}>Filter Data</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', color: '#666' }}>Start Date</label>
                <input
                  type="date"
                  name="startDate"
                  value={filters.startDate}
                  onChange={handleFilterChange}
                  style={inputStyle}
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', color: '#666' }}>End Date</label>
                <input
                  type="date"
                  name="endDate"
                  value={filters.endDate}
                  onChange={handleFilterChange}
                  style={inputStyle}
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', color: '#666' }}>Area</label>
                <select
                  name="area"
                  value={filters.area}
                  onChange={handleFilterChange}
                  style={inputStyle}
                >
                  <option value="">All Areas</option>
                  {areas.map(area => (
                    <option key={area} value={area}>{area}</option>
                  ))}
                </select>
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', color: '#666' }}>Device</label>
                <select
                  name="device_name"
                  value={filters.device_name}
                  onChange={handleFilterChange}
                  style={inputStyle}
                >
                  <option value="">All Devices</option>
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
                  Reset Filters
                </button>
                <button
                  onClick={exportCSV}
                  style={buttonStyles.secondary}
                >
                  Export CSV
                </button>
              </div>
            </div>
          </div>

          {/* 统计卡片区域 */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '30px' }}>
            {/* 总能耗卡片 */}
            <div style={cardStyle}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h3 style={headingStyles.h3}>Total Energy</h3>
                  <p style={{ fontSize: '24px', fontWeight: 'bold' }}>{totalEnergy.toFixed(2)} kWh</p>
                </div>
                <div style={{ fontSize: '32px' }}>⚡</div>
              </div>
              <div style={{ marginTop: '10px', fontSize: '14px', color: '#4CAF50' }}>
                ↗ 5.2% from last month
              </div>
            </div>

            {/* 总费用卡片 */}
            <div style={cardStyle}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h3 style={headingStyles.h3}>Total Cost</h3>
                  <p style={{ fontSize: '24px', fontWeight: 'bold' }}>${totalCost.toFixed(2)}</p>
                </div>
                <div style={{ fontSize: '32px' }}>💰</div>
              </div>
              <div style={{ marginTop: '10px', fontSize: '14px', color: '#FF9800' }}>
                ↗ 2.1% from last month
              </div>
            </div>

            {/* 异常数卡片 */}
            <div style={cardStyle}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h3 style={headingStyles.h3}>Anomalies</h3>
                  <p style={{ fontSize: '24px', fontWeight: 'bold' }}>{anomalyCount}</p>
                </div>
                <div style={{ fontSize: '32px' }}>⚠️</div>
              </div>
              <div style={{ marginTop: '10px', fontSize: '14px', color: '#F44336' }}>
                ↗ 12.3% from last month
              </div>
            </div>

            {/* 设备数卡片 */}
            <div style={cardStyle}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h3 style={headingStyles.h3}>Devices</h3>
                  <p style={{ fontSize: '24px', fontWeight: 'bold' }}>{deviceCount}</p>
                </div>
                <div style={{ fontSize: '32px' }}>🔧</div>
              </div>
              <div style={{ marginTop: '10px', fontSize: '14px', color: '#4CAF50' }}>
                ↗ 3.5% from last month
              </div>
            </div>
          </div>

          {/* 能耗趋势图区域 */}
          <div style={{ ...cardStyle, marginBottom: '30px' }}>
            <h2 style={headingStyles.h2}>Energy Consumption Trend</h2>
            <div style={{ height: '300px' }}>
              {chartData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="time" />
                    <YAxis yAxisId="left" />
                    <YAxis yAxisId="right" orientation="right" />
                    <Tooltip />
                    <Legend />
                    <Line yAxisId="left" type="monotone" dataKey="energy" name="Energy (kWh)" stroke="#1e3c72" activeDot={{ r: 8 }} />
                    <Line yAxisId="right" type="monotone" dataKey="cost" name="Cost ($)" stroke="#FF9800" />
                  </LineChart>
                </ResponsiveContainer>
              ) : (
                <EmptyState message="暂无数据" icon="📈" />
              )}
            </div>
          </div>

          {/* Anomalies / Alerts 模块 */}
          <div style={{ ...cardStyle, marginBottom: '30px' }}>
            <h2 style={headingStyles.h2}>Anomalies / Alerts</h2>
            <div style={{ marginBottom: '20px' }}>
              <span style={{ fontSize: '24px', fontWeight: 'bold', color: '#F44336' }}>{anomalyCount}</span>
              <span style={{ marginLeft: '10px', color: '#666' }}>total anomalies detected</span>
            </div>
            <div style={{ overflowX: 'auto' }}>
              <table style={tableStyle}>
                <thead>
                  <tr style={{ borderBottom: '2px solid #f0f0f0' }}>
                    <th style={tableHeaderStyle}>Timestamp</th>
                    <th style={tableHeaderStyle}>Area</th>
                    <th style={tableHeaderStyle}>Device</th>
                    <th style={tableHeaderStyle}>Energy (kWh)</th>
                    <th style={tableHeaderStyle}>Cost ($)</th>
                    <th style={tableHeaderStyle}>Anomaly Type</th>
                  </tr>
                </thead>
                <tbody>
                  {recentAnomalies.length > 0 ? (
                    recentAnomalies.map(item => (
                      <tr key={item.id} style={{ borderBottom: '1px solid #f0f0f0', backgroundColor: '#FFF8F8' }}>
                        <td style={{ ...tableCellStyle, fontSize: '12px' }}>{new Date(item.timestamp).toLocaleString()}</td>
                        <td style={tableCellStyle}>{item.area}</td>
                        <td style={tableCellStyle}>{item.device_name}</td>
                        <td style={{ ...tableCellStyle, color: item.energy_kwh > 15 ? '#F44336' : '#333' }}>{item.energy_kwh.toFixed(2)}</td>
                        <td style={{ ...tableCellStyle, color: item.cost > 10 ? '#F44336' : '#333' }}>${item.cost.toFixed(2)}</td>
                        <td style={tableCellStyle}>
                          {item.energy_kwh > 15 && item.cost > 10 ? (
                            <span style={{ color: '#F44336', fontWeight: 'bold' }}>High Energy & Cost</span>
                          ) : item.energy_kwh > 15 ? (
                            <span style={{ color: '#F44336', fontWeight: 'bold' }}>High Energy</span>
                          ) : (
                            <span style={{ color: '#F44336', fontWeight: 'bold' }}>High Cost</span>
                          )}
                        </td>
                      </tr>
                    ))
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

          {/* 最近数据表格 */}
          <div style={cardStyle}>
            <h2 style={headingStyles.h2}>Recent Data</h2>
            <div style={{ overflowX: 'auto' }}>
              <table style={tableStyle}>
                <thead>
                  <tr style={{ borderBottom: '2px solid #f0f0f0' }}>
                    <th style={tableHeaderStyle}>Device</th>
                    <th style={tableHeaderStyle}>Energy (kWh)</th>
                    <th style={tableHeaderStyle}>Cost ($)</th>
                    <th style={tableHeaderStyle}>Status</th>
                    <th style={tableHeaderStyle}>Timestamp</th>
                  </tr>
                </thead>
                <tbody>
                  {recentData.length > 0 ? (
                    recentData.map((item) => {
                      const isAnomaly = item.energy_kwh > 15 || item.cost > 10;
                      return (
                        <tr key={item.id} style={{ 
                          borderBottom: '1px solid #f0f0f0',
                          backgroundColor: isAnomaly ? '#FFF8F8' : 'transparent'
                        }}>
                          <td style={tableCellStyle}>{item.device_name}</td>
                          <td style={{ ...tableCellStyle, color: item.energy_kwh > 15 ? '#F44336' : '#333' }}>{item.energy_kwh.toFixed(2)}</td>
                          <td style={{ ...tableCellStyle, color: item.cost > 10 ? '#F44336' : '#333' }}>${item.cost.toFixed(2)}</td>
                          <td style={tableCellStyle}>
                            <span style={{
                              padding: '4px 8px',
                              borderRadius: '12px',
                              fontSize: '12px',
                              backgroundColor: isAnomaly ? '#FFEBEE' : '#E8F5E9',
                              color: isAnomaly ? '#C62828' : '#2E7D32'
                            }}>
                              {isAnomaly ? 'Anomaly' : 'Normal'}
                            </span>
                          </td>
                          <td style={{ ...tableCellStyle, fontSize: '12px' }}>
                            {new Date(item.timestamp).toLocaleString()}
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td colSpan="5" style={{ padding: '40px', textAlign: 'center', color: '#666' }}>
                        <EmptyState message="暂无数据" icon="📋" />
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



export default Dashboard