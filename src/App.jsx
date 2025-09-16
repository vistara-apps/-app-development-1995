import React, { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import DealDiscovery from './pages/DealDiscovery'
import PricingAnalytics from './pages/PricingAnalytics'
import Alerts from './pages/Alerts'
import Teams from './pages/Teams'
import AuthModal from './components/AuthModal'
import { AuthProvider } from './contexts/AuthContext'
import { DataProvider } from './contexts/DataContext'

function App() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)

  return (
    <AuthProvider>
      <DataProvider>
        <div className="min-h-screen bg-theme-bg text-theme-text-primary">
          <Header onToggleSidebar={() => setSidebarCollapsed(!sidebarCollapsed)} />
          <div className="flex">
            <Sidebar collapsed={sidebarCollapsed} />
            <main className={`flex-1 transition-all duration-300 ${sidebarCollapsed ? 'ml-16' : 'ml-64'}`}>
              <div className="p-6">
                <Routes>
                  <Route path="/" element={<Dashboard />} />
                  <Route path="/discovery" element={<DealDiscovery />} />
                  <Route path="/analytics" element={<PricingAnalytics />} />
                  <Route path="/alerts" element={<Alerts />} />
                  <Route path="/teams" element={<Teams />} />
                </Routes>
              </div>
            </main>
          </div>
          <AuthModal />
        </div>
      </DataProvider>
    </AuthProvider>
  )
}

export default App