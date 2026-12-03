import 'server-only'

import { getDemoInvoiceToken } from '@/lib/env'
import {
  getAccessibleInvoice,
  type InvoiceAccessResult,
} from '@/lib/invoice-access'

// 광고용 데모 견적서 조회 (서버 전용)
// 접근 판정은 공개 견적서와 같은 getAccessibleInvoice를 써서 검증 우회를 막고,
// 토큰은 환경변수에서만 읽어 URL에 노출하지 않습니다.

/** 데모 견적서 조회 결과 (환경변수 미설정 사유 추가) */
export type DemoInvoiceResult =
  InvoiceAccessResult | { ok: false; reason: 'not_configured' }

/** 데모 견적서를 조회합니다. DEMO_INVOICE_TOKEN이 없으면 not_configured입니다. */
export async function getDemoInvoice(): Promise<DemoInvoiceResult> {
  const token = getDemoInvoiceToken()
  if (!token) {
    return { ok: false, reason: 'not_configured' }
  }
  return getAccessibleInvoice(token)
}
