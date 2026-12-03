import Link from 'next/link'
import { FileDown, Link2, RefreshCw } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

import { ClickTracker } from '@/components/analytics/click-tracker'
import { TrackView } from '@/components/analytics/track-view'
import { IconBadge } from '@/components/layout/icon-badge'
import { PageContainer } from '@/components/layout/page-container'
import { LeadFormCard } from '@/components/lp/lead-form-card'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { parseVariant, type VariantParam } from '@/lib/analytics/variant'
import { getLeadFormUrl } from '@/lib/lead-form'

interface LandingPageProps {
  searchParams: Promise<{ v?: string | string[] }>
}

/** 변형별 헤드라인 (problem, default는 문제형 / result는 결과형) */
const HEADLINES: Record<VariantParam, string> = {
  problem: '견적서, 아직도 PDF 첨부로 보내세요?',
  result: '노션에 쓴 견적서를 링크 하나로 보내세요',
  default: '견적서, 아직도 PDF 첨부로 보내세요?',
}

const SUBCOPY =
  '노션으로 견적서를 쓰는 프리랜서·1인 사업자를 위한 견적서 공유 서비스. 클라이언트는 링크 하나로 열어 보고 PDF로 바로 저장합니다.'

interface Benefit {
  icon: LucideIcon
  title: string
  description: string
}

const BENEFITS: Benefit[] = [
  {
    icon: RefreshCw,
    title: '수정해도 링크는 그대로',
    description:
      '노션에서 내용을 고치면 같은 링크에서 바뀐 견적서를 볼 수 있습니다.',
  },
  {
    icon: Link2,
    title: '클라이언트는 링크만 열면 끝',
    description: '앱 설치나 파일 다운로드 없이 웹에서 바로 확인합니다.',
  },
  {
    icon: FileDown,
    title: '필요하면 PDF로 저장',
    description:
      '보관이나 인쇄가 필요할 때 버튼 하나로 PDF를 받을 수 있습니다.',
  },
]

const STEPS = [
  '노션에 견적서 작성',
  '링크를 클라이언트에게 전달',
  '클라이언트가 웹에서 확인하고 PDF 저장',
]

interface DemoCtaProps {
  variant: VariantParam
  position: 'hero' | 'bottom'
}

// 데모 견적서로 이동하는 주 CTA (전체폭, 모바일 터치 영역 48px 이상)
function DemoCta({ variant, position }: DemoCtaProps) {
  return (
    <Button asChild size="lg" className="h-12 w-full text-base">
      <Link
        href={`/demo?v=${variant}`}
        data-track="demo_click"
        data-cta-position={position}
      >
        데모 견적서 열어보기
      </Link>
    </Button>
  )
}

// 광고 랜딩: ?v= 값으로 헤드라인만 분기 (A/B 변수 1개), 동적 렌더링
export default async function LandingPage({ searchParams }: LandingPageProps) {
  const { v } = await searchParams
  const variant = parseVariant(v)
  const leadFormUrl = getLeadFormUrl()

  return (
    <>
      <TrackView event="lp_view" variant={variant} />
      <ClickTracker variant={variant} />
      <PageContainer className="space-y-10 py-10 md:py-14">
        {/* 히어로 */}
        <section className="space-y-5 text-center">
          {/* break-keep: 한글이 단어 중간에서 줄바꿈되지 않도록 */}
          <h1 className="text-3xl font-bold tracking-tight text-balance break-keep sm:text-4xl">
            {HEADLINES[variant]}
          </h1>
          <p className="text-base text-balance break-keep text-muted-foreground sm:text-lg">
            {SUBCOPY}
          </p>
          <DemoCta variant={variant} position="hero" />
          <p className="text-sm text-balance break-keep text-muted-foreground">
            가입 없이 확인 · 데모용 가상 데이터 · 개념검증 단계의 서비스입니다
          </p>
        </section>

        {/* 달라지는 점 */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">이런 점이 달라져요</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {BENEFITS.map(({ icon, title, description }) => (
              <Card key={title} className="rounded-2xl shadow-sm">
                <CardHeader className="gap-3">
                  <IconBadge icon={icon} />
                  <CardTitle className="text-base">{title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm break-keep text-muted-foreground">
                    {description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* 동작 3단계 */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">이렇게 동작해요</h2>
          <ol className="space-y-3">
            {STEPS.map((step, index) => (
              <li key={step} className="flex items-center gap-3">
                <span
                  aria-hidden
                  className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground"
                >
                  {index + 1}
                </span>
                <span className="text-sm sm:text-base">{step}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* 구글폼 보조 CTA (URL이 없으면 생략) */}
        {leadFormUrl ? (
          <LeadFormCard
            href={leadFormUrl}
            position="lead"
            buttonLabel="사용 의향 남기기"
          />
        ) : null}

        {/* 하단 반복 CTA */}
        <section>
          <DemoCta variant={variant} position="bottom" />
        </section>
      </PageContainer>
    </>
  )
}
