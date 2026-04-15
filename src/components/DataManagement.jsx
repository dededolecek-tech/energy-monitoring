import React, { useState } from 'react'
import { useData } from '../contexts/DataContext.jsx'
import { useLanguage } from '../contexts/LanguageContext.jsx'
import Notification from './Notification.jsx'
import EmptyState from './EmptyState.jsx'
import { buttonStyles, cardStyle, inputStyle, headingStyles, tableStyle, tableHeaderStyle, tableCellStyle } from '../styles/GlobalStyles.js'

const DataManagement = () => {
  const { 
    energyData, 
    addEnergyData, 
    deleteEnergyData, 
    filters, 
    updateFilters, 
    resetFilters, 
    getFilteredData, 
    getAreas, 
    getDevices,
    importCSV,
    exportCSV,
    isAnomaly,
    loadDemoData,
    clearDemoData
  } = useData()
  
  const { language, toggleLanguage, t } = useLanguage()
  
  const filteredData = getFilteredData()
  const areas = getAreas()
  const devices = getDevices()
  
  // 表单状态
  const [formData, setFormData] = useState({
    timestamp: new Date().toISOString().slice(0, 16),
    area: '',
    device_name: '',
    energy_kwh: '',
    cost: '',
    remark: ''
  })

  // 通知状态
  const [notification, setNotification] = useState(null)

  // 处理筛选条件变化
  const handleFilterChange = (e) => {
    const { name, value } = e.target
    updateFilters({ [name]: value })
  }

  // 处理重置筛选
  const handleResetFilters = () => {
    resetFilters()
  }

  // 处理表单输入变化
  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  // 处理表单提交
  const handleSubmit = (e) => {
    e.preventDefault()
    
    // 验证表单
    if (!formData.area || !formData.device_name || !formData.energy_kwh || !formData.cost) {
      setNotification({ type: 'error', message: t('pleaseFillAll') })
      return
    }

    // 验证数值字段
    const energy_kwh = parseFloat(formData.energy_kwh)
    const cost = parseFloat(formData.cost)
    
    if (isNaN(energy_kwh) || isNaN(cost)) {
      setNotification({ type: 'error', message: t('mustBeNumber') })
      return
    }

    // 添加新数据
    addEnergyData({
      timestamp: formData.timestamp,
      area: formData.area,
      device_name: formData.device_name,
      energy_kwh: energy_kwh,
      cost: cost,
      remark: formData.remark
    })

    // 显示成功通知
    setNotification({ type: 'success', message: '保存成功' })

    // 重置表单
    setFormData({
      timestamp: new Date().toISOString().slice(0, 16),
      area: '',
      device_name: '',
      energy_kwh: '',
      cost: '',
      remark: ''
    })
  }

  // 处理 CSV 导入
  const handleCSVImport = (e) => {
    const file = e.target.files[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (event) => {
      try {
        const csvContent = event.target.result
        const result = importCSV(csvContent)
        
        // 生成提示信息
        if (result.successCount > 0 && result.errorCount === 0) {
          setNotification({ type: 'success', message: `导入成功: ${result.successCount} 条记录` })
        } else if (result.successCount > 0 && result.errorCount > 0) {
          setNotification({ type: 'warning', message: `部分导入成功: ${result.successCount} 条记录，跳过 ${result.errorCount} 条错误数据` })
        } else {
          setNotification({ type: 'error', message: '导入失败: 没有有效数据' })
        }
        
        e.target.value = '' // 重置文件输入
      } catch (error) {
        console.error('CSV import error:', error)
        setNotification({ type: 'error', message: `导入失败: ${error.message}` })
      }
    }

    reader.onerror = () => {
      setNotification({ type: 'error', message: '读取CSV文件失败' })
    }

    reader.readAsText(file)
  }

  // 处理加载演示数据
  const handleLoadDemoData = () => {
    if (window.confirm('Are you sure you want to load demo data? This will replace all existing data.')) {
      const result = loadDemoData('replace')
      alert(`Loaded ${result.count} demo records`)
    }
  }

  // 处理清空演示数据
  const handleClearDemoData = () => {
    if (window.confirm('Are you sure you want to clear all data? This action cannot be undone.')) {
      const result = clearDemoData()
      alert(result.message)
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
            <li style={{ ...navItemStyle, backgroundColor: 'rgba(255, 255, 255, 0.1)' }}>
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
          <h1 style={{ fontSize: '24px', color: '#333' }}>{t('dataManagement')}</h1>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <span style={{ marginRight: '20px' }}>{t('welcome')}</span>
            <button style={{
              padding: '8px 16px',
              backgroundColor: '#f0f0f0',
              color: '#333',
              border: '1px solid #ddd',
              borderRadius: '4px',
              cursor: 'pointer',
              marginRight: '10px'
            }} onClick={toggleLanguage}>
              {language === 'zh' ? 'EN' : '中文'}
            </button>
            <button style={{
              padding: '8px 16px',
              backgroundColor: '#1e3c72',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}>
              {t('logout')}
            </button>
          </div>
        </div>

        {/* 主要内容区域 */}
        <div style={{ flex: 1, padding: '20px', overflowY: 'auto' }}>
          {/* 通知区域 */}
          {notification && (
            <Notification 
              type={notification.type} 
              message={notification.message} 
              onClose={() => setNotification(null)} 
            />
          )}
          {/* 表单区域 */}
          <div style={{ ...cardStyle, marginBottom: '30px' }}>
            <h2 style={headingStyles.h2}>{t('addData')}</h2>
            <form onSubmit={handleSubmit}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px', marginBottom: '20px' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '5px', color: '#666' }}>{t('timestamp')}</label>
                  <input
                    type="datetime-local"
                    name="timestamp"
                    value={formData.timestamp}
                    onChange={handleInputChange}
                    style={inputStyle}
                    required
                  />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '5px', color: '#666' }}>{t('area')}</label>
                  <input
                    type="text"
                    name="area"
                    value={formData.area}
                    onChange={handleInputChange}
                    style={inputStyle}
                    placeholder="Building A, Floor 1, etc."
                    required
                  />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '5px', color: '#666' }}>{t('deviceName')}</label>
                  <input
                    type="text"
                    name="device_name"
                    value={formData.device_name}
                    onChange={handleInputChange}
                    style={inputStyle}
                    placeholder="Air Conditioner, Lighting, etc."
                    required
                  />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '5px', color: '#666' }}>{t('energyKwh')}</label>
                  <input
                    type="number"
                    name="energy_kwh"
                    value={formData.energy_kwh}
                    onChange={handleInputChange}
                    style={inputStyle}
                    step="0.1"
                    placeholder="10.5"
                    required
                  />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '5px', color: '#666' }}>{t('cost')}</label>
                  <input
                    type="number"
                    name="cost"
                    value={formData.cost}
                    onChange={handleInputChange}
                    style={inputStyle}
                    step="0.01"
                    placeholder="7.35"
                    required
                  />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '5px', color: '#666' }}>{t('remark')}</label>
                  <input
                    type="text"
                    name="remark"
                    value={formData.remark}
                    onChange={handleInputChange}
                    style={inputStyle}
                    placeholder="Optional"
                  />
                </div>
              </div>
              <button type="submit" style={buttonStyles.primary}>
                {t('addData')}
              </button>
            </form>
          </div>

          {/* CSV 导入区域 */}
          <div style={{ ...cardStyle, marginBottom: '30px' }}>
            <h2 style={headingStyles.h2}>{t('importCSV')}</h2>
            <div style={{ marginBottom: '15px' }}>
              <p style={{ color: '#666', fontSize: '14px', marginBottom: '10px' }}>
                CSV format requirements:
              </p>
              <p style={{ color: '#666', fontSize: '12px', marginBottom: '5px' }}>
                - Fields: timestamp, area, device_name, energy_kwh, cost, remark
              </p>
              <p style={{ color: '#666', fontSize: '12px' }}>
                - Example: 2026-04-14T12:00:00,Building A,Air Conditioner,12.5,8.75,Normal usage
              </p>
            </div>
            <input
              type="file"
              accept=".csv"
              onChange={handleCSVImport}
              style={{
                marginBottom: '10px',
                padding: '10px'
              }}
            />
          </div>

          {/* Demo Mode 区域 */}
          <div style={{ ...cardStyle, marginBottom: '30px' }}>
            <h2 style={headingStyles.h2}>Demo Mode</h2>
            <div style={{ display: 'flex', gap: '15px' }}>
              <button
                onClick={handleLoadDemoData}
                style={buttonStyles.secondary}
              >
                Load Demo Data
              </button>
              <button
                onClick={handleClearDemoData}
                style={buttonStyles.danger}
              >
                Clear Demo Data
              </button>
            </div>
            <p style={{ color: '#666', fontSize: '14px', marginTop: '15px' }}>
              Load Demo Data: Generates 150 sample records for testing purposes.
            </p>
            <p style={{ color: '#666', fontSize: '14px' }}>
              Clear Demo Data: Removes all existing data from the system.
            </p>
          </div>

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
                  <option value="">All Areas</option>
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

          {/* 数据表格 */}
          <div style={cardStyle}>
            <h2 style={headingStyles.h2}>Energy Data List</h2>
            <div style={{ overflowX: 'auto' }}>
              {filteredData.length > 0 ? (
                <table style={tableStyle}>
                  <thead>
                    <tr style={{ borderBottom: '2px solid #f0f0f0' }}>
                      <th style={tableHeaderStyle}>ID</th>
                      <th style={tableHeaderStyle}>{t('timestamp')}</th>
                      <th style={tableHeaderStyle}>{t('area')}</th>
                      <th style={tableHeaderStyle}>{t('deviceName')}</th>
                      <th style={tableHeaderStyle}>{t('energyKwh')}</th>
                      <th style={tableHeaderStyle}>{t('cost')}</th>
                      <th style={tableHeaderStyle}>{t('remark')}</th>
                      <th style={tableHeaderStyle}>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredData.map(item => {
                      const anomaly = isAnomaly(item)
                      return (
                        <tr key={item.id} style={{ 
                          borderBottom: '1px solid #f0f0f0',
                          backgroundColor: anomaly ? '#FFF8F8' : 'transparent'
                        }}>
                          <td style={tableCellStyle}>{item.id}</td>
                          <td style={{ ...tableCellStyle, fontSize: '12px' }}>
                            {new Date(item.timestamp).toLocaleString()}
                          </td>
                          <td style={tableCellStyle}>{item.area}</td>
                          <td style={tableCellStyle}>{item.device_name}</td>
                          <td style={{ 
                            ...tableCellStyle,
                            color: item.energy_kwh > 15 ? '#F44336' : '#333'
                          }}>{item.energy_kwh.toFixed(2)}</td>
                          <td style={{ 
                            ...tableCellStyle,
                            color: item.cost > 10 ? '#F44336' : '#333'
                          }}>${item.cost.toFixed(2)}</td>
                          <td style={tableCellStyle}>{item.remark || '-'}</td>
                          <td style={tableCellStyle}>
                            <button 
                              style={{ ...buttonStyles.danger, ...buttonStyles.small }}
                              onClick={() => {
                                deleteEnergyData(item.id)
                                setNotification({ type: 'success', message: '删除成功' })
                              }}
                            >
                              {t('delete')}
                            </button>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              ) : (
                <EmptyState message="暂无数据" icon="📋" />
              )}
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



export default DataManagement