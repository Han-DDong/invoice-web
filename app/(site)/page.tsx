import Link from 'next/link'
import {
  CircleAlert,
  Download,
  FileDown,
  FileText,
  Link2,
  RefreshCw,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

import { IconBadge } from '@/components/layout/icon-badge'
import { PageContainer } from '@/components/layout/page-container'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

interface Feature {
  icon: LucideIcon
  title: string
  description: string
}

interface Step {
  title: string
  description: string
}

interface Faq {
  question: string
  answer: string
}

// 서비스 핵심 기능 3가지
const FEATURES: Feature[] = [
  {
    icon: RefreshCw,
    title: '수정해도 링크는 그대로',
    description:
      '노션에서 내용을 고치면 같은 링크에서 바뀐 견적서를 볼 수 있습니다.',
  },
  {
    icon: Link2,
    title: '클라이언트는 링크만 열면 끝',
    description: '앱 설치나 로그인 없이 웹에서 바로 확인합니다.',
  },
  {
    icon: FileDown,
    title: '필요하면 PDF로 저장',
    description: '보관이나 인쇄가 필요할 때 버튼 하나로 PDF를 받습니다.',
  },
]

// 발행자 입장의 사용 흐름
const FLOW: string[] = [
  '노션에 견적서를 작성합니다.',
  '견적서 고유 링크를 클라이언트에게 보냅니다.',
  '클라이언트가 웹에서 확인하고 필요하면 PDF로 저장합니다.',
]

// 견적서 조회 방법 3단계 안내 (F012, 견적서를 받은 클라이언트용)
const STEPS: Step[] = [
  {
    title: '1. 견적서 링크 받기',
    description:
      '발행자로부터 이메일이나 메신저를 통해 견적서 고유 링크를 받습니다.',
  },
  {
    title: '2. 견적서 확인',
    description:
      '링크를 클릭하면 견적서 내용을 웹에서 바로 확인할 수 있습니다.',
  },
  {
    title: '3. PDF 다운로드',
    description:
      "견적서 페이지에서 'PDF 다운로드' 버튼을 클릭하여 파일로 저장하거나 인쇄할 수 있습니다.",
  },
]

// 자주 묻는 질문 (사실만 기재)
const FAQS: Faq[] = [
  {
    question: '정식 서비스인가요?',
    answer:
      '아니요. 현재 개념검증(PoC) 단계이며, 기능과 제공 여부가 바뀔 수 있습니다.',
  },
  {
    question: '데모 견적서는 실제 거래인가요?',
    answer: '아니요. 데모 견적서는 모두 가상 데이터입니다.',
  },
  {
    question: '요금이 있나요?',
    answer:
      '현재는 결제를 받지 않습니다. 정식 출시 시 요금은 정해지지 않았습니다.',
  },
  {
    question: '견적서에 로그인이 필요한가요?',
    answer: '아니요. 견적서 링크를 받은 사람은 로그인 없이 열람할 수 있습니다.',
  },
  {
    question: '문의는 어디로 하나요?',
    answer: '서비스 소개·운영자 페이지에 적힌 이메일로 문의해 주세요.',
  },
]

// 홈: 서비스 소개 (견적서 목록은 노출하지 않음)
export default function Home() {
  return (
    <PageContainer className="space-y-12">
      {/* 서비스 정의 */}
      <section className="space-y-5 pb-2 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-balance break-keep sm:text-6xl">
          노션 견적서, <span className="text-primary">링크 하나로!</span>
        </h1>
        <p className="text-base text-balance break-keep text-muted-foreground sm:text-lg">
          프리랜서·1인 사업자가 노션으로 작성한 견적서를 고유 링크로 보내고,
          클라이언트가 웹에서 확인한 뒤 PDF로 저장할 수 있게 합니다. 현재
          개념검증(PoC) 단계이며 정식 출시 전입니다.
        </p>
        <Button asChild size="lg" className="h-12 w-full text-base sm:w-auto">
          <Link href="/demo">데모 견적서 열어보기</Link>
        </Button>
        <p className="text-sm text-muted-foreground">
          가입 없이 확인 · 데모는 가상 데이터입니다
        </p>
      </section>

      {/* 핵심 기능 */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">이런 일을 해요</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {FEATURES.map(({ icon, title, description }) => (
            <Card key={title} className="rounded-2xl shadow-sm">
              <CardHeader className="gap-3">
                <IconBadge icon={icon} />
                <CardTitle className="text-base">{title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm break-keep text-muted-foreground">
                  {description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* 사용 흐름 */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">이렇게 사용해요</h2>
        <ol className="space-y-3">
          {FLOW.map((step, index) => (
            <li key={step} className="flex items-center gap-3">
              <span
                aria-hidden
                className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground"
              >
                {index + 1}
              </span>
              <span className="text-sm break-keep sm:text-base">{step}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* 견적서를 받은 클라이언트용 안내 */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">견적서를 받으셨나요?</h2>
        <Card className="rounded-2xl shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-3 text-base">
              <IconBadge icon={FileText} />
              견적서 조회 방법
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            {STEPS.map(({ title, description }) => (
              <div key={title} className="space-y-1">
                <h3 className="font-semibold">{title}</h3>
                <p className="text-sm text-muted-foreground">{description}</p>
              </div>
            ))}
          </CardContent>
        </Card>
        <Card className="rounded-2xl shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-3 text-base">
              <IconBadge icon={Download} />
              견적서 URL 예시
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {/* break-all: 좁은 모바일 화면에서 긴 URL이 넘치지 않도록 줄바꿈 */}
            <code className="block rounded-lg bg-muted px-4 py-3.5 font-mono text-sm break-all">
              {'https://<서비스 주소>/invoice/[견적서ID]'}
            </code>
            <p className="text-sm text-muted-foreground">
              발행자가 보낸 링크의 [견적서ID] 부분은 각 견적서마다 고유한
              값입니다.
            </p>
          </CardContent>
        </Card>
        <Card className="rounded-2xl shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-3 text-base">
              <IconBadge icon={CircleAlert} />
              문제가 있나요?
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              견적서를 찾을 수 없거나 문제가 발생한 경우, 견적서를 발행한
              담당자에게 올바른 링크를 다시 요청해 주세요.
            </p>
          </CardContent>
        </Card>
      </section>

      {/* FAQ */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">자주 묻는 질문</h2>
        <dl className="space-y-4">
          {FAQS.map(({ question, answer }) => (
            <div key={question} className="space-y-1">
              <dt className="font-semibold">{question}</dt>
              <dd className="text-sm break-keep text-muted-foreground sm:text-base">
                {answer}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </PageContainer>
  )
}
