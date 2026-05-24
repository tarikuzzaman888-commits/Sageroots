import CtaSection from '@/components/home/CtaSection'
import HeroSection from '@/components/home/HeroSection'
import ScholarshipsSection from '@/components/home/ScholarshipsSection'
import ServicesSection from '@/components/home/ServicesSection'
import TestimonialsSection from '@/components/home/TestimonialsSection'
import TrustBar from '@/components/home/TrustBar'
import WhySection from '@/components/home/WhySection'
import { getFeaturedTestimonials, getScholarships, getServices, getSiteSettings } from '@/lib/queries'

export default async function HomePage() {
  const [settings, services, testimonials, scholarships] = await Promise.all([
    getSiteSettings(),
    getServices(),
    getFeaturedTestimonials(),
    getScholarships(),
  ])

  return (
    <main>
      <HeroSection heading={settings?.heroHeading} subtext={settings?.heroSubtext} heroBgImage={settings?.heroBgImage} settings={settings} />
      <TrustBar />
      <ServicesSection services={services || []} />
      <WhySection />
      <TestimonialsSection testimonials={testimonials || []} />
      <ScholarshipsSection scholarships={scholarships || []} />
      <CtaSection settings={settings || {}} />
    </main>
  )
}
