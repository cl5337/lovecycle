import { FadeIn } from './MotionPrimitives'

export default function Navbar() {
  return (
    <nav className="bg-card/80 backdrop-blur-md border-b border-border sticky top-0 z-50">
      <div className="container mx-auto max-w-6xl px-4 py-4 flex items-center justify-between">
        <a href="/" className="flex items-center gap-3">
          <span className="text-3xl">💕</span>
          <span className="text-xl font-bold text-card-foreground">LoveCycle</span>
        </a>
        <div className="flex items-center gap-3">
          <a
            href="/login"
            className="px-4 py-2 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
          >
            登录
          </a>
          <a
            href="/login"
            className="px-6 py-2 bg-primary text-primary-foreground rounded-full font-medium hover:shadow-lg transition-all cursor-pointer hover:scale-105"
          >
            开始使用
          </a>
        </div>
      </div>
    </nav>
  )
}
