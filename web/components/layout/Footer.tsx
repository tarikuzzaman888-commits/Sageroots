import Link from 'next/link'
import {
  IconBrandFacebook,
  IconBrandInstagram,
  IconBrandLinkedin,
  IconBrandYoutube,
  IconMail,
  IconPhone,
} from '@tabler/icons-react'

type Settings = Record<string, string | undefined>

export default function Footer({ settings = {} }: { settings?: Settings }) {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="logo">
              <div className="logo-mark">SR</div>
              <div>
                <div className="logo-title">Sageroots International</div>
                <div className="logo-sub">Expert UK education consultancy since 2008</div>
              </div>
            </div>
            <p>
              Free, comprehensive support for international students applying to UK universities, from applications
              and visas to arrival, accommodation and career planning.
            </p>
            <div className="social-row">
              <a className="social-btn" href={settings.facebookUrl || '#'} aria-label="Facebook"><IconBrandFacebook size={18} /></a>
              <a className="social-btn" href={settings.instagramUrl || '#'} aria-label="Instagram"><IconBrandInstagram size={18} /></a>
              <a className="social-btn" href={settings.youtubeUrl || '#'} aria-label="YouTube"><IconBrandYoutube size={18} /></a>
              <a className="social-btn" href={settings.linkedinUrl || '#'} aria-label="LinkedIn"><IconBrandLinkedin size={18} /></a>
            </div>
          </div>
          <div>
            <h3>Quick Links</h3>
            <ul>
              {['Home', 'About Us', 'Services', 'Foundation', 'Scholarships', 'Success Stories', 'Blog', 'Contact'].map((label) => (
                <li key={label}>
                  <Link href={label === 'Home' ? '/' : `/${label.toLowerCase().replace(' us', '').replaceAll(' ', '-')}`}>{label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Our Services</h3>
            <ul>
              {['University Application', 'Visa Guidance', 'Accommodation', 'Airport Pickup', 'Part-time Job', 'Career Counselling'].map((label) => (
                <li key={label}><Link href="/services">{label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Contact</h3>
            <ul>
              <li><IconPhone size={16} /> {settings.phone1 || '+44 020 3488 7473'}</li>
              <li><IconPhone size={16} /> {settings.phone2 || '+44 7776 181483'}</li>
              <li><IconMail size={16} /> {settings.email || 'info@sagerootsinternational.co.uk'}</li>
              <li>{settings.officeAddress || '123 Education Lane, London EC1A 1AA'}</li>
              <li>Mon-Fri 9am-6pm GMT</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {year} Sageroots International · sagerootsinternational.co.uk · All rights reserved</span>
          <div className="cert-badges">
            <span className="cert-badge">British Council</span>
            <span className="cert-badge">ICO Registered</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
