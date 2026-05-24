import type { Metadata } from 'next'
import Topbar from '@/components/layout/Topbar'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { getSiteSettings } from '@/lib/queries'
import '@/styles/globals.css'

export const metadata: Metadata = {
  title: {
    default: 'Sageroots International',
    template: '%s | Sageroots International',
  },
  description: 'Sageroots International is a UK education consultancy helping global students study in the UK.',
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const settings = (await getSiteSettings()) || {}
  return (
    <html lang="en">
      <body>
        <div className="site-shell">
          <Topbar {...settings} />
          <Navbar siteTitle={settings.siteTitle || 'Sageroots International'} />
          {children}
          <Footer settings={settings} />
        </div>
      </body>
    </html>
  )
}

