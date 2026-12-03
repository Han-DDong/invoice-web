'use client'

import { useEffect } from 'react'

import {
  ANALYTICS_EVENTS,
  DEMO_PDF_PATH,
  isTrackableClickEvent,
  trackEvent,
} from '@/lib/analytics/events'

interface ClickTrackerProps {
  /** A/B 변형 (서버에서 ?v= 값을 해석해 전달) */
  variant: string
}

// 클릭 위임: 문서에 리스너 하나만 두고 링크 클릭을 GA4 이벤트로 바꿉니다.
// - data-track="demo_click | lead_click" (+ data-cta-position) 가 있는 링크
// - href가 데모 PDF 경로인 링크 → pdf_download
// PdfDownloadButton 같은 기존 서버 컴포넌트를 수정하지 않고 계측하기 위한 방식입니다.
export function ClickTracker({ variant }: ClickTrackerProps) {
  useEffect(() => {
    function handleClick(event: MouseEvent): void {
      if (!(event.target instanceof Element)) {
        return
      }
      const link = event.target.closest('a')
      if (!link) {
        return
      }

      if (link.getAttribute('href') === DEMO_PDF_PATH) {
        trackEvent(ANALYTICS_EVENTS.pdfDownload, { variant })
        return
      }

      const trackName = link.dataset.track
      if (isTrackableClickEvent(trackName)) {
        trackEvent(trackName, {
          variant,
          cta_position: link.dataset.ctaPosition,
        })
      }
    }

    document.addEventListener('click', handleClick)
    return () => document.removeEventListener('click', handleClick)
  }, [variant])

  return null
}
