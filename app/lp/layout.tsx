import type { Metadata } from 'next'
import { FileText } from 'lucide-react'

import { AnalyticsScripts } from '@/components/analytics/analytics-scripts'
import { InfoLinks } from '@/components/site/info-links'
import { containerWidthClass, siteConfig } from '@/lib/site'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  title: '노션 견적서를 링크 하나로',
  description:
    '노션으로 견적서를 쓰는 프리랜서·1인 사업자를 위한 견적서 공유 서비스. 링크 하나로 열어 보고 PDF로 저장합니다.',
  robots: { index: false, follow: false },
}

// 광고 랜딩 레이아웃: (site) 그룹 밖이라 Navbar/Footer 없이 최소 헤더와 고지 푸터만 둡니다.
// GA4는 이 레이아웃(/lp)과 /demo 페이지에만 로드합니다.
export default function LandingLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <AnalyticsScripts />
      <header className="w-full border-b border-border/40">
        <div className={cn(containerWidthClass, 'flex h-14 items-center')}>
          <div className="flex items-center gap-2 font-bold">
            <FileText className="size-5 text-primary" aria-hidden />
            <span>{siteConfig.name}</span>
          </div>
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="border-t border-border/40">
        <div
          className={cn(
            containerWidthClass,
            'py-6 text-center text-xs leading-relaxed break-keep text-muted-foreground'
          )}
        >
          <p>
            이 페이지는 개념검증 단계 서비스의 광고 효과 측정 테스트용입니다.
            방문 통계를 위해 Google Analytics(GA4)를 사용하며, 사용 의향
            폼(Google Forms)에서는 입력하신 항목만 수집합니다. 데모 견적서는
            가상 데이터입니다.
          </p>
          <InfoLinks className="mt-3" />
        </div>
      </footer>
    </>
  )
}
