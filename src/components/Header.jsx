import React from 'react'
import { Menu, Bell, User, Search } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { useData } from '../contexts/DataContext'

const Header = ({ onToggleSidebar }) => {
  const { user, openAuthModal, logout } = useAuth()
  const { alerts } = useData()
  
  const unreadAlerts = alerts.filter(alert => !alert.isRead && alert.userId === user?.userId).length

  return (
    <header className="bg-theme-surface border-b border-theme-border h-16 flex items-center justify-between px-6 sticky top-0 z-40">
      <div className="flex items-center space-x-4">
        <button
          onClick={onToggleSidebar}
          className="p-2 hover:bg-theme-bg rounded-theme-md transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>
        
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-orange-600 rounded-theme-sm flex items-center justify-center">
            <span className="text-white font-bold text-sm">D</span>
          </div>
          <div>
            <h1 className="text-xl font-bold text-theme-text-primary">DealScanr</h1>
            <p className="text-xs text-theme-accent -mt-1">Smart Decisions, Smarter Savings</p>
          </div>
        </div>
      </div>

      <div className="flex-1 max-w-md mx-8">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-theme-text-secondary" />
          <input
            type="text"
            placeholder="Search software deals..."
            className="w-full pl-10 pr-4 py-2 bg-theme-bg border border-theme-border rounded-theme-md text-theme-text-primary placeholder-theme-text-secondary focus:outline-none focus:border-theme-accent"
          />
        </div>
      </div>

      <div className="flex items-center space-x-4">
        <button className="relative p-2 hover:bg-theme-bg rounded-theme-md transition-colors">
          <Bell className="w-5 h-5" />
          {unreadAlerts > 0 && (
            <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              {unreadAlerts}
            </span>
          )}
        </button>
        
        {user ? (
          <div className="flex items-center space-x-2">
            <button className="flex items-center space-x-2 p-2 hover:bg-theme-bg rounded-theme-md transition-colors">
              <User className="w-5 h-5" />
              <span className="text-sm">{user.email}</span>
            </button>
            <button
              onClick={logout}
              className="text-sm text-theme-text-secondary hover:text-theme-text-primary"
            >
              Logout
            </button>
          </div>
        ) : (
          <div className="flex items-center space-x-2">
            <button
              onClick={() => openAuthModal('login')}
              className="px-4 py-2 text-sm text-theme-text-primary hover:bg-theme-bg rounded-theme-md transition-colors"
            >
              Login
            </button>
            <button
              onClick={() => openAuthModal('signup')}
              className="px-4 py-2 text-sm bg-theme-accent text-white rounded-theme-md hover:bg-blue-600 transition-colors"
            >
              Sign Up
            </button>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header