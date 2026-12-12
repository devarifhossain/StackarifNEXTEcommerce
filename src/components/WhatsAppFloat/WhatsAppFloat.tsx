import React from 'react'
import Link from 'next/link'
import * as Icon from '@phosphor-icons/react/dist/ssr'
import { siteConfig } from '@/config/site'

/**
 * Floating WhatsApp button — links to wa.me/<number> from siteConfig.
 * Rendered once in the root layout so it appears on every page.
 */
const WhatsAppFloat = () => {
    return (
        <Link
            href={siteConfig.whatsapp}
            target='_blank'
            rel='noopener noreferrer'
            aria-label={`Chat on WhatsApp: ${siteConfig.phoneDisplay}`}
            title={`WhatsApp: ${siteConfig.phoneDisplay}`}
            className='fixed bottom-5 right-5 z-[999] w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#1eb857] shadow-lg flex items-center justify-center duration-300 hover:scale-105'
        >
            <Icon.WhatsappLogo size={30} color='#fff' weight='fill' />
        </Link>
    )
}

export default WhatsAppFloat
