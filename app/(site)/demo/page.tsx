import type { Metadata } from 'next'
import { CircleAlert, Info } from 'lucide-react'

import { AnalyticsScripts } from '@/components/analytics/analytics-scripts'
import { ClickTracker } from '@/components/analytics/click-tracker'
import { TrackView } from '@/components/analytics/track-view'
import { InvoiceView } from '@/components/invoice/invoice-view'
import { PageContainer } from '@/components/layout/page-container'
import { StatusCard } from '@/components/layout/status-card'
import { LeadFormCard } from '@/components/lp/lead-form-card'
import { DEMO_PDF_PATH } from '@/lib/analytics/events'
import { parseVariant } from '@/lib/analytics/variant'
import { getDemoInvoice } from '@/lib/demo-invoice'
import { getLeadFormUrl } from '@/lib/lead-form'

// 빌드 시점에 노션을 호출하지 않도록 항상 요청 시 렌더링
export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: '데모 견적서',
  robots: { index: false, follow: false },
}

interface DemoPageProps {
  searchParams: Promise<{ v?: string | string[] }>
}

// 데모 견적서: 토큰 없이 열리는 가상 견적서 (광고 퍼널 2단계)
// 토큰은 서버가 환경변수로 조회하므로 URL과 분석 스크립트에 노출되지 않습니다.
export default async function DemoPage({ searchParams }: DemoPageProps) {
  const { v } = await searchParams
  const variant = parseVariant(v)
  const result = await getDemoInvoice()

  // 실패 시에는 분석 컴포넌트를 렌더하지 않음 (실패 화면은 측정 대상이 아님)
  if (!result.ok) {
    return (
      <StatusCard
        icon={CircleAlert}
        tone="warning"
        title="데모 견적서를 불러오지 못했습니다"
        description="잠시 후 다시 시도해 주세요. 문제가 계속되면 나중에 다시 방문해 주세요."
      />
    )
  }

  const leadFormUrl = getLeadFormUrl()

  return (
    <>
      <AnalyticsScripts />
      <TrackView event="demo_view" variant={variant} />
      <ClickTracker variant={variant} />
      <PageContainer className="space-y-6">
        {/* 가상 데이터 안내 배너 (라이트/다크 모두 읽히도록 amber 톤) */}
        <div
          role="note"
          className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200"
        >
          <Info className="mt-0.5 size-4 shrink-0" aria-hidden />
          <p>
            <span className="font-semibold">가상 데이터입니다.</span> 이
            견적서는 서비스 체험용 예시이며 실제 거래와 무관합니다.
          </p>
        </div>
        <InvoiceView
          invoice={result.invoice}
          pdfHref={DEMO_PDF_PATH}
          showInquiryNote={false}
        />
        {leadFormUrl ? (
          <LeadFormCard
            href={leadFormUrl}
            position="demo"
            buttonLabel="사용 의향 남기기"
          />
        ) : null}
      </PageContainer>
    </>
  )
}
