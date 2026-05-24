import {
  IconBrandWhatsapp,
  IconClock,
  IconMail,
  IconMapPin,
  IconPhone,
} from '@tabler/icons-react'
import ContactForm from '@/components/contact/ContactForm'
import InnerHero from '@/components/shared/InnerHero'
import { getSiteSettings } from '@/lib/queries'

export const metadata = { title: 'Contact' }

export default async function ContactPage() {
  const settings = (await getSiteSettings()) || {}
  return (
    <main>
      <InnerHero title="Get in Touch" subtitle="Free consultation, no commitment. Our advisors are ready." breadcrumb={[{ label: 'Contact' }]} />
      <section className="section">
        <div className="container contact-grid">
          <div>
            <div className="cinfo-card"><IconPhone color="var(--green)" /><h3>Call us</h3><p>{settings.phone1 || '+44 020 3488 7473'}<br />{settings.phone2 || '+44 7776 181483'}</p></div>
            <div className="cinfo-card"><IconMail color="var(--green)" /><h3>Email us</h3><p>{settings.email || 'info@sagerootsinternational.co.uk'}</p></div>
            <div className="cinfo-card"><IconMapPin color="var(--green)" /><h3>Visit us</h3><p>{settings.officeAddress || '123 Education Lane, London, EC1A 1AA, United Kingdom'}</p></div>
            <div className="cinfo-card"><IconClock color="var(--green)" /><h3>Office hours</h3><p>Mon–Fri: 9am–6pm GMT · Sat: 10am–2pm GMT</p></div>
            <a className="btn-green" style={{ width: '100%', marginTop: 14 }} href={settings.whatsappLink || '#'}><IconBrandWhatsapp size={18} /> Chat on WhatsApp</a>
          </div>
          <ContactForm />
        </div>
      </section>
    </main>
  )
}

