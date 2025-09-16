import React, { useState } from 'react'
import { X } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'

const AuthModal = () => {
  const { isAuthModalOpen, authMode, closeAuthModal, login, signup } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  if (!isAuthModalOpen) return null

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      if (authMode === 'login') {
        await login(email, password)
      } else {
        await signup(email, password)
      }
    } catch (error) {
      console.error('Auth error:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-theme-surface rounded-theme-lg p-6 w-full max-w-md">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold text-theme-text-primary">
            {authMode === 'login' ? 'Login' : 'Sign Up'}
          </h2>
          <button
            onClick={closeAuthModal}
            className="p-2 hover:bg-theme-bg rounded-theme-md transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-theme-text-primary mb-2">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 bg-theme-bg border border-theme-border rounded-theme-md text-theme-text-primary focus:outline-none focus:border-theme-accent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-theme-text-primary mb-2">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 bg-theme-bg border border-theme-border rounded-theme-md text-theme-text-primary focus:outline-none focus:border-theme-accent"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 bg-theme-accent text-white rounded-theme-md hover:bg-blue-600 transition-colors disabled:opacity-50"
          >
            {loading ? 'Processing...' : (authMode === 'login' ? 'Login' : 'Sign Up')}
          </button>
        </form>

        <p className="mt-4 text-center text-theme-text-secondary">
          {authMode === 'login' ? "Don't have an account? " : "Already have an account? "}
          <button
            onClick={() => {
              const newMode = authMode === 'login' ? 'signup' : 'login'
              closeAuthModal()
              setTimeout(() => {
                // This would normally change the mode, but we'll keep it simple
                window.location.hash = newMode
              }, 100)
            }}
            className="text-theme-accent hover:underline"
          >
            {authMode === 'login' ? 'Sign up' : 'Login'}
          </button>
        </p>
      </div>
    </div>
  )
}

export default AuthModal