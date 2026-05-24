import AnimateFade from '@/components/shared/AnimateFade'
import SectionHeader from '@/components/shared/SectionHeader'

const items = [
  ['12+', 'Years of UK admissions expertise'],
  ['300+', 'Scholarship awards secured annually'],
  ['20h', 'Average response time for students'],
  ['1-3yr', 'Post-study career pathway support'],
]

export default function WhySection() {
  return (
    <section className="section section-white">
      <div className="container">
        <SectionHeader eyebrow="Why Sageroots" title="Built around student outcomes" text="Real support from advisors who understand both international students and UK institutions." />
        <div className="why-grid">
          {items.map(([num, text], index) => (
            <AnimateFade className="why-card" delay={index * 0.12} key={num}>
              <div className="why-num">{num}</div>
              <p>{text}</p>
            </AnimateFade>
          ))}
        </div>
      </div>
    </section>
  )
}

