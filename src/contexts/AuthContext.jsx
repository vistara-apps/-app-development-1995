import React, { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)
  const [authMode, setAuthMode] = useState('login') // 'login' or 'signup'

  useEffect(() => {
    // Check for stored user data
    const storedUser = localStorage.getItem('dealscanr_user')
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
  }, [])

  const login = (email, password) => {
    // Simulate login - in real app, this would be an API call
    const userData = {
      userId: Date.now().toString(),
      email,
      subscriptionTier: 'free',
      preferences: {},
      teamId: null
    }
    setUser(userData)
    localStorage.setItem('dealscanr_user', JSON.stringify(userData))
    setIsAuthModalOpen(false)
    return Promise.resolve(userData)
  }

  const signup = (email, password) => {
    // Simulate signup - in real app, this would be an API call
    const userData = {
      userId: Date.now().toString(),
      email,
      subscriptionTier: 'free',
      preferences: {},
      teamId: null
    }
    setUser(userData)
    localStorage.setItem('dealscanr_user', JSON.stringify(userData))
    setIsAuthModalOpen(false)
    return Promise.resolve(userData)
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('dealscanr_user')
  }

  const openAuthModal = (mode = 'login') => {
    setAuthMode(mode)
    setIsAuthModalOpen(true)
  }

  const closeAuthModal = () => {
    setIsAuthModalOpen(false)
  }

  const value = {
    user,
    login,
    signup,
    logout,
    isAuthModalOpen,
    authMode,
    openAuthModal,
    closeAuthModal
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}