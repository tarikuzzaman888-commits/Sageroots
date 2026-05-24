import AnimateFade from '@/components/shared/AnimateFade'
import SectionHeader from '@/components/shared/SectionHeader'

export const fallbackTestimonials = [
  { initials: 'MA', studentName: 'Mohammed Ahmed', university: 'University of Greenwich', quote: 'Sageroots made the whole process feel simple. My visa and scholarship were both sorted without stress.', rating: 5 },
  { initials: 'TR', studentName: 'Thilini Rajapaksha', university: 'Bangor University', quote: 'Their advisors genuinely cared about my future. I found the perfect course and arrived prepared.', rating: 5 },
  { initials: 'JM', studentName: 'James Mensah', university: 'Northumbria University', quote: 'From Nigeria to Newcastle, every step was clear. The airport pickup helped me settle immediately.', rating: 5 },
  { initials: 'NS', studentName: 'Nusrat Sultana', university: 'BPP University', quote: 'I received free application help, visa support and career advice after graduation. Highly recommended.', rating: 5 },
]

export default function TestimonialsSection({ testimonials = [] }: { testimonials?: any[] }) {
  const data = testimonials.length ? testimonials : fallbackTestimonials
  return (
    <section className="section">
      <div className="container">
        <SectionHeader eyebrow="Testimonials" title="Students who found their route" text="Real stories from students who trusted Sageroots with their UK education journey." />
        <div className="testi-grid">
          {data.map((item, index) => (
            <AnimateFade className="testi-card" delay={index * 0.1} key={item.studentName}>
              <div className="stars">{'★'.repeat(item.rating || 5)}</div>
              <p>“{item.quote}”</p>
              <div className="author">
                <div className="avatar">{item.initials || item.studentName?.slice(0, 2)}</div>
                <div><strong>{item.studentName}</strong><br /><span>{item.university}</span></div>
              </div>
            </AnimateFade>
          ))}
        </div>
      </div>
    </section>
  )
}

