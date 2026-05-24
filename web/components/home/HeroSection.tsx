'use client'

import Image from 'next/image'
import Link from 'next/link'
import { animate, motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { IconArrowRight, IconCertificate, IconPlayerPlay } from '@tabler/icons-react'
import { urlFor } from '@/lib/sanity'

type WordToken = { word: string; lineIndex: number; key: string }

const fallbackHero = 'https://images.unsplash.com/photo-1607237138185-eedd9c632b0b?w=1600&q=80'
const strip = [
  ['https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=500&q=80', 'UK university pathways'],
  ['https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=500&q=80', 'Global student support'],
  ['https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=500&q=80', 'Admissions expertise'],
  ['https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=500&q=80', 'Career counselling'],
]

function Counter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        animate(0, target, { duration: 1.5, onUpdate: (v) => setCount(Math.floor(v)) })
        observer.disconnect()
      }
    })
    observer.observe(node)
    return () => observer.disconnect()
  }, [target])

  return <span ref={ref} data-target={target}>{count.toLocaleString()}{suffix}</span>
}

export default function HeroSection({ heading, subtext, heroBgImage }: any) {
  const lines = (heading || 'Your journey to\nUK universities\nstarts here').split('\n')
  const words: WordToken[] = lines.flatMap((line: string, lineIndex: number) =>
    line.split(' ').map((word, wordIndex) => ({ word, lineIndex, key: `${lineIndex}-${wordIndex}` })),
  )
  const img = heroBgImage ? urlFor(heroBgImage).url() : fallbackHero

  return (
    <section className="hero">
      <div className="hero-bg-img">
        <Image src={img} alt="Students at a UK university" fill priority style={{ objectFit: 'cover' }} />
      </div>
      <div className="hero-overlay" />
      <div className="hero-overlay2" />
      <div className="container hero-inner">
        <div>
          <div className="hero-badge"><IconCertificate size={18} /> Est. London 2008 · British Council Certified</div>
          <h1 className="hero-h1">
            {words.map((item, index) => (
              <motion.span
                key={item.key}
                className={item.lineIndex === 1 ? 'outline' : ''}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08, duration: 0.5 }}
              >
                {index > 0 && words[index - 1].lineIndex === item.lineIndex ? ' ' : item.lineIndex > 0 && words[index - 1]?.lineIndex !== item.lineIndex ? <br /> : null}
                {item.word}
              </motion.span>
            ))}
          </h1>
          <p className="hero-sub">
            {subtext || 'Expert, free guidance for international students applying to UK universities, scholarships, visas, accommodation and career opportunities.'}
          </p>
          <div className="hero-actions">
            <Link className="btn-green" href="/contact">Start Free Consultation <IconArrowRight size={18} /></Link>
            <Link className="btn-ghost" href="/success-stories"><IconPlayerPlay size={18} /> Watch Success Stories</Link>
          </div>
          <div className="hero-stats">
            <div className="hstat"><div className="hstat-num"><Counter target={5000} suffix="+" /></div><div className="hstat-label">Students placed</div></div>
            <div className="hstat"><div className="hstat-num"><Counter target={50} suffix="+" /></div><div className="hstat-label">Partner universities</div></div>
            <div className="hstat"><div className="hstat-num"><Counter target={17} suffix="yrs" /></div><div className="hstat-label">Experience</div></div>
            <div className="hstat"><div className="hstat-num"><Counter target={9} suffix="/10" /></div><div className="hstat-label">Career success</div></div>
          </div>
        </div>
        <div className="hero-card">
          <h3>Our global offices</h3>
          {['🇬🇧 London UK HQ', '🇧🇩 Dhaka BD', '🇮🇳 New Delhi India', '🇱🇰 Colombo Sri Lanka', '🇳🇬 Lagos Nigeria'].map((office) => (
            <div className="office-row" key={office}><strong>{office.split(' ')[0]} {office.split(' ')[1]}</strong><span>{office.split(' ').slice(2).join(' ')}</span></div>
          ))}
        </div>
      </div>
      <div className="container photo-strip">
        {strip.map(([src, label], index) => (
          <motion.div className="strip-card" key={label} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }}>
            <Image src={src} alt={label} fill style={{ objectFit: 'cover' }} />
            <span>{label}</span>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
