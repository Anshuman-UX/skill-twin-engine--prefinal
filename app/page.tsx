import { Navbar } from '@/components/landing/navbar'
import { HeroSection } from '@/components/landing/hero-section'
import { ProblemSection } from '@/components/landing/problem-section'
import { HowItWorksSection } from '@/components/landing/how-it-works-section'
import { RoadmapPreviewSection } from '@/components/landing/roadmap-preview-section'
import { SDGSection } from '@/components/landing/sdg-section'
import { CTASection } from '@/components/landing/cta-section'
import { Footer } from '@/components/landing/footer'

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <ProblemSection />
      <HowItWorksSection />
      <RoadmapPreviewSection />
      <SDGSection />
      <CTASection />
      <Footer />
    </main>
  )
}
