'use client'

import { useEffect } from 'react'

import { trackEvent, type AnalyticsEventName } from '@/lib/analytics/events'

interface TrackViewProps {
  /** 페이지 조회 이벤트 (lp_view 또는 demo_view) */
  event: Extract<AnalyticsEventName, 'lp_view' | 'demo_view'>
  /** A/B 변형 (서버에서 ?v= 값을 해석해 전달) */
  variant: string
}

// 마운트 시 페이지 조회 이벤트를 1회 전송합니다. 화면에는 아무것도 그리지 않습니다.
export function TrackView({ event, variant }: TrackViewProps) {
  useEffect(() => {
    trackEvent(event, { variant })
  }, [event, variant])

  return null
}
