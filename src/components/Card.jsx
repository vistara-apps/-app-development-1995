import React from 'react'

const Card = ({ children, variant = 'default', className = '', ...props }) => {
  const baseClasses = 'bg-theme-surface border border-theme-border rounded-theme-lg shadow-theme-card'
  const variantClasses = {
    default: 'p-6',
    featured: 'p-6 border-theme-accent'
  }

  return (
    <div 
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}

export default Card