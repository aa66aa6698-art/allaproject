"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"

const navItems = [
  { label: "목적", href: "#purpose" },
  { label: "규칙", href: "#rules" },
  { label: "커리큘럼", href: "#curriculum" },
  { label: "역할", href: "#roles" },
  { label: "활동", href: "#gallery" },
]

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 font-bold text-foreground tracking-tight">
            <span className="text-xl">ALL A</span>
            <span className="text-xs font-mono text-muted-foreground tracking-widest">PROJECT</span>
          </a>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors tracking-wide"
              >
                {item.label}
              </a>
            ))}
          </nav>
          
          {/* CTA Button */}
          <div className="hidden md:block">
            <Button className="font-semibold tracking-wide" asChild>
              <a href="https://forms.gle/sgsEfnafJXAGWztbA" target="_blank" rel="noopener noreferrer">
                참여하기
              </a>
            </Button>
          </div>
          
          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="메뉴 열기"
          >
            {isOpen ? (
              <X className="h-6 w-6 text-foreground" />
            ) : (
              <Menu className="h-6 w-6 text-foreground" />
            )}
          </button>
        </div>
        
        {/* Mobile Navigation */}
        {isOpen && (
          <nav className="md:hidden py-4 border-t border-border">
            <div className="flex flex-col gap-4">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors py-2 tracking-wide"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <Button className="mt-2 font-semibold tracking-wide" asChild>
                <a href="https://forms.gle/sgsEfnafJXAGWztbA" target="_blank" rel="noopener noreferrer">
                  참여하기
                </a>
              </Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
