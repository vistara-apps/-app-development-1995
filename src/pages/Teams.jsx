import React, { useState } from 'react'
import { Users, Plus, Crown, UserPlus } from 'lucide-react'
import Card from '../components/Card'
import TeamMember from '../components/TeamMember'
import { useAuth } from '../contexts/AuthContext'

const Teams = () => {
  const { user, openAuthModal } = useAuth()
  const [showCreateTeam, setShowCreateTeam] = useState(false)
  const [showInviteMember, setShowInviteMember] = useState(false)
  const [teamName, setTeamName] = useState('')
  const [inviteEmail, setInviteEmail] = useState('')

  // Mock team data
  const team = user ? {
    teamId: '1',
    name: 'Development Team',
    ownerId: user.userId,
    members: [
      { userId: user.userId, email: user.email, role: 'owner', name: 'You' },
      { userId: '2', email: 'john@example.com', role: 'admin', name: 'John Doe' },
      { userId: '3', email: 'jane@example.com', role: 'member', name: 'Jane Smith' },
      { userId: '4', email: 'bob@example.com', role: 'member', name: 'Bob Johnson' }
    ]
  } : null

  if (!user) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-theme-text-primary mb-2">Teams</h1>
          <p className="text-theme-text-secondary">Collaborate with your team on software procurement and deal tracking.</p>
        </div>
        
        <Card>
          <div className="text-center py-8">
            <Users className="w-12 h-12 text-theme-text-secondary mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-theme-text-primary mb-2">Login Required</h3>
            <p className="text-theme-text-secondary mb-4">Please login to create or join teams.</p>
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

  const handleCreateTeam = (e) => {
    e.preventDefault()
    // Simulate team creation
    console.log('Creating team:', teamName)
    setTeamName('')
    setShowCreateTeam(false)
  }

  const handleInviteMember = (e) => {
    e.preventDefault()
    // Simulate member invitation
    console.log('Inviting member:', inviteEmail)
    setInviteEmail('')
    setShowInviteMember(false)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-theme-text-primary mb-2">Teams</h1>
          <p className="text-theme-text-secondary">Manage your team and collaborate on deal tracking.</p>
        </div>
        
        <div className="flex space-x-3">
          <button
            onClick={() => setShowInviteMember(true)}
            className="flex items-center space-x-2 px-4 py-2 border border-theme-border text-theme-text-primary rounded-theme-md hover:bg-theme-bg transition-colors"
          >
            <UserPlus className="w-4 h-4" />
            <span>Invite Member</span>
          </button>
          <button
            onClick={() => setShowCreateTeam(true)}
            className="flex items-center space-x-2 px-4 py-2 bg-theme-accent text-white rounded-theme-md hover:bg-blue-600 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Create Team</span>
          </button>
        </div>
      </div>

      {showCreateTeam && (
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-theme-text-primary">Create New Team</h3>
            <button
              onClick={() => setShowCreateTeam(false)}
              className="text-theme-text-secondary hover:text-theme-text-primary"
            >
              ✕
            </button>
          </div>
          
          <form onSubmit={handleCreateTeam} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-theme-text-primary mb-2">
                Team Name
              </label>
              <input
                type="text"
                value={teamName}
                onChange={(e) => setTeamName(e.target.value)}
                placeholder="Enter team name"
                className="w-full px-3 py-2 bg-theme-bg border border-theme-border rounded-theme-md text-theme-text-primary focus:outline-none focus:border-theme-accent"
                required
              />
            </div>

            <div className="flex justify-end space-x-3">
              <button
                type="button"
                onClick={() => setShowCreateTeam(false)}
                className="px-4 py-2 border border-theme-border text-theme-text-primary rounded-theme-md hover:bg-theme-bg transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-theme-accent text-white rounded-theme-md hover:bg-blue-600 transition-colors"
              >
                Create Team
              </button>
            </div>
          </form>
        </Card>
      )}

      {showInviteMember && (
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-theme-text-primary">Invite Team Member</h3>
            <button
              onClick={() => setShowInviteMember(false)}
              className="text-theme-text-secondary hover:text-theme-text-primary"
            >
              ✕
            </button>
          </div>
          
          <form onSubmit={handleInviteMember} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-theme-text-primary mb-2">
                Email Address
              </label>
              <input
                type="email"
                value={inviteEmail}
                onChange={(e) => setInviteEmail(e.target.value)}
                placeholder="colleague@company.com"
                className="w-full px-3 py-2 bg-theme-bg border border-theme-border rounded-theme-md text-theme-text-primary focus:outline-none focus:border-theme-accent"
                required
              />
            </div>

            <div className="flex justify-end space-x-3">
              <button
                type="button"
                onClick={() => setShowInviteMember(false)}
                className="px-4 py-2 border border-theme-border text-theme-text-primary rounded-theme-md hover:bg-theme-bg transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-theme-accent text-white rounded-theme-md hover:bg-blue-600 transition-colors"
              >
                Send Invite
              </button>
            </div>
          </form>
        </Card>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-theme-accent rounded-full flex items-center justify-center">
                  <Users className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-theme-text-primary">{team?.name}</h3>
                  <p className="text-theme-text-secondary text-sm">{team?.members.length} members</p>
                </div>
              </div>
              <Crown className="w-5 h-5 text-yellow-500" />
            </div>

            <div className="space-y-3">
              {team?.members.map(member => (
                <TeamMember key={member.userId} member={member} />
              ))}
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <h3 className="text-lg font-semibold text-theme-text-primary mb-4">Team Activity</h3>
            <div className="space-y-3">
              <div className="p-3 bg-theme-bg rounded-theme-md">
                <p className="text-theme-text-primary text-sm">John tracked Figma Pro pricing</p>
                <p className="text-theme-text-secondary text-xs">2 hours ago</p>
              </div>
              <div className="p-3 bg-theme-bg rounded-theme-md">
                <p className="text-theme-text-primary text-sm">Jane set alert for Linear Standard</p>
                <p className="text-theme-text-secondary text-xs">1 day ago</p>
              </div>
              <div className="p-3 bg-theme-bg rounded-theme-md">
                <p className="text-theme-text-primary text-sm">Bob joined the team</p>
                <p className="text-theme-text-secondary text-xs">3 days ago</p>
              </div>
            </div>
          </Card>

          <Card>
            <h3 className="text-lg font-semibold text-theme-text-primary mb-4">Team Stats</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-theme-text-secondary">Total Tracked Deals</span>
                <span className="text-theme-text-primary font-medium">12</span>
              </div>
              <div className="flex justify-between">
                <span className="text-theme-text-secondary">Active Alerts</span>
                <span className="text-theme-text-primary font-medium">8</span>
              </div>
              <div className="flex justify-between">
                <span className="text-theme-text-secondary">Potential Savings</span>
                <span className="text-theme-text-primary font-medium">$2,450</span>
              </div>
              <div className="flex justify-between">
                <span className="text-theme-text-secondary">This Month</span>
                <span className="text-theme-text-primary font-medium">+$340</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default Teams