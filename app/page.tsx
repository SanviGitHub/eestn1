import { Navigation } from '@/components/navigation'
import { HeroSection } from '@/components/hero-section'
import { StatsBar } from '@/components/stats-bar'
import { HistorySection } from '@/components/history-section'
import { WhyUsSection } from '@/components/why-us-section'
import { SpecialtiesSection } from '@/components/specialties-section'
import { FacilitiesSection } from '@/components/facilities-section'
import { DirectorsSection } from '@/components/directors-section'
import { ContactSection } from '@/components/contact-section'
import { Footer } from '@/components/footer'

export default function HomePage() {
  return (
    <main>
      <Navigation />
      <HeroSection />
      <StatsBar />
      <HistorySection />
      <WhyUsSection />
      <SpecialtiesSection />
      <FacilitiesSection />
      <DirectorsSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
