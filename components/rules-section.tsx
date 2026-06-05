import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Clock, AlertTriangle, Wallet, MapPin, Ban, CheckCircle } from "lucide-react"

export function RulesSection() {
  return (
    <section id="rules" className="py-24 bg-card/30 relative">
      {/* Blueprint corner marker */}
      <div className="absolute top-8 right-8 font-mono text-[10px] tracking-widest text-foreground/15">
        <div>SEC. 02</div>
      </div>
      
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-xs font-mono text-muted-foreground tracking-widest mb-4 block">RULES & POLICY</span>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4 tracking-tight">
            {"운영 규칙 및 회비"}
          </h2>
          <p className="text-muted-foreground text-lg font-mono">
            {"체계적인 시스템으로 목표 달성을 보장합니다"}
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto mb-8">
          {/* Fee Info */}
          <Card className="border-border bg-background/80 hover:border-foreground/30 transition-colors duration-300">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-3">
                <div className="p-2 border border-border">
                  <Wallet className="h-5 w-5 text-foreground" />
                </div>
                <CardTitle className="text-lg font-bold text-foreground tracking-tight">
                  {"회비"}
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground mb-2">{"10,000원"}</div>
              <p className="text-muted-foreground leading-relaxed text-sm">
                {"한 학기 운영비 및 스터디룸 예약금으로 사용됩니다"}
              </p>
            </CardContent>
          </Card>
          
          {/* Location */}
          <Card className="border-border bg-background/80 hover:border-foreground/30 transition-colors duration-300">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-3">
                <div className="p-2 border border-border">
                  <MapPin className="h-5 w-5 text-foreground" />
                </div>
                <CardTitle className="text-lg font-bold text-foreground tracking-tight">
                  {"장소"}
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-xl font-bold text-foreground mb-2">{"신촌 인근"}</div>
              <p className="text-muted-foreground leading-relaxed text-sm">
                {"스터디 카페 및 대학교 강의실 (제휴 스터디룸 현황에 따라 변동 가능)"}
              </p>
            </CardContent>
          </Card>
          
          {/* Penalty System */}
          <Card className="border-border bg-background/80 hover:border-foreground/30 transition-colors duration-300">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-3">
                <div className="p-2 border border-border">
                  <AlertTriangle className="h-5 w-5 text-foreground" />
                </div>
                <CardTitle className="text-lg font-bold text-foreground tracking-tight">
                  {"벌칙금 제도"}
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="text-muted-foreground leading-relaxed text-sm space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-foreground">{"•"}</span>
                  {"지각/결석 시 벌칙금 별도 부과"}
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-foreground">{"•"}</span>
                  {"계획 이행률 50% 미만 시 벌칙금"}
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-foreground">{"•"}</span>
                  {"벌금은 종강 후 시상금으로 전환"}
                </li>
              </ul>
            </CardContent>
          </Card>
          
          {/* Schedule */}
          <Card className="border-border bg-background/80 hover:border-foreground/30 transition-colors duration-300">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-3">
                <div className="p-2 border border-border">
                  <Clock className="h-5 w-5 text-foreground" />
                </div>
                <CardTitle className="text-lg font-bold text-foreground tracking-tight">
                  {"스케줄"}
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="text-muted-foreground leading-relaxed text-sm space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-foreground">{"•"}</span>
                  {"매주 일요일: 주간 플랜 공유 (단톡방)"}
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-foreground">{"•"}</span>
                  {"매주 목요일 19:00: 그룹 스터디"}
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-foreground">{"•"}</span>
                  {"스터디 시간: 2-3시간"}
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
        
        {/* Important Notice */}
        <div className="max-w-4xl mx-auto">
          <Card className="border-foreground/30 bg-foreground/5">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 border border-foreground/30">
                  <Ban className="h-5 w-5 text-foreground" />
                </div>
                <h3 className="font-bold text-foreground tracking-tight">{"필독 및 주의사항"}</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-4 w-4 text-foreground mt-1 shrink-0" />
                  <p className="text-muted-foreground text-sm">
                    {"친목보다는 성적: 과도한 친목으로 공부 흐름을 깨는 분은 사양합니다"}
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-4 w-4 text-foreground mt-1 shrink-0" />
                  <p className="text-muted-foreground text-sm">
                    {"검증된 모임: 순수 대학생 스터디입니다. 정치, 종교, 영업 등 불순한 목적 적발 시 즉시 제명"}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
