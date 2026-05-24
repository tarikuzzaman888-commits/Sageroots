import InnerHero from '@/components/shared/InnerHero'
import TestimonialsSection, { fallbackTestimonials } from '@/components/home/TestimonialsSection'
import { getTestimonials } from '@/lib/queries'

const more = [
  { initials: 'FA', studentName: 'Fatima Al-Rashidi', university: 'University of Brighton', quote: 'I had tried twice before with other agents. Sageroots got me in on my first attempt. Life-changing.', rating: 5 },
  { initials: 'RS', studentName: 'Rahul Sharma', university: 'BPP University', quote: 'The accommodation support was incredible. I arrived to a fully set-up room on day one.', rating: 5 },
  { initials: 'AN', studentName: 'Amara Nkemdirim', university: 'University of Bedfordshire', quote: 'My part-time job was lined up before I even landed. I could focus on my studies.', rating: 5 },
  { initials: 'PL', studentName: 'Priya Lakshmi', university: 'Northumbria University', quote: 'Career counselling after graduation was the cherry on top. I now work in London.', rating: 5 },
]

export const metadata = { title: 'Success Stories' }

export default async function SuccessStoriesPage() {
  const testimonials = (await getTestimonials()) || []
  return (
    <main>
      <InnerHero title="Success Stories" subtitle="Real students, real results — from application to graduation." breadcrumb={[{ label: 'Success Stories' }]} />
      <TestimonialsSection testimonials={testimonials.length ? testimonials : [...fallbackTestimonials, ...more]} />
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
