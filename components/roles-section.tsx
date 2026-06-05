import { Card, CardContent } from "@/components/ui/card"
import { GraduationCap, TrendingUp } from "lucide-react"

const organizers = [
  {
    university: "연세대학교",
    year: "21학번",
    major: "공과대학",
    name: "김OO",
    quote: '"효율 없는 공부는 노동이다."',
    achievement: "전공 올 A 성적 보유자",
    icon: GraduationCap
  },
  {
    university: "한양대학교",
    year: "23학번",
    major: "경영대학",
    name: "윤OO",
    quote: '"이제는 정신 차리자. 하면 된다."',
    achievement: "1년만에 평점 1.0 상승",
    icon: TrendingUp
  }
]

export function RolesSection() {
  return (
    <section id="roles" className="py-24 bg-card/30 relative">
      {/* Blueprint corner marker */}
      <div className="absolute top-8 right-8 font-mono text-[10px] tracking-widest text-foreground/15">
        <div>SEC. 04</div>
      </div>
      
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-xs font-mono text-muted-foreground tracking-widest mb-4 block">ORGANIZERS</span>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4 tracking-tight">
            {"운영진 소개"}
          </h2>
          <p className="text-muted-foreground text-lg font-mono">
            {"검증된 성과를 가진 운영진이 이끕니다"}
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {organizers.map((organizer, index) => (
            <Card key={index} className="border-border bg-background/80 overflow-hidden hover:border-foreground/30 transition-all duration-300">
              <div className="h-1 bg-foreground" />
              <CardContent className="p-8">
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-16 h-16 border border-border flex items-center justify-center shrink-0">
                    <organizer.icon className="h-8 w-8 text-foreground" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-mono text-muted-foreground">{organizer.university}</span>
                      <span className="text-xs px-2 py-0.5 border border-border text-muted-foreground">{organizer.year}</span>
                    </div>
                    <h3 className="text-xl font-bold text-foreground tracking-tight">
                      {organizer.name}
                    </h3>
                    <p className="text-sm text-muted-foreground">{organizer.major}</p>
                  </div>
                </div>
                
                <blockquote className="text-lg text-foreground mb-4 italic border-l-2 border-foreground/30 pl-4">
                  {organizer.quote}
                </blockquote>
                
                <div className="inline-block px-4 py-2 border border-foreground/30 bg-foreground/5">
                  <span className="text-sm font-mono text-foreground">{organizer.achievement}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        {/* Application Info */}
        <div className="mt-12 max-w-4xl mx-auto">
          <Card className="border-foreground/30 bg-foreground/5">
            <CardContent className="p-8 text-center">
              <h3 className="text-2xl font-bold text-foreground mb-4 tracking-tight">
                {"지원 안내"}
              </h3>
              <div className="flex flex-wrap justify-center gap-6 mb-6">
                <div className="text-center">
                  <div className="text-sm text-muted-foreground mb-1">{"모집 기간"}</div>
                  <div className="text-lg font-bold text-foreground">{"~ 4월 15일"}</div>
                </div>
                <div className="w-px h-12 bg-border hidden md:block" />
                <div className="text-center">
                  <div className="text-sm text-muted-foreground mb-1">{"모집 인원"}</div>
                  <div className="text-lg font-bold text-foreground">{"선착순 5명"}</div>
                </div>
                <div className="w-px h-12 bg-border hidden md:block" />
                <div className="text-center">
                  <div className="text-sm text-muted-foreground mb-1">{"회비"}</div>
                  <div className="text-lg font-bold text-foreground">{"10,000원"}</div>
                </div>
              </div>
              <p className="text-muted-foreground mb-6">
                {"고민할 시간에 지원하세요!"}
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
