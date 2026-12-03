import { cn } from '@/lib/utils'

interface InfoSectionProps {
  title: string
  children: React.ReactNode
  className?: string
}

// 안내 페이지의 제목 + 본문 블록 (소개·제공 범위·개인정보 공용)
export function InfoSection({ title, children, className }: InfoSectionProps) {
  return (
    <section className={cn('space-y-3', className)}>
      <h2 className="text-xl font-semibold">{title}</h2>
      <div className="space-y-2 text-sm leading-relaxed break-keep text-muted-foreground sm:text-base">
        {children}
      </div>
    </section>
  )
}
