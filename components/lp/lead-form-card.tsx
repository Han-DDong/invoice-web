import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

interface LeadFormCardProps {
  /** 구글폼 URL */
  href: string
  /** 클릭 이벤트의 cta_position 값 (demo / lead 등) */
  position: string
  /** 버튼 문구 */
  buttonLabel: string
}

// 구글폼 보조 CTA 카드 (/lp, /demo 공용)
// data-track 속성은 ClickTracker가 읽어 lead_click 이벤트로 전송합니다.
export function LeadFormCard({
  href,
  position,
  buttonLabel,
}: LeadFormCardProps) {
  return (
    <Card className="rounded-2xl shadow-sm">
      <CardContent className="space-y-4 text-center">
        <div className="space-y-1.5">
          <h2 className="text-lg font-semibold text-balance">
            내 노션 견적서도 이렇게 보내고 싶다면
          </h2>
          <p className="text-sm text-muted-foreground">
            현재 개념검증 단계라 정식 서비스는 아닙니다.
          </p>
        </div>
        <Button asChild size="lg" variant="outline" className="h-12 w-full">
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            data-track="lead_click"
            data-cta-position={position}
          >
            {buttonLabel}
          </a>
        </Button>
      </CardContent>
    </Card>
  )
}
