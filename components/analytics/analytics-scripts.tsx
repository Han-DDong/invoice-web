import Script from 'next/script'

// GA4 스크립트 (광고 랜딩 /lp, 데모 /demo 전용)
// 루트 레이아웃에는 넣지 않습니다. 견적서 상세(/invoice/[token])는 토큰이 URL에 있어
// GA4가 page_location으로 토큰을 수집하게 되므로 분석 스크립트를 두지 않습니다.
// NEXT_PUBLIC_GA_ID가 없으면 아무것도 렌더하지 않아 로컬과 프리뷰에서 안전합니다.

/** GA4 측정 ID 형식 (스크립트에 문자열로 삽입하므로 형식을 검증) */
const GA_ID_PATTERN = /^G-[A-Z0-9]{4,20}$/

export function AnalyticsScripts() {
  const gaId = process.env.NEXT_PUBLIC_GA_ID
  if (!gaId || !GA_ID_PATTERN.test(gaId)) {
    return null
  }

  // 초기화는 HTML 파싱 시점에 실행되는 인라인 스크립트로 둡니다.
  // 하이드레이션 직후 보내는 lp_view가 gtag.js 로드보다 먼저여도 dataLayer 큐에 쌓였다가 전송됩니다.
  const initScript = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${gaId}');`

  return (
    <>
      <script id="ga4-init" dangerouslySetInnerHTML={{ __html: initScript }} />
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
        strategy="afterInteractive"
      />
    </>
  )
}
