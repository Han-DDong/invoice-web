// GA4 이벤트 정의와 전송 헬퍼 (클라이언트 전용으로 호출)
// 광고 시작 후에는 이벤트 이름과 파라미터 이름을 바꾸지 않습니다. (측정 정의 고정)
// 토큰, 이메일 등 개인 식별 정보는 파라미터에 넣지 않습니다.

export const ANALYTICS_EVENTS = {
  /** 광고 랜딩(/lp) 조회 */
  lpView: 'lp_view',
  /** 랜딩의 데모 견적서 버튼 클릭 */
  demoClick: 'demo_click',
  /** 데모 견적서(/demo) 조회 */
  demoView: 'demo_view',
  /** PDF 다운로드 링크 클릭 (클릭 = 시도이며 서버 성공과 다를 수 있음) */
  pdfDownload: 'pdf_download',
  /** 구글폼(사용 의향 남기기) 링크 클릭 */
  leadClick: 'lead_click',
} as const

export type AnalyticsEventName =
  (typeof ANALYTICS_EVENTS)[keyof typeof ANALYTICS_EVENTS]

/** 이벤트 파라미터 (variant는 모든 이벤트에 포함) */
export interface AnalyticsEventParams {
  variant: string
  /** 같은 버튼이 여러 위치에 있을 때 구분 (hero / bottom 등) */
  cta_position?: string
}

/** 클릭 위임이 읽는 data-track 값 (링크에 data-track 속성으로 지정) */
export type TrackableClickEvent = 'demo_click' | 'lead_click'

export function isTrackableClickEvent(
  value: string | undefined
): value is TrackableClickEvent {
  return (
    value === ANALYTICS_EVENTS.demoClick || value === ANALYTICS_EVENTS.leadClick
  )
}

/** 데모 PDF 링크 경로 (클릭 위임이 이 href를 pdf_download로 매핑) */
export const DEMO_PDF_PATH = '/demo/pdf'

declare global {
  interface Window {
    // GA4 초기화 스크립트(components/analytics/analytics-scripts.tsx)가 정의합니다.
    gtag?: (
      command: 'event',
      eventName: string,
      params?: Record<string, string | number>
    ) => void
  }
}

/**
 * GA4 이벤트를 전송합니다. gtag가 없으면(환경변수 미설정, 광고 차단 등) 조용히 무시합니다.
 * 다운로드 링크로 이동할 때 요청이 취소되지 않도록 beacon 전송을 씁니다.
 */
export function trackEvent(
  name: AnalyticsEventName,
  params: AnalyticsEventParams
): void {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') {
    return
  }
  const payload: Record<string, string | number> = {
    variant: params.variant,
    transport_type: 'beacon',
  }
  if (params.cta_position) {
    payload.cta_position = params.cta_position
  }
  window.gtag('event', name, payload)
}
