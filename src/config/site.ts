/**
 * Central site / contact information.
 * Update contact details here and they flow to the footer, contact page,
 * store list, account, headers, checkout, metadata and WhatsApp button.
 */
export const siteConfig = {
  /** Project / shop brand shown as the logo everywhere. */
  brand: 'StackarifNEXTEcommerce',
  version: '2.2.2',
  name: 'Stackarif',
  website: 'https://stackarif.vercel.app/',
  email: 'arifhossain.mern@gmail.com',
  phoneDisplay: '+880 1749-827904',
  phoneHref: 'tel:+8801749827904',
  /** WhatsApp uses the same number as the phone line. */
  whatsapp:
    'https://wa.me/8801749827904?text=' +
    encodeURIComponent('Hello Stackarif, I would like to know more about your products/services.'),
  location: 'Dhaka, Bangladesh (remote worldwide)',
  copyrightYear: 2027,
  copyrightText: '© 2027 Stackarif. All Rights Reserved.',
} as const

export default siteConfig
