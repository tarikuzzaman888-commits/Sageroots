import InnerHero from '@/components/shared/InnerHero'
import AnimateFade from '@/components/shared/AnimateFade'
import { getFoundationCourses } from '@/lib/queries'

const fallback = [
  ['Business Foundation', '1 Year', 'Guaranteed progression to BA Business, Finance, Economics or Marketing.', ['Greenwich', 'BPP', 'Brighton']],
  ['Engineering Foundation', '1 Year', 'Pathway to BEng/MEng in Civil, Mechanical, or Electrical Engineering.', ['Northumbria', 'Brighton']],
  ['Health Sciences Foundation', '9 Months', 'Pre-medical, Nursing and Allied Health pathways.', ['Bedfordshire', 'Ulster']],
  ['Arts & Humanities', '1 Year', 'Foundation into Law, Journalism, Media, Psychology and more.', ['Greenwich', 'Bangor']],
].map(([title, duration, description, partnerUniversities]) => ({ title, duration, description, partnerUniversities }))

export const metadata = { title: 'Foundation Courses' }

export default async function FoundationPage() {
  const courses = (await getFoundationCourses()) || []
  const data = courses.length ? courses : fallback
  return (
    <main>
      <InnerHero title="Foundation Courses" subtitle="Bridge the gap — gain guaranteed entry to top UK universities." breadcrumb={[{ label: 'Foundation' }]} />
      <section className="section">
        <div className="container">
          <p className="hero-sub" style={{ color: '#315941', marginBottom: 34 }}>Our foundation programmes are designed for students who don&apos;t yet meet direct entry requirements. Complete a foundation year and receive guaranteed progression to Year 1 of your chosen undergraduate degree at our partner universities.</p>
          <div className="prog-grid">
            {data.map((course: any, index: number) => (
              <AnimateFade className="prog-card" delay={index * 0.1} key={course.title}>
                <div className="tag">{course.duration}</div>
                <h3>{course.title}</h3>
                <p>{course.description}</p>
                <div className="tag-row">{(course.partnerUniversities || []).map((tag: string) => <span className="tag" key={tag}>{tag}</span>)}</div>
              </AnimateFade>
            ))}
          </div>
        </div>
      </section>
      <section className="section section-dark">
        <div className="container why-grid">
          {['Guaranteed university progression', 'Smaller class sizes', 'Full UK student support', 'Scholarship eligible'].map((item) => (
            <div className="why-card" key={item}><h3>✓ {item}</h3></div>
          ))}
        </div>
      </section>
    </main>
  )
}
