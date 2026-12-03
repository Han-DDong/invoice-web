import { afterEach, describe, expect, it, vi } from 'vitest'

import { getDemoInvoice } from '@/lib/demo-invoice'
import { getAccessibleInvoice } from '@/lib/invoice-access'

import { buildInvoice, TEST_PAGE_ID } from './fixtures/notion'

// 데모 견적서 조회 테스트 (환경변수 토큰으로 공개 접근 판정을 재사용하는지 확인)

vi.mock('@/lib/invoice-access', () => ({ getAccessibleInvoice: vi.fn() }))

const mockedAccess = vi.mocked(getAccessibleInvoice)

afterEach(() => {
  vi.unstubAllEnvs()
})

describe('getDemoInvoice', () => {
  it('DEMO_INVOICE_TOKEN이 없으면 노션 조회 없이 not_configured', async () => {
    vi.stubEnv('DEMO_INVOICE_TOKEN', '')

    expect(await getDemoInvoice()).toEqual({
      ok: false,
      reason: 'not_configured',
    })
    expect(mockedAccess).not.toHaveBeenCalled()
  })

  it('공백만 있어도 미설정으로 처리', async () => {
    vi.stubEnv('DEMO_INVOICE_TOKEN', '   ')

    expect(await getDemoInvoice()).toEqual({
      ok: false,
      reason: 'not_configured',
    })
  })

  it('설정되어 있으면 그 토큰으로 공개 접근 판정을 호출', async () => {
    vi.stubEnv('DEMO_INVOICE_TOKEN', ` ${TEST_PAGE_ID} `)
    const invoice = buildInvoice()
    mockedAccess.mockResolvedValue({ ok: true, invoice })

    expect(await getDemoInvoice()).toEqual({ ok: true, invoice })
    expect(mockedAccess).toHaveBeenCalledWith(TEST_PAGE_ID)
  })

  it('만료 같은 접근 불가 사유는 그대로 전달', async () => {
    vi.stubEnv('DEMO_INVOICE_TOKEN', TEST_PAGE_ID)
    mockedAccess.mockResolvedValue({ ok: false, reason: 'expired' })

    expect(await getDemoInvoice()).toEqual({ ok: false, reason: 'expired' })
  })
})
