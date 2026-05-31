/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from 'react'
import { useLocalStorageState } from '../hooks/useLocalStorageState.js'

const AuthContext = createContext(null)

const demoUser = {
  id: 'demo-listener',
  name: 'Demo Listener',
  email: 'demo@wavecloud.local',
  role: 'listener',
}

export function AuthProvider({ children }) {
  const [storedUser, setStoredUser] = useLocalStorageState(
    'wavecloud.auth.user',
    null,
  )
  const [authError, setAuthError] = useState('')

  const login = ({ email, name }) => {
    const user = {
      id: email?.trim() || demoUser.id,
      name: name?.trim() || email?.split('@')[0] || demoUser.name,
      email: email?.trim() || demoUser.email,
      role: email?.includes('admin') ? 'admin' : 'listener',
    }

    setStoredUser(user)
    setAuthError('')
    return user
  }

  const demoLogin = () => {
    setStoredUser(demoUser)
    setAuthError('')
    return demoUser
  }

  const signup = ({ email, name }) => {
    if (!email?.trim() || !name?.trim()) {
      setAuthError('Add a name and email to create a demo account.')
      return null
    }

    return login({ email, name })
  }

  const logout = () => {
    setStoredUser(null)
    setAuthError('')
  }

  const value = {
    authError,
    demoLogin,
    isLoggedIn: Boolean(storedUser),
    login,
    logout,
    signup,
    user: storedUser,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider')
  }
  return context
}
