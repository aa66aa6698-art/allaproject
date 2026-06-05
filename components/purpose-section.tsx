import { Card, CardContent } from "@/components/ui/card"
import { Target, Zap, Shield, TrendingUp } from "lucide-react"

export function PurposeSection() {
  return (
    <section id="purpose" className="py-24 relative">
      {/* Blueprint corner marker */}
      <div className="absolute top-8 left-8 font-mono text-[10px] tracking-widest text-foreground/15">
        <div>SEC. 01</div>
      </div>
      
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-xs font-mono text-muted-foreground tracking-widest mb-4 block">PURPOSE & TARGET</span>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4 tracking-tight">
            {"All 'A'를 만드는"}
            <br />
            {"3단계 통제 시스템"}
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            {"1-2시간 끄적거리는 공부로는 All A가 불가능합니다."}
            <br />
            {"저희는 '몰입의 질'을 관리합니다."}
          </p>
        </div>
        
        {/* 3 Step System */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto mb-12">
          <Card className="border-border bg-background/80 overflow-hidden hover:border-foreground/30 transition-colors">
            <div className="h-1 bg-foreground" />
            <CardContent className="p-8">
              <div className="text-4xl font-bold text-foreground/20 mb-4 font-mono">01</div>
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 border border-border">
                  <Target className="h-5 w-5 text-foreground" />
                </div>
                <h3 className="text-lg font-bold text-foreground tracking-tight">
                  {"매주 일요일"}
                </h3>
              </div>
              <p className="text-muted-foreground leading-relaxed text-sm">
                {"단톡방에 <주간 학습량 수치화 플랜> 공유"}
                <br />
                <span className="text-xs text-muted-foreground/70">{"ex) 전공 3챕터 정리, 토익 기출 2회 등"}</span>
              </p>
            </CardContent>
          </Card>
          
          <Card className="border-border bg-background/80 overflow-hidden hover:border-foreground/30 transition-colors">
            <div className="h-1 bg-foreground" />
            <CardContent className="p-8">
              <div className="text-4xl font-bold text-foreground/20 mb-4 font-mono">02</div>
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 border border-border">
                  <Zap className="h-5 w-5 text-foreground" />
                </div>
                <h3 className="text-lg font-bold text-foreground tracking-tight">
                  {"매주 목요일 19:00"}
                </h3>
              </div>
              <p className="text-muted-foreground leading-relaxed text-sm">
                {"그룹 스터디 (2-3시간)"}
                <br />
                {"주간 학습 계획 이행률 점검"}
              </p>
            </CardContent>
          </Card>
          
          <Card className="border-border bg-background/80 overflow-hidden hover:border-foreground/30 transition-colors">
            <div className="h-1 bg-foreground" />
            <CardContent className="p-8">
              <div className="text-4xl font-bold text-foreground/20 mb-4 font-mono">03</div>
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 border border-border">
                  <Shield className="h-5 w-5 text-foreground" />
                </div>
                <h3 className="text-lg font-bold text-foreground tracking-tight">
                  {"벌칙금 제도"}
                </h3>
              </div>
              <p className="text-muted-foreground leading-relaxed text-sm">
                {"50% 미만 이행 시 벌금 부과"}
                <br />
                {"종강 후 'All A 달성자' 시상금으로 전환"}
              </p>
            </CardContent>
          </Card>
        </div>
        
        {/* Goal Card */}
        <div className="max-w-5xl mx-auto">
          <Card className="border-foreground/30 bg-foreground/5">
            <CardContent className="p-8 md:p-12">
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="w-20 h-20 border border-foreground/30 flex items-center justify-center shrink-0">
                  <TrendingUp className="h-10 w-10 text-foreground" />
                </div>
                <div className="text-center md:text-left">
                  <h3 className="text-2xl font-bold text-foreground mb-2 tracking-tight">
                    {"목표: 이번 학기 평균 학점 4.0 이상"}
                  </h3>
                  <p className="text-lg text-muted-foreground">
                    {"혹은 전공 과목 A0 이상 달성"}
                  </p>
                </div>
                <div className="md:ml-auto flex gap-4">
                  <div className="text-center p-4 border border-border bg-background/50">
                    <div className="text-3xl font-bold text-foreground">4.0+</div>
                    <div className="text-xs text-muted-foreground font-mono">GPA TARGET</div>
                  </div>
                  <div className="text-center p-4 border border-border bg-background/50">
                    <div className="text-3xl font-bold text-foreground">A0</div>
                    <div className="text-xs text-muted-foreground font-mono">MAJOR MIN</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
