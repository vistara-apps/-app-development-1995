import React from 'react'
import { TrendingUp, TrendingDown, Star, ExternalLink } from 'lucide-react'
import Card from './Card'
import { useAuth } from '../contexts/AuthContext'
import { useData } from '../contexts/DataContext'

const DealListItem = ({ software, pricingTiers, variant = 'default' }) => {
  const { user, openAuthModal } = useAuth()
  const { trackDeal } = useData()

  const handleTrackDeal = (tierId) => {
    if (!user) {
      openAuthModal('login')
      return
    }
    trackDeal(user.userId, software.softwareId, tierId, null)
  }

  const lowestTier = pricingTiers.find(tier => tier.price === 0) || pricingTiers[0]
  const highestTier = pricingTiers[pricingTiers.length - 1]

  return (
    <Card variant={variant} className="hover:border-theme-accent transition-colors">
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-4 flex-1">
          <div className="w-12 h-12 bg-theme-bg rounded-theme-md flex items-center justify-center text-2xl">
            {software.logo}
          </div>
          
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-2">
              <h3 className="text-lg font-semibold text-theme-text-primary">{software.name}</h3>
              <span className="px-2 py-1 bg-theme-bg text-theme-text-secondary text-xs rounded-theme-sm">
                {software.category}
              </span>
            </div>
            
            <p className="text-theme-text-secondary text-sm mb-3">{software.description}</p>
            
            <div className="flex items-center space-x-4 text-sm">
              <div className="flex items-center space-x-1">
                <Star className="w-4 h-4 text-yellow-500 fill-current" />
                <span className="text-theme-text-primary">{software.rating}</span>
                <span className="text-theme-text-secondary">({software.reviews} reviews)</span>
              </div>
              
              <div className="flex items-center space-x-1 text-theme-text-secondary">
                <ExternalLink className="w-4 h-4" />
                <span>{software.websiteUrl.replace('https://', '')}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="text-right">
          <div className="mb-3">
            <div className="text-2xl font-bold text-theme-text-primary">
              ${lowestTier.price}
              {lowestTier.price > 0 && <span className="text-sm font-normal text-theme-text-secondary">/mo</span>}
            </div>
            {pricingTiers.length > 1 && (
              <div className="text-sm text-theme-text-secondary">
                up to ${highestTier.price}/mo
              </div>
            )}
          </div>
          
          <div className="space-y-2">
            <button
              onClick={() => handleTrackDeal(lowestTier.tierId)}
              className="w-full px-4 py-2 bg-theme-accent text-white rounded-theme-md hover:bg-blue-600 transition-colors text-sm"
            >
              Track Deal
            </button>
            <button className="w-full px-4 py-2 border border-theme-border text-theme-text-primary rounded-theme-md hover:bg-theme-bg transition-colors text-sm">
              View Details
            </button>
          </div>
        </div>
      </div>
    </Card>
  )
}

export default DealListItem