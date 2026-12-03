import { renderToBuffer } from '@react-pdf/renderer'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { getDemoInvoice } from '@/lib/demo-invoice'

import { buildInvoice } from './fixtures/notion'

// 데모 PDF Route Handler 테스트 (데모 조회, PDF 렌더링, 폰트 등록 모킹)

vi.mock('@/lib/demo-invoice', () => ({ getDemoInvoice: vi.fn() }))
vi.mock('@/lib/pdf/fonts', () => ({ registerPdfFonts: vi.fn() }))
vi.mock('@/components/pdf/invoice-template', () => ({
  InvoicePdfDocument: vi.fn(() => null),
}))
vi.mock('@react-pdf/renderer', () => ({ renderToBuffer: vi.fn() }))

const mockedDemo = vi.mocked(getDemoInvoice)
const mockedRender = vi.mocked(renderToBuffer)

/** rate limiter 상태가 테스트 사이에 남지 않도록 라우트 모듈을 새로 불러옵니다. */
async function loadRoute() {
  vi.resetModules()
  return import('@/app/(site)/demo/pdf/route')
}

function callGet(
  GET: Awaited<ReturnType<typeof loadRoute>>['GET'],
  ip = '198.51.100.1'
) {
  return GET(
    new Request('http://localhost/demo/pdf', {
      headers: { 'x-forwarded-for': ip },
    })
  )
}

beforeEach(() => {
  vi.spyOn(console, 'error').mockImplementation(() => undefined)
})

describe('GET /demo/pdf', () => {
  it.each([
    ['not_configured', 404, '데모 견적서를 찾을 수 없습니다.'],
    ['invalid', 404, '데모 견적서를 찾을 수 없습니다.'],
    ['not_found', 404, '데모 견적서를 찾을 수 없습니다.'],
    ['expired', 410, '유효기간이 지난 견적서입니다.'],
    ['error', 500, '견적서를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.'],
  ] as const)('%s → %i', async (reason, status, message) => {
    mockedDemo.mockResolvedValue({ ok: false, reason })
    const { GET } = await loadRoute()
    const response = await callGet(GET)

    expect(response.status).toBe(status)
    expect(await response.text()).toBe(message)
    expect(response.headers.get('Cache-Control')).toBe('no-store')
    expect(mockedRender).not.toHaveBeenCalled()
  })

  it('정상 → 200, application/pdf, no-store', async () => {
    mockedDemo.mockResolvedValue({ ok: true, invoice: buildInvoice() })
    mockedRender.mockResolvedValue(Buffer.from('%PDF-test'))
    const { GET } = await loadRoute()
    const response = await callGet(GET)

    expect(response.status).toBe(200)
    expect(response.headers.get('Content-Type')).toBe('application/pdf')
    expect(response.headers.get('Cache-Control')).toBe('no-store')
    expect(Buffer.from(await response.arrayBuffer()).toString()).toBe(
      '%PDF-test'
    )
  })

  it('같은 IP 21번째 요청부터 429 + Retry-After, 다른 IP는 영향 없음', async () => {
    mockedDemo.mockResolvedValue({ ok: false, reason: 'not_found' })
    const { GET } = await loadRoute()

    for (let i = 0; i < 20; i += 1) {
      expect((await callGet(GET)).status).toBe(404)
    }
    const limited = await callGet(GET)
    expect(limited.status).toBe(429)
    expect(Number(limited.headers.get('Retry-After'))).toBeGreaterThan(0)
    expect(limited.headers.get('Cache-Control')).toBe('no-store')
    // 제한된 요청은 노션 조회까지 가지 않음
    expect(mockedDemo).toHaveBeenCalledTimes(20)

    expect((await callGet(GET, '198.51.100.2')).status).toBe(404)
  })
})
