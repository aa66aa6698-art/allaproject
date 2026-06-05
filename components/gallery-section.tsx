"use client"

import { useState } from "react"
import Image from "next/image"
import { X } from "lucide-react"

const photos = [
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/photo_2026-03-30%2016.14.17-UErKKTBpVFV0chw970eGF3w4SGtkF5.jpeg",
    alt: "Group study session at cafe",
    category: "GROUP"
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/photo_2026-03-30%2016.14.08-QfC2AUR7icVUKU8XDxe4c304W72vQB.jpeg",
    alt: "Study presentation room",
    category: "SPACE"
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/photo_2026-03-30%2016.14.13-DDzdsmbfpdfN7vAEJW08CuW44a4uhs.jpeg",
    alt: "Outdoor study session",
    category: "STUDY"
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/photo_2026-03-30%2016.14.05-9WLUeiNvqTbkGrfzAsaHFWIYPjDjeB.jpeg",
    alt: "Study space with books",
    category: "SPACE"
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/photo_2026-03-30%2016.14.09-GYAxdGG0EksDJMtlbG9uClZbvlESCj.jpeg",
    alt: "Individual study with devices",
    category: "STUDY"
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/photo_2026-03-30%2016.14.19-u31Ic5bbtOE8FSw0uIglPOAbrMapbB.jpeg",
    alt: "Tablet study session",
    category: "GROUP"
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/photo_2026-03-30%2016.14.06-mPgN1n1LMLZDfRRUY5jOrNuPdfj4X1.jpeg",
    alt: "Study lounge area",
    category: "SPACE"
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/photo_2026-03-30%2016.14.01-pqocDljM9HCZyz5xmK3PBHVO3mZOcY.jpeg",
    alt: "Study materials closeup",
    category: "STUDY"
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/photo_2026-03-30%2016.14.10-coTj5pRFtlJjkm1xdhoBfMMP2kAOd8.jpeg",
    alt: "Study with drink by window",
    category: "STUDY"
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/photo_2026-03-30%2016.13.59-EIgFBUHjtLn9LDwMPCNwPUitcW3fNS.jpeg",
    alt: "Textbook and pens",
    category: "STUDY"
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/photo_2026-03-30%2016.14.16-qZYKi77t2qHTIqmxP6RQPzGGjzql3F.jpeg",
    alt: "Cozy cafe study",
    category: "SPACE"
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/photo_2026-03-30%2016.14.14-Adv5tPfzYqwW8eLvWPNHThDYDWticm.jpeg",
    alt: "Study worksheet",
    category: "STUDY"
  },
]

export function GallerySection() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  return (
    <section id="gallery" className="py-24 bg-card/30 relative">
      {/* Blueprint corner marker */}
      <div className="absolute top-8 left-8 font-mono text-[10px] tracking-widest text-foreground/15">
        <div>SEC. 05</div>
      </div>
      
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-xs font-mono text-muted-foreground tracking-widest mb-4 block">GALLERY</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 tracking-tight">
            {"활동 기록"}
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            {"함께 공부하고, 발표하고, 성장하는 우리의 모습들"}
          </p>
        </div>

        {/* Photo Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
          {photos.map((photo, index) => (
            <div
              key={index}
              className="group relative aspect-square overflow-hidden cursor-pointer border border-border/50 hover:border-foreground/30 transition-all duration-300"
              onClick={() => setSelectedImage(photo.src)}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
                <span className="text-[10px] font-mono tracking-widest text-foreground/80">
                  {photo.category}
                </span>
              </div>
              {/* Corner accent */}
              <div className="absolute top-2 right-2 w-2 h-2 border-t border-r border-foreground/20 group-hover:border-foreground/50 transition-colors" />
              <div className="absolute bottom-2 left-2 w-2 h-2 border-b border-l border-foreground/20 group-hover:border-foreground/50 transition-colors" />
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-3 gap-4 max-w-2xl mx-auto">
          <div className="text-center p-4 border border-border/50">
            <div className="text-2xl md:text-3xl font-bold text-foreground mb-1">8</div>
            <div className="text-[10px] font-mono text-muted-foreground tracking-widest">WEEKS</div>
          </div>
          <div className="text-center p-4 border border-border/50">
            <div className="text-2xl md:text-3xl font-bold text-foreground mb-1">6</div>
            <div className="text-[10px] font-mono text-muted-foreground tracking-widest">MEMBERS</div>
          </div>
          <div className="text-center p-4 border border-border/50">
            <div className="text-2xl md:text-3xl font-bold text-foreground mb-1">12+</div>
            <div className="text-[10px] font-mono text-muted-foreground tracking-widest">SESSIONS</div>
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div 
          className="fixed inset-0 bg-background/95 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button 
            className="absolute top-6 right-6 text-foreground/60 hover:text-foreground transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <X className="w-8 h-8" />
          </button>
          <div className="relative max-w-4xl max-h-[80vh] w-full h-full">
            <Image
              src={selectedImage}
              alt="Gallery image"
              fill
              className="object-contain"
              sizes="100vw"
            />
          </div>
        </div>
      )}
    </section>
  )
}
