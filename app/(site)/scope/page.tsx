import type { Metadata } from 'next'

import { PageContainer } from '@/components/layout/page-container'
import { InfoSection } from '@/components/site/info-section'

export const metadata: Metadata = {
  title: '제공 범위',
  description:
    '현재 제공하는 기능, 아직 제공하지 않는 기능, 요금 정책을 안내합니다.',
}

// 현재 제공 범위 안내 (되는 것과 안 되는 것을 구분해 사실대로 기재)
export default function ScopePage() {
  return (
    <PageContainer className="space-y-10">
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
        제공 범위
      </h1>

      <InfoSection title="지금 가능한 것">
        <ul className="list-disc space-y-1 pl-5">
          <li>노션에 작성한 견적서를 고유 링크로 공유</li>
          <li>클라이언트가 링크로 웹에서 견적서 확인 (로그인 불필요)</li>
          <li>견적서 페이지에서 PDF로 저장</li>
          <li>노션에서 고친 내용이 같은 링크에 반영</li>
        </ul>
        <p>위 기능은 메인 페이지의 데모 견적서에서 직접 확인할 수 있습니다.</p>
      </InfoSection>

      <InfoSection title="아직 제공하지 않는 것">
        <ul className="list-disc space-y-1 pl-5">
          <li>누구나 가입해서 자기 노션을 연결하는 셀프 서비스</li>
          <li>전자서명, 결제, 견적서 승인·거절 기능</li>
          <li>다중 사용자 계정과 팀 기능</li>
        </ul>
      </InfoSection>

      <InfoSection title="요금">
        <p>
          현재 개념검증 단계라 결제를 받지 않습니다. 정식 출시 시 요금 정책은
          아직 정해지지 않았습니다.
        </p>
      </InfoSection>
    </PageContainer>
  )
}
