import React, { createContext, useState, useContext, useEffect } from 'react'

// 创建数据上下文
const DataContext = createContext()

// 数据上下文提供者组件
export const DataProvider = ({ children }) => {
  // 从 localStorage 读取数据，如果没有则使用初始数据
  const getInitialData = () => {
    const storedData = localStorage.getItem('energyData')
    if (storedData) {
      return JSON.parse(storedData)
    }
    // 初始数据
    return [
      {
        id: 1,
        timestamp: new Date().toISOString(),
        area: 'Building A',
        device_name: 'Air Conditioner',
        energy_kwh: 12.5,
        cost: 8.75,
        remark: 'Normal usage'
      },
      {
        id: 2,
        timestamp: new Date(Date.now() - 3600000).toISOString(),
        area: 'Building B',
        device_name: 'Lighting',
        energy_kwh: 5.2,
        cost: 3.64,
        remark: 'Evening usage'
      },
      {
        id: 3,
        timestamp: new Date(Date.now() - 7200000).toISOString(),
        area: 'Building A',
        device_name: 'Heater',
        energy_kwh: 8.7,
        cost: 6.09,
        remark: 'Morning usage'
      }
    ]
  }

  // 初始数据
  const [energyData, setEnergyData] = useState(getInitialData())
  
  // 筛选条件
  const [filters, setFilters] = useState({
    startDate: '',
    endDate: '',
    area: '',
    device_name: ''
  })
  
  // 从 localStorage 获取初始设置
  const getInitialSettings = () => {
    const storedSettings = localStorage.getItem('settings')
    if (storedSettings) {
      try {
        return JSON.parse(storedSettings)
      } catch (error) {
        console.error('Error parsing stored settings:', error)
      }
    }
    // 默认设置
    return {
      highEnergyThreshold: 15,
      highCostThreshold: 10,
      defaultExportFilename: 'energy_data'
    }
  }
  
  // 设置
  const [settings, setSettings] = useState(getInitialSettings())

  // 当数据变化时，同步更新 localStorage
  useEffect(() => {
    localStorage.setItem('energyData', JSON.stringify(energyData))
  }, [energyData])
  
  // 当设置变化时，同步更新 localStorage
  useEffect(() => {
    localStorage.setItem('settings', JSON.stringify(settings))
  }, [settings])

  // 添加新数据
  const addEnergyData = (newData) => {
    const id = energyData.length > 0 ? Math.max(...energyData.map(item => item.id)) + 1 : 1
    setEnergyData([...energyData, { id, ...newData }])
  }

  // 删除数据
  const deleteEnergyData = (id) => {
    setEnergyData(energyData.filter(item => item.id !== id))
  }

  // 更新筛选条件
  const updateFilters = (newFilters) => {
    setFilters(prev => ({ ...prev, ...newFilters }))
  }

  // 重置筛选条件
  const resetFilters = () => {
    setFilters({
      startDate: '',
      endDate: '',
      area: '',
      device_name: ''
    })
  }

  // 过滤数据
  const getFilteredData = () => {
    return energyData.filter(item => {
      // 确保 item 存在且具有必要的字段
      if (!item || typeof item !== 'object') return false
      if (typeof item.timestamp !== 'string') return false
      if (typeof item.area !== 'string') return false
      if (typeof item.device_name !== 'string') return false
      if (typeof item.energy_kwh !== 'number') return false
      if (typeof item.cost !== 'number') return false
      
      // 时间范围筛选
      if (filters.startDate) {
        try {
          const itemDate = new Date(item.timestamp)
          const startDate = new Date(filters.startDate)
          if (isNaN(itemDate.getTime()) || isNaN(startDate.getTime())) return false
          if (itemDate < startDate) return false
        } catch (error) {
          return false
        }
      }
      if (filters.endDate) {
        try {
          const itemDate = new Date(item.timestamp)
          const endDate = new Date(filters.endDate)
          // 设置结束日期为当天的23:59:59
          endDate.setHours(23, 59, 59, 999)
          if (isNaN(itemDate.getTime()) || isNaN(endDate.getTime())) return false
          if (itemDate > endDate) return false
        } catch (error) {
          return false
        }
      }
      
      // 区域筛选
      if (filters.area && item.area !== filters.area) return false
      
      // 设备筛选
      if (filters.device_name && item.device_name !== filters.device_name) return false
      
      return true
    })
  }

  // 判断数据是否异常
  const isAnomaly = (item) => {
    if (!item || typeof item.energy_kwh !== 'number' || typeof item.cost !== 'number') {
      return false
    }
    return item.energy_kwh > settings.highEnergyThreshold || item.cost > settings.highCostThreshold
  }

  // 获取异常数据
  const getAnomalies = () => {
    const filteredData = getFilteredData()
    return filteredData.filter(isAnomaly)
  }

  // 计算统计数据（基于筛选后的数据）
  const getStatistics = () => {
    const filteredData = getFilteredData()
    const totalEnergy = filteredData.reduce((sum, item) => sum + item.energy_kwh, 0)
    const totalCost = filteredData.reduce((sum, item) => sum + item.cost, 0)
    const anomalyCount = getAnomalies().length
    const deviceCount = new Set(filteredData.map(item => item.device_name)).size

    return {
      totalEnergy,
      totalCost,
      anomalyCount,
      deviceCount
    }
  }

  // 获取所有唯一的区域
  const getAreas = () => {
    return [...new Set(energyData.filter(item => item && typeof item.area === 'string').map(item => item.area))]
  }

  // 获取所有唯一的设备名称
  const getDevices = () => {
    return [...new Set(energyData.filter(item => item && typeof item.device_name === 'string').map(item => item.device_name))]
  }

  // 导入 CSV 数据
  const importCSV = (csvContent) => {
    // 处理 UTF-8 BOM
    const cleanContent = csvContent.replace(/^\ufeff/, '')
    const lines = cleanContent.split('\n').filter(line => line.trim() !== '')
    
    if (lines.length < 2) {
      throw new Error('CSV file must contain at least headers and one data row')
    }

    const headers = lines[0].split(',').map(header => header.trim())
    const requiredHeaders = ['timestamp', 'area', 'device_name', 'energy_kwh', 'cost']
    
    // 检查必需的列是否存在
    const missingHeaders = requiredHeaders.filter(header => !headers.includes(header))
    if (missingHeaders.length > 0) {
      throw new Error(`Missing required columns: ${missingHeaders.join(', ')}`)
    }

    const newData = []
    const errors = []
    let maxId = energyData.length > 0 ? Math.max(...energyData.map(item => item.id)) : 0

    for (let i = 1; i < lines.length; i++) {
      const line = lines[i]
      const fields = line.split(',').map(field => field.trim())
      const rowData = {}

      headers.forEach((header, index) => {
        rowData[header] = fields[index]
      })

      // 验证数值字段
      const energy_kwh = parseFloat(rowData.energy_kwh)
      const cost = parseFloat(rowData.cost)

      if (isNaN(energy_kwh) || isNaN(cost)) {
        const errorReasons = []
        if (isNaN(energy_kwh)) errorReasons.push('Invalid energy')
        if (isNaN(cost)) errorReasons.push('Invalid cost')
        errors.push({ line: i + 1, reasons: errorReasons })
        continue // 跳过错误行
      }

      maxId++
      newData.push({
        id: maxId,
        timestamp: rowData.timestamp,
        area: rowData.area,
        device_name: rowData.device_name,
        energy_kwh: energy_kwh,
        cost: cost,
        remark: rowData.remark || ''
      })
    }

    if (newData.length > 0) {
      setEnergyData([...energyData, ...newData])
    }

    // 返回导入结果
    return {
      successCount: newData.length,
      errorCount: errors.length,
      errors: errors
    }
  }

  // 导出筛选后的数据为 CSV
  const exportCSV = () => {
    const filteredData = getFilteredData()
    
    // CSV 表头
    const headers = ['timestamp', 'area', 'device_name', 'energy_kwh', 'cost', 'remark']
    
    // 转换数据为 CSV 行
    const rows = filteredData.map(item => {
      return [
        item.timestamp,
        item.area,
        item.device_name,
        item.energy_kwh,
        item.cost,
        item.remark || ''
      ].map(field => {
        // 处理包含逗号或引号的字段
        if (typeof field === 'string' && (field.includes(',') || field.includes('"'))) {
          return '"' + field.replace(/"/g, '""') + '"'
        }
        return field
      }).join(',')
    })
    
    // 组合表头和数据行
    const csvContent = [
      headers.join(','),
      ...rows
    ].join('\n')
    
    // 创建 Blob 对象
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    
    // 创建下载链接
    const link = document.createElement('a')
    const url = URL.createObjectURL(blob)
    
    // 设置下载属性
    link.setAttribute('href', url)
    const filename = settings.defaultExportFilename || 'energy_data'
    link.setAttribute('download', `${filename}_${new Date().toISOString().slice(0, 19).replace(/[:T]/g, '-')}.csv`)
    link.style.visibility = 'hidden'
    
    // 添加到 DOM 并触发点击
    document.body.appendChild(link)
    link.click()
    
    // 清理
    document.body.removeChild(link)
  }
  
  // 更新设置
  const updateSettings = (newSettings) => {
    setSettings(prev => ({ ...prev, ...newSettings }))
  }
  
  // 重置设置为默认值
  const resetSettings = () => {
    setSettings({
      highEnergyThreshold: 15,
      highCostThreshold: 10,
      defaultExportFilename: 'energy_data'
    })
  }

  // 生成演示数据
  const generateDemoData = () => {
    const demoData = []
    const areas = ['Building A', 'Building B', 'Building C', 'Building D', 'Building E']
    const devices = ['Air Conditioner', 'Lighting', 'Heater', 'Computer', 'Printer', 'Refrigerator', 'Water Heater', 'TV']
    const now = new Date()
    
    // 生成过去30天的数据
    for (let i = 0; i < 30; i++) {
      const date = new Date(now.getTime() - i * 24 * 60 * 60 * 1000)
      
      // 每天生成多个记录
      for (let j = 0; j < 5; j++) {
        const timestamp = new Date(date.getTime() + j * 4 * 60 * 60 * 1000).toISOString()
        const area = areas[Math.floor(Math.random() * areas.length)]
        const device = devices[Math.floor(Math.random() * devices.length)]
        const energy_kwh = parseFloat((Math.random() * 20 + 2).toFixed(2))
        const cost = parseFloat((energy_kwh * 0.7).toFixed(2))
        
        demoData.push({
          id: 0, // 会在加载时重新分配
          timestamp,
          area,
          device_name: device,
          energy_kwh,
          cost,
          remark: `Demo data for ${area} - ${device}`
        })
      }
    }
    
    return demoData
  }

  // 加载演示数据
  const loadDemoData = (mode = 'append') => {
    const demoData = generateDemoData()
    
    if (mode === 'replace') {
      // 覆盖现有数据
      const maxId = demoData.length > 0 ? Math.max(...demoData.map((_, index) => index + 1)) : 0
      const newData = demoData.map((item, index) => ({
        ...item,
        id: index + 1
      }))
      setEnergyData(newData)
      return { success: true, count: newData.length, mode: 'replace' }
    } else {
      // 追加数据
      const maxId = energyData.length > 0 ? Math.max(...energyData.map(item => item.id)) : 0
      const newData = demoData.map((item, index) => ({
        ...item,
        id: maxId + index + 1
      }))
      setEnergyData([...energyData, ...newData])
      return { success: true, count: newData.length, mode: 'append' }
    }
  }

  // 清空演示数据
  const clearDemoData = () => {
    setEnergyData([])
    return { success: true, message: 'Demo data cleared' }
  }

  return (
    <DataContext.Provider value={{
      energyData,
      addEnergyData,
      deleteEnergyData,
      importCSV,
      exportCSV,
      filters,
      updateFilters,
      resetFilters,
      getFilteredData,
      getStatistics,
      getAnomalies,
      isAnomaly,
      getAreas,
      getDevices,
      settings,
      updateSettings,
      resetSettings,
      loadDemoData,
      clearDemoData
    }}>
      {children}
    </DataContext.Provider>
  )
}

// 自定义钩子，方便组件使用数据上下文
export const useData = () => {
  const context = useContext(DataContext)
  if (!context) {
    throw new Error('useData must be used within a DataProvider')
  }
  return context
}
