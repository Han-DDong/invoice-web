import type { Metadata } from 'next'

import { PageContainer } from '@/components/layout/page-container'
import { InfoSection } from '@/components/site/info-section'
import { operatorInfo } from '@/lib/site'

export const metadata: Metadata = {
  title: '개인정보 처리방침',
  description:
    '사용 의향 설문과 방문 통계에서 수집하는 정보와 처리 방법을 안내합니다.',
}

// 개인정보 처리방침 (실제 구글폼 항목·GA4 사용 현황과 일치해야 함)
export default function PrivacyPage() {
  return (
    <PageContainer className="space-y-10">
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
        개인정보 처리방침
      </h1>

      <InfoSection title="1. 수집하는 정보와 목적">
        <p>
          사용 의향 설문(Google Forms)에서 아래 항목만 수집하며, 모두 서비스
          개념검증과 출시 안내 목적으로만 사용합니다.
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>사용 의향 (필수 선택 항목)</li>
          <li>출시 안내를 받을 이메일 (선택 입력)</li>
        </ul>
        <p>
          설문 참여는 선택 사항입니다. 설문에 응하지 않아도 데모 견적서를 포함한
          모든 페이지를 이용할 수 있습니다.
        </p>
      </InfoSection>

      <InfoSection title="2. 방문 통계">
        <p>
          광고 랜딩과 데모 페이지에서는 방문 통계를 위해 Google Analytics(GA4)를
          사용합니다. 페이지 조회와 버튼 클릭 같은 이용 기록이 수집되며,
          이름이나 연락처 같은 개인 식별 정보는 수집하지 않습니다.
        </p>
      </InfoSection>

      <InfoSection title="3. 보유 기간과 파기">
        <p>
          설문 응답은 접수일로부터 90일이 지나면 자동으로 삭제됩니다. 응답이
          저장된 Google Forms에서 매일 한 번 기간이 지난 응답을 삭제하며, 그
          전에 삭제를 요청하시면 지체 없이 파기합니다.
        </p>
      </InfoSection>

      <InfoSection title="4. 제3자 제공·처리 위탁">
        <p>
          수집한 정보를 광고나 판매 목적으로 제3자에게 제공하지 않습니다. 설문
          응답은 Google Forms에, 방문 통계는 Google Analytics에 저장됩니다.
        </p>
      </InfoSection>

      <InfoSection title="5. 문의와 삭제 요청">
        <p>
          열람·삭제 요청과 문의는{' '}
          <a
            href={`mailto:${operatorInfo.email}`}
            className="text-foreground underline underline-offset-4"
          >
            {operatorInfo.email}
          </a>
          로 보내 주세요. 운영자는 {operatorInfo.name}입니다.
        </p>
      </InfoSection>
    </PageContainer>
  )
}
