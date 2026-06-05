import { Badge } from "@/components/ui/badge"
import { CheckCircle2, Circle, Rocket, Calendar, ClipboardCheck, Trophy } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const weeklyFlow = [
  {
    day: "일요일",
    title: "플랜 공유",
    description: "단톡방에 주간 학습량 수치화 플랜 공유",
    icon: Calendar
  },
  {
    day: "월~수",
    title: "개인 학습",
    description: "각자 세운 계획에 따라 학습 진행",
    icon: Circle
  },
  {
    day: "목요일 19:00",
    title: "그룹 스터디",
    description: "이행률 점검 + 2-3시간 집중 스터디",
    icon: ClipboardCheck
  },
  {
    day: "금~토",
    title: "보충 학습",
    description: "미달성 부분 보충 및 다음 주 준비",
    icon: Trophy
  }
]

const semester = [
  {
    week: "1주차",
    title: "OT & 목표 설정",
    description: "자기소개, 학기 목표 설정, 주간 플랜 작성법 안내",
    status: "current"
  },
  {
    week: "2-6주차",
    title: "정규 스터디",
    description: "매주 플랜 공유 → 이행률 점검 → 그룹 스터디 사이클 반복",
    status: "upcoming"
  },
  {
    week: "7주차",
    title: "중간 점검",
    description: "중간고사 대비, 학습 전략 조정, 목표 재설정",
    status: "upcoming"
  },
  {
    week: "8-14주차",
    title: "후반 스터디",
    description: "기말고사 대비 집중 학습, 강도 높은 이행률 관리",
    status: "upcoming"
  },
  {
    week: "종강 후",
    title: "회고 & 시상",
    description: "성적 공유, All A 달성자 시상, 다음 학기 계획",
    status: "upcoming"
  }
]

export function CurriculumSection() {
  return (
    <section id="curriculum" className="py-24 relative">
      {/* Blueprint corner marker */}
      <div className="absolute top-8 left-8 font-mono text-[10px] tracking-widest text-foreground/15">
        <div>SEC. 03</div>
      </div>
      
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-xs font-mono text-muted-foreground tracking-widest mb-4 block">CURRICULUM</span>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4 tracking-tight">
            {"한 학기 커리큘럼"}
          </h2>
          <p className="text-muted-foreground text-lg font-mono">
            {"체계적인 사이클로 목표 달성을 보장합니다"}
          </p>
        </div>
        
        {/* Weekly Flow */}
        <div className="max-w-4xl mx-auto mb-16">
          <h3 className="text-xl font-bold text-foreground text-center mb-8 tracking-tight">{"매주 반복되는 사이클"}</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {weeklyFlow.map((item, index) => (
              <Card key={index} className="border-border bg-background/80 hover:border-foreground/30 transition-colors">
                <CardContent className="p-4 text-center">
                  <div className="w-10 h-10 mx-auto mb-3 border border-border flex items-center justify-center">
                    <item.icon className="h-5 w-5 text-foreground" />
                  </div>
                  <div className="text-xs font-mono text-muted-foreground mb-1">{item.day}</div>
                  <h4 className="text-sm font-bold text-foreground mb-1">{item.title}</h4>
                  <p className="text-xs text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
        
        {/* Semester Timeline */}
        <div className="max-w-3xl mx-auto">
          <h3 className="text-xl font-bold text-foreground text-center mb-8 tracking-tight">{"학기 전체 타임라인"}</h3>
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-6 top-0 bottom-0 w-px bg-border md:left-1/2 md:-translate-x-1/2" />
            
            {semester.map((item, index) => (
              <div key={index} className="relative flex items-start gap-6 pb-12 last:pb-0 md:gap-0">
                {/* Timeline dot */}
                <div className="relative z-10 flex-shrink-0 md:absolute md:left-1/2 md:-translate-x-1/2">
                  <div className={`w-12 h-12 flex items-center justify-center border ${
                    item.status === "current" 
                      ? "bg-foreground text-background border-foreground" 
                      : "bg-background text-muted-foreground border-border"
                  }`}>
                    {item.status === "current" ? (
                      <Rocket className="h-5 w-5" />
                    ) : index === semester.length - 1 ? (
                      <Trophy className="h-5 w-5" />
                    ) : (
                      <CheckCircle2 className="h-5 w-5" />
                    )}
                  </div>
                </div>
                
                {/* Content */}
                <div className={`flex-1 md:w-[calc(50%-3rem)] ${
                  index % 2 === 0 ? "md:mr-auto md:pr-12 md:text-right" : "md:ml-auto md:pl-12"
                }`}>
                  <div className={`p-6 bg-card border hover:border-foreground/30 transition-colors ${
                    item.status === "current" ? "border-foreground/50" : "border-border"
                  }`}>
                    <Badge 
                      variant={item.status === "current" ? "default" : "secondary"}
                      className="mb-3 font-mono tracking-wide"
                    >
                      {item.week}
                    </Badge>
                    <h3 className="text-xl font-bold text-foreground mb-2 tracking-tight">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
