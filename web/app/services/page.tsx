import Link from 'next/link'
import InnerHero from '@/components/shared/InnerHero'
import AnimateFade from '@/components/shared/AnimateFade'
import { getServices } from '@/lib/queries'
import { fallbackServices } from '@/components/home/ServicesSection'

const fallbackFeatures: Record<string, string[]> = {
  'University Application': ['UCAS & direct applications', 'Personal statement review', 'Interview preparation'],
  'Visa Guidance': ['CAS letter assistance', 'Financial document checklist', 'Visa appointment booking'],
  Accommodation: ['University halls & private rooms', 'Verified landlords only', 'Pre-arrival setup'],
  'Airport Pickup': ['All major UK airports', 'Meet & greet service', 'SIM card & Oyster card setup'],
  'Part-time Job': ['Job matching to your skills', 'Legal compliance guidance', 'CV & interview prep'],
  'Career Counselling': ['LinkedIn profile optimisation', 'Graduate visa guidance', 'Industry networking'],
}

export const metadata = { title: 'Services' }

export default async function ServicesPage() {
  const services = (await getServices()) || []
  const data = services.length ? services : fallbackServices.map((service) => ({ ...service, features: fallbackFeatures[service.title] }))
  return (
    <main>
      <InnerHero title="Our Services" subtitle="End-to-end support — completely free." breadcrumb={[{ label: 'Services' }]} />
      <section className="section">
        <div className="container">
          <div className="services-grid">
            {data.map((service: any, index: number) => (
              <AnimateFade className="svc-card" delay={index * 0.1} key={service.title}>
                <div className="svc-icon"><i className={service.icon || 'ti-file-text'}>{service.title.slice(0, 2)}</i></div>
                <h3>{service.title}</h3>
                <p>{service.shortDescription}</p>
                <ul>{(service.features || []).slice(0, 3).map((feature: string) => <li key={feature}>{feature}</li>)}</ul>
                <Link className="btn-green" href={`/contact?service=${service.slug?.current || service.slug}`}>Get started</Link>
              </AnimateFade>
            ))}
          </div>
        </div>
      </section>
      <section className="cta-section">
        <div className="container cta-box">
          <h2>Have questions? Book a free consultation</h2>
          <Link className="btn-green" href="/contact">Book now</Link>
        </div>
      </section>
    </main>
  )
}

