import InnerHero from '@/components/shared/InnerHero'
import AnimateFade from '@/components/shared/AnimateFade'
import { getScholarships } from '@/lib/queries'
import { fallbackScholarships } from '@/components/home/ScholarshipsSection'

const extra = [
  { universityName: 'University of Ulster', amount: '£3,000', level: 'UG & PG', eligibility: 'All nationals' },
  { universityName: 'Coventry University', amount: '£2,000', level: 'UG & PG', eligibility: 'All nationals' },
]

export const metadata = { title: 'Scholarships' }

export default async function ScholarshipsPage() {
  const scholarships = (await getScholarships()) || []
  const data = scholarships.length ? scholarships : [...fallbackScholarships, ...extra]
  return (
    <main>
      <InnerHero title="Scholarships" subtitle="Funding to make your UK degree more affordable — for all nationalities." breadcrumb={[{ label: 'Scholarships' }]} />
      <section className="section">
        <div className="container sch-grid">
          {data.map((item: any, index: number) => (
            <AnimateFade className="sch-card" delay={index * 0.1} key={item.universityName}>
              <h3>{item.universityName}</h3>
              <div className="sch-amount">{item.amount}</div>
              <div className="sch-meta"><span>{item.level}</span><span>{item.eligibility}</span></div>
              <div className="feature-dots">
                <span>Open to all nationalities</span><span>UG & PG level</span><span>No essay required</span>
              </div>
            </AnimateFade>
          ))}
        </div>
      </section>
      <section className="section section-dark">
        <div className="container why-grid">
          {[
            ['Who is eligible?', 'Any student applying through Sageroots International.'],
            ['Do I apply separately?', 'No — we handle it as part of your university application.'],
            ['When is the deadline?', 'Deadlines vary. Contact us early to secure funding.'],
            ['Can I get multiple?', 'Some universities offer combined scholarships. Ask your advisor.'],
          ].map(([q, a]) => <div className="why-card" key={q}><h3>{q}</h3><p>{a}</p></div>)}
        </div>
      </section>
    </main>
  )
}

