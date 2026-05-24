'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

const links = [
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/foundation', label: 'Foundation' },
  { href: '/scholarships', label: 'Scholarships' },
  { href: '/success-stories', label: 'Success Stories' },
]

export default function Navbar({ siteTitle = 'Sageroots International' }: { siteTitle?: string }) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const linkList = links.map((link) => (
    <Link key={link.href} href={link.href} className={pathname === link.href ? 'active' : ''} onClick={() => setOpen(false)}>
      {link.label}
    </Link>
  ))

  return (
    <header className={cn('navbar', scrolled && 'scrolled')}>
      <div className="container nav-inner">
        <Link href="/" className="logo" aria-label="Sageroots International home">
          <div className="logo-mark">SR</div>
          <div>
            <div className="logo-title">{siteTitle}</div>
            <div className="logo-sub">UK Education Consultancy</div>
          </div>
        </Link>
        <nav className="nav-menu" aria-label="Main navigation">
          {linkList}
        </nav>
        <Link className="nav-cta" href="/contact">
          Book Free Appointment
        </Link>
        <button className="hamburger" aria-label="Toggle menu" onClick={() => setOpen((value) => !value)}>
          <span />
          <span />
          <span />
        </button>
      </div>
      <div className={cn('mobile-menu', open && 'open')}>
        {linkList}
        <Link className="btn-green" href="/contact" onClick={() => setOpen(false)}>
          Book Free Appointment
        </Link>
      </div>
    </header>
  )
}

