export function Footer() {
  return (
    <footer className="py-12 border-t border-border relative">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="text-xl font-bold text-foreground tracking-tight">ALL A</span>
            <span className="text-xs font-mono text-muted-foreground tracking-widest">PROJECT</span>
          </div>
          <p className="text-sm text-muted-foreground font-mono tracking-wide">
            {"매주 토요일 17시, 함께 성장해요"}
          </p>
          <div className="flex items-center gap-4 text-xs font-mono text-muted-foreground tracking-widest">
            <span>ONDOUK 88</span>
            <span>OM. REG.ALL-A 2408</span>
            {/* Sparkle */}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-foreground/50">
              <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" fill="currentColor" />
            </svg>
          </div>
        </div>
      </div>
    </footer>
  )
}
