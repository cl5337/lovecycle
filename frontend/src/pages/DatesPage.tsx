import { useState } from 'react'
import { FadeIn, fadeUp, fadeIn } from '@/components/MotionPrimitives'
import { Plus, Trash2, Edit2, MapPin } from 'lucide-react'
import { Button } from '@/components/ui/button'

// Mock data
const mockDates = [
  { id: 1, date: '2026-05-20', location: '意大利餐厅', activity: '周年纪念晚餐', mood: 5, notes: '非常浪漫的夜晚' },
  { id: 2, date: '2026-05-15', location: '电影院', activity: '看电影', mood: 4, notes: '新上映的爱情片' },
  { id: 3, date: '2026-05-10', location: '公园', activity: '野餐', mood: 5, notes: '天气很好' },
]

export default function DatesPage() {
  const [showForm, setShowForm] = useState(false)
  const [dates] = useState(mockDates)

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-card border-b border-border px-4 py-4">
        <div className="container mx-auto max-w-6xl flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={() => window.history.back()} className="p-2 hover:bg-muted rounded-lg cursor-pointer">←</button>
            <h1 className="text-2xl font-bold text-card-foreground">💕 约会记录</h1>
          </div>
          <Button onClick={() => setShowForm(!showForm)} className="cursor-pointer">
            <Plus className="w-4 h-4 mr-2" />记录约会
          </Button>
        </div>
      </header>

      <main className="container mx-auto max-w-6xl px-4 py-8">
        <FadeIn>
          {showForm && (
            <div className="bg-card rounded-2xl p-6 shadow-md mb-8">
              <h2 className="text-xl font-bold text-card-foreground mb-4">记录新约会</h2>
              <form className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">日期</label>
                    <input type="date" className="w-full px-4 py-2 rounded-xl border-2 border-border focus:border-primary focus:outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">地点</label>
                    <input type="text" placeholder="哪里约会？" className="w-full px-4 py-2 rounded-xl border-2 border-border focus:border-primary focus:outline-none" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">活动</label>
                  <input type="text" placeholder="做了什么？" className="w-full px-4 py-2 rounded-xl border-2 border-border focus:border-primary focus:outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">心情评分</label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button key={star} type="button" className="text-3xl cursor-pointer hover:scale-110 transition-transform">
                        {star <= 3 ? '😐' : '😊'}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">备注</label>
                  <textarea rows={3} placeholder="记录美好时刻..." className="w-full px-4 py-2 rounded-xl border-2 border-border focus:border-primary focus:outline-none resize-none"></textarea>
                </div>
                <div className="flex gap-3">
                  <Button type="submit" className="cursor-pointer">保存记录</Button>
                  <Button type="button" variant="outline" onClick={() => setShowForm(false)} className="cursor-pointer">取消</Button>
                </div>
              </form>
            </div>
          )}

          <div className="space-y-4">
            {dates.map((date) => (
              <div key={date.id} className="bg-card rounded-2xl p-6 shadow-md hover:shadow-lg transition-all">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="font-medium text-card-foreground">{date.date}</span>
                      <div className="flex gap-1">
                        {Array.from({ length: date.mood }).map((_, i) => (
                          <span key={i}>❤️</span>
                        ))}
                      </div>
                    </div>
                    <h3 className="text-lg font-bold text-card-foreground mb-1">{date.activity}</h3>
                    <div className="flex items-center gap-2 text-muted-foreground mb-2">
                      <MapPin className="w-4 h-4" />
                      <span>{date.location}</span>
                    </div>
                    {date.notes && <p className="text-muted-foreground text-sm">{date.notes}</p>}
                  </div>
                  <div className="flex gap-2">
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
