import React from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'

const PricingChart = ({ data, variant = 'line' }) => {
  // Mock historical pricing data
  const mockData = [
    { date: '2024-01-01', price: 12 },
    { date: '2024-01-15', price: 10 },
    { date: '2024-02-01', price: 12 },
    { date: '2024-02-15', price: 8 },
    { date: '2024-03-01', price: 12 },
    { date: '2024-03-15', price: 12 },
  ]

  const chartData = data || mockData

  if (variant === 'bar') {
    return (
      <div className="w-full h-64">
        <ResponsiveContainer>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(210, 36%, 32%)" />
            <XAxis dataKey="date" stroke="hsl(210, 36%, 70%)" />
            <YAxis stroke="hsl(210, 36%, 70%)" />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'hsl(210, 36%, 20%)', 
                border: '1px solid hsl(210, 36%, 32%)',
                borderRadius: '10px'
              }} 
            />
            <Bar dataKey="price" fill="hsl(210, 70%, 50%)" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    )
  }

  return (
    <div className="w-full h-64">
      <ResponsiveContainer>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(210, 36%, 32%)" />
          <XAxis dataKey="date" stroke="hsl(210, 36%, 70%)" />
          <YAxis stroke="hsl(210, 36%, 70%)" />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: 'hsl(210, 36%, 20%)', 
              border: '1px solid hsl(210, 36%, 32%)',
              borderRadius: '10px'
            }} 
          />
          <Line 
            type="monotone" 
            dataKey="price" 
            stroke="hsl(210, 70%, 50%)" 
            strokeWidth={2}
            dot={{ fill: 'hsl(210, 70%, 50%)', strokeWidth: 2 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

export default PricingChart