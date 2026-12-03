import Link from 'next/link'

import { infoLinks } from '@/lib/site'
import { cn } from '@/lib/utils'

interface InfoLinksProps {
  className?: string
}

// 안내 페이지(소개·제공 범위·개인정보) 링크 목록 (푸터 공용)
export function InfoLinks({ className }: InfoLinksProps) {
  return (
    <nav
      aria-label="서비스 안내"
      className={cn('flex flex-wrap justify-center gap-x-4 gap-y-1', className)}
    >
      {infoLinks.map(({ href, label }) => (
        <Link
          key={href}
          href={href}
          className="underline-offset-4 hover:underline"
        >
          {label}
        </Link>
      ))}
    </nav>
  )
}
