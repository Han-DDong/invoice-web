import type { Metadata } from 'next'

import { PageContainer } from '@/components/layout/page-container'
import { InfoSection } from '@/components/site/info-section'
import { operatorInfo } from '@/lib/site'

export const metadata: Metadata = {
  title: '서비스 소개·운영자',
  description:
    '노션 견적서를 링크 하나로 공유하는 서비스의 소개와 운영자·문의처 안내입니다.',
}

// 서비스 소개와 운영자 정보 (실체 확인용, 사실만 기재)
export default function AboutPage() {
  return (
    <PageContainer className="space-y-10">
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
        서비스 소개·운영자
      </h1>

      <InfoSection title="어떤 서비스인가요?">
        <p>
          Invoice Web은 노션으로 견적서를 작성하는 프리랜서·1인 사업자가
          견적서를 고유 링크 하나로 클라이언트에게 보낼 수 있게 하는
          서비스입니다. 클라이언트는 앱 설치나 로그인 없이 링크를 열어 웹에서
          견적서를 확인하고, 필요하면 PDF로 저장할 수 있습니다.
        </p>
        <p>
          노션에서 견적서 내용을 고치면 같은 링크에서 바뀐 내용이 보이므로,
          수정할 때마다 파일을 다시 보낼 필요가 없습니다.
        </p>
      </InfoSection>

      <InfoSection title="왜 만들었나요?">
        <p>
          견적서를 PDF로 만들어 첨부하면 수정할 때마다 파일을 새로 만들고 다시
          보내야 합니다. 이 번거로움이 실제로 얼마나 불편한지, 링크 방식에
          관심이 있는지 확인하기 위해 개념검증(PoC) 단계로 운영하고 있습니다.
        </p>
      </InfoSection>

      <InfoSection title="운영자 정보">
        <ul className="list-disc space-y-1 pl-5">
          <li>운영자: {operatorInfo.name}</li>
          <li>운영 형태: {operatorInfo.status}</li>
          <li>
            문의:{' '}
            <a
              href={`mailto:${operatorInfo.email}`}
              className="text-foreground underline underline-offset-4"
            >
              {operatorInfo.email}
            </a>
          </li>
        </ul>
        <p>
          현재 결제는 받지 않으며, 정식 출시 전이라 기능과 제공 여부가 바뀔 수
          있습니다.
        </p>
      </InfoSection>

      <InfoSection title="광고에 대한 안내">
        <p>
          이 사이트에는 서비스 수요를 확인하기 위한 소액 광고 테스트가 포함되어
          있습니다. 데모 견적서는 가상 데이터이며, 실제 거래와 무관합니다.
        </p>
      </InfoSection>
    </PageContainer>
  )
}
