import { FadeIn, fadeUp, fadeIn } from '@/components/MotionPrimitives'
import { BarChart3, TrendingUp, Calendar, Heart } from 'lucide-react'

// Mock data
const moodData = [
  { month: '1月', score: 7.5 },
  { month: '2月', score: 8.0 },
  { month: '3月', score: 7.0 },
  { month: '4月', score: 8.5 },
  { month: '5月', score: 9.0 },
]

const dateFrequency = [
  { month: '1月', count: 4 },
  { month: '2月', count: 3 },
  { month: '3月', count: 5 },
  { month: '4月', count: 6 },
  { month: '5月', count: 4 },
]

export default function AnalysisPage() {
  const maxScore = Math.max(...moodData.map(d => d.score))
  const maxCount = Math.max(...dateFrequency.map(d => d.count))

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border px-4 py-4">
        <div className="container mx-auto max-w-6xl flex items-center gap-3">
          <button onClick={() => window.history.back()} className="p-2 hover:bg-muted rounded-lg cursor-pointer">
            ←
          </button>
          <h1 className="text-2xl font-bold text-card-foreground">📊 关系分析</h1>
        </div>
      </header>

      <main className="container mx-auto max-w-6xl px-4 py-8">
        <FadeIn variants={fadeUp}>
          {/* Overview Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              { icon: <Heart className="w-6 h-6 text-red-500" />, label: '关系健康度', value: '85', unit: '分', color: 'from-red-400 to-pink-400' },
              { icon: <Calendar className="w-6 h-6 text-blue-500" />, label: '本月约会', value: '4', unit: '次', color: 'from-blue-400 to-cyan-400' },
              { icon: <TrendingUp className="w-6 h-6 text-green-500" />, label: '心情趋势', value: '↑12%', unit: '', color: 'from-green-400 to-emerald-400' },
              { icon: <BarChart3 className="w-6 h-6 text-purple-500" />, label: '记录天数', value: '128', unit: '天', color: 'from-purple-400 to-violet-400' },
            ].map((card, idx) => (
              <div key={idx} className="bg-card rounded-2xl p-6 shadow-md">
                <div className="flex items-center gap-3 mb-4">
                  <div className={`p-3 bg-gradient-to-br ${card.color} rounded-xl text-white`}>
                    {card.icon}
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-1">{card.label}</p>
                <p className="text-3xl font-bold text-card-foreground">{card.value}<span className="text-lg ml-1">{card.unit}</span></p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            {/* Mood Trend Chart */}
            <div className="bg-card rounded-2xl p-6 shadow-md">
              <h3 className="text-xl font-bold text-card-foreground mb-6">💓 心情趋势</h3>
              <div className="space-y-4">
                <div className="flex items-end gap-2 h-48">
                  {moodData.map((d, idx) => (
                    <div key={idx} className="flex-1 flex flex-col items-center gap-2">
                      <span className="text-xs text-muted-foreground">{d.score}</span>
                      <div
                        className="w-full bg-gradient-to-t from-primary to-primary/60 rounded-t-lg transition-all duration-500"
                        style={{ height: `${(d.score / 10) * 100}%` }}
                      ></div>
                      <span className="text-xs text-muted-foreground">{d.month}</span>
                    </div>
                  ))}
                </div>
                <div className="pt-4 border-t border-border">
                  <p className="text-sm text-muted-foreground">平均心情：<span className="font-bold text-primary">8.2</span> 分</p>
                </div>
              </div>
            </div>

            {/* Date Frequency Chart */}
            <div className="bg-card rounded-2xl p-6 shadow-md">
              <h3 className="text-xl font-bold text-card-foreground mb-6">💕 约会频率</h3>
              <div className="space-y-4">
                <div className="flex items-end gap-2 h-48">
                  {dateFrequency.map((d, idx) => (
                    <div key={idx} className="flex-1 flex flex-col items-center gap-2">
                      <span className="text-xs text-muted-foreground">{d.count}</span>
                      <div
                        className="w-full bg-gradient-to-t from-success to-success/60 rounded-t-lg transition-all duration-500"
                        style={{ height: `${(d.count / 10) * 100}%` }}
                      ></div>
                      <span className="text-xs text-muted-foreground">{d.month}</span>
                    </div>
                  ))}
                </div>
                <div className="pt-4 border-t border-border">
                  <p className="text-sm text-muted-foreground">月均约会：<span className="font-bold text-success">4.4</span> 次</p>
                </div>
              </div>
            </div>
          </div>

          {/* Insights */}
          <div className="bg-card rounded-2xl p-6 shadow-md">
            <h3 className="text-xl font-bold text-card-foreground mb-6">✨ 关系洞察</h3>
            <div className="space-y-4">
              {[
                { icon: '💡', title: '活跃期', desc: '你们在 4 月约会最频繁，共 6 次', color: 'bg-blue-50 border-blue-200' },
                { icon: '📈', title: '心情上升', desc: '最近一个月心情指数上升了 12%', color: 'bg-green-50 border-green-200' },
                { icon: '💕', title: '甜蜜指数', desc: '关系健康度 85 分，处于热恋期', color: 'bg-pink-50 border-pink-200' },
                { icon: '🎯', title: '建议', desc: '保持每周至少 1 次约会，关系更稳定', color: 'bg-amber-50 border-amber-200' },
              ].map((insight, idx) => (
                <div key={idx} className={`p-4 rounded-xl border ${insight.color}`}>
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">{insight.icon}</span>
                    <div>
                      <h4 className="font-bold text-card-foreground">{insight.title}</h4>
                      <p className="text-sm text-muted-foreground mt-1">{insight.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </main>
    </div>
  )
}
