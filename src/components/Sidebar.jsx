import React from 'react'
import { NavLink } from 'react-router-dom'
import { 
  LayoutDashboard, 
  Search, 
  TrendingUp, 
  Bell, 
  Users,
  ChevronRight
} from 'lucide-react'

const Sidebar = ({ collapsed }) => {
  const navItems = [
    { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/discovery', icon: Search, label: 'Deal Discovery' },
    { path: '/analytics', icon: TrendingUp, label: 'Pricing Analytics' },
    { path: '/alerts', icon: Bell, label: 'Alerts' },
    { path: '/teams', icon: Users, label: 'Teams' },
  ]

  return (
    <aside className={`fixed left-0 top-16 h-[calc(100vh-4rem)] bg-theme-surface border-r border-theme-border transition-all duration-300 ${collapsed ? 'w-16' : 'w-64'} z-30`}>
      <nav className="p-4">
        <ul className="space-y-2">
          {navItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center space-x-3 p-3 rounded-theme-md transition-colors group ${
                    isActive
                      ? 'bg-theme-accent text-white'
                      : 'text-theme-text-secondary hover:bg-theme-bg hover:text-theme-text-primary'
                  }`
                }
              >
                <item.icon className="w-5 h-5 flex-shrink-0" />
                {!collapsed && (
                  <>
                    <span className="flex-1">{item.label}</span>
                    <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  )
}

export default Sidebar