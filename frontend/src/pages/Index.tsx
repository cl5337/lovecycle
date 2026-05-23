import { FadeIn, Stagger, fadeUp, fadeIn } from '@/components/MotionPrimitives'
import { Heart, MessageCircle, Calendar, TrendingUp, ArrowRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Navbar from '@/components/Navbar'

export default function Index() {
  const navigate = useNavigate()

  const features = [
    {
      icon: <Heart className="w-8 h-8 text-primary" />,
      title: '恋爱阶段管理',
      desc: '从相识、暧昧到长期关系，清晰追踪每个关键阶段',
    },
    {
      icon: <MessageCircle className="w-8 h-8 text-primary" />,
      title: '沟通技巧指导',
      desc: 'AI 智能提供话术建议、冲突处理和增进感情的方法',
    },
    {
      icon: <Calendar className="w-8 h-8 text-primary" />,
      title: '纪念日与提醒',
      desc: '重要日期管理、礼物建议和约会规划提醒',
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-primary" />,
      title: '情感记录分析',
      desc: '记录约会和心情，AI 分析关系健康度趋势',
    },
  ]

  const stages = [
    { name: '相识期', emoji: '👋', desc: '初次接触，建立印象' },
    { name: '暧昧期', emoji: '😊', desc: '暧昧升温，试探心意' },
    { name: '热恋期', emoji: '💕', desc: '甜蜜热烈，如胶似漆' },
    { name: '稳定期', emoji: '🏠', desc: '平淡温暖，稳定陪伴' },
    { name: '长期关系', emoji: '💍', desc: '承诺未来，共同成长' },
  ]

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-accent/30 to-background text-foreground py-20 px-4">
        <div className="container mx-auto max-w-6xl relative z-10">
          <FadeIn variants={fadeUp}>
            <div className="text-center">
              <div className="text-6xl mb-6 animate-float">💕</div>
              <h1 className="text-5xl md:text-7xl font-bold mb-6">
                恋爱全周期
                <span className="block text-4xl md:text-6xl mt-2 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">辅助系统</span>
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-muted-foreground max-w-2xl mx-auto">
                从相识到白首，用科技守护每一段浪漫旅程
              </p>
              <div className="flex gap-4 justify-center flex-wrap">
                <button
                  onClick={() => navigate('/login')}
                  className="bg-primary text-primary-foreground px-8 py-3 rounded-full font-semibold text-lg hover:shadow-xl transition-all cursor-pointer hover:scale-105"
                >
                  免费开始
                  <ArrowRight className="inline-block ml-2 w-5 h-5" />
                </button>
                <button
                  onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
                  className="bg-card text-card-foreground px-8 py-3 rounded-full font-semibold text-lg hover:shadow-xl transition-all cursor-pointer border-2 border-border"
                >
                  了解更多
                </button>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Decorative hearts */}
        <div className="absolute top-20 left-10 text-4xl animate-float opacity-20">💕</div>
        <div className="absolute bottom-20 right-10 text-6xl animate-float opacity-20" style={{ animationDelay: '1s' }}>💖</div>
        <div className="absolute top-40 right-20 text-3xl animate-float opacity-20" style={{ animationDelay: '2s' }}>💗</div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 bg-background">
        <div className="container mx-auto max-w-6xl">
          <FadeIn variants={fadeUp} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              核心功能
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              全方位辅助您的恋爱旅程，让爱情更加美好
            </p>
          </FadeIn>

          <Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, idx) => (
              <div key={idx} className="bg-card p-8 rounded-2xl shadow-md hover:shadow-xl transition-all cursor-pointer hover:-translate-y-2">
                <div className="mb-6 p-4 bg-primary/10 rounded-xl inline-block">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-card-foreground mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Stages Section */}
      <section className="py-20 px-4 bg-accent/30">
        <div className="container mx-auto max-w-6xl">
          <FadeIn variants={fadeUp} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              恋爱五阶段
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              每个阶段都有专属的指导和建议
            </p>
          </FadeIn>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-primary/30 -translate-x-1/2 hidden md:block"></div>

            <Stagger className="space-y-12">
              {stages.map((stage, idx) => (
                <div key={idx} className={`flex items-center gap-8 ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  <div className="flex-1 bg-card p-8 rounded-2xl shadow-md hover:shadow-lg transition-all">
                    <div className="text-4xl mb-4">{stage.emoji}</div>
                    <h3 className="text-2xl font-bold text-card-foreground mb-2">
                      {stage.name}
                    </h3>
                    <p className="text-muted-foreground">{stage.desc}</p>
                  </div>
                  <div className="hidden md:flex w-12 h-12 bg-primary rounded-full items-center justify-center text-white font-bold text-lg relative z-10">
                    {idx + 1}
                  </div>
                  <div className="flex-1"></div>
                </div>
              ))}
            </Stagger>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-primary text-primary-foreground">
        <div className="container mx-auto max-w-4xl text-center">
          <FadeIn variants={fadeUp}>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              准备好开始了吗？
            </h2>
            <p className="text-xl mb-8 text-primary-foreground/90">
              加入我们，让科技守护每一份爱情
            </p>
            <button
              onClick={() => navigate('/login')}
              className="bg-white text-primary px-10 py-4 rounded-full font-bold text-xl hover:shadow-2xl transition-all cursor-pointer hover:scale-105"
            >
              免费开始使用
            </button>
          </FadeIn>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 bg-card border-t border-border text-center">
        <p className="text-muted-foreground">© 2026 LoveCycle 恋爱全周期辅助系统 | 用科技守护爱情</p>
      </footer>
    </div>
  )
}
