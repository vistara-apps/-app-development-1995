import React from 'react'
import { User, Crown, Mail } from 'lucide-react'

const TeamMember = ({ member, variant = 'default' }) => {
  return (
    <div className="flex items-center space-x-3 p-3 bg-theme-surface border border-theme-border rounded-theme-md">
      <div className="w-10 h-10 bg-theme-bg rounded-full flex items-center justify-center">
        <User className="w-5 h-5 text-theme-text-secondary" />
      </div>
      
      <div className="flex-1">
        <div className="flex items-center space-x-2">
          <h4 className="font-medium text-theme-text-primary">{member.name || member.email}</h4>
          {member.role === 'owner' && (
            <Crown className="w-4 h-4 text-yellow-500" />
          )}
        </div>
        <div className="flex items-center space-x-1 text-sm text-theme-text-secondary">
          <Mail className="w-3 h-3" />
          <span>{member.email}</span>
        </div>
      </div>
      
      <div className="text-right">
        <span className="px-2 py-1 bg-theme-bg text-theme-text-secondary text-xs rounded-theme-sm capitalize">
          {member.role || 'member'}
        </span>
      </div>
    </div>
  )
}

export default TeamMember