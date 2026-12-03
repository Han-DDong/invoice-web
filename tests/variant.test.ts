import { describe, expect, it } from 'vitest'

import { parseVariant } from '@/lib/analytics/variant'

// 광고 랜딩 A/B 변형 해석 테스트 (허용 목록 밖은 default로 폴백)

describe('parseVariant', () => {
  it.each(['problem', 'result'] as const)('허용 값 %s는 그대로 반환', value => {
    expect(parseVariant(value)).toBe(value)
  })

  it.each([undefined, '', 'PROBLEM', 'garbage', '<script>'])(
    '허용 목록 밖 값(%s)은 default',
    value => {
      expect(parseVariant(value)).toBe('default')
    }
  )

  it('배열이면 첫 값을 기준으로 판정', () => {
    expect(parseVariant(['result', 'problem'])).toBe('result')
    expect(parseVariant(['garbage', 'result'])).toBe('default')
    expect(parseVariant([])).toBe('default')
  })
})
