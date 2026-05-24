import Link from 'next/link'
import { IconArrowRight } from '@tabler/icons-react'
import AnimateFade from '@/components/shared/AnimateFade'
import SectionHeader from '@/components/shared/SectionHeader'

export const fallbackServices = [
  { title: 'University Application', slug: { current: 'university-application' }, icon: 'ti-file-text', shortDescription: 'UCAS and direct university applications handled by expert admissions advisors.' },
  { title: 'Visa Guidance', slug: { current: 'visa-guidance' }, icon: 'ti-passport', shortDescription: 'Clear visa document checks, CAS support and appointment preparation.' },
  { title: 'Accommodation', slug: { current: 'accommodation' }, icon: 'ti-home', shortDescription: 'Verified student accommodation options before you arrive in the UK.' },
  { title: 'Airport Pickup', slug: { current: 'airport-pickup' }, icon: 'ti-plane-arrival', shortDescription: 'Meet and greet services from major UK airports to your new home.' },
  { title: 'Part-time Job', slug: { current: 'part-time-job' }, icon: 'ti-briefcase', shortDescription: 'Practical guidance for legal part-time work alongside your studies.' },
  { title: 'Career Counselling', slug: { current: 'career-counselling' }, icon: 'ti-target-arrow', shortDescription: 'Graduate route, CV, LinkedIn and interview support for career success.' },
]

export default function ServicesSection({ services = [] }: { services?: any[] }) {
  const data = services.length ? services : fallbackServices
  return (
    <section className="section">
      <div className="container">
        <SectionHeader eyebrow="Our services" title="Everything you need to study in the UK" text="A fully free advisory journey from course selection to career preparation." />
        <div className="services-grid">
          {data.map((service, index) => (
            <AnimateFade className="svc-card" delay={index * 0.1} key={service.title}>
              <div className="svc-icon"><i className={service.icon || 'ti-file-text'}>{service.title.slice(0, 2)}</i></div>
              <h3>{service.title}</h3>
              <p>{service.shortDescription}</p>
              <Link className="learn-link" href={`/services#${service.slug?.current || service.slug}`}>Learn more <IconArrowRight size={16} /></Link>
            </AnimateFade>
          ))}
        </div>
      </div>
    </section>
  )
}

