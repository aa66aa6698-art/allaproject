"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Target, Users, Zap } from "lucide-react"
import Image from "next/image"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Technical Corner Markers */}
      <div className="absolute top-8 left-8 font-mono text-[10px] tracking-widest text-foreground/20">
        <div>{"At TYP."}</div>
        <div className="flex items-center gap-1 mt-1">
          <div className="w-8 h-px bg-foreground/20" />
          <div className="flex gap-px">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="w-px h-2 bg-foreground/20" />
            ))}
          </div>
        </div>
      </div>
      <div className="absolute top-8 right-8 font-mono text-[10px] tracking-widest text-foreground/20 text-right">
        <div>{"GRD REX. 38"}</div>
        <div className="flex items-center justify-end gap-1 mt-1">
          <div className="flex gap-px">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="w-px h-2 bg-foreground/20" />
            ))}
          </div>
          <div className="w-8 h-px bg-foreground/20" />
        </div>
      </div>
      
      {/* Vertical Guide Lines */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-[15%] top-0 bottom-0 w-px bg-foreground/5" />
        <div className="absolute left-[30%] top-0 bottom-0 w-px bg-foreground/5" />
        <div className="absolute right-[15%] top-0 bottom-0 w-px bg-foreground/5" />
        <div className="absolute right-[30%] top-0 bottom-0 w-px bg-foreground/5" />
      </div>
      
      {/* Horizontal Guide Lines */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[25%] left-0 right-0 h-px bg-foreground/5" />
        <div className="absolute top-[75%] left-0 right-0 h-px bg-foreground/5" />
      </div>
      
      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          {/* Logo Image */}
          <div className="mb-8">
            <Image
              src="/images/logo.png"
              alt="ALL A PROJECT"
              width={800}
              height={400}
              className="mx-auto w-full max-w-2xl"
              priority
            />
          </div>
          
          {/* Main Slogan */}
          <div className="mb-6">
            <p className="text-2xl md:text-3xl font-bold text-foreground tracking-tight mb-2">
              {'"A는 운이 아니라 노력이다"'}
            </p>
            <p className="text-lg text-muted-foreground font-mono">
              {"A는 머리가 아닌 시스템이 만듭니다"}
            </p>
          </div>
          
          {/* Subtitle */}
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
            {"혼자 하면 작심삼일, 인강은 결제용... 말뿐인 다짐은 이제 그만."}<br />
            {"서로의 시간을 '강제'로 묶어 성적표에 All A를 새겨 넣을 스터디입니다."}
          </p>
          
          {/* Target Badge */}
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            <span className="px-4 py-2 border border-foreground/30 bg-foreground/5 text-sm font-mono text-foreground">
              {"MBTI 'P' 50% 이상"}
            </span>
            <span className="px-4 py-2 border border-foreground/30 bg-foreground/5 text-sm font-mono text-foreground">
              {"인문/경영대"}
            </span>
            <span className="px-4 py-2 border border-foreground/30 bg-foreground/5 text-sm font-mono text-foreground">
              {"공대/자연대"}
            </span>
          </div>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Button size="lg" className="px-8 h-12 text-base font-semibold tracking-wide" asChild>
              <a href="https://forms.gle/sgsEfnafJXAGWztbA" target="_blank" rel="noopener noreferrer">
                {"지원하기"}
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>
          
          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl mx-auto">
            <div className="flex items-center justify-center gap-3 p-4 border border-border bg-card/50 backdrop-blur-sm">
              <Target className="h-5 w-5 text-foreground" />
              <div className="text-left">
                <span className="text-sm font-mono tracking-wide text-foreground block">{"목표 학점"}</span>
                <span className="text-xs text-muted-foreground">{"4.0 이상 / 전공 A0+"}</span>
              </div>
            </div>
            <div className="flex items-center justify-center gap-3 p-4 border border-border bg-card/50 backdrop-blur-sm">
              <Zap className="h-5 w-5 text-foreground" />
              <div className="text-left">
                <span className="text-sm font-mono tracking-wide text-foreground block">{"매주 목요일"}</span>
                <span className="text-xs text-muted-foreground">{"19:00 / 2-3시간"}</span>
              </div>
            </div>
            <div className="flex items-center justify-center gap-3 p-4 border border-border bg-card/50 backdrop-blur-sm">
              <Users className="h-5 w-5 text-foreground" />
              <div className="text-left">
                <span className="text-sm font-mono tracking-wide text-foreground block">{"신촌 인근"}</span>
                <span className="text-xs text-muted-foreground">{"스터디카페/강의실"}</span>
              </div>
            </div>
          </div>
          
          {/* Technical Info Bar */}
          <div className="mt-12 flex items-center justify-center gap-8 text-xs font-mono text-muted-foreground tracking-widest">
            <span>{"ONDOUK 88"}</span>
            <span>{"OM. REG.ALL-A 2408"}</span>
            <span>{"STUDY GROUP"}</span>
          </div>
        </div>
      </div>
      
      {/* Sparkle decoration */}
      <div className="absolute bottom-8 right-8">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-foreground">
          <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" fill="currentColor" />
        </svg>
      </div>
    </section>
  )
}
