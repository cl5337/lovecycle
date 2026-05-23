import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import app from '../lib/cloudbase'

export default function AuthCallback() {
  const navigate = useNavigate()

  useEffect(() => {
    const handleCallback = async () => {
      const params = new URLSearchParams(window.location.search)
      const code = params.get('code')
      const provider = params.get('provider')
      const mode = params.get('mode')

      if (!code || !provider) {
        navigate('/')
        return
      }

      try {
        const result = await app.callFunction({
          name: 'oauth-callback',
          data: { code, provider }
        })

        if (mode === 'popup') {
          window.opener?.postMessage({ type: 'oauth-success' }, window.location.origin)
          window.close()
        } else {
          navigate('/dashboard')
        }
      } catch (err) {
        console.error('OAuth callback error:', err)
        navigate('/')
      }
    }

    handleCallback()
  }, [navigate])

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
        <p className="mt-4 text-muted-foreground">正在登录...</p>
      </div>
    </div>
  )
}
