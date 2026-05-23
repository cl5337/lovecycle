import { useState } from 'react'
import { FadeIn, fadeUp, fadeIn } from '@/components/MotionPrimitives'
import { User, Heart, Bell, Shield, Save } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/lib/AuthContext'

export default function SettingsPage() {
  const { user, signOut } = useAuth()
  const [partnerName, setPartnerName] = useState('')
  const [startDate, setStartDate] = useState('')
  const [currentStage, setCurrentStage] = useState('passionate')
  const [notifications, setNotifications] = useState(true)
  const [emailReminders, setEmailReminders] = useState(true)
  const [saving, setSaving] = useState(false)

  const stages = [
    { value: 'acquaintance', label: '👋 相识期' },
    { value: 'ambiguity', label: '😊 暧昧期' },
    { value: 'passionate', label: '💕 热恋期' },
    { value: 'stable', label: '🏠 稳定期' },
    { value: 'longterm', label: '💍 长期关系' },
  ]

  async function handleSave() {
    setSaving(true)
    // Simulate save
    await new Promise(resolve => setTimeout(resolve, 1000))
    setSaving(false)
    alert('保存成功！')
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border px-4 py-4">
        <div className="container mx-auto max-w-6xl flex items-center gap-3">
          <button onClick={() => window.history.back()} className="p-2 hover:bg-muted rounded-lg cursor-pointer">
            ←
          </button>
          <h1 className="text-2xl font-bold text-card-foreground">⚙️ 设置</h1>
        </div>
      </header>

      <main className="container mx-auto max-w-6xl px-4 py-8">
        <FadeIn variants={fadeUp}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Profile Section */}
            <div className="bg-card rounded-2xl p-6 shadow-md">
              <div className="flex items-center gap-3 mb-6">
                <User className="w-6 h-6 text-primary" />
                <h2 className="text-xl font-bold text-card-foreground">个人信息</h2>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">用户名</label>
                  <input
                    type="text"
                    value={user?.name || ''}
                    disabled
                    className="w-full px-4 py-2 rounded-xl border-2 border-border bg-muted/50 cursor-not-allowed"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">邮箱</label>
                  <input
                    type="email"
                    value={user?.email || ''}
                    disabled
                    className="w-full px-4 py-2 rounded-xl border-2 border-border bg-muted/50 cursor-not-allowed"
                  />
                </div>
              </div>
            </div>

            {/* Couple Profile */}
            <div className="bg-card rounded-2xl p-6 shadow-md">
              <div className="flex items-center gap-3 mb-6">
                <Heart className="w-6 h-6 text-primary" />
                <h2 className="text-xl font-bold text-card-foreground">情侣档案</h2>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">对方昵称</label>
                  <input
                    type="text"
                    value={partnerName}
                    onChange={(e) => setPartnerName(e.target.value)}
                    placeholder="TA 的名字"
                    className="w-full px-4 py-2 rounded-xl border-2 border-border focus:border-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">开始日期</label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full px-4 py-2 rounded-xl border-2 border-border focus:border-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">当前阶段</label>
                  <div className="grid grid-cols-2 gap-2">
                    {stages.map((s) => (
                      <button
                        key={s.value}
                        type="button"
                        onClick={() => setCurrentStage(s.value)}
                        className={`px-3 py-2 rounded-xl border-2 transition-all cursor-pointer text-sm ${
                          currentStage === s.value
                            ? 'border-primary bg-primary/10 text-primary font-medium'
                            : 'border-border hover:border-primary/50'
                        }`}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Notification Settings */}
            <div className="bg-card rounded-2xl p-6 shadow-md">
              <div className="flex items-center gap-3 mb-6">
                <Bell className="w-6 h-6 text-primary" />
                <h2 className="text-xl font-bold text-card-foreground">通知设置</h2>
              </div>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-card-foreground">浏览器通知</p>
                    <p className="text-sm text-muted-foreground">接收纪念日提醒</p>
                  </div>
                  <button
                    onClick={() => setNotifications(!notifications)}
                    className={`w-12 h-6 rounded-full transition-colors cursor-pointer relative ${
                      notifications ? 'bg-primary' : 'bg-muted'
                    }`}
                  >
                    <div
                      className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${
                        notifications ? 'translate-x-6.5' : 'translate-x-0.5'
                      }`}
                    ></div>
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-card-foreground">邮件提醒</p>
                    <p className="text-sm text-muted-foreground">重要日期邮件通知</p>
                  </div>
                  <button
                    onClick={() => setEmailReminders(!emailReminders)}
                    className={`w-12 h-6 rounded-full transition-colors cursor-pointer relative ${
                      emailReminders ? 'bg-primary' : 'bg-muted'
                    }`}
                  >
                    <div
                      className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${
                        emailReminders ? 'translate-x-6.5' : 'translate-x-0.5'
                      }`}
                    ></div>
                  </button>
                </div>
              </div>
            </div>

            {/* Privacy & Security */}
            <div className="bg-card rounded-2xl p-6 shadow-md">
              <div className="flex items-center gap-3 mb-6">
                <Shield className="w-6 h-6 text-primary" />
                <h2 className="text-xl font-bold text-card-foreground">隐私与安全</h2>
              </div>
              <div className="space-y-3">
                <button className="w-full text-left p-3 hover:bg-muted rounded-xl transition-colors cursor-pointer">
                  <p className="font-medium text-card-foreground">更改密码</p>
                  <p className="text-sm text-muted-foreground">修改登录密码</p>
                </button>
                <button className="w-full text-left p-3 hover:bg-muted rounded-xl transition-colors cursor-pointer">
                  <p className="font-medium text-card-foreground">导出数据</p>
                  <p className="text-sm text-muted-foreground">下载所有记录数据</p>
                </button>
                <button className="w-full text-left p-3 hover:bg-destructive/10 rounded-xl transition-colors cursor-pointer">
                  <p className="font-medium text-destructive">删除账号</p>
                  <p className="text-sm text-muted-foreground">永久删除所有数据</p>
                </button>
              </div>
            </div>
          </div>

          {/* Save Button */}
          <div className="mt-8 flex justify-end gap-3">
            <Button
              onClick={handleSave}
              disabled={saving}
              className="cursor-pointer"
            >
              <Save className="w-4 h-4 mr-2" />
              {saving ? '保存中...' : '保存设置'}
            </Button>
          </div>

          {/* Sign Out */}
          <div className="mt-8 text-center">
            <Button
              onClick={signOut}
              variant="destructive"
              className="cursor-pointer"
            >
              退出登录
            </Button>
          </div>
        </FadeIn>
      </main>
    </div>
  )
}
