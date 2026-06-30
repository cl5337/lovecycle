import { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import { auth, getAccessToken } from './cloudbase'

interface User {
  id: string
  email?: string
  name?: string
  avatar_url?: string
  provider?: string
}

interface AuthContextType {
  user: User | null
  loading: boolean
  signInWithGoogle: () => Promise<void>
  sendEmailCode: (email: string) => Promise<any>
  signInWithEmail: (email: string, code: string, verificationInfo: any) => Promise<void>
  signUpWithEmail: (email: string, code: string, verificationInfo: any) => Promise<void>
  signInWithEmailPassword: (email: string, password: string) => Promise<void>
  signInAsDemo: (email?: string, password?: string) => Promise<void>
  resetPasswordForEmail: (email: string) => Promise<any>
  resetPasswordForOld: (oldPassword: string, newPassword: string) => Promise<void>
  signOut: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    checkUser()
  }, [])

  async function checkUser() {
    try {
      const demoStr = localStorage.getItem('demo_user')
      if (demoStr) {
        setUser(JSON.parse(demoStr))
        setLoading(false)
        return
      }
      const { data, error } = await auth.getUser()
      if (error || !data?.user) {
        setUser(null)
      } else {
        const u = data.user
        if (u.app_metadata?.provider === 'anonymous') {
          setUser(null)
        } else {
          setUser({
            id: u.id,
            email: u.email,
            name: u.user_metadata?.name || u.email?.split('@')[0] || 'User',
            avatar_url: u.user_metadata?.avatarUrl,
            provider: u.app_metadata?.provider,
          })
        }
      }
    } catch (err) {
      console.error('Auth check error:', err)
      setUser(null)
    } finally {
      setLoading(false)
    }
  }

  async function signInWithGoogle() {
    const isIframe = window.self !== window.top
    if (isIframe) {
      const popup = window.open(
        `${import.meta.env.VITE_OAUTH_RELAY_URL}/authorize?provider=google&callback_url=${window.location.origin}/auth/callback&mode=popup`,
        'oauth-popup',
        'width=600,height=700'
      )
      // Listen for postMessage
      window.addEventListener('message', async (event) => {
        if (event.origin !== window.location.origin) return
        if (event.data?.type === 'oauth-success') {
          await checkUser()
        }
      })
    } else {
      window.location.href = `${import.meta.env.VITE_OAUTH_RELAY_URL}/authorize?provider=google&callback_url=${window.location.origin}/auth/callback`
    }
  }

  async function sendEmailCode(email: string) {
    const { data, error } = await auth.signInWithOtp({ email })
    if (error) throw error
    return data
  }

  async function signInWithEmail(email: string, code: string, verificationInfo: any) {
    const { data, error } = await auth.verifyOtp({
      email,
      token: code,
      type: 'email',
    })
    if (error) throw error
    await checkUser()
  }

  async function signUpWithEmail(email: string, code: string, verificationInfo: any) {
    const { data, error } = await auth.verifyOtp({
      email,
      token: code,
      type: 'signup',
    })
    if (error) throw error
    await checkUser()
  }

  async function signInWithEmailPassword(email: string, password: string) {
    const { data, error } = await auth.signInWithPassword({ email, password })
    if (error) throw error
    await checkUser()
  }

  async function signInAsDemo(email?: string, password?: string) {
    const demoUser: User = {
      id: 'demo-user-001',
      email: email || 'demo@lovecycle.app',
      name: '演示用户',
      avatar_url: '',
      provider: 'demo',
    }
    localStorage.setItem('demo_user', JSON.stringify(demoUser))
    setUser(demoUser)
  }

  async function resetPasswordForEmail(email: string) {
    const { data, error } = await auth.resetPasswordForEmail(email)
    if (error) throw error
    return data
  }

  async function resetPasswordForOld(oldPassword: string, newPassword: string) {
    const { data, error } = await auth.updateUser({
      password: newPassword,
    })
    if (error) throw error
  }

  async function signOut() {
    try {
      await auth.signOut()
    } catch (e) {}
    localStorage.removeItem('demo_user')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{
      user, loading, signInWithGoogle,
      sendEmailCode, signInWithEmail, signUpWithEmail,
      signInWithEmailPassword, signInAsDemo,
      resetPasswordForEmail, resetPasswordForOld, signOut,
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within AuthProvider')
  return context
}
