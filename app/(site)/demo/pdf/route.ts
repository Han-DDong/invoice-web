import { getDemoInvoice, type DemoInvoiceResult } from '@/lib/demo-invoice'
import {
  renderInvoicePdfResponse,
  textResponse,
} from '@/lib/pdf/invoice-pdf-response'
import { createRateLimiter, getClientIp } from '@/lib/rate-limit'

// 데모 견적서 PDF 다운로드 (광고 랜딩용)
// 공개 PDF 라우트(/invoice/[token]/pdf)와 같은 순서로 처리하되, 토큰은 URL이 아닌 환경변수에서 읽습니다.
export const runtime = 'nodejs'

/** 실패 사유별 응답 (원문은 노출하지 않고 간단한 문구만 반환) */
type DeniedReason = Extract<DemoInvoiceResult, { ok: false }>['reason']

const DENIED_RESPONSES: Record<
  DeniedReason,
  { status: number; message: string }
> = {
  not_configured: { status: 404, message: '데모 견적서를 찾을 수 없습니다.' },
  invalid: { status: 404, message: '데모 견적서를 찾을 수 없습니다.' },
  not_found: { status: 404, message: '데모 견적서를 찾을 수 없습니다.' },
  expired: { status: 410, message: '유효기간이 지난 견적서입니다.' },
  error: {
    status: 500,
    message: '견적서를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.',
  },
}

/**
 * PDF 생성 rate limit: IP당 1분 20회
 * 광고 트래픽은 통신사 NAT로 IP를 공유할 수 있어 공개 라우트(10회)보다 넉넉하게 둡니다.
 */
const DEMO_PDF_RATE_LIMIT = { limit: 20, windowMs: 60_000 } as const

/** 제한 초과 응답 문구 */
const RATE_LIMITED_MESSAGE = '요청이 너무 많습니다. 잠시 후 다시 시도해 주세요.'

// 인스턴스 메모리에만 있으므로 인스턴스 간 공유되지 않고 재시작 시 초기화됩니다. (공개 PDF 라우트와 동일한 한계)
const demoPdfRateLimiter = createRateLimiter(DEMO_PDF_RATE_LIMIT)

export async function GET(request: Request): Promise<Response> {
  // 가장 비싼 작업(노션 조회, PDF 렌더링) 전에 IP 기준으로 제한
  const limited = demoPdfRateLimiter.check(getClientIp(request.headers))
  if (!limited.allowed) {
    return textResponse(429, RATE_LIMITED_MESSAGE, {
      'Retry-After': String(limited.retryAfterSeconds),
    })
  }

  const access = await getDemoInvoice()
  if (!access.ok) {
    const denied = DENIED_RESPONSES[access.reason]
    return textResponse(denied.status, denied.message)
  }

  // 렌더링과 응답 헤더는 공개·관리자 PDF 라우트와 공유 (lib/pdf/invoice-pdf-response.ts)
  return renderInvoicePdfResponse(access.invoice)
}
