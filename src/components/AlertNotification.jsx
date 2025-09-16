import React from 'react'
import { Info, AlertTriangle, CheckCircle, X } from 'lucide-react'
import { useData } from '../contexts/DataContext'

const AlertNotification = ({ alert, variant = 'info' }) => {
  const { markAlertAsRead } = useData()

  const icons = {
    info: Info,
    warning: AlertTriangle,
    success: CheckCircle
  }

  const colors = {
    info: 'border-theme-accent text-theme-accent',
    warning: 'border-yellow-500 text-yellow-500',
    success: 'border-green-500 text-green-500'
  }

  const Icon = icons[variant]

  const handleMarkAsRead = () => {
    markAlertAsRead(alert.alertId)
  }

  return (
    <div className={`flex items-start space-x-3 p-4 border-l-4 ${colors[variant]} bg-theme-surface rounded-r-theme-md ${alert.isRead ? 'opacity-60' : ''}`}>
      <Icon className="w-5 h-5 flex-shrink-0 mt-0.5" />
      <div className="flex-1">
        <p className="text-theme-text-primary">{alert.message}</p>
        <p className="text-theme-text-secondary text-sm mt-1">
          {alert.timestamp.toLocaleString()}
        </p>
      </div>
      {!alert.isRead && (
        <button
          onClick={handleMarkAsRead}
          className="p-1 hover:bg-theme-bg rounded-theme-sm transition-colors"
        >
          <X className="w-4 h-4 text-theme-text-secondary" />
        </button>
      )}
    </div>
  )
}

export default AlertNotification