import { useState } from 'react'
import { FadeIn, fadeUp, fadeIn } from '@/components/MotionPrimitives'
import { MessageCircle, Lightbulb, AlertTriangle, ChevronRight } from 'lucide-react'

const guidanceCategories = [
  {
    id: 'greeting',
    title: '打招呼话术',
    icon: '👋',
    color: 'from-blue-400 to-cyan-400',
    tips: [
      '今天天气真好，你那边怎么样？',
      '刚看到一个有意思的东西，想分享给你',
      '早安！今天也要开心哦~',
    ],
  },
  {
    id: 'date',
    title: '约会建议',
    icon: '💕',
    color: 'from-pink-400 to-rose-400',
    tips: [
      '选择对方感兴趣的活动',
      '提前规划好路线和时间',
      '准备小惊喜会让对方感动',
    ],
  },
  {
    id: 'conflict',
    title: '冲突处理',
    icon: '🤝',
    color: 'from-amber-400 to-orange-400',
    tips: [
      '先冷静下来，不要在气头上说话',
      '倾听对方的想法，不要急着反驳',
      '承认自己的错误，不要固执己见',
      '找到问题的根源，而不是纠结表面',
    ],
  },
  {
    id: 'intimacy',
    title: '增进感情',
    icon: '✨',
    color: 'from-violet-400 to-purple-400',
    tips: [
      '定期安排只属于两人的约会时间',
      '记住对方的小习惯和喜好',
      '主动表达感谢和赞美',
      '一起尝试新事物，创造共同回忆',
    ],
  },
]

const stageAdvice = {
  acquaitance: [
    '保持真诚，展现真实的自己',
    '找到共同话题，建立连接',
    '适度关心，不要过于热情',
  ],
  ambiguity: [
    '适当暧昧，但别让对方猜不透',
    '制造独处机会，拉近关系',
    '观察对方反应，尊重边界',
  ],
  passionate: [
    '保持新鲜感，不断制造惊喜',
    '深度沟通，了解彼此价值观',
    '适度空间，不要过于黏腻',
  ],
  stable: [
    '建立日常仪式感，如每晚通话',
    '一起规划未来，设定共同目标',
    '保持独立，互相支持成长',
  ],
  longterm: [
    '定期复盘关系，及时调整',
    '保持激情，不要陷入平淡',
    '共同面对困难，携手成长',
  ],
}

export default function GuidancePage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const currentStage = 'passionate'

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border px-4 py-4">
        <div className="container mx-auto max-w-6xl flex items-center gap-3">
          <button onClick={() => window.history.back()} className="p-2 hover:bg-muted rounded-lg cursor-pointer">
            ←
          </button>
          <h1 className="text-2xl font-bold text-card-foreground">💬 沟通指导</h1>
        </div>
      </header>

      <main className="container mx-auto max-w-6xl px-4 py-8">
        <FadeIn variants={fadeUp}>
          {/* Current Stage Advice */}
          <div className="bg-gradient-to-r from-primary/10 to-info/10 rounded-2xl p-6 mb-8">
            <div className="flex items-center gap-3 mb-4">
              <Lightbulb className="w-6 h-6 text-primary" />
              <h2 className="text-xl font-bold text-card-foreground">当前阶段建议</h2>
            </div>
            <div className="space-y-3">
              {stageAdvice[currentStage as keyof typeof stageAdvice].map((tip, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3 bg-card/80 rounded-xl">
                  <span className="text-primary mt-0.5">•</span>
                  <p className="text-card-foreground">{tip}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Categories */}
          <h2 className="text-2xl font-bold text-foreground mb-6">分类指导</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {guidanceCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(selectedCategory === cat.id ? null : cat.id)}
                className={`bg-card rounded-2xl p-6 shadow-md hover:shadow-xl transition-all text-left cursor-pointer ${selectedCategory === cat.id ? 'ring-2 ring-primary' : ''}`}
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className={`p-3 bg-gradient-to-br ${cat.color} rounded-xl text-2xl`}>
                    {cat.icon}
                  </div>
                  <h3 className="text-xl font-bold text-card-foreground">{cat.title}</h3>
                </div>
                <p className="text-muted-foreground mb-3">点击查看详细建议</p>
                <ChevronRight className={`w-5 h-5 text-muted-foreground transition-transform ${selectedCategory === cat.id ? 'rotate-90' : ''}`} />
              </button>
            ))}
          </div>

          {/* Expanded Tips */}
          {selectedCategory && (
            <FadeIn>
              <div className="bg-card rounded-2xl p-6 shadow-lg">
                <h3 className="text-xl font-bold text-card-foreground mb-4">
                  {guidanceCategories.find(c => c.id === selectedCategory)?.title} - 详细建议
                </h3>
                <div className="space-y-4">
                  {guidanceCategories.find(c => c.id === selectedCategory)?.tips.map((tip, idx) => (
                    <div key={idx} className="flex items-start gap-4 p-4 bg-muted/50 rounded-xl">
                      <div className="w-8 h-8 bg-primary/20 text-primary rounded-full flex items-center justify-center font-bold flex-shrink-0">
                        {idx + 1}
                      </div>
                      <p className="text-card-foreground">{tip}</p>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          )}

          {/* Emergency Conflict Helper */}
          <div className="bg-destructive/5 border-2 border-destructive/20 rounded-2xl p-6 mt-8">
            <div className="flex items-center gap-3 mb-4">
              <AlertTriangle className="w-6 h-6 text-destructive" />
              <h3 className="text-xl font-bold text-card-foreground">冲突应对速查</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-card rounded-xl">
                <h4 className="font-bold text-card-foreground mb-2">✅ 该做的</h4>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>• 冷静后再沟通</li>
                  <li>• 用"我"表达感受</li>
                  <li>• 倾听并确认理解</li>
                  <li>• 寻找共赢方案</li>
                </ul>
              </div>
              <div className="p-4 bg-card rounded-xl">
                <h4 className="font-bold text-card-foreground mb-2">❌ 不该做的</h4>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>• 冷战或逃避</li>
                  <li>• 翻旧账攻击人</li>
                  <li>• 说"你总是..."</li>
                  <li>• 在公开场合争吵</li>
                </ul>
              </div>
            </div>
          </div>
        </FadeIn>
      </main>
    </div>
  )
}
