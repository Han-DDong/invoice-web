// 광고 랜딩 A/B 변형 (변수 1개: 헤드라인 카피 앵글)
// - problem: 문제 인식형 / result: 결과 제시형
// - 값이 없거나 허용 목록 밖이면 'default'(문제형 카피로 렌더, 이벤트에는 default로 기록)
// 광고 URL의 ?v= 값을 서버에서 한 번 해석해 하위 컴포넌트에 props로 넘깁니다. (스토리지 불필요)

export const LANDING_VARIANTS = ['problem', 'result'] as const

export type LandingVariant = (typeof LANDING_VARIANTS)[number]

/** 이벤트와 화면 분기에 쓰는 변형 값 (허용 목록 밖은 default) */
export type VariantParam = LandingVariant | 'default'

function isLandingVariant(value: unknown): value is LandingVariant {
  return LANDING_VARIANTS.some(variant => variant === value)
}

/** 쿼리 파라미터 값을 변형으로 변환합니다. 배열이면 첫 값을 씁니다. */
export function parseVariant(raw: string | string[] | undefined): VariantParam {
  const value = Array.isArray(raw) ? raw[0] : raw
  return isLandingVariant(value) ? value : 'default'
}
