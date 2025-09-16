import React, { useState } from 'react'
import { Bell, Plus, Settings } from 'lucide-react'
import Card from '../components/Card'
import AlertNotification from '../components/AlertNotification'
import { useAuth } from '../contexts/AuthContext'
import { useData } from '../contexts/DataContext'

const Alerts = () => {
  const { user, openAuthModal } = useAuth()
  const { alerts, addAlert, software } = useData()
  const [showCreateAlert, setShowCreateAlert] = useState(false)
  const [newAlert, setNewAlert] = useState({
    software: '',
    condition: 'price_drop',
    value: ''
  })

  if (!user) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-theme-text-primary mb-2">Alerts</h1>
          <p className="text-theme-text-secondary">Get notified when prices drop or competitors make moves.</p>
        </div>
        
        <Card>
          <div className="text-center py-8">
            <Bell className="w-12 h-12 text-theme-text-secondary mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-theme-text-primary mb-2">Login Required</h3>
            <p className="text-theme-text-secondary mb-4">Please login to manage your alerts and notifications.</p>
            <button
              onClick={() => openAuthModal('login')}
              className="px-6 py-2 bg-theme-accent text-white rounded-theme-md hover:bg-blue-600 transition-colors"
            >
              Login
            </button>
          </div>
        </Card>
      </div>
    )
  }

  const userAlerts = alerts.filter(alert => alert.userId === user.userId)

  const handleCreateAlert = (e) => {
    e.preventDefault()
    const softwareName = software.find(s => s.softwareId === newAlert.software)?.name
    const message = `Alert set for ${softwareName}: ${newAlert.condition} ${newAlert.value}`
    addAlert(user.userId, 'info', message)
    setNewAlert({ software: '', condition: 'price_drop', value: '' })
    setShowCreateAlert(false)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-theme-text-primary mb-2">Alerts</h1>
          <p className="text-theme-text-secondary">Stay informed about price changes and deal opportunities.</p>
        </div>
        
        <button
          onClick={() => setShowCreateAlert(true)}
          className="flex items-center space-x-2 px-4 py-2 bg-theme-accent text-white rounded-theme-md hover:bg-blue-600 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>New Alert</span>
        </button>
      </div>

      {showCreateAlert && (
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-theme-text-primary">Create New Alert</h3>
            <button
              onClick={() => setShowCreateAlert(false)}
              className="text-theme-text-secondary hover:text-theme-text-primary"
            >
              ✕
            </button>
          </div>
          
          <form onSubmit={handleCreateAlert} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-theme-text-primary mb-2">
                Software
              </label>
              <select
                value={newAlert.software}
                onChange={(e) => setNewAlert({...newAlert, software: e.target.value})}
                className="w-full px-3 py-2 bg-theme-bg border border-theme-border rounded-theme-md text-theme-text-primary focus:outline-none focus:border-theme-accent"
                required
              >
                <option value="">Select software</option>
                {software.map(soft => (
                  <option key={soft.softwareId} value={soft.softwareId}>
                    {soft.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-theme-text-primary mb-2">
                  Condition
                </label>
                <select
                  value={newAlert.condition}
                  onChange={(e) => setNewAlert({...newAlert, condition: e.target.value})}
                  className="w-full px-3 py-2 bg-theme-bg border border-theme-border rounded-theme-md text-theme-text-primary focus:outline-none focus:border-theme-accent"
                >
                  <option value="price_drop">Price drops below</option>
                  <option value="price_increase">Price increases above</option>
                  <option value="new_tier">New pricing tier added</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-theme-text-primary mb-2">
                  Value
                </label>
                <input
                  type="number"
                  value={newAlert.value}
                  onChange={(e) => setNewAlert({...newAlert, value: e.target.value})}
                  placeholder="Enter price"
                  className="w-full px-3 py-2 bg-theme-bg border border-theme-border rounded-theme-md text-theme-text-primary focus:outline-none focus:border-theme-accent"
                  required
                />
              </div>
            </div>

            <div className="flex justify-end space-x-3">
              <button
                type="button"
                onClick={() => setShowCreateAlert(false)}
                className="px-4 py-2 border border-theme-border text-theme-text-primary rounded-theme-md hover:bg-theme-bg transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-theme-accent text-white rounded-theme-md hover:bg-blue-600 transition-colors"
              >
                Create Alert
              </button>
            </div>
          </form>
        </Card>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <h3 className="text-lg font-semibold text-theme-text-primary mb-4">Recent Notifications</h3>
            <div className="space-y-4">
              {userAlerts.map(alert => (
                <AlertNotification 
                  key={alert.alertId} 
                  alert={alert} 
                  variant={alert.type} 
                />
              ))}
              {userAlerts.length === 0 && (
                <div className="text-center py-8">
                  <Bell className="w-12 h-12 text-theme-text-secondary mx-auto mb-4" />
                  <h4 className="text-lg font-semibold text-theme-text-primary mb-2">No alerts yet</h4>
                  <p className="text-theme-text-secondary">Create your first alert to start getting notifications.</p>
                </div>
              )}
            </div>
          </Card>
        </div>

        <div>
          <Card>
            <div className="flex items-center space-x-2 mb-4">
              <Settings className="w-5 h-5 text-theme-text-secondary" />
              <h3 className="text-lg font-semibold text-theme-text-primary">Alert Settings</h3>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-theme-text-primary text-sm font-medium">Email Notifications</p>
                  <p className="text-theme-text-secondary text-xs">Receive alerts via email</p>
                </div>
                <input type="checkbox" defaultChecked className="rounded" />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-theme-text-primary text-sm font-medium">Push Notifications</p>
                  <p className="text-theme-text-secondary text-xs">Browser notifications</p>
                </div>
                <input type="checkbox" defaultChecked className="rounded" />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-theme-text-primary text-sm font-medium">Weekly Summary</p>
                  <p className="text-theme-text-secondary text-xs">Digest of all activities</p>
                </div>
                <input type="checkbox" defaultChecked className="rounded" />
              </div>
            </div>
          </Card>

          <Card className="mt-4">
            <h3 className="text-lg font-semibold text-theme-text-primary mb-4">Quick Stats</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-theme-text-secondary">Total Alerts</span>
                <span className="text-theme-text-primary font-medium">{userAlerts.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-theme-text-secondary">Unread</span>
                <span className="text-theme-text-primary font-medium">
                  {userAlerts.filter(alert => !alert.isRead).length}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-theme-text-secondary">This Week</span>
                <span className="text-theme-text-primary font-medium">
                  {userAlerts.filter(alert => {
                    const weekAgo = new Date()
                    weekAgo.setDate(weekAgo.getDate() - 7)
                    return alert.timestamp > weekAgo
                  }).length}
                </span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default Alerts