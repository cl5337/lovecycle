import { FadeIn, fadeUp, fadeIn } from '@/components/MotionPrimitives'
import { Heart, Calendar, MessageCircle, TrendingUp, ChevronRight } from 'lucide-react'

const stageConfig = {
  acquaitance: { name: '相识期', emoji: '👋', color: 'from-blue-400 to-cyan-400', progress: 20 },
  ambiguity: { name: '暧昧期', emoji: '😊', color: 'from-pink-400 to-rose-400', progress: 40 },
  passionate: { name: '热恋期', emoji: '💕', color: 'from-red-400 to-pink-500', progress: 60 },
  stable: { name: '稳定期', emoji: '🏠', color: 'from-amber-400 to-orange-400', progress: 80 },
  longterm: { name: '长期关系', emoji: '💍', color: 'from-violet-400 to-purple-500', progress: 100 },
}

export default function Dashboard() {
  const currentStage = 'passionate'
  const stageInfo = stageConfig[currentStage as keyof typeof stageConfig]
  const daysTogether = 128
  const upcomingEvents = [
    { id: 1, title: '交往 4 个月纪念日', date: '3天后', type: 'milestone' },
    { id: 2, title: '周五晚餐约会', date: '明天', type: 'date' },
  ]

  const quickActions = [
    { icon: <Heart className="w-6 h-6" />, title: '记录约会', desc: '记录美好时刻', path: '/dates' },
    { icon: <MessageCircle className="w-6 h-6" />, title: '沟通指导', desc: '获取话术建议', path: '/guidance' },
    { icon: <Calendar className="w-6 h-6" />, title: '纪念日', desc: '管理重要日期', path: '/milestones' },
    { icon: <TrendingUp className="w-6 h-6" />, title: '关系分析', desc: '查看健康度', path: '/analysis' },
  ]

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <FadeIn variants={fadeUp}>
        {/* Welcome Section */}
        <div className={`bg-gradient-to-r ${stageInfo.color} rounded-3xl p-8 mb-8 text-white relative overflow-hidden`}>
          <div className="relative z-10">
            <h2 className="text-3xl font-bold mb-2">💕 下午好！</h2>
            <p className="text-white/90 text-lg mb-6">你们正处于 <span className="font-bold">{stageInfo.name}</span>，已相伴 {daysTogether} 天</p>
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 max-w-md">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">恋爱进度</span>
                <span className="text-sm">{stageInfo.progress}%</span>
              </div>
              <div className="w-full bg-white/30 rounded-full h-3">
                <div
                  className="bg-white rounded-full h-3 transition-all duration-1000"
                  style={{ width: `${stageInfo.progress}%` }}
                ></div>
              </div>
              <p className="text-xs mt-2 text-white/80">下一阶段：{currentStage === 'passionate' ? '稳定期' : '长期关系'}</p>
            </div>
          </div>
          <div className="absolute right-8 top-1/2 -translate-y-1/2 text-9xl opacity-20">
            {stageInfo.emoji}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {quickActions.map((action, idx) => (
            <button
              key={idx}
              onClick={() => window.location.href = action.path}
              className="bg-card rounded-2xl p-6 shadow-md hover:shadow-xl transition-all cursor-pointer hover:-translate-y-1 text-left group"
            >
              <div className="p-3 bg-primary/10 rounded-xl inline-block mb-4 group-hover:bg-primary/20 transition-colors">
                {action.icon}
              </div>
              <h3 className="font-bold text-card-foreground mb-1">{action.title}</h3>
              <p className="text-sm text-muted-foreground">{action.desc}</p>
              <ChevronRight className="w-4 h-4 text-muted-foreground mt-3 group-hover:text-primary transition-colors" />
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Upcoming Events */}
          <div className="bg-card rounded-2xl p-6 shadow-md">
            <h3 className="text-xl font-bold text-card-foreground mb-4">📅 即将到来</h3>
            <div className="space-y-3">
              {upcomingEvents.map((event) => (
                <div key={event.id} className="flex items-center gap-4 p-4 bg-muted/50 rounded-xl">
                  <div className={`p-3 rounded-lg ${event.type === 'milestone' ? 'bg-warning/20 text-warning' : 'bg-primary/20 text-primary'}`}>
                    {event.type === 'milestone' ? '🎉' : '💕'}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-card-foreground">{event.title}</p>
                    <p className="text-sm text-muted-foreground">{event.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-card rounded-2xl p-6 shadow-md">
            <h3 className="text-xl font-bold text-card-foreground mb-4">📊 本周回顾</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-muted/50 rounded-xl">
                <div>
                  <p className="font-medium text-card-foreground">约会次数</p>
                  <p className="text-sm text-muted-foreground">本周</p>
                </div>
                <div className="text-3xl font-bold text-primary">3</div>
              </div>
              <div className="flex items-center justify-between p-4 bg-muted/50 rounded-xl">
                <div>
                  <p className="font-medium text-card-foreground">心情指数</p>
                  <p className="text-sm text-muted-foreground">平均</p>
                </div>
                <div className="text-3xl font-bold text-success">8.5</div>
              </div>
              <div className="flex items-center justify-between p-4 bg-muted/50 rounded-xl">
                <div>
                  <p className="font-medium text-card-foreground">记录天数</p>
                  <p className="text-sm text-muted-foreground">连续</p>
                </div>
                <div className="text-3xl font-bold text-info">14</div>
              </div>
            </div>
          </div>
        </div>
      </FadeIn>
    </div>
  )
}
