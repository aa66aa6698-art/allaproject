import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { PurposeSection } from "@/components/purpose-section"
import { RulesSection } from "@/components/rules-section"
import { CurriculumSection } from "@/components/curriculum-section"
import { RolesSection } from "@/components/roles-section"
import { GallerySection } from "@/components/gallery-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen blueprint-bg">
      <Navigation />
      
      {/* Hero */}
      <HeroSection />
      
      {/* Purpose */}
      <section id="purpose">
        <PurposeSection />
      </section>
      
      {/* Rules */}
      <section id="rules">
        <RulesSection />
      </section>
      
      {/* Curriculum */}
      <section id="curriculum">
        <CurriculumSection />
      </section>
      
      {/* Roles */}
      <section id="roles">
        <RolesSection />
      </section>
      
      {/* Gallery */}
      <section id="gallery">
        <GallerySection />
      </section>
      
      {/* Footer */}
      <Footer />
    </main>
  )
}
