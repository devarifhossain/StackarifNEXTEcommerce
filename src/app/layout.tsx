import type { Metadata } from 'next'
import { Instrument_Sans } from 'next/font/google'
import '@/styles/styles.scss'
import GlobalProvider from './GlobalProvider'
import ModalCart from '@/components/Modal/ModalCart'
import ModalWishlist from '@/components/Modal/ModalWishlist'
import ModalSearch from '@/components/Modal/ModalSearch'
import ModalQuickview from '@/components/Modal/ModalQuickview'
import ModalCompare from '@/components/Modal/ModalCompare'
import CountdownTimeType from '@/type/CountdownType'
import { countdownTime } from '@/store/countdownTime'
import WhatsAppFloat from '@/components/WhatsAppFloat/WhatsAppFloat'
import { siteConfig } from '@/config/site'

const serverTimeLeft: CountdownTimeType = countdownTime();

const instrument = Instrument_Sans({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: siteConfig.brand,
  description: `Multipurpose eCommerce Template by ${siteConfig.name} — ${siteConfig.location}. Email: ${siteConfig.email} · Phone/WhatsApp: ${siteConfig.phoneDisplay}`,
  authors: [{ name: siteConfig.name, url: siteConfig.website }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
}

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: siteConfig.name,
  url: siteConfig.website,
  email: siteConfig.email,
  telephone: siteConfig.phoneHref.replace('tel:', ''),
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Dhaka',
    addressCountry: 'BD',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    email: siteConfig.email,
    telephone: siteConfig.phoneHref.replace('tel:', ''),
    availableLanguage: ['English', 'Bengali'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <GlobalProvider>
      <html lang="en">
        <body className={instrument.className}>
          {children}
          <script
            type='application/ld+json'
            dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
          />
          <WhatsAppFloat />
          <ModalCart serverTimeLeft={serverTimeLeft} />
          <ModalWishlist />
          <ModalSearch />
          <ModalQuickview />
          <ModalCompare />
        </body>
      </html>
    </GlobalProvider>
  )
}
