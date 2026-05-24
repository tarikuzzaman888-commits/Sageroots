import Image from 'next/image'
import InnerHero from '@/components/shared/InnerHero'
import SectionHeader from '@/components/shared/SectionHeader'
import AnimateFade from '@/components/shared/AnimateFade'
import { getTeamMembers } from '@/lib/queries'
import { urlFor } from '@/lib/sanity'

const fallbackTeam = [
  ['AK', 'Arifa Khan', 'Head of UK Admissions'],
  ['RM', 'Rajan Mehta', 'Visa Compliance Officer'],
  ['SN', 'Sarah Nwosu', 'Student Relations Manager'],
  ['MT', 'Marcus Thompson', 'Career Development Lead'],
].map(([initials, name, role]) => ({ initials, name, role }))

export const metadata = { title: 'About' }

export default async function AboutPage() {
  const teamMembers = (await getTeamMembers()) || []
  const team = teamMembers.length ? teamMembers : fallbackTeam
  return (
    <main>
      <InnerHero title="About Sageroots International" subtitle="Empowering students since 2008 — your trusted partner for UK higher education." breadcrumb={[{ label: 'About' }]} />
      <section className="about-section">
        <div className="container">
          <SectionHeader eyebrow="Who we are" title="Your trusted UK education partner" text="London-founded, globally connected, and focused on student outcomes." />
          <div className="about-grid">
            <div className="about-img">
              <Image src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600&q=80" alt="Our London HQ team" fill style={{ objectFit: 'cover' }} />
            </div>
            <div className="about-copy">
              <h3>Founded in London, 2008</h3>
              <p>Sageroots International was established in London in 2008 with a single mission: to make UK higher education accessible to ambitious students from across the globe. Today, we have helped over 5,000 students from Bangladesh, India, Sri Lanka, Nigeria, and beyond build successful academic and professional careers in the United Kingdom.</p>
              <p>Our team of expert advisors are based in offices across 5 countries, offering fully free and comprehensive support — from choosing the right university to securing a part-time job after arrival. We are British Council certified, ICO registered, and UCAS accredited.</p>
              <ul className="about-list">
                {['British Council Certified', 'Free comprehensive counselling', 'Offices across 5 countries', '9/10 career success rate', '100% transparent — no hidden fees'].map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>
      <section className="about-section section-white">
        <div className="container">
          <SectionHeader eyebrow="Our team" title="Expert advisors, real people" />
          <div className="team-grid">
            {team.map((member: any, index: number) => (
              <AnimateFade className="team-card" delay={index * 0.1} key={member.name}>
                <div className="avatar">
                  {member.photo ? <Image src={urlFor(member.photo).width(120).height(120).url()} alt={member.name} width={46} height={46} /> : member.initials}
                </div>
                <h3>{member.name}</h3>
                <p>{member.role}</p>
              </AnimateFade>
            ))}
          </div>
        </div>
      </section>
      <section className="stats-bar">
        <div className="container hero-stats">
          {['5,000+ Students placed', '50+ Partner universities', '17yrs Experience', '9/10 Career success'].map((item) => {
            const [num, ...label] = item.split(' ')
            return <div className="hstat" key={item}><div className="hstat-num">{num}</div><div className="hstat-label">{label.join(' ')}</div></div>
          })}
        </div>
      </section>
    </main>
  )
}
