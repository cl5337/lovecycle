import { useState } from 'react'
import { FadeIn, fadeUp, fadeIn } from '@/components/MotionPrimitives'
import { Plus, Trash2, Edit2, Gift } from 'lucide-react'
import { Button } from '@/components/ui/button'

// Mock data
const mockMilestones = [
  { id: 1, title: '第一次约会', date: '2026-01-14', type: 'date', notified: false },
  { id: 2, title: '交往 100 天', date: '2026-04-24', type: 'milestone', notified: true },
  { id: 3, title: '交往 4 个月', date: '2026-05-25', type: 'milestone', notified: false },
  { id: 4, title: '对方生日', date: '2026-08-10', type: 'birthday', notified: false },
]

export default function MilestonesPage() {
  const [showForm, setShowForm] = useState(false)
  const [milestones] = useState(mockMilestones)

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'date': return '💕'
      case 'milestone': return '🎉'
      case 'birthday': return '🎂'
      default: return '📅'
    }
  }

  const getTypeText = (type: string) => {
    switch (type) {
      case 'date': return '约会'
      case 'milestone': return '纪念日'
      case 'birthday': return '生日'
      default: return '其他'
    }
  }

  const getDaysUntil = (dateStr: string) => {
    const today = new Date()
    const target = new Date(dateStr)
    const diff = Math.ceil((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
    if (diff === 0) return '今天'
    if (diff > 0) return `${diff} 天后`
    return `${Math.abs(diff)} 天前`
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-card border-b border-border px-4 py-4">
        <div className="container mx-auto max-w-6xl flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={() => window.history.back()} className="p-2 hover:bg-muted rounded-lg cursor-pointer">←</button>
            <h1 className="text-2xl font-bold text-card-foreground">📅 纪念日管理</h1>
          </div>
          <Button onClick={() => setShowForm(!showForm)} className="cursor-pointer">
            <Plus className="w-4 h-4 mr-2" />添加提醒
          </Button>
        </div>
      </header>

      <main className="container mx-auto max-w-6xl px-4 py-8">
        <FadeIn>
          {showForm && (
            <div className="bg-card rounded-2xl p-6 shadow-md mb-8">
              <h2 className="text-xl font-bold text-card-foreground mb-4">添加新提醒</h2>
              <form className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">标题</label>
                    <input type="text" placeholder="例如：交往周年纪念日" className="w-full px-4 py-2 rounded-xl border-2 border-border focus:border-primary focus:outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">日期</label>
                    <input type="date" className="w-full px-4 py-2 rounded-xl border-2 border-border focus:border-primary focus:outline-none" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">类型</label>
                  <div className="flex gap-3">
                    {[
                      { value: 'date', label: '💕 约会' },
                      { value: 'milestone', label: '🎉 纪念日' },
                      { value: 'birthday', label: '🎂 生日' },
                    ].map((opt) => (
                      <button key={opt.value} type="button" className="px-4 py-2 rounded-xl border-2 border-border hover:border-primary transition-colors cursor-pointer">
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex gap-3">
                  <Button type="submit" className="cursor-pointer">保存提醒</Button>
                  <Button type="button" variant="outline" onClick={() => setShowForm(false)} className="cursor-pointer">取消</Button>
                </div>
              </form>
            </div>
          )}

          <div className="mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-4">⏰ 即将到来</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {milestones
                .filter((m) => new Date(m.date) >= new Date())
                .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
                .slice(0, 2)
                .map((m) => (
                  <div key={m.id} className="bg-gradient-to-br from-primary/10 to-info/10 rounded-2xl p-6 shadow-md">
                    <div className="text-4xl mb-3">{getTypeIcon(m.type)}</div>
                    <h3 className="text-xl font-bold text-card-foreground mb-2">{m.title}</h3>
                    <p className="text-2xl font-bold text-primary mb-1">{getDaysUntil(m.date)}</p>
                    <p className="text-sm text-muted-foreground">{m.date}</p>
                  </div>
                ))}
            </div>
          </div>

          <h2 className="text-2xl font-bold text-foreground mb-4">📋 所有提醒</h2>
          <div className="space-y-4">
            {milestones.map((m) => (
              <div key={m.id} className="bg-card rounded-2xl p-6 shadow-md hover:shadow-lg transition-all">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="text-3xl">{getTypeIcon(m.type)}</div>
                    <div>
                      <h3 className="text-lg font-bold text-card-foreground">{m.title}</h3>
                      <div className="flex items-center gap-3 text-sm text-muted-foreground">
                        <span>📅 {m.date}</span>
                        <span>·</span>
                        <span>{getTypeText(m.type)}</span>
                        <span>·</span>
                        <span className={new Date(m.date) >= new Date() ? 'text-primary font-medium' : 'text-muted-foreground'}>
                          {getDaysUntil(m.date)}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button className="p-2 hover:bg-muted rounded-lg cursor-pointer transition-colors">
                      <Gift className="w-4 h-4 text-muted-foreground" />
                    </button>
                    <button className="p-2 hover:bg-muted rounded-lg cursor-pointer transition-colors">
                      <Edit2 className="w-4 h-4 text-muted-foreground" />
                    </button>
                    <button className="p-2 hover:bg-destructive/10 rounded-lg cursor-pointer transition-colors">
                      <Trash2 className="w-4 h-4 text-destructive" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </FadeIn>
      </main>
    </div>
  )
}
