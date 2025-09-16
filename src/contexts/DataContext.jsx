import React, { createContext, useContext, useState, useEffect } from 'react'

const DataContext = createContext()

export const useData = () => {
  const context = useContext(DataContext)
  if (!context) {
    throw new Error('useData must be used within a DataProvider')
  }
  return context
}

// Mock data
const mockSoftware = [
  {
    softwareId: '1',
    name: 'Notion',
    description: 'All-in-one workspace for notes, docs, and collaboration',
    category: 'Productivity',
    websiteUrl: 'https://notion.so',
    logo: '📝',
    rating: 4.8,
    reviews: 2847
  },
  {
    softwareId: '2',
    name: 'Figma',
    description: 'Collaborative design tool for teams',
    category: 'Design',
    websiteUrl: 'https://figma.com',
    logo: '🎨',
    rating: 4.9,
    reviews: 1923
  },
  {
    softwareId: '3',
    name: 'Linear',
    description: 'Modern issue tracking and project management',
    category: 'Project Management',
    websiteUrl: 'https://linear.app',
    logo: '📐',
    rating: 4.7,
    reviews: 1456
  },
  {
    softwareId: '4',
    name: 'Vercel',
    description: 'Platform for frontend frameworks and static sites',
    category: 'Development',
    websiteUrl: 'https://vercel.com',
    logo: '▲',
    rating: 4.6,
    reviews: 987
  }
]

const mockPricingTiers = [
  // Notion
  { tierId: '1', softwareId: '1', name: 'Personal', price: 0, currency: 'USD', features: ['Unlimited pages', 'Basic blocks'], lastUpdated: new Date('2024-01-15') },
  { tierId: '2', softwareId: '1', name: 'Personal Pro', price: 4, currency: 'USD', features: ['Everything in Personal', 'Unlimited file uploads'], lastUpdated: new Date('2024-01-15') },
  { tierId: '3', softwareId: '1', name: 'Team', price: 8, currency: 'USD', features: ['Everything in Personal Pro', 'Collaborative workspace'], lastUpdated: new Date('2024-01-15') },
  
  // Figma
  { tierId: '4', softwareId: '2', name: 'Starter', price: 0, currency: 'USD', features: ['3 Figma files', '3 FigJam files'], lastUpdated: new Date('2024-01-10') },
  { tierId: '5', softwareId: '2', name: 'Professional', price: 12, currency: 'USD', features: ['Unlimited files', 'Version history'], lastUpdated: new Date('2024-01-10') },
  
  // Linear
  { tierId: '6', softwareId: '3', name: 'Free', price: 0, currency: 'USD', features: ['Up to 10 team members', 'Unlimited issues'], lastUpdated: new Date('2024-01-12') },
  { tierId: '7', softwareId: '3', name: 'Standard', price: 8, currency: 'USD', features: ['Unlimited team members', 'Guest access'], lastUpdated: new Date('2024-01-12') },
  
  // Vercel
  { tierId: '8', softwareId: '4', name: 'Hobby', price: 0, currency: 'USD', features: ['Personal projects', 'Community support'], lastUpdated: new Date('2024-01-08') },
  { tierId: '9', softwareId: '4', name: 'Pro', price: 20, currency: 'USD', features: ['Commercial projects', 'Priority support'], lastUpdated: new Date('2024-01-08') }
]

export const DataProvider = ({ children }) => {
  const [software, setSoftware] = useState(mockSoftware)
  const [pricingTiers, setPricingTiers] = useState(mockPricingTiers)
  const [trackedDeals, setTrackedDeals] = useState([])
  const [alerts, setAlerts] = useState([])
  const [teams, setTeams] = useState([])

  const getSoftwareById = (id) => {
    return software.find(s => s.softwareId === id)
  }

  const getPricingTiersForSoftware = (softwareId) => {
    return pricingTiers.filter(tier => tier.softwareId === softwareId)
  }

  const trackDeal = (userId, softwareId, tierId, targetPrice) => {
    const newDeal = {
      trackedDealId: Date.now().toString(),
      userId,
      softwareId,
      tierId,
      trackedFromDate: new Date(),
      targetPrice
    }
    setTrackedDeals(prev => [...prev, newDeal])
    
    // Create an alert for tracking confirmation
    const alert = {
      alertId: Date.now().toString(),
      userId,
      type: 'info',
      message: `Started tracking ${getSoftwareById(softwareId)?.name}`,
      timestamp: new Date(),
      isRead: false
    }
    setAlerts(prev => [...prev, alert])
  }

  const addAlert = (userId, type, message) => {
    const alert = {
      alertId: Date.now().toString(),
      userId,
      type,
      message,
      timestamp: new Date(),
      isRead: false
    }
    setAlerts(prev => [...prev, alert])
  }

  const markAlertAsRead = (alertId) => {
    setAlerts(prev => prev.map(alert => 
      alert.alertId === alertId ? { ...alert, isRead: true } : alert
    ))
  }

  const value = {
    software,
    pricingTiers,
    trackedDeals,
    alerts,
    teams,
    getSoftwareById,
    getPricingTiersForSoftware,
    trackDeal,
    addAlert,
    markAlertAsRead
  }

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  )
}