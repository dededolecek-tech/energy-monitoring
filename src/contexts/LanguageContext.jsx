import React, { createContext, useState, useContext, useEffect } from 'react'

// 翻译配置
const translations = {
  zh: {
    // 通用
    dashboard: '仪表盘',
    dataManagement: '数据管理',
    reports: '报表',
    alerts: '告警',
    settings: '设置',
    devices: '设备',
    logout: '退出登录',
    welcome: '欢迎，用户',
    
    // Dashboard
    energyUsage: '能源使用',
    recentData: '最近数据',
    statistics: '统计信息',
    totalEnergy: '总能耗',
    totalCost: '总成本',
    totalDevices: '设备总数',
    totalAnomalies: '异常总数',
    averageEnergy: '平均能耗',
    averageCost: '平均成本',
    energyTrend: '能耗趋势',
    costTrend: '成本趋势',
    topAreas: '能耗最高区域',
    topDevices: '能耗最高设备',
    area: '区域',
    energy: '能耗',
    
    // Data Management
    addData: '添加数据',
    importCSV: '导入CSV',
    exportCSV: '导出CSV',
    resetFilters: '重置筛选',
    search: '搜索',
    filter: '筛选',
    areaFilter: '区域',
    deviceFilter: '设备',
    startDate: '开始日期',
    endDate: '结束日期',
    timestamp: '时间戳',
    deviceName: '设备名称',
    energyKwh: '能耗(kWh)',
    cost: '成本',
    remark: '备注',
    submit: '提交',
    delete: '删除',
    confirmDelete: '确定要删除这条数据吗？',
    importedRecords: '导入了 {{count}} 条记录',
    skippedRecords: '跳过了 {{count}} 条记录',
    importErrors: '导入错误：',
    
    // Alerts
    anomalies: '异常数据',
    anomalyType: '异常类型',
    highEnergy: '高能耗',
    highCost: '高成本',
    highEnergyAndCost: '高能耗和成本',
    invalidData: '无效数据',
    filterAlerts: '筛选告警',
    allAreas: '所有区域',
    allDevices: '所有设备',
    anomalyRecords: '异常记录',
    noAnomaliesDetected: '未检测到异常',
    
    // Settings
    systemSettings: '系统设置',
    highEnergyThreshold: '高能耗阈值 (kWh)',
    highCostThreshold: '高成本阈值 ($)',
    defaultExportFilename: '默认导出文件名',
    energyConsumptionAbove: '能耗超过此值将被视为异常',
    energyCostAbove: '能源成本超过此值将被视为异常',
    defaultPrefix: '导出CSV文件的默认前缀',
    saveSettings: '保存设置',
    resetToDefault: '重置为默认',
    settingsSaved: '设置保存成功！',
    settingsReset: '设置已重置为默认值！',
    
    // 表单验证
    pleaseFillAll: '请填写所有必填字段',
    mustBeNumber: '能耗和成本必须是有效数字',
    
    // 其他
    noData: '暂无数据',
    loading: '加载中...',
    
    // 设备页面
    deviceSummary: '设备汇总',
    recordCount: '记录数',
    anomalyCount: '异常数',
    status: '状态'
  },
  en: {
    // 通用
    dashboard: 'Dashboard',
    dataManagement: 'Data Management',
    reports: 'Reports',
    alerts: 'Alerts',
    settings: 'Settings',
    devices: 'Devices',
    logout: 'Logout',
    welcome: 'Welcome, User',
    
    // Dashboard
    energyUsage: 'Energy Usage',
    recentData: 'Recent Data',
    statistics: 'Statistics',
    totalEnergy: 'Total Energy',
    totalCost: 'Total Cost',
    totalDevices: 'Total Devices',
    totalAnomalies: 'Total Anomalies',
    averageEnergy: 'Average Energy',
    averageCost: 'Average Cost',
    energyTrend: 'Energy Trend',
    costTrend: 'Cost Trend',
    topAreas: 'Top Energy Consuming Areas',
    topDevices: 'Top Energy Consuming Devices',
    area: 'Area',
    energy: 'Energy',
    
    // Data Management
    addData: 'Add Data',
    importCSV: 'Import CSV',
    exportCSV: 'Export CSV',
    resetFilters: 'Reset Filters',
    search: 'Search',
    filter: 'Filter',
    areaFilter: 'Area',
    deviceFilter: 'Device',
    startDate: 'Start Date',
    endDate: 'End Date',
    timestamp: 'Timestamp',
    deviceName: 'Device Name',
    energyKwh: 'Energy (kWh)',
    cost: 'Cost',
    remark: 'Remark',
    submit: 'Submit',
    delete: 'Delete',
    confirmDelete: 'Are you sure you want to delete this record?',
    importedRecords: 'Imported {{count}} records',
    skippedRecords: 'Skipped {{count}} records',
    importErrors: 'Import errors:',
    
    // Alerts
    anomalies: 'Anomaly Data',
    anomalyType: 'Anomaly Type',
    highEnergy: 'High Energy',
    highCost: 'High Cost',
    highEnergyAndCost: 'High Energy & Cost',
    invalidData: 'Invalid Data',
    filterAlerts: 'Filter Alerts',
    allAreas: 'All Areas',
    allDevices: 'All Devices',
    anomalyRecords: 'Anomaly Records',
    noAnomaliesDetected: 'No anomalies detected',
    
    // Settings
    systemSettings: 'System Settings',
    highEnergyThreshold: 'High Energy Threshold (kWh)',
    highCostThreshold: 'High Cost Threshold ($)',
    defaultExportFilename: 'Default Export Filename',
    energyConsumptionAbove: 'Energy consumption above this value will be considered anomalous',
    energyCostAbove: 'Energy cost above this value will be considered anomalous',
    defaultPrefix: 'Default prefix for exported CSV files',
    saveSettings: 'Save Settings',
    resetToDefault: 'Reset to Default',
    settingsSaved: 'Settings saved successfully!',
    settingsReset: 'Settings reset to default!',
    
    // 表单验证
    pleaseFillAll: 'Please fill in all required fields',
    mustBeNumber: 'Energy and Cost must be valid numbers',
    
    // 其他
    noData: 'No data available',
    loading: 'Loading...',
    
    // 设备页面
    deviceSummary: 'Device Summary',
    recordCount: 'Record Count',
    anomalyCount: 'Anomaly Count',
    status: 'Status'
  }
}

// 创建上下文
const LanguageContext = createContext()

// 提供者组件
export const LanguageProvider = ({ children }) => {
  // 从localStorage加载语言，默认为中文
  const getInitialLanguage = () => {
    const storedLanguage = localStorage.getItem('language')
    return storedLanguage || 'zh'
  }
  
  const [language, setLanguage] = useState(getInitialLanguage())
  
  // 当语言变化时保存到localStorage
  useEffect(() => {
    localStorage.setItem('language', language)
  }, [language])
  
  // 切换语言
  const toggleLanguage = () => {
    setLanguage(prev => prev === 'zh' ? 'en' : 'zh')
  }
  
  // 获取翻译
  const t = (key, options = {}) => {
    const translation = translations[language][key] || key
    
    // 处理带变量的翻译
    if (typeof translation === 'string' && Object.keys(options).length > 0) {
      return Object.entries(options).reduce((acc, [key, value]) => {
        return acc.replace(`{{${key}}}`, value)
      }, translation)
    }
    
    return translation
  }
  
  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

// 自定义钩子
export const useLanguage = () => {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}
