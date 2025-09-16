import React from 'react'
import { TrendingUp, Users, Bell, Search, DollarSign } from 'lucide-react'
import Card from '../components/Card'
import DealListItem from '../components/DealListItem'
import PricingChart from '../components/PricingChart'
import { useAuth } from '../contexts/AuthContext'
import { useData } from '../contexts/DataContext'

const Dashboard = () => {
  const { user, openAuthModal } = useAuth()
  const { software, getPricingTiersForSoftware, trackedDeals, alerts } = useData()

  const stats = [
    { icon: Search, label: 'Deals Tracked', value: trackedDeals.filter(deal => deal.userId === user?.userId).length, color: 'text-blue-500' },
    { icon: DollarSign, label: 'Potential Savings', value: '$2,450', color: 'text-green-500' },
    { icon: Bell, label: 'Active Alerts', value: alerts.filter(alert => !alert.isRead && alert.userId === user?.userId).length, color: 'text-yellow-500' },
    { icon: Users, label: 'Team Members', value: '5', color: 'text-purple-500' }
  ]

  const featuredSoftware = software.slice(0, 2)

  if (!user) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-theme-lg flex items-center justify-center mx-auto mb-6">
            <span className="text-white font-bold text-2xl">D</span>
          </div>
          <h1 className="text-4xl font-bold text-theme-text-primary mb-4">Welcome to DealScanr</h1>
          <p className="text-xl text-theme-text-secondary mb-8">Smart Decisions, Smarter Savings</p>
          <p className="text-theme-text-secondary mb-8 max-w-2xl mx-auto">
            Discover and secure the best SaaS deals with AI-powered price tracking, competitor analysis, and automated alerts. 
            Join thousands of startups and developers who are saving money on software.
          </p>
          <div className="space-x-4">
            <button
              onClick={() => openAuthModal('signup')}
              className="px-8 py-3 bg-theme-accent text-white rounded-theme-md hover:bg-blue-600 transition-colors text-lg"
            >
              Start Free Trial
            </button>
            <button
              onClick={() => openAuthModal('login')}
              className="px-8 py-3 border border-theme-border text-theme-text-primary rounded-theme-md hover:bg-theme-surface transition-colors text-lg"
            >
              Login
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {featuredSoftware.map(soft => (
            <DealListItem
              key={soft.softwareId}
              software={soft}
              pricingTiers={getPricingTiersForSoftware(soft.softwareId)}
              variant="featured"
            />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-theme-text-primary mb-2">Dashboard</h1>
        <p className="text-theme-text-secondary">Welcome back! Here's your deal tracking overview.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-theme-text-secondary text-sm">{stat.label}</p>
                <p className="text-2xl font-bold text-theme-text-primary">{stat.value}</p>
              </div>
              <stat.icon className={`w-8 h-8 ${stat.color}`} />
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h3 className="text-lg font-semibold text-theme-text-primary mb-4">Price Trends</h3>
          <PricingChart variant="line" />
        </Card>

        <Card>
          <h3 className="text-lg font-semibold text-theme-text-primary mb-4">Recent Alerts</h3>
          <div className="space-y-3">
            {alerts.slice(0, 3).map(alert => (
              <div key={alert.alertId} className="p-3 bg-theme-bg rounded-theme-md">
                <p className="text-theme-text-primary text-sm">{alert.message}</p>
                <p className="text-theme-text-secondary text-xs mt-1">
                  {alert.timestamp.toLocaleString()}
                </p>
              </div>
            ))}
            {alerts.length === 0 && (
              <p className="text-theme-text-secondary text-center py-4">No recent alerts</p>
            )}
          </div>
        </Card>
      </div>

      <Card>
        <h3 className="text-lg font-semibold text-theme-text-primary mb-4">Featured Deals</h3>
        <div className="space-y-4">
          {featuredSoftware.map(soft => (
            <DealListItem
              key={soft.softwareId}
              software={soft}
              pricingTiers={getPricingTiersForSoftware(soft.softwareId)}
            />
          ))}
        </div>
      </Card>
    </div>
  )
}

export default Dashboard