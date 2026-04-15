import React from 'react'
import { useData } from '../contexts/DataContext.jsx'
import { useLanguage } from '../contexts/LanguageContext.jsx'
import EmptyState from './EmptyState.jsx'
import { buttonStyles, cardStyle, inputStyle, headingStyles, tableStyle, tableHeaderStyle, tableCellStyle } from '../styles/GlobalStyles.js'
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const EnergyUsage = () => {
  const { 
    filters, 
    updateFilters, 
    resetFilters, 
    getFilteredData, 
    getAreas, 
    getDevices
  } = useData()
  
  const { language, toggleLanguage, t } = useLanguage()
  
  // 防御性检查，确保数据有效
  let filteredData = []
  let areas = []
  let devices = []
  
  try {
    const data = getFilteredData()
    filteredData = Array.isArray(data) ? data : []
    
    const areaList = getAreas()
    areas = Array.isArray(areaList) ? areaList : []
    
    const deviceList = getDevices()
    devices = Array.isArray(deviceList) ? deviceList : []
  } catch (error) {
    console.error('Error getting data:', error)
    filteredData = []
    areas = []
    devices = []
  }
  
  // 确保 filters 对象有效
  const safeFilters = typeof filters === 'object' && filters !== null ? filters : {
    startDate: '',
    endDate: '',
    area: '',
    device_name: ''
  }
  
  // 处理筛选条件变化
  const handleFilterChange = (e) => {
    const { name, value } = e.target
    try {
      updateFilters({ [name]: value })
    } catch (error) {
      console.error('Error updating filters:', error)
    }
  }
  
  // 处理重置筛选
  const handleResetFilters = () => {
    try {
      resetFilters()
    } catch (error) {
      console.error('Error resetting filters:', error)
    }
  }
  
  // 生成 Energy Trend 数据（按时间排序）
  const getEnergyTrendData = () => {
    const trendData = {}    
    filteredData.forEach(item => {
      if (!item || typeof item.timestamp !== 'string' || typeof item.energy_kwh !== 'number') {
        return
      }
      
      try {
        // 处理不同格式的时间戳
        let date
        if (item.timestamp.includes(' ')) {
          date = item.timestamp.split(' ')[0] // 只取日期部分
        } else if (item.timestamp.includes('T')) {
          date = item.timestamp.split('T')[0] // ISO 格式
        } else {
          date = item.timestamp
        }
        
        if (!trendData[date]) {
          trendData[date] = 0
        }
        trendData[date] += item.energy_kwh
      } catch (error) {
        console.error('Error processing timestamp:', error)
      }
    })
    
    // 转换为数组并按日期排序
    return Object.entries(trendData)
      .map(([date, energy]) => ({ date, energy }))
      .sort((a, b) => {
        try {
          return new Date(a.date) - new Date(b.date)
        } catch (error) {
          return 0
        }
      })
  }
  
  // 生成 Area Consumption 数据
  const getAreaConsumptionData = () => {
    const areaData = {}    
    filteredData.forEach(item => {
      if (!item || typeof item.area !== 'string' || typeof item.energy_kwh !== 'number') {
        return
      }
      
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
  }
  
  // 生成 Device Consumption 数据
  const getDeviceConsumptionData = () => {
    const deviceData = {}    
    filteredData.forEach(item => {
      if (!item || typeof item.device_name !== 'string' || typeof item.energy_kwh !== 'number') {
        return
      }
      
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
  }
  
  // 生成 Top 5 Highest Energy Devices 数据
  const getTopDevices = () => {
    return getDeviceConsumptionData().slice(0, 5)
  }
  
  // 图表颜色
  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d', '#ffc658', '#ff7300']
  
  const energyTrendData = getEnergyTrendData()
  const areaConsumptionData = getAreaConsumptionData()
  const deviceConsumptionData = getDeviceConsumptionData()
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
            <li style={{ ...navItemStyle, backgroundColor: 'rgba(255, 255, 255, 0.1)' }}>
              <span style={{ marginRight: '10px' }}>⚡</span>
              <a href="/energy-usage" style={{ color: 'white', textDecoration: 'none' }}>{t('energyUsage')}</a>
            </li>
            <li style={navItemStyle}>
              <span style={{ marginRight: '10px' }}>📈</span>
              <a href="/reports" style={{ color: 'white', textDecoration: 'none' }}>{t('reports')}</a>
            </li>
            <li style={navItemStyle}>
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
          <h1 style={{ fontSize: '24px', color: '#333' }}>{t('energyUsage')}</h1>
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
                  value={safeFilters.startDate || ''}
                  onChange={handleFilterChange}
                  style={inputStyle}
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', color: '#666' }}>{t('endDate')}</label>
                <input
                  type="date"
                  name="endDate"
                  value={safeFilters.endDate || ''}
                  onChange={handleFilterChange}
                  style={inputStyle}
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', color: '#666' }}>{t('areaFilter')}</label>
                <select
                  name="area"
                  value={safeFilters.area || ''}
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
                  value={safeFilters.device_name || ''}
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

          {/* 图表区域 */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '30px' }}>
            {/* Energy Trend 折线图 */}
            <div style={cardStyle}>
              <h2 style={headingStyles.h2}>{t('energyTrend')}</h2>
              <div style={{ height: '300px' }}>
                {energyTrendData.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={energyTrendData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date" />
                      <YAxis />
                      <Tooltip formatter={(value) => [`${value.toFixed(2)} kWh`, t('energy')]} />
                      <Legend />
                      <Line type="monotone" dataKey="energy" stroke="#1e3c72" strokeWidth={2} activeDot={{ r: 8 }} />
                    </LineChart>
                  </ResponsiveContainer>
                ) : (
                  <EmptyState message="暂无数据" icon="📈" />
                )}
              </div>
            </div>

            {/* Area Consumption 柱状图 */}
            <div style={cardStyle}>
              <h2 style={headingStyles.h2}>{t('area')} {t('energy')}</h2>
              <div style={{ height: '300px' }}>
                {areaConsumptionData.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={areaConsumptionData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="area" />
                      <YAxis />
                      <Tooltip formatter={(value) => [`${value.toFixed(2)} kWh`, t('energy')]} />
                      <Legend />
                      <Bar dataKey="energy" fill="#0088FE" />
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <EmptyState message="暂无数据" icon="📊" />
                )}
              </div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '30px' }}>
            {/* Device Consumption 饼图 */}
            <div style={cardStyle}>
              <h2 style={headingStyles.h2}>{t('deviceName')} {t('energy')}</h2>
              <div style={{ height: '300px' }}>
                {deviceConsumptionData.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={deviceConsumptionData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        outerRadius={100}
                        fill="#8884d8"
                        dataKey="energy"
                        label={({ device, percent }) => `${device} ${(percent * 100).toFixed(0)}%`}
                      >
                        {deviceConsumptionData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value) => [`${value.toFixed(2)} kWh`, t('energy')]} />
                    </PieChart>
                  </ResponsiveContainer>
                ) : (
                  <EmptyState message="暂无数据" icon="🔧" />
                )}
              </div>
            </div>

            {/* Top 5 Highest Energy Devices 列表 */}
            <div style={cardStyle}>
              <h2 style={headingStyles.h2}>Top 5 {t('topDevices')}</h2>
              <div style={{ overflowX: 'auto' }}>
                <table style={tableStyle}>
                  <thead>
                    <tr style={{ borderBottom: '2px solid #f0f0f0' }}>
                      <th style={tableHeaderStyle}>Rank</th>
                      <th style={tableHeaderStyle}>{t('deviceName')}</th>
                      <th style={tableHeaderStyle}>{t('totalEnergy')}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {topDevices.length > 0 ? (
                      topDevices.map((device, index) => (
                        <tr key={index} style={{ borderBottom: '1px solid #f0f0f0' }}>
                          <td style={{ ...tableCellStyle, fontWeight: 'bold' }}>{index + 1}</td>
                          <td style={tableCellStyle}>{device.device}</td>
                          <td style={tableCellStyle}>{device.energy.toFixed(2)} kWh</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="3" style={{ padding: '40px', textAlign: 'center', color: '#666' }}>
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



export default EnergyUsage