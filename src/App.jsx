import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './components/Home.jsx'
import SignIn from './components/SignIn.jsx'
import SignUp from './components/SignUp.jsx'
import Dashboard from './components/Dashboard.jsx'
import DataManagement from './components/DataManagement.jsx'
import EnergyUsage from './components/EnergyUsage.jsx'
import Reports from './components/Reports.jsx'
import Devices from './components/Devices.jsx'
import Alerts from './components/Alerts.jsx'
import Settings from './components/Settings.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import { DataProvider } from './contexts/DataContext.jsx'
import { LanguageProvider } from './contexts/LanguageContext.jsx'

function App() {
  return (
    <LanguageProvider>
      <DataProvider>
        <Router>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/signin" element={<SignIn />} />
            <Route path="/signup" element={<SignUp />} />
            <Route element={<ProtectedRoute />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/data-management" element={<DataManagement />} />
              <Route path="/energy-usage" element={<EnergyUsage />} />
              <Route path="/reports" element={<Reports />} />
              <Route path="/devices" element={<Devices />} />
              <Route path="/alerts" element={<Alerts />} />
              <Route path="/settings" element={<Settings />} />
            </Route>
          </Routes>
        </Router>
      </DataProvider>
    </LanguageProvider>
  )
}

export default App