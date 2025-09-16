import React, { useState } from 'react'
import { Search, Filter, SortAsc } from 'lucide-react'
import Card from '../components/Card'
import DealListItem from '../components/DealListItem'
import { useData } from '../contexts/DataContext'

const DealDiscovery = () => {
  const { software, getPricingTiersForSoftware } = useData()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [sortBy, setSortBy] = useState('name')

  const categories = ['all', ...new Set(software.map(s => s.category))]

  const filteredSoftware = software
    .filter(soft => {
      const matchesSearch = soft.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           soft.description.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesCategory = selectedCategory === 'all' || soft.category === selectedCategory
      return matchesSearch && matchesCategory
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name)
        case 'rating':
          return b.rating - a.rating
        case 'price':
          const aPricing = getPricingTiersForSoftware(a.softwareId)
          const bPricing = getPricingTiersForSoftware(b.softwareId)
          const aPrice = Math.min(...aPricing.map(tier => tier.price))
          const bPrice = Math.min(...bPricing.map(tier => tier.price))
          return aPrice - bPrice
        default:
          return 0
      }
    })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-theme-text-primary mb-2">Deal Discovery</h1>
        <p className="text-theme-text-secondary">Find and compare the best SaaS deals tailored to your needs.</p>
      </div>

      <Card>
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-theme-text-secondary" />
            <input
              type="text"
              placeholder="Search software..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-theme-bg border border-theme-border rounded-theme-md text-theme-text-primary placeholder-theme-text-secondary focus:outline-none focus:border-theme-accent"
            />
          </div>

          <div className="flex items-center space-x-2">
            <Filter className="w-4 h-4 text-theme-text-secondary" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3 py-2 bg-theme-bg border border-theme-border rounded-theme-md text-theme-text-primary focus:outline-none focus:border-theme-accent"
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category === 'all' ? 'All Categories' : category}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center space-x-2">
            <SortAsc className="w-4 h-4 text-theme-text-secondary" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 bg-theme-bg border border-theme-border rounded-theme-md text-theme-text-primary focus:outline-none focus:border-theme-accent"
            >
              <option value="name">Sort by Name</option>
              <option value="rating">Sort by Rating</option>
              <option value="price">Sort by Price</option>
            </select>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-6">
        {filteredSoftware.map(soft => (
          <DealListItem
            key={soft.softwareId}
            software={soft}
            pricingTiers={getPricingTiersForSoftware(soft.softwareId)}
          />
        ))}
      </div>

      {filteredSoftware.length === 0 && (
        <Card>
          <div className="text-center py-8">
            <Search className="w-12 h-12 text-theme-text-secondary mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-theme-text-primary mb-2">No deals found</h3>
            <p className="text-theme-text-secondary">Try adjusting your search criteria or browse all categories.</p>
          </div>
        </Card>
      )}
    </div>
  )
}

export default DealDiscovery