// 사용 의향 구글폼 URL (NEXT_PUBLIC_LEAD_FORM_URL)
// 폼 URL은 비밀이 아니므로 NEXT_PUBLIC_ 접두사를 씁니다. https 주소가 아니면 null입니다.

/** 구글폼 URL을 반환합니다. 설정이 없거나 https가 아니면 null (CTA 카드를 생략) */
export function getLeadFormUrl(): string | null {
  const raw = process.env.NEXT_PUBLIC_LEAD_FORM_URL?.trim()
  if (!raw) {
    return null
  }
  try {
    const url = new URL(raw)
    return url.protocol === 'https:' ? url.toString() : null
  } catch {
    return null
  }
}
