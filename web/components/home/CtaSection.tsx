import Link from 'next/link'
import { IconBrandFacebook, IconBrandInstagram, IconBrandWhatsapp, IconPhone } from '@tabler/icons-react'

export default function CtaSection({ settings = {} }: { settings?: any }) {
  return (
    <section className="cta-section">
      <div className="container cta-box">
        <div>
          <h2>{settings.ctaHeading || 'Ready to start your UK university journey?'}</h2>
          <p>{settings.ctaSubtext || 'Book a free consultation and get a personalised roadmap from application to arrival.'}</p>
          <div className="contact-chips">
            <span className="chip"><IconPhone size={16} /> {settings.phone1 || '+44 020 3488 7473'}</span>
            <span className="chip"><IconPhone size={16} /> {settings.phone2 || '+44 7776 181483'}</span>
            <a className="chip" href={settings.facebookUrl || '#'}><IconBrandFacebook size={16} /> Facebook</a>
            <a className="chip" href={settings.instagramUrl || '#'}><IconBrandInstagram size={16} /> Instagram</a>
          </div>
        </div>
        <div className="cta-actions">
          <Link className="btn-green" href="/contact">Book Appointment</Link>
          <a className="btn-ghost" href={settings.whatsappLink || '#'}><IconBrandWhatsapp size={18} /> WhatsApp</a>
        </div>
      </div>
    </section>
  )
}

