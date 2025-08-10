'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

interface AuthContextType {
  isLoggedIn: boolean
  userPhone: string | null
  login: (phone: string) => void
  logout: () => void
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userPhone, setUserPhone] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check if user is logged in on mount
    const checkAuthStatus = () => {
      try {
        const loginStatus = localStorage.getItem('isLoggedIn')
        const phone = localStorage.getItem('userPhone')
        
        if (loginStatus === 'true' && phone) {
          setIsLoggedIn(true)
          setUserPhone(phone)
        } else {
          setIsLoggedIn(false)
          setUserPhone(null)
        }
      } catch (error) {
        console.error('Error checking auth status:', error)
        setIsLoggedIn(false)
        setUserPhone(null)
      } finally {
        setIsLoading(false)
      }
    }

    checkAuthStatus()
  }, [])

  const login = (phone: string) => {
    try {
      localStorage.setItem('isLoggedIn', 'true')
      localStorage.setItem('userPhone', phone)
      setIsLoggedIn(true)
      setUserPhone(phone)
    } catch (error) {
      console.error('Error during login:', error)
    }
  }

  const logout = () => {
    try {
      localStorage.removeItem('isLoggedIn')
      localStorage.removeItem('userPhone')
      setIsLoggedIn(false)
      setUserPhone(null)
    } catch (error) {
      console.error('Error during logout:', error)
    }
  }

  return (
    <AuthContext.Provider value={{ isLoggedIn, userPhone, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
