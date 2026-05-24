'use client'

import {
  IconBrandFacebook,
  IconBrandInstagram,
  IconBrandWhatsapp,
  IconMail,
  IconPhone,
} from '@tabler/icons-react'

type Props = {
  phone1?: string
  phone2?: string
  email?: string
  facebookUrl?: string
  instagramUrl?: string
  whatsappLink?: string
}

export default function Topbar({ phone1, phone2, email, facebookUrl, instagramUrl, whatsappLink }: Props) {
  return (
    <div className="topbar">
      <div className="container topbar-inner">
        <div className="topbar-left">
          <a className="topbar-item" href={`tel:${phone1 || ''}`}>
            <IconPhone size={16} /> {phone1 || '+44 020 3488 7473'}
          </a>
          <a className="topbar-item" href={`tel:${phone2 || ''}`}>
            <IconPhone size={16} /> {phone2 || '+44 7776 181483'}
          </a>
          <a className="topbar-item" href={`mailto:${email || ''}`}>
            <IconMail size={16} /> {email || 'info@sagerootsinternational.co.uk'}
          </a>
        </div>
        <div className="topbar-right">
          <a className="social-btn" href={facebookUrl || '#'} aria-label="Facebook">
            <IconBrandFacebook size={17} />
          </a>
          <a className="social-btn" href={instagramUrl || '#'} aria-label="Instagram">
            <IconBrandInstagram size={17} />
          </a>
          <a className="social-btn" href={whatsappLink || '#'} aria-label="WhatsApp">
            <IconBrandWhatsapp size={17} />
          </a>
        </div>
      </div>
    </div>
  )
}

