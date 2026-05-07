import { createContext, useContext, useState, useEffect } from 'react'
import { authAPI } from '../../services/api.js'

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
  const [loading, setLoading] = useState(true)

  // Check for existing session on mount
  useEffect(() => {
    const token = localStorage.getItem('token')
    const savedUser = localStorage.getItem('user')
    
    if (token && savedUser) {
      try {
        const parsedUser = JSON.parse(savedUser)
        setUser(parsedUser)
        // Verify token is still valid
        authAPI.verifyToken()
          .catch(() => {
            // Token invalid, clear storage
            localStorage.removeItem('token')
            localStorage.removeItem('user')
            setUser(null)
          })
      } catch (error) {
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        setUser(null)
      }
    }
    setLoading(false)
  }, [])

  const login = async (credentials, role) => {
    try {
      let response
      switch (role) {
        case 'owner':
          response = await authAPI.ownerLogin(credentials)
          break
        case 'worker':
          response = await authAPI.workerLogin(credentials)
          break
        case 'donor':
          response = await authAPI.donorLogin(credentials)
          break
        default:
          throw new Error('Invalid role')
      }

      const { token, user: userData } = response.data
      
      // Save to localStorage
      localStorage.setItem('token', token)
      localStorage.setItem('user', JSON.stringify(userData))
      
      // Update state
      setUser(userData)
      
      return { success: true, data: userData }
    } catch (error) {
      const message = error.response?.data?.error || 'Login failed'
      return { success: false, error: message }
    }
  }

  const logout = async () => {
    try {
      await authAPI.logout()
    } catch (error) {
      console.error('Logout error:', error)
    } finally {
      // Clear storage and state regardless of API call success
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      setUser(null)
    }
  }

  const sendOTP = async (phone) => {
    try {
      const response = await authAPI.sendWorkerOTP(phone)
      return { success: true, data: response.data }
    } catch (error) {
      const message = error.response?.data?.error || 'Failed to send OTP'
      return { success: false, error: message }
    }
  }

  const updateUser = (userData) => {
    setUser(userData)
    localStorage.setItem('user', JSON.stringify(userData))
  }

  const value = {
    user,
    login,
    logout,
    sendOTP,
    updateUser,
    loading,
    isAuthenticated: !!user,
    isOwner: user?.role === 'owner',
    isWorker: user?.role === 'worker',
    isDonor: user?.role === 'donor',
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthContext
