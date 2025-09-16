import React, { useState } from 'react'
import { TrendingUp, TrendingDown, BarChart3, LineChart as LineChartIcon } from 'lucide-react'
import Card from '../components/Card'
import PricingChart from '../components/PricingChart'
import { useData } from '../contexts/DataContext'

const PricingAnalytics = () => {
  const { software, getPricingTiersForSoftware } = useData()
  const [selectedSoftware, setSelectedSoftware] = useState(software[0]?.softwareId || '')
  const [chartType, setChartType] = useState('line')

  const selectedSoft = software.find(s => s.softwareId === selectedSoftware)
  const pricingTiers = selectedSoftware ? getPricingTiersForSoftware(selectedSoftware) : []

  const analytics = [
    { title: 'Average Price Change', value: '-12%', trend: 'down', color: 'text-green-500' },
    { title: 'Best Time to Buy', value: 'Q1 2024', trend: 'neutral', color: 'text-theme-accent' },
    { title: 'Price Volatility', value: 'Low', trend: 'neutral', color: 'text-yellow-500' },
    { title: 'Competitor Gap', value: '+$4/mo', trend: 'up', color: 'text-red-500' }
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-theme-text-primary mb-2">Pricing Analytics</h1>
        <p className="text-theme-text-secondary">Track price trends and identify optimal purchase timing.</p>
      </div>

      <Card>
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <div>
            <label className="block text-sm font-medium text-theme-text-primary mb-2">
              Select Software
            </label>
            <select
              value={selectedSoftware}
              onChange={(e) => setSelectedSoftware(e.target.value)}
              className="px-3 py-2 bg-theme-bg border border-theme-border rounded-theme-md text-theme-text-primary focus:outline-none focus:border-theme-accent"
            >
              {software.map(soft => (
                <option key={soft.softwareId} value={soft.softwareId}>
                  {soft.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => setChartType('line')}
              className={`p-2 rounded-theme-md transition-colors ${
                chartType === 'line' 
                  ? 'bg-theme-accent text-white' 
                  : 'bg-theme-bg text-theme-text-secondary hover:text-theme-text-primary'
              }`}
            >
              <LineChartIcon className="w-4 h-4" />
            </button>
            <button
              onClick={() => setChartType('bar')}
              className={`p-2 rounded-theme-md transition-colors ${
                chartType === 'bar' 
                  ? 'bg-theme-accent text-white' 
                  : 'bg-theme-bg text-theme-text-secondary hover:text-theme-text-primary'
              }`}
            >
              <BarChart3 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </Card>

      {selectedSoft && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {analytics.map((analytic, index) => (
              <Card key={index}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-theme-text-secondary text-sm">{analytic.title}</p>
                    <p className={`text-2xl font-bold ${analytic.color}`}>{analytic.value}</p>
                  </div>
                  {analytic.trend === 'up' && <TrendingUp className="w-6 h-6 text-red-500" />}
                  {analytic.trend === 'down' && <TrendingDown className="w-6 h-6 text-green-500" />}
                </div>
              </Card>
            ))}
          </div>

          <Card>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold text-theme-text-primary">
                  {selectedSoft.name} Price History
                </h3>
                <p className="text-theme-text-secondary">6-month pricing trend analysis</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-theme-text-primary">
                  ${pricingTiers[0]?.price || 0}/mo
                </p>
                <p className="text-sm text-green-500">↓ 12% this month</p>
              </div>
            </div>
            <PricingChart variant={chartType} />
          </Card>

          <Card>
            <h3 className="text-lg font-semibold text-theme-text-primary mb-4">Pricing Tiers</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {pricingTiers.map(tier => (
                <div key={tier.tierId} className="p-4 bg-theme-bg rounded-theme-md border border-theme-border">
                  <h4 className="font-semibold text-theme-text-primary mb-2">{tier.name}</h4>
                  <div className="text-2xl font-bold text-theme-text-primary mb-3">
                    ${tier.price}
                    {tier.price > 0 && <span className="text-sm font-normal text-theme-text-secondary">/mo</span>}
                  </div>
                  <ul className="space-y-1">
                    {tier.features.map((feature, index) => (
                      <li key={index} className="text-sm text-theme-text-secondary">
                        • {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Card>
        </>
      )}
    </div>
  )
}

export default PricingAnalytics