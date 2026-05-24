import AnimateFade from '@/components/shared/AnimateFade'
import SectionHeader from '@/components/shared/SectionHeader'

export const fallbackScholarships = [
  ['Queen’s University Belfast', '£6,500', 'UG & PG', 'All nationals'],
  ['BPP University', '£4,500', 'UG & PG', 'All nationals'],
  ['Bangor University', '£4,000', 'UG & PG', 'All nationals'],
  ['University of Brighton', '£3,500', 'UG & PG', 'All nationals'],
  ['Northumbria University', '£3,500', 'UG & PG', 'All nationals'],
  ['University of Bedfordshire', '£1,500', 'UG & PG', 'All nationals'],
].map(([universityName, amount, level, eligibility]) => ({ universityName, amount, level, eligibility }))

export default function ScholarshipsSection({ scholarships = [] }: { scholarships?: any[] }) {
  const data = scholarships.length ? scholarships.slice(0, 6) : fallbackScholarships
  return (
    <section className="section section-white">
      <div className="container">
        <SectionHeader eyebrow="Scholarships" title="Funding routes for ambitious students" text="We help eligible students secure awards from partner UK universities." />
        <div className="sch-grid">
          {data.map((item, index) => (
            <AnimateFade className="sch-card" delay={index * 0.1} key={item.universityName}>
              <h3>{item.universityName}</h3>
              <div className="sch-amount">{item.amount}</div>
              <div className="sch-meta"><span>{item.level}</span><span>{item.eligibility}</span></div>
            </AnimateFade>
          ))}
        </div>
      </div>
    </section>
  )
}

