// app/page.tsx
import { HeroSection } from "./hero-section" 
import { ServicesSection } from "./services-section"
import { WhyChooseUs } from "./why-choose-us" 
import { EmergencySection } from "./emergency-section"
import { TestimonialsSection } from "./testimonials-section" 
import { ContactSection } from "./contact-section" 

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <ServicesSection />
      <WhyChooseUs />
      <EmergencySection />
      <TestimonialsSection />
      <ContactSection />
    </main>
  )
}