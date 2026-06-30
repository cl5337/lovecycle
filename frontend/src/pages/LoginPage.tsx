import { useState } from 'react'
import { useAuth } from '@/lib/AuthContext'
import { useNavigate } from 'react-router-dom'
import { FadeIn, fadeUp, fadeIn } from '@/components/MotionPrimitives'
import { Mail, Lock, ArrowRight } from 'lucide-react'

type Mode = 'login' | 'register' | 'forgot' | 'login-code' | 'register-code'

export default function LoginPage() {
  const navigate = useNavigate()
  const { sendEmailCode, signInWithEmail, signUpWithEmail, signInWithEmailPassword, signInWithGoogle, signInAsDemo } = useAuth()
  const [mode, setMode] = useState<Mode>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [code, setCode] = useState('')
  const [verificationInfo, setVerificationInfo] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  async function handleSendCode() {
    if (!email) { setError('请输入邮箱地址'); return }
    setLoading(true); setError('')
    try {
      const info = await sendEmailCode(email)
      setVerificationInfo(info)
      setSuccess('验证码已发送到您的邮箱')
      if (mode === 'login') setMode('login-code')
      if (mode === 'register') setMode('register-code')
    } catch (err: any) { setError(err.message || '发送失败') }
    finally { setLoading(false) }
  }

  async function handleVerifyAndLogin() {
    if (!code) { setError('请输入验证码'); return }
    setLoading(true); setError('')
    try { await signInWithEmail(email, code, verificationInfo); navigate('/dashboard') }
    catch (err: any) { setError(err.message || '验证失败') }
    finally { setLoading(false) }
  }

  async function handleVerifyAndRegister() {
    if (!code) { setError('请输入验证码'); return }
    setLoading(true); setError('')
    try { await signUpWithEmail(email, code, verificationInfo); navigate('/dashboard') }
    catch (err: any) { setError(err.message || '注册失败') }
    finally { setLoading(false) }
  }

  async function handlePasswordLogin() {
    if (!email || !password) { setError('请输入邮箱和密码'); return }
    setLoading(true); setError('')
    try { await signInWithEmailPassword(email, password); navigate('/dashboard') }
    catch (err: any) { setError(err.message || '登录失败') }
    finally { setLoading(false) }
  }

  async function handleGoogleLogin() {
    setLoading(true)
    try { await signInWithGoogle() }
    catch (err: any) { setError(err.message || 'Google 登录失败') }
    finally { setLoading(false) }
  }

  async function handleDemoLogin() {
    setLoading(true); setError('')
    try {
      await signInAsDemo()
      navigate('/dashboard')
    } catch (err: any) { setError(err.message || '试用登录失败') }
    finally { setLoading(false) }
  }

  const isCodeMode = mode === 'login-code' || mode === 'register-code'
  const isInitialMode = mode === 'login' || mode === 'register' || mode === 'forgot'

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/10 via-accent/30 to-background flex items-center justify-center px-4 py-12">
      <FadeIn className="w-full max-w-md">
        <div className="bg-card rounded-3xl shadow-2xl p-8 md:p-10">
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="text-6xl mb-4">💕</div>
            <h1 className="text-3xl font-bold text-card-foreground">
              {mode === 'login' && '欢迎回来'}
              {mode === 'register' && '创建账号'}
              {isCodeMode && '输入验证码'}
              {mode === 'forgot' && '重置密码'}
            </h1>
            <p className="text-muted-foreground mt-2">
              {mode === 'login' && '登录您的恋爱助手'}
              {mode === 'register' && '开始您的恋爱旅程'}
              {isCodeMode && '请查看邮箱获取验证码'}
              {mode === 'forgot' && '我们将发送重置链接到您的邮箱'}
            </p>
          </div>

          {/* Error/Success */}
          {error && <div className="bg-destructive/10 text-destructive px-4 py-3 rounded-xl mb-6 text-sm">{error}</div>}
          {success && <div className="bg-success/10 text-success px-4 py-3 rounded-xl mb-6 text-sm">{success}</div>}

          {/* Demo Login */}
          {isInitialMode && mode === 'login' && (
            <>
              <button onClick={handleDemoLogin} disabled={loading}
                className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-primary to-accent text-primary-foreground px-6 py-3 rounded-xl hover:shadow-lg transition-all cursor-pointer disabled:opacity-50 mb-6">
                🎯 试用体验（无需注册）
              </button>
              <div className="relative mb-6">
                <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-border"></div></div>
                <div className="relative flex justify-center text-sm"><span className="px-4 bg-card text-muted-foreground">或使用其他方式登录</span></div>
              </div>
            </>
          )}

          {/* Google Login */}
          {isInitialMode && (
            <>
              <button onClick={handleGoogleLogin} disabled={loading}
                className="w-full flex items-center justify-center gap-3 bg-white border-2 border-border px-6 py-3 rounded-xl hover:shadow-md transition-all cursor-pointer disabled:opacity-50 mb-6">
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M23.745 12.27c0-.79-.07-1.54-.19-2.27h-11.5v4.29h6.56c-.28 1.47-1.1 2.72-2.34 3.56v3h3.77c2.2-2.03 3.47-5.03 3.47-8.58z"/>
                  <path fill="#34A853" d="M12.055 23.5c3.14 0 5.78-1.04 7.7-2.82l-3.77-2.93c-1.04.7-2.37 1.12-3.93 1.12-3.01 0-5.56-2.03-6.47-4.77H1.97v3.01c1.9 3.76 5.79 6.39 10.085 6.39z"/>
                  <path fill="#FBBC05" d="M5.585 14.1c-.23-.7-.36-1.45-.36-2.22s.13-1.52.36-2.22V6.65h-3.61c-.74 1.45-1.15 3.08-1.15 4.78s.41 3.33 1.15 4.78l3.61-2.11z"/>
                  <path fill="#EA4335" d="M12.055 5.38c1.7 0 3.22.58 4.42 1.73l2.63-2.63c-1.97-1.84-4.61-2.98-7.05-2.98-4.295 0-8.185 2.63-10.085 6.39l3.61 2.11c.91-2.74 3.46-4.62 6.475-4.62z"/>
                </svg>
                使用 Google 登录
              </button>
              <div className="relative mb-6">
                <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-border"></div></div>
                <div className="relative flex justify-center text-sm"><span className="px-4 bg-card text-muted-foreground">或使用邮箱</span></div>
              </div>
            </>
          )}

          {/* Email/Password Form */}
          {isInitialMode && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-card-foreground mb-2">邮箱地址</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com"
                    className="w-full pl-11 pr-4 py-3 rounded-xl border-2 border-border focus:border-primary focus:outline-none transition-colors" />
                </div>
              </div>
              {mode !== 'forgot' && (
                <div>
                  <label className="block text-sm font-medium text-card-foreground mb-2">密码</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="请输入密码"
                      className="w-full pl-11 pr-4 py-3 rounded-xl border-2 border-border focus:border-primary focus:outline-none transition-colors" />
                  </div>
                </div>
              )}
              <div className="flex gap-4 pt-2">
                {mode === 'login' && (
                  <>
                    <button onClick={handlePasswordLogin} disabled={loading}
                      className="flex-1 bg-primary text-primary-foreground py-3 rounded-xl font-semibold hover:shadow-lg transition-all cursor-pointer disabled:opacity-50">
                      {loading ? '登录中...' : '登录'}
                    </button>
                    <button onClick={() => { setMode('login-code'); setError(''); setSuccess('') }}
                      className="flex-1 bg-secondary text-secondary-foreground py-3 rounded-xl font-semibold hover:shadow-md transition-all cursor-pointer">
                      验证码登录
                    </button>
                  </>
                )}
                {mode === 'register' && (
                  <button onClick={handleSendCode} disabled={loading || !email}
                    className="w-full bg-primary text-primary-foreground py-3 rounded-xl font-semibold hover:shadow-lg transition-all cursor-pointer disabled:opacity-50">
                    发送验证码
                  </button>
                )}
                {mode === 'forgot' && (
                  <button onClick={handleSendCode} disabled={loading || !email}
                    className="w-full bg-primary text-primary-foreground py-3 rounded-xl font-semibold hover:shadow-lg transition-all cursor-pointer disabled:opacity-50">
                    {loading ? '发送中...' : '发送重置邮件'}
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Code Verification Form */}
          {isCodeMode && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-card-foreground mb-2">验证码</label>
                <input type="text" value={code} onChange={(e) => setCode(e.target.value)} placeholder="请输入 6 位验证码" maxLength={6}
                  className="w-full px-4 py-3 rounded-xl border-2 border-border focus:border-primary focus:outline-none transition-colors text-center text-2xl tracking-widest" />
              </div>
              <button onClick={mode === 'login-code' ? handleVerifyAndLogin : handleVerifyAndRegister}
                disabled={loading || code.length < 6}
                className="w-full bg-primary text-primary-foreground py-3 rounded-xl font-semibold hover:shadow-lg transition-all cursor-pointer disabled:opacity-50">
                {loading ? '验证中...' : '验证并登录'}
              </button>
              <button onClick={() => { setMode(mode === 'login-code' ? 'login' : 'register'); setCode(''); setError(''); setSuccess('') }}
                className="w-full text-muted-foreground py-2 hover:text-primary transition-colors cursor-pointer">
                返回修改邮箱
              </button>
            </div>
          )}

          {/* Footer Links */}
          <div className="mt-8 text-center space-y-2">
            {mode === 'login' && (
              <>
                <p className="text-sm text-muted-foreground">
                  还没有账号？
                  <button onClick={() => { setMode('register'); setError(''); setSuccess('') }} className="text-primary font-semibold ml-1 cursor-pointer">立即注册</button>
                </p>
                <p className="text-sm">
                  <button onClick={() => { setMode('forgot'); setError(''); setSuccess('') }} className="text-primary hover:underline cursor-pointer">忘记密码？</button>
                </p>
              </>
            )}
            {(mode === 'register' || mode === 'forgot') && (
              <p className="text-sm text-muted-foreground">
                已有账号？
                <button onClick={() => { setMode('login'); setError(''); setSuccess('') }} className="text-primary font-semibold ml-1 cursor-pointer">立即登录</button>
              </p>
            )}
          </div>
        </div>
      </FadeIn>
    </div>
  )
}
