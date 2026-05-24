import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { BrowserRouter, Link, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import generalMedicineImage from './assets/division-general-medicine.png'
import orthopaedicCareImage from './assets/division-orthopaedic-care.png'
import womensHealthImage from './assets/division-womens-health.png'

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Products', href: '/products' },
  { label: 'Quality', href: '/quality' },
  { label: 'Contact', href: '/contact' },
]

const primaryEnquiry = '+91 90350 64666'
const secondaryContact = '+91 99644 82274'
const primaryTel = 'tel:+919035064666'
const secondaryTel = 'tel:+919964482274'
const primaryWhatsApp = 'https://wa.me/919035064666'
const enquiryEmail = 'srikanthtnp@gmail.com'
const enquiryMailto = 'mailto:srikanthtnp@gmail.com'

const contactTrustChips = [
  'Response within 24 hours',
  'Direct Partner Desk',
  'Institutional Support',
]

const stats = [
  {
    value: '3',
    label: 'Focused Therapy Divisions',
    icon: (
      <path d="M4 7h16M7 4v16M17 4v16M6 20h12" />
    ),
  },
  {
    value: '120+',
    label: 'Healthcare Touchpoints',
    icon: (
      <>
        <path d="M12 21s7-5.2 7-11a7 7 0 1 0-14 0c0 5.8 7 11 7 11Z" />
        <path d="M9.5 10.5h5M12 8v5" />
      </>
    ),
  },
  {
    value: '98%',
    label: 'Quality Process Adherence',
    icon: (
      <>
        <path d="M12 3 5 6v5c0 4.4 2.8 8.3 7 10 4.2-1.7 7-5.6 7-10V6l-7-3Z" />
        <path d="m9 12 2 2 4-5" />
      </>
    ),
  },
  {
    value: '24/7',
    label: 'Partner Support Readiness',
    icon: (
      <>
        <path d="M4 13a8 8 0 0 1 16 0" />
        <path d="M5 13v3a2 2 0 0 0 2 2h1v-7H7a2 2 0 0 0-2 2ZM19 13v3a2 2 0 0 1-2 2h-1v-7h1a2 2 0 0 1 2 2Z" />
        <path d="M15 18c0 1.1-1.3 2-3 2" />
      </>
    ),
  },
]

const heroTrustMetrics = [
  'Women’s Health Focus',
  'Quality-led Portfolio',
  'Partner-ready Support',
]

const heroPortfolioItems = ['Gynac', 'Orthopaedic Care', 'General Medicine']

const heroStats = [
  ['3+', 'Therapy Divisions'],
  ['100%', 'Quality-driven Portfolio'],
  ['Mysore, Karnataka', 'Healthcare Partnerships'],
]

const divisions = [
  {
    slug: 'womens-health',
    title: 'Gynac',
    desc: 'Focused formulations supporting women’s healthcare, nutrition, wellness, and lifecycle care.',
    image: womensHealthImage,
    badge: 'GYNAC',
    products: [
      { name: 'Florajoy', category: 'Gynac', detail: 'Women’s wellness and microbiome support.', composition: 'Women’s health support', image: '/products/florajoy.png', imageZoom: 2.2 },
      { name: 'Dydroflow', category: 'Gynac', detail: 'Hormonal wellness and cycle-focused support.', composition: 'Hormonal support therapy', image: '/products/dydroflow.png', imageZoom: 1.2 },
      { name: 'Adfol-D', category: 'Gynac', detail: 'Folic acid and D-focused women’s wellness support.', composition: 'Folic acid + vitamin support', image: '/products/adfol-d.png', imageZoom: 2.2 },
      { name: 'RG-NINE', category: 'Gynac', detail: 'Nutritional support for women’s wellness programs.', composition: 'Women’s nutritional support', image: '/products/rg-nine.png' },
      { name: 'CalMac-XT', category: 'Gynac', detail: 'Calcium-focused support for women’s healthcare needs.', composition: 'Calcium support formulation', image: '/products/calmac-xt.png', imageZoom: 1.9 },
      { name: 'Fernine-XT', category: 'Gynac', detail: 'Iron-led formulation support for women’s care.', composition: 'Iron support therapy', image: '/products/fernine-xt.png' },
      { name: 'Myopreg-DM', category: 'Gynac', detail: 'Pregnancy and maternal care support.', composition: 'Maternal support formulation', image: '/products/myopreg-dm.png' },
      { name: 'Isopause', category: 'Gynac', detail: 'Menopause-focused comfort and wellness support.', composition: 'Menopause support formulation', image: '/products/isopause.png' },
      { name: 'M-Pro-DF Extra', category: 'Gynac', detail: 'Daily women’s formulation support and care.', composition: 'Women’s daily care support', image: '/products/m-pro-df.png' },
      { name: 'Gestopreg-200', category: 'Gynac', detail: 'Pregnancy support formulation for care routines.', composition: 'Pregnancy support formulation', image: '/products/gestopreg-200.png' },
      { name: 'Gestopreg-400', category: 'Gynac', detail: 'Advanced pregnancy care support.', composition: 'Advanced pregnancy support', image: '/products/gestopreg-400.png' },
      { name: 'Dinopreg', category: 'Gynac', detail: 'Gynecology care support for physician-led portfolios.', composition: 'Gynecology support formulation', image: '/products/dinopreg.png' },
      { name: 'UTI Extract', category: 'Gynac', detail: 'Urinary tract and women’s comfort support.', composition: 'UTI support formulation', image: '/products/uti-extract.png' },
    ],
  },
  {
    slug: 'orthopaedic-care',
    title: 'Orthopaedic Care',
    desc: 'Portfolio support for bone health, joint care, mobility, and recovery-focused needs.',
    image: orthopaedicCareImage,
    badge: 'ORTHO & MOBILITY',
    products: [
      { name: 'Fernine-XT', category: 'Orthopaedic Care', detail: 'Recovery and bone-health support formulation.', composition: 'Recovery support therapy', image: '/products/fernine-xt.png' },
      { name: 'CalMac-XT', category: 'Orthopaedic Care', detail: 'Calcium support for bone health and mobility.', composition: 'Calcium support formulation', image: '/products/calmac-xt.png', imageZoom: 1.9 },
      { name: 'TriPreg-D', category: 'Orthopaedic Care', detail: 'D3-led support for mobility and bone care needs.', composition: 'Vitamin D3 support', textOnly: true },
    ],
  },
  {
    slug: 'general-medicine',
    title: 'General Medicine',
    desc: 'Everyday healthcare formulations aligned with physician-led primary and preventive care.',
    image: generalMedicineImage,
    badge: 'EVERYDAY CARE',
    products: [
      { name: 'Florajoy', category: 'General Medicine', detail: 'Everyday wellness and gut-health support.', composition: 'Digestive support formulation', image: '/products/florajoy.png', imageZoom: 2.2 },
      { name: 'CalMac-XT', category: 'General Medicine', detail: 'Daily calcium-led healthcare support.', composition: 'Calcium support formulation', image: '/products/calmac-xt.png', imageZoom: 1.9 },
      { name: 'Fernine-XT', category: 'General Medicine', detail: 'Physician-led nutritional and recovery support.', composition: 'Nutritional support formulation', image: '/products/fernine-xt.png' },
      { name: 'M-Pro-DF Extra', category: 'General Medicine', detail: 'Preventive wellness for daily healthcare needs.', composition: 'Daily wellness support', image: '/products/m-pro-df.png' },
      { name: 'Right-365', category: 'General Medicine', detail: 'All-year physician essentials for routine care.', composition: 'Physician essentials formulation', image: '/products/right-365.png' },
    ],
  },
]

const productCatalog = divisions.flatMap((division) =>
  (division.products || []).map((product) => ({
    ...product,
    categorySlug: division.slug,
    category: division.title,
  })),
)

const qualityPillars = [
  'WHO-GMP aligned manufacturing ecosystem',
  'ISO-guided quality management approach',
  'Batch-level documentation discipline',
  'Ethical formulation and sourcing standards',
  'Reliable product information workflows',
]

const qualityMetrics = [
  ['100%', 'Documentation-led'],
  ['WHO-GMP', 'Aligned Process'],
  ['Reliable', 'Partner Workflows'],
]

const qualityCards = [
  {
    title: 'WHO Certified',
    subtitle: 'Global quality compliance',
    type: 'who',
    accent: '#0f5f6f',
  },
  {
    title: 'ISO 9001:2015',
    subtitle: 'Structured management standard',
    type: 'iso',
    accent: '#1c6f95',
  },
  {
    title: 'GMP Certified',
    subtitle: 'Manufacturing discipline',
    type: 'gmp',
    accent: '#155c7d',
  },
  {
    title: 'Quality Assured',
    subtitle: 'Consistent quality focus',
    type: 'quality',
    accent: '#0f766e',
  },
]

const partners = [
  'Hospitals and specialty clinics',
  'Consulting clinicians',
  'Institutional healthcare buyers',
  'Distribution and retail networks',
]

const aboutPoints = [
  'Vision-led pharmaceutical growth',
  'Ethical healthcare commitment',
  'Quality-first product excellence',
  'Trusted medical partnerships',
]

const aboutStats = [
  ['20+', 'Product Portfolio'],
  ['3', 'Therapy Divisions'],
  ['100+', 'Healthcare Touchpoints'],
  ['Quality-led', 'Operations'],
]

const aboutTimeline = [
  'Foundation built on trust',
  'Focused therapeutic portfolio growth',
  'Strong healthcare partner relationships',
  'Expanding quality-led healthcare presence',
]

const aboutCardDetails = [
  ['Company Story', 'Adshine continues to grow through focused product clarity, reliable availability, and strong relationships across the healthcare ecosystem.'],
  ['Vision', 'To advance dependable healthcare formulations through trust, quality, and patient-first innovation.'],
  ['Mission', 'To support doctors, clinics, hospitals, and healthcare providers with consistent portfolios and responsible execution.'],
]

const divisionThemes = {
  'womens-health': {
    accent: '#c06090',
    icon: 'women',
    panel: 'from-[#fff7fb] via-[#fde4ef] to-[#f3bfd8]',
    glow: 'shadow-[#c06090]/22',
    halo: 'bg-[#c06090]/28',
    glass: 'from-white/75 to-white/25',
    pill: 'bg-[#c06090]/10 text-[#9d3f71]',
    watermarkProducts: [
      { image: '/products/florajoy.png', className: 'right-4 top-8 w-28 rotate-[-8deg] opacity-[0.16]' },
      { image: '/products/adfol-d.png', className: 'right-20 bottom-4 w-24 rotate-[7deg] opacity-[0.14]' },
      { image: '/products/calmac-xt.png', className: 'right-0 bottom-8 w-24 rotate-[13deg] opacity-[0.12]' },
    ],
  },
  'orthopaedic-care': {
    accent: '#25826f',
    icon: 'bone',
    panel: 'from-[#f3fff9] via-[#dff8ec] to-[#bcead9]',
    glow: 'shadow-emerald-900/18',
    halo: 'bg-emerald-400/24',
    glass: 'from-white/75 to-white/25',
    pill: 'bg-[#25826f]/10 text-[#1f6f60]',
    watermarkProducts: [
      { image: '/products/calmac-xt.png', className: 'right-6 top-7 w-28 rotate-[8deg] opacity-[0.16]' },
      { image: '/products/fernine-xt.png', className: 'right-24 bottom-4 w-24 rotate-[-10deg] opacity-[0.12]' },
    ],
  },
  'general-medicine': {
    accent: '#1c6f95',
    icon: 'medicine',
    panel: 'from-[#f3fbff] via-[#deeffa] to-[#bddcf2]',
    glow: 'shadow-sky-900/18',
    halo: 'bg-sky-400/24',
    glass: 'from-white/75 to-white/25',
    pill: 'bg-[#1c6f95]/10 text-[#155c7d]',
    watermarkProducts: [
      { image: '/products/right-365.png', className: 'right-4 top-8 w-28 rotate-[7deg] opacity-[0.15]' },
      { image: '/products/m-pro-df.png', className: 'right-24 bottom-5 w-24 rotate-[-9deg] opacity-[0.12]' },
      { image: '/products/florajoy.png', className: 'right-0 bottom-9 w-24 rotate-[12deg] opacity-[0.10]' },
    ],
  },
}

const routeHeroThemes = {
  about: {
    eyebrow: 'About Us',
    title: 'A leadership-led pharmaceutical company built on trust and formulation excellence.',
    copy: 'Adshine Pharmaceuticals brings together ethical practices, dependable partnerships, and focused therapeutic portfolios for better healthcare outcomes.',
    image: '/hero-pharma.jpg',
    accent: 'from-[#06162b] via-[#0a3146] to-[#0f5f6f]',
    panel: 'HEALTHCARE EXCELLENCE',
  },
  products: {
    eyebrow: 'Products',
    title: 'Complete Product Portfolio',
    copy: 'A focused Adshine portfolio across women’s health, orthopaedic care, and general medicine, structured for doctors, clinics, hospitals, pharmacies, and healthcare partners.',
    image: '/products/florajoy.png',
    accent: 'from-[#06162b] via-[#0b4056] to-[#0f5f6f]',
    panel: 'ADSHINE PRODUCT PORTFOLIO',
  },
  quality: {
    eyebrow: 'Quality',
    title: 'Built around quality, compliance, and accountable healthcare standards.',
    copy: 'Quality at Adshine is treated as a disciplined operating system built on ethical sourcing, documentation checks, formulation consistency, and reliable healthcare partnerships.',
    image: '/hero-pharma.jpg',
    accent: 'from-[#06162b] via-[#123857] to-[#0f766e]',
    panel: 'Quality Systems',
  },
  contact: {
    eyebrow: 'Contact',
    title: 'Start a conversation with Adshine Pharmaceuticals.',
    copy: 'For product portfolio discussions, institutional partnerships, distribution enquiries, or quality documentation requests, connect with the Adshine team.',
    image: '/logo/adshine-logo.png',
    accent: 'from-[#06162b] via-[#092a3d] to-[#0f5f6f]',
    panel: 'Partner Desk',
  },
}

const fadeUpBlur = {
  hidden: { opacity: 0, y: 26, filter: 'blur(10px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)' },
}

const softEaseOut = { duration: 0.85, ease: 'easeOut' }

const productHeroCollage = [
  { image: '/products/florajoy.png', className: 'left-1/2 top-1/2 z-30 h-56 w-56 -translate-x-1/2 -translate-y-1/2 scale-[1.18]' },
  { image: '/products/dydroflow.png', className: 'left-8 top-8 z-20 h-36 w-36 -rotate-6' },
  { image: '/products/adfol-d.png', className: 'right-8 top-7 z-20 h-36 w-36 rotate-6 scale-110' },
  { image: '/products/calmac-xt.png', className: 'bottom-5 left-10 z-10 h-36 w-36 rotate-3 scale-110' },
  { image: '/products/right-365.png', className: 'bottom-4 right-12 z-10 h-32 w-32 -rotate-5' },
  { image: '/products/m-pro-df.png', className: 'bottom-16 left-1/2 z-20 h-32 w-32 -translate-x-1/2 rotate-3' },
]

function TherapyDivisionIcon({ type, accent }) {
  if (type === 'bone') {
    return (
      <svg className="size-28 drop-shadow-2xl" viewBox="0 0 120 120" fill="none" aria-hidden="true">
        <circle cx="60" cy="60" r="50" fill="white" opacity="0.78" />
        <circle cx="60" cy="60" r="39" fill={accent} opacity="0.08" />
        <path d="M34 44c-5.7-2.2-8.7-8.3-6.8-14.1 2.1-6.5 9.3-9.7 15.3-6.8 4.8 2.3 7.8 7.4 7 12.7l34.7 34.7c5.3-.8 10.4 2.2 12.7 7 2.9 6-.3 13.2-6.8 15.3-5.8 1.9-11.9-1.1-14.1-6.8-1.4-3.5-5.1-5.3-8.6-4.1L38.1 52.6c1.2-3.5-.6-7.2-4.1-8.6Z" fill={accent} opacity="0.92" />
        <path d="M48 57 63 72M57 48l15 15" stroke="white" strokeWidth="5" strokeLinecap="round" opacity="0.82" />
        <circle cx="33" cy="84" r="4" fill={accent} opacity="0.22" />
        <circle cx="92" cy="35" r="5" fill={accent} opacity="0.2" />
      </svg>
    )
  }

  if (type === 'medicine') {
    return (
      <svg className="size-28 drop-shadow-2xl" viewBox="0 0 120 120" fill="none" aria-hidden="true">
        <circle cx="60" cy="60" r="50" fill="white" opacity="0.78" />
        <circle cx="60" cy="60" r="39" fill={accent} opacity="0.08" />
        <rect x="30" y="52" width="60" height="34" rx="17" fill={accent} opacity="0.92" />
        <path d="M60 52v34" stroke="white" strokeWidth="4" opacity="0.75" />
        <circle cx="44" cy="69" r="4" fill="white" opacity="0.88" />
        <path d="M76 44v24M64 56h24" stroke={accent} strokeWidth="7" strokeLinecap="round" />
        <rect x="35" y="28" width="34" height="42" rx="10" fill="white" stroke={accent} strokeWidth="5" />
        <path d="M45 49h14M52 42v14" stroke={accent} strokeWidth="4" strokeLinecap="round" />
        <path d="M81 81c5 2.8 10 2.8 15 0" stroke={accent} strokeWidth="4" strokeLinecap="round" opacity="0.35" />
        <circle cx="30" cy="35" r="4" fill={accent} opacity="0.2" />
      </svg>
    )
  }

  return (
    <svg className="size-28 drop-shadow-2xl" viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <circle cx="60" cy="60" r="50" fill="white" opacity="0.78" />
      <circle cx="60" cy="60" r="39" fill={accent} opacity="0.08" />
      <path d="M60 24c12 0 21.5 9.4 21.5 21 0 10-6.9 18.3-16.1 20.5v9.1h11.1a5.4 5.4 0 0 1 0 10.8H65.4v10.8a5.4 5.4 0 1 1-10.8 0V85.4H43.5a5.4 5.4 0 1 1 0-10.8h11.1v-9.1C45.4 63.3 38.5 55 38.5 45 38.5 33.4 48 24 60 24Z" fill={accent} opacity="0.92" />
      <circle cx="60" cy="45" r="11" fill="white" opacity="0.84" />
      <path d="M51 69c6 4.2 12 4.2 18 0" stroke="white" strokeWidth="5" strokeLinecap="round" opacity="0.75" />
      <path d="M39 35c-5 4-7 9-7 15" stroke={accent} strokeWidth="4" strokeLinecap="round" opacity="0.22" />
      <circle cx="88" cy="82" r="5" fill={accent} opacity="0.2" />
    </svg>
  )
}

function QualityCertificationIcon({ type, accent }) {
  if (type === 'iso') {
    return (
      <svg className="h-24 w-28" viewBox="0 0 140 120" fill="none" aria-hidden="true">
        <circle cx="70" cy="60" r="46" fill="#e8f7fb" />
        <circle cx="70" cy="60" r="36" fill="white" stroke={accent} strokeWidth="5" />
        <path d="M43 60h54M70 33c12 10 12 44 0 54M70 33c-12 10-12 44 0 54" stroke={accent} strokeWidth="3" strokeLinecap="round" opacity="0.75" />
        <path d="M47 46h46M47 74h46" stroke={accent} strokeWidth="3" strokeLinecap="round" opacity="0.55" />
        <text x="70" y="64" textAnchor="middle" fill="#06162b" fontSize="20" fontWeight="900" fontFamily="Arial, sans-serif">ISO</text>
        <text x="70" y="80" textAnchor="middle" fill={accent} fontSize="11" fontWeight="800" fontFamily="Arial, sans-serif">9001:2015</text>
      </svg>
    )
  }

  if (type === 'gmp') {
    return (
      <svg className="h-24 w-28" viewBox="0 0 140 120" fill="none" aria-hidden="true">
        <path d="M70 16 106 32v28c0 25-14 41-36 50-22-9-36-25-36-50V32l36-16Z" fill="#e8f7fb" stroke={accent} strokeWidth="5" />
        <path d="M51 61h38M70 42v38" stroke={accent} strokeWidth="8" strokeLinecap="round" opacity="0.88" />
        <text x="70" y="99" textAnchor="middle" fill="#06162b" fontSize="18" fontWeight="900" fontFamily="Arial, sans-serif">GMP</text>
        <path d="M45 32c12 8 38 8 50 0" stroke="white" strokeWidth="5" strokeLinecap="round" opacity="0.9" />
      </svg>
    )
  }

  if (type === 'quality') {
    return (
      <svg className="h-24 w-28" viewBox="0 0 140 120" fill="none" aria-hidden="true">
        <circle cx="70" cy="54" r="38" fill="#e8f7fb" stroke={accent} strokeWidth="5" />
        <path d="m52 55 12 12 25-29" stroke={accent} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="m52 84-8 23 26-13 26 13-8-23" fill={accent} opacity="0.9" />
        <circle cx="70" cy="54" r="25" stroke="white" strokeWidth="4" opacity="0.9" />
      </svg>
    )
  }

  return (
    <svg className="h-24 w-28" viewBox="0 0 140 120" fill="none" aria-hidden="true">
      <circle cx="70" cy="60" r="45" fill="#e8f7fb" />
      <circle cx="70" cy="60" r="34" fill="white" stroke={accent} strokeWidth="5" />
      <path d="M36 60h68M70 26c13 13 13 55 0 68M70 26c-13 13-13 55 0 68" stroke={accent} strokeWidth="3" strokeLinecap="round" opacity="0.72" />
      <path d="M46 48h48M46 72h48" stroke={accent} strokeWidth="3" strokeLinecap="round" opacity="0.5" />
      <text x="70" y="66" textAnchor="middle" fill="#06162b" fontSize="21" fontWeight="900" fontFamily="Arial, sans-serif">WHO</text>
      <text x="70" y="82" textAnchor="middle" fill={accent} fontSize="10" fontWeight="800" fontFamily="Arial, sans-serif">GMP</text>
    </svg>
  )
}

function SectionHeading({ eyebrow, title, copy, align = 'left', tone = 'light' }) {
  const isDark = tone === 'dark'

  return (
    <div className={`mx-auto max-w-3xl ${align === 'center' ? 'text-center' : ''}`}>
      <p className={`text-xs font-bold uppercase tracking-[0.24em] ${isDark ? 'text-teal-100' : 'text-[#0f5f6f]'}`}>
        {eyebrow}
      </p>
      <h2 className={`mt-4 text-3xl font-semibold leading-tight md:text-5xl ${isDark ? 'text-white' : 'text-slate-950'}`}>
        {title}
      </h2>
      {copy && (
        <p className={`mt-5 text-base leading-8 md:text-lg ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
          {copy}
        </p>
      )}
    </div>
  )
}

function ProductsPage({ activeCategory, setActiveCategory, onEnquire }) {
  const filteredProducts = activeCategory === 'all'
    ? productCatalog
    : productCatalog.filter((product) => product.categorySlug === activeCategory)

  return (
    <section className="min-h-screen bg-[#f7fbff] px-5 pb-24 pt-28 md:px-8">
      <div className="mx-auto max-w-7xl">
        <RoutePageHero variant="products" compact />

        <div className="mt-10 flex flex-wrap gap-3">
          {[{ slug: 'all', title: 'All Products' }, ...divisions].map((category) => {
            const isActive = activeCategory === category.slug

            return (
              <button
                type="button"
                key={category.slug}
                onClick={() => setActiveCategory(category.slug)}
                className={`rounded-full px-5 py-3 text-sm font-bold transition ${
                  isActive
                    ? 'bg-[#06162b] text-white shadow-xl shadow-slate-950/15'
                    : 'bg-white text-slate-700 shadow-sm ring-1 ring-slate-900/[0.07] hover:text-[#0f5f6f] hover:ring-teal-200'
                }`}
              >
                {category.title}
              </button>
            )
          })}
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredProducts.map((product) => (
            <article
              key={`${product.categorySlug}-${product.name}`}
              className="rounded-[1.35rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-teal-200 hover:shadow-2xl hover:shadow-slate-950/[0.08]"
            >
              {product.image && (
                <div className="mb-6 flex h-80 items-center justify-center overflow-hidden rounded-2xl bg-white p-2">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-contain transition-transform duration-500"
                    style={{ transform: `scale(${product.imageZoom || 1})` }}
                    loading="lazy"
                  />
                </div>
              )}
              <div className="flex items-start justify-between gap-4">
                <span className="rounded-full bg-[#0f5f6f]/8 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#0f5f6f]">
                  {product.category}
                </span>
                <span className="grid size-9 place-items-center rounded-full bg-slate-50 text-[#06162b]">
                  <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M7 17 17 7" />
                    <path d="M7 7h10v10" />
                  </svg>
                </span>
              </div>
              <h2 className="mt-6 text-2xl font-semibold text-[#06162b]">{product.name}</h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">{product.detail}</p>
              <div className="mt-5 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-900/[0.04]">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Composition / Therapy use</p>
                <p className="mt-2 text-sm font-semibold text-slate-800">{product.composition}</p>
              </div>
              <button
                type="button"
                onClick={onEnquire}
                className="mt-6 inline-flex items-center gap-2 rounded-md bg-[#0f5f6f] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-teal-950/10 transition hover:bg-[#06162b]"
              >
                Enquire
                <svg className="size-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14" />
                  <path d="m13 6 6 6-6 6" />
                </svg>
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function LegacySinglePageApp() {
  const [currentPath, setCurrentPath] = useState(window.location.pathname)
  const [activeCategory, setActiveCategory] = useState('all')

  useEffect(() => {
    const handlePopState = () => setCurrentPath(window.location.pathname)

    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const navigateHome = (hash = '') => {
    window.history.pushState({}, '', `/${hash}`)
    setCurrentPath('/')
    requestAnimationFrame(() => {
      if (hash) {
        document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' })
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    })
  }

  const navigateProducts = (category = 'all') => {
    setActiveCategory(category)
    window.history.pushState({}, '', '/products')
    setCurrentPath('/products')
    requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: 'smooth' }))
  }

  const scrollToContact = () => {
    if (currentPath !== '/') {
      navigateHome('')
      return
    }

    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleNavClick = (event, item) => {
    event.preventDefault()

    if (item.href === '/products') {
      navigateProducts()
      return
    }

    navigateHome(item.href === '#top' ? '' : item.href)
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#f7fbff] text-slate-900">
      <nav className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#06162b]/94 text-white shadow-2xl shadow-slate-950/25">
        <div className="mx-auto grid h-24 max-w-7xl grid-cols-[1fr_auto] items-center gap-5 px-5 md:px-8 lg:grid-cols-[1fr_auto_1fr]">
          <a
            href="/"
            onClick={(event) => {
              event.preventDefault()
              navigateHome()
            }}
            className="flex min-w-0 items-center gap-5"
            aria-label="Adshine Pharmaceuticals home"
          >
            <span className="inline-flex shrink-0 items-center justify-center rounded-2xl bg-white px-6 py-4 shadow-md ring-1 ring-white/30">
              <img
                src="/logo/adshine-logo.png"
                alt="Adshine Logo"
                className="h-10 w-auto object-contain"
              />
            </span>
          </a>

          <div className="hidden items-center justify-center gap-8 lg:flex">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(event) => handleNavClick(event, item)}
                className="group relative py-2 text-[15px] font-medium text-slate-200 transition duration-300 hover:text-white"
              >
                {item.label}
                <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-teal-300 transition-transform duration-300 ease-out group-hover:scale-x-100" />
              </a>
            ))}
          </div>

          <a
            href={primaryWhatsApp}
            target="_blank"
            rel="noopener noreferrer"
            className="justify-self-end rounded-md bg-white px-5 py-3 text-sm font-bold text-[#06162b] shadow-xl shadow-black/15 transition hover:bg-teal-50"
          >
            Connect with us
          </a>
        </div>
      </nav>

      {currentPath === '/products' ? (
        <ProductsPage
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
          onEnquire={() => {
            window.location.href = primaryTel
          }}
        />
      ) : (
        <>
      <section
        id="top"
        className="relative flex min-h-screen items-center overflow-hidden bg-[#06162b] pt-20 text-white"
        style={{
          backgroundImage: `
            linear-gradient(
              90deg,
              rgba(1,12,32,0.88) 0%,
              rgba(1,12,32,0.65) 30%,
              rgba(1,12,32,0.25) 65%,
              rgba(1,12,32,0.05) 100%
            ),
            url('/hero-pharma.jpg')
          `,
          backgroundSize: 'cover',
          backgroundPosition: 'center right',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div className="relative z-10 mx-auto flex min-h-[calc(100vh-6rem)] w-full max-w-7xl flex-col justify-center px-5 pb-24 pt-20 md:px-8 md:pt-24">
          <div className="max-w-[760px]">
            <p className="text-xs font-bold uppercase tracking-[0.34em] text-cyan-100">
              Enterprise pharmaceutical care
            </p>
            <span className="mt-4 block h-px w-28 bg-cyan-300" />
            <h1 className="mt-8 text-[3.35rem] font-semibold leading-[0.98] text-white sm:text-6xl md:text-7xl lg:text-[5.55rem]">
              Precision-led
              <br />
              therapy portfolios
              <br />
              for modern
              <br />
              healthcare.
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-200 md:text-xl">
              Adshine Pharmaceuticals builds trusted specialty portfolios across women’s
              health, orthopaedic care, and physician-led everyday therapy needs.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a
                href="/products"
                onClick={(event) => {
                  event.preventDefault()
                  navigateProducts()
                }}
                className="rounded-md bg-white px-8 py-4 text-center text-sm font-bold text-[#06162b] shadow-2xl shadow-black/25 transition hover:-translate-y-0.5 hover:bg-cyan-50"
              >
                Explore our portfolio
              </a>
              <a
                href="/quality"
                className="rounded-md border border-white/25 bg-white/10 px-8 py-4 text-center text-sm font-bold text-white shadow-xl shadow-black/15 transition hover:-translate-y-0.5 hover:border-cyan-100 hover:bg-white/16"
              >
                Our quality standards
              </a>
            </div>
            <div className="mt-16 flex flex-col gap-2 border-l border-cyan-200/45 pl-5 text-sm font-semibold text-white/90 sm:flex-row sm:items-center sm:gap-8 sm:border-l-0 sm:pl-0">
              <p>Quality. Reliability. Trust.</p>
              <span className="hidden h-px w-14 bg-cyan-200/60 sm:block" />
              <p className="text-slate-300">Partners in better healthcare</p>
            </div>
          </div>
        </div>
      </section>

      <section className="relative -mt-14 z-10 px-5 pb-12 md:px-8">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-2xl border border-white/70 bg-white/94 shadow-2xl shadow-slate-950/12 ring-1 ring-slate-900/[0.04]">
          <div className="stats-ticker flex w-max">
            {[0, 1].map((groupIndex) => (
              <div key={groupIndex} className="flex shrink-0">
                {stats.map((stat) => (
                  <div
                    key={`${groupIndex}-${stat.label}`}
                    className="relative flex w-[280px] shrink-0 flex-col items-center justify-center px-6 py-6 text-center after:absolute after:inset-y-6 after:right-0 after:w-px after:bg-slate-200/80 sm:w-[310px] lg:w-[320px]"
                  >
                    <svg
                      className="mb-3 size-7 text-[#0f5f6f]"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      {stat.icon}
                    </svg>
                    <p className="text-3xl font-semibold text-[#06162b] md:text-4xl">{stat.value}</p>
                    <p className="mt-2 text-sm font-semibold leading-6 text-slate-600">{stat.label}</p>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="relative bg-[#f7fbff] py-14">
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-white to-transparent" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 md:px-8 lg:grid-cols-[0.92fr_1.08fr]">
          <div className="max-w-2xl">
            <SectionHeading
              eyebrow="About Adshine"
              title="Leadership driven by trust, innovation, and healthcare excellence."
              copy="Adshine Pharmaceuticals is guided by a vision to deliver quality-driven therapeutic formulations through ethical practices, dependable partnerships, and a deep commitment to better healthcare outcomes."
            />
            <p className="mt-4 text-base leading-8 text-slate-600 md:text-lg">
              Under the leadership of Srikanth, Adshine continues to build strong relationships with doctors,
              clinics, hospitals, and healthcare providers through consistency, trust, and formulation excellence.
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {aboutPoints.map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-xl bg-white/88 px-4 py-3 shadow-lg shadow-slate-950/[0.04] ring-1 ring-slate-900/[0.04]">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#0f5f6f]/10 text-[#0f5f6f]">
                    <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="m5 12 4 4L19 6" />
                    </svg>
                  </span>
                  <p className="text-sm font-semibold leading-6 text-slate-800">{item}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="absolute -right-6 top-8 h-44 w-44 rounded-full bg-teal-200/25 blur-3xl" />
            <div className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-3 shadow-2xl shadow-slate-950/14 ring-1 ring-white/70">
              <div className="flex max-h-[560px] overflow-hidden rounded-t-3xl bg-white">
                <img
                  src="/ceo.jpg"
                  alt="Srikanth, Founder and Managing Director of Adshine Pharmaceuticals"
                  className="max-h-[560px] w-full bg-white object-contain object-center"
                />
              </div>
              <div className="rounded-b-[1.35rem] bg-gradient-to-br from-[#06162b] via-[#0a3146] to-[#0f5f6f] px-6 py-5 text-white shadow-inner ring-1 ring-white/10">
                <p className="text-2xl font-semibold leading-none tracking-tight">Srikanth</p>
                <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.22em] text-teal-100">
                  Founder &amp; Managing Director
                </p>
                <p className="mt-3 text-base font-medium leading-7 text-white/90">
                  Committed to advancing dependable healthcare formulations with trust, quality, and patient-first innovation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="divisions" className="bg-white py-24">
        <style>
          {`
            @keyframes therapy-float {
              0%, 100% { transform: translateY(0); }
              50% { transform: translateY(-7px); }
            }
          `}
        </style>
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeading
            eyebrow="Therapy divisions"
            title="Focused Healthcare Portfolios"
            copy="Therapy-focused product portfolios designed for doctors, clinics, hospitals, pharmacies, distributors, and healthcare professionals."
            align="center"
          />
          <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {divisions.map((division) => {
              const theme = divisionThemes[division.slug]

              return (
                <button
                  type="button"
                  key={division.title}
                  className={`group relative min-h-[500px] overflow-hidden rounded-3xl border border-slate-200/70 bg-white text-left shadow-2xl ${theme.glow} outline-none transition-all duration-500 before:pointer-events-none before:absolute before:inset-0 before:rounded-3xl before:border before:border-white/70 before:opacity-70 after:pointer-events-none after:absolute after:inset-0 after:rounded-3xl after:bg-gradient-to-b after:from-white/55 after:via-transparent after:to-transparent after:opacity-70 hover:-translate-y-2 hover:border-white hover:shadow-[0_42px_90px_rgba(15,23,42,0.18)] focus-visible:ring-4 focus-visible:ring-teal-100`}
                  onClick={() => navigateProducts(division.slug)}
                >
                  <div className={`relative m-3 flex h-56 items-center justify-center overflow-hidden rounded-[1.55rem] bg-gradient-to-br ${theme.panel} shadow-inner ring-1 ring-white/70`}>
                    <div className={`absolute -left-10 -top-8 h-36 w-36 rounded-full ${theme.halo} blur-3xl transition duration-500 group-hover:scale-125`} />
                    <div className="absolute -right-8 top-8 h-32 w-32 rounded-full bg-white/55 blur-3xl transition duration-500 group-hover:scale-125" />
                    <div className="absolute bottom-2 left-1/2 h-24 w-56 -translate-x-1/2 rounded-full bg-slate-900/10 blur-2xl transition duration-500 group-hover:scale-110" />
                    <div className={`absolute inset-x-0 top-0 h-24 bg-gradient-to-b ${theme.glass} opacity-80`} />
                    <div className="pointer-events-none absolute inset-0 overflow-hidden">
                      {theme.watermarkProducts.map((product) => (
                        <img
                          key={product.image}
                          src={product.image}
                          alt=""
                          className={`absolute object-contain saturate-[0.92] drop-shadow-xl ${product.className}`}
                          loading="lazy"
                        />
                      ))}
                      <div className="absolute inset-y-0 left-0 w-3/5 bg-gradient-to-r from-white/18 via-white/8 to-transparent" />
                    </div>
                    <div className="absolute left-8 top-9 grid grid-cols-3 gap-2 opacity-35">
                      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((dot) => (
                        <span key={dot} className="size-1.5 rounded-full bg-white" />
                      ))}
                    </div>
                    <div className="absolute right-9 top-10 text-white/65">
                      <svg className="size-10" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                        <path d="M20 10v20M10 20h20" />
                      </svg>
                    </div>
                    <div className="absolute bottom-9 left-10 h-12 w-24 rounded-full border border-white/40 bg-white/20 blur-[1px]" />
                    <div className="absolute bottom-10 right-12 h-10 w-20 rounded-full border border-white/35 bg-white/18 blur-[1px]" />
                    <div className="therapy-float relative grid size-44 place-items-center rounded-[2.2rem] border border-white/80 bg-white/42 shadow-[0_24px_60px_rgba(15,23,42,0.16),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-md transition duration-500 group-hover:scale-110 group-hover:shadow-[0_34px_80px_rgba(15,23,42,0.22),inset_0_1px_0_rgba(255,255,255,0.92)]" style={{ animation: 'therapy-float 5.5s ease-in-out infinite' }}>
                      <div className="absolute inset-3 rounded-[1.75rem] border border-white/70 bg-white/32" />
                      <div className="absolute inset-8 rounded-full bg-white/55 blur-xl" />
                      <div className="relative">
                        <TherapyDivisionIcon type={theme.icon} accent={theme.accent} />
                      </div>
                    </div>
                  </div>
                  <div className="flex min-h-[250px] flex-col px-7 pb-7 pt-4">
                    <div className="mb-5 flex items-start justify-between gap-4">
                      <span className={`rounded-full px-3.5 py-1.5 text-[10px] font-bold uppercase leading-tight tracking-[0.12em] ${theme.pill}`}>
                        {division.badge}
                      </span>
                      <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white text-slate-400 shadow-lg shadow-slate-950/[0.06] ring-1 ring-slate-900/[0.04] transition duration-300 group-hover:-translate-y-1.5 group-hover:translate-x-1.5 group-hover:text-[#0f5f6f] group-hover:shadow-xl">
                        <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M7 17 17 7" />
                          <path d="M7 7h10v10" />
                        </svg>
                      </span>
                    </div>
                    <h3 className="text-[1.55rem] font-semibold leading-tight text-slate-950">{division.title}</h3>
                    <p className="mt-4 text-sm leading-7 text-slate-600">{division.desc}</p>
                    <div className="mt-5 space-y-2">
                      {(division.points || []).map((point) => (
                        <div key={point} className="flex items-center gap-3 text-sm font-semibold text-slate-800">
                          <span className="size-1.5 rounded-full bg-[#0f5f6f]" />
                          {point}
                        </div>
                      ))}
                    </div>
                    <span className="mt-auto inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#06162b] to-[#0f5f6f] px-5 py-3.5 text-sm font-bold text-white shadow-xl shadow-teal-950/12 transition duration-300 group-hover:-translate-y-0.5 group-hover:shadow-2xl group-hover:shadow-teal-950/20">
                      View Products
                      <svg className="size-4 transition duration-300 group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M5 12h14" />
                        <path d="m13 6 6 6-6 6" />
                      </svg>
                    </span>
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      </section>

      <section id="quality" className="relative overflow-hidden bg-gradient-to-br from-[#f3f9ff] via-white to-[#eaf7fb] py-24">
        <div className="absolute -left-24 top-16 h-72 w-72 rounded-full bg-sky-100/60 blur-3xl" />
        <div className="absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-teal-100/55 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeading
            eyebrow="Quality & certifications"
            title="Quality Standards"
            copy="Quality at Adshine is treated as a disciplined operating system built on ethical sourcing, documentation checks, formulation consistency, and reliable healthcare partnerships."
            align="center"
          />

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {qualityCards.map((card) => (
              <article
                key={card.title}
                className="group rounded-3xl border border-white/80 bg-white/95 p-5 text-center shadow-2xl shadow-slate-950/[0.08] ring-1 ring-slate-900/[0.04] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_30px_70px_rgba(15,23,42,0.13)]"
              >
                <div className="relative flex h-44 items-center justify-center overflow-hidden rounded-[1.4rem] bg-gradient-to-br from-[#f8fcff] via-white to-[#e6f5fa] shadow-inner ring-1 ring-slate-900/[0.04]">
                  <div className="absolute -left-8 -top-8 h-24 w-24 rounded-full bg-sky-100/70 blur-2xl" />
                  <div className="absolute -bottom-8 -right-8 h-28 w-28 rounded-full bg-teal-100/70 blur-2xl" />
                  <div className="relative grid size-32 place-items-center rounded-3xl bg-white shadow-xl shadow-slate-950/[0.08] ring-1 ring-slate-900/[0.04] transition duration-300 group-hover:scale-105">
                    <QualityCertificationIcon type={card.type} accent={card.accent} />
                  </div>
                </div>
                <h3 className="mt-7 text-xl font-semibold text-[#06162b]">{card.title}</h3>
                <p className="mt-2 text-sm font-medium leading-6 text-slate-500">{card.subtitle}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="partners" className="bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeading
            eyebrow="Healthcare partnerships"
            title="Commercial relationships shaped around trust, service, and continuity."
            copy="Adshine supports healthcare partners with responsive coordination, portfolio clarity, and market-ready execution across priority therapy areas."
            align="center"
          />
          <div className="mt-14 grid gap-4 md:grid-cols-4">
            {partners.map((partner) => (
              <div key={partner} className="rounded-2xl bg-white p-6 text-center shadow-xl shadow-slate-950/[0.06] ring-1 ring-slate-900/[0.04]">
                <p className="text-base font-semibold leading-7 text-slate-900">{partner}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="bg-white py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 md:px-8 lg:grid-cols-[0.95fr_1.05fr]">
          <SectionHeading
            eyebrow="Contact"
            title="Start a conversation with Adshine Pharmaceuticals."
            copy="For product portfolio discussions, institutional partnerships, distribution enquiries, or quality documentation requests, connect with the Adshine team."
          />
          <form className="grid gap-4 rounded-[1.75rem] bg-slate-50 p-6 shadow-2xl shadow-slate-950/[0.08] ring-1 ring-slate-900/[0.05] md:p-8">
            <div className="grid gap-4 md:grid-cols-2">
              <input className="h-13 rounded-xl bg-white px-4 text-sm shadow-sm outline-none ring-1 ring-slate-900/10 transition focus:ring-2 focus:ring-[#0f5f6f]" placeholder="Full name" />
              <input className="h-13 rounded-xl bg-white px-4 text-sm shadow-sm outline-none ring-1 ring-slate-900/10 transition focus:ring-2 focus:ring-[#0f5f6f]" placeholder="Organization" />
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <input className="h-13 rounded-xl bg-white px-4 text-sm shadow-sm outline-none ring-1 ring-slate-900/10 transition focus:ring-2 focus:ring-[#0f5f6f]" placeholder="Email address" />
              <input className="h-13 rounded-xl bg-white px-4 text-sm shadow-sm outline-none ring-1 ring-slate-900/10 transition focus:ring-2 focus:ring-[#0f5f6f]" placeholder="Phone number" />
            </div>
            <textarea className="min-h-36 resize-none rounded-xl bg-white p-4 text-sm shadow-sm outline-none ring-1 ring-slate-900/10 transition focus:ring-2 focus:ring-[#0f5f6f]" placeholder="Tell us about your requirement" />
            <button type="button" onClick={() => { window.location.href = primaryTel }} className="h-13 rounded-md bg-[#0f5f6f] px-6 text-sm font-bold text-white shadow-xl shadow-teal-950/15 transition hover:bg-[#164c66]">
              Submit enquiry
            </button>
          </form>
        </div>
      </section>
        </>
      )}

      <footer className="bg-[#06162b] text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-[1.2fr_0.8fr_0.8fr] md:px-8">
          <div>
            <p className="text-2xl font-semibold">Adshine Pharmaceuticals</p>
            <p className="mt-4 max-w-md text-sm leading-7 text-slate-300">
              Premium pharmaceutical portfolios across Gynaec, Ortho, and Physician divisions,
              designed for trusted healthcare partnerships.
            </p>
          </div>
          <div>
            <p className="font-semibold text-teal-100">Divisions</p>
            <div className="mt-4 space-y-2 text-sm text-slate-300">
              <p>Gynaec</p>
              <p>Ortho</p>
              <p>Physician</p>
            </div>
          </div>
          <div>
            <p className="font-semibold text-teal-100">Enterprise</p>
            <div className="mt-4 space-y-2 text-sm text-slate-300">
              <p>Quality Systems</p>
              <p>Healthcare Partnerships</p>
              <p>Product Portfolio</p>
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 px-5 py-6 text-center text-xs font-medium uppercase tracking-[0.2em] text-slate-400">
          © 2026 Adshine Pharmaceuticals. All rights reserved.
        </div>
      </footer>
    </main>
  )
}

function RoutePageHero({ variant = 'about', compact = false, animated = false }) {
  const theme = routeHeroThemes[variant]
  const TextWrapper = animated ? motion.div : 'div'
  const MediaWrapper = animated ? motion.div : 'div'

  return (
    <section className={`relative overflow-hidden rounded-[2rem] bg-gradient-to-br ${theme.accent} px-5 text-white shadow-2xl shadow-slate-950/18 ring-1 ring-white/10 md:px-8 ${compact ? 'pb-12 pt-14' : 'mx-5 mb-0 mt-28 pb-16 pt-16 md:mx-8'}`}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.16),transparent_28%),linear-gradient(135deg,rgba(255,255,255,0.08),transparent_42%)]" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-cyan-100/60 to-transparent" />
      <div className="relative mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_0.72fr] lg:items-center">
        <TextWrapper
          initial={animated ? 'hidden' : undefined}
          animate={animated ? 'show' : undefined}
          variants={animated ? fadeUpBlur : undefined}
          transition={animated ? softEaseOut : undefined}
        >
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-teal-100">{theme.eyebrow}</p>
          <h1 className="mt-5 max-w-4xl text-4xl font-semibold leading-tight md:text-6xl">{theme.title}</h1>
          <p className="mt-6 max-w-3xl text-base leading-8 text-slate-300 md:text-lg">{theme.copy}</p>
        </TextWrapper>
        <MediaWrapper
          className={`relative hidden overflow-hidden rounded-3xl border border-white/15 bg-white/[0.07] p-5 shadow-2xl shadow-black/20 lg:block ${variant === 'products' ? 'min-h-[360px]' : 'min-h-64'}`}
          initial={animated ? { opacity: 0, scale: 0.94 } : undefined}
          animate={animated ? { opacity: 1, scale: 1 } : undefined}
          transition={animated ? { duration: 0.9, ease: 'easeOut', delay: 0.12 } : undefined}
        >
          <div className="absolute -right-14 -top-14 h-44 w-44 rounded-full bg-cyan-200/20 blur-3xl" />
          <div className="absolute -bottom-16 left-8 h-44 w-44 rounded-full bg-teal-200/20 blur-3xl" />
          {variant === 'products' ? (
            <div className="relative h-[300px] overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.16] via-white/[0.08] to-cyan-100/[0.10] shadow-inner ring-1 ring-white/10">
              <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-200/24 blur-3xl" />
              <div className="absolute inset-x-10 bottom-8 h-16 rounded-full bg-slate-950/20 blur-2xl" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_35%_20%,rgba(255,255,255,0.18),transparent_28%),linear-gradient(135deg,rgba(255,255,255,0.12),transparent_48%)]" />
              {productHeroCollage.map((product) => (
                <img
                  key={product.image}
                  src={product.image}
                  alt=""
                  className={`absolute object-contain drop-shadow-[0_22px_30px_rgba(0,0,0,0.28)] ${product.className}`}
                  loading="lazy"
                />
              ))}
            </div>
          ) : (
            <div className="relative flex h-64 items-center justify-center overflow-hidden rounded-2xl bg-white/[0.08] ring-1 ring-white/10">
              <img
                src={theme.image}
                alt=""
                className={`h-full w-full ${variant === 'contact' ? 'object-contain p-5' : 'object-cover opacity-85'}`}
                loading="lazy"
              />
            </div>
          )}
          <p className="relative mt-5 text-xs font-bold uppercase tracking-[0.24em] text-cyan-100">{theme.panel}</p>
        </MediaWrapper>
      </div>
    </section>
  )
}

function RoutedNavbar({ onProducts, onContact }) {
  const { pathname } = useLocation()
  const navLinkClass = (isActive) =>
    `group relative rounded-full px-3.5 py-2 text-sm font-medium transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/40 ${
      isActive
        ? 'bg-white/10 text-white shadow-[0_0_24px_rgba(34,211,238,0.12)]'
        : 'text-slate-200 hover:bg-white/[0.06] hover:text-white'
    }`

  return (
    <motion.nav
      className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#06162b]/92 text-white shadow-xl shadow-slate-950/18 backdrop-blur"
      initial={{ opacity: 0, y: -18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.75, ease: 'easeOut' }}
    >
      <div className="mx-auto grid h-16 max-w-7xl grid-cols-[1fr_auto] items-center gap-8 px-5 md:px-8 lg:grid-cols-[1fr_auto_1fr]">
        <Link to="/" className="relative flex min-w-0 items-center justify-center focus-visible:outline-none" aria-label="Adshine Pharmaceuticals home">
          <img
            src="/logo/adshine-transparent.png"
            alt="Adshine"
            className="h-16 w-auto object-contain drop-shadow-[0_0_8px_rgba(80,200,255,0.22)] md:h-18"
            style={{ filter: 'brightness(1.55) contrast(1.25)' }}
          />
        </Link>

        <div className="hidden items-center justify-center gap-7 lg:flex lg:pl-6">
          {navItems.map((item) => (
            item.href === '/products' ? (
              <button
                key={item.label}
                type="button"
                onClick={() => onProducts('all')}
                className={navLinkClass(pathname === '/products')}
              >
                {item.label}
                <span className={`absolute inset-x-3 bottom-1 h-px origin-left bg-teal-300 transition-transform duration-300 ease-out ${pathname === '/products' ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`} />
              </button>
            ) : (
              <Link
                key={item.label}
                to={item.href}
                className={navLinkClass(pathname === item.href)}
              >
                {item.label}
                <span className={`absolute inset-x-3 bottom-1 h-px origin-left bg-teal-300 transition-transform duration-300 ease-out ${pathname === item.href ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`} />
              </Link>
            )
          ))}
        </div>

        <a
          href={primaryWhatsApp}
          target="_blank"
          rel="noopener noreferrer"
          className="justify-self-end rounded-md bg-white px-4 py-2.5 text-sm font-bold text-[#06162b] shadow-lg shadow-black/10 transition hover:bg-teal-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/40"
        >
          Connect with us
        </a>
      </div>
    </motion.nav>
  )
}

function RoutedFooter() {
  return (
    <footer className="bg-[#06162b] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 md:grid-cols-[1.05fr_0.7fr_1fr_1fr] md:px-8">
        <div>
          <span className="inline-flex items-center justify-center rounded-lg bg-white px-3 py-2 shadow-md">
            <img
              src="/logo/adshine-logo.png"
              alt="Adshine Logo"
              className="h-10 w-auto object-contain"
            />
          </span>
          <p className="mt-5 max-w-sm text-sm leading-7 text-slate-300">
            Focused pharmaceutical portfolios across Gynac, Orthopaedic Care, and General Medicine.
          </p>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-teal-100">Quick Links</p>
          <div className="mt-5 space-y-2.5 text-sm text-slate-300">
            <Link to="/" className="block transition hover:text-white">Home</Link>
            <Link to="/about" className="block transition hover:text-white">About Us</Link>
            <Link to="/products" className="block transition hover:text-white">Products</Link>
            <Link to="/quality" className="block transition hover:text-white">Quality</Link>
            <Link to="/contact" className="block transition hover:text-white">Contact</Link>
          </div>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-teal-100">Contact Details</p>
          <div className="mt-5 space-y-2.5 text-sm leading-7 text-slate-300">
            <p>Phone:</p>
            <a href={primaryTel} className="block transition hover:text-white">{primaryEnquiry}</a>
            <a href={secondaryTel} className="block transition hover:text-white">{secondaryContact}</a>
            <p>Email: <a href={enquiryMailto} className="transition hover:text-white">{enquiryEmail}</a></p>
            <p>Location: Mysore, Karnataka</p>
          </div>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 shadow-2xl shadow-black/10">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-cyan-100">
            Business Enquiries
          </p>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            Connect for distribution, institutional partnerships, and portfolio discussions.
          </p>
          <a
            href={primaryWhatsApp}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex rounded-full bg-white px-5 py-3 text-sm font-bold text-[#06162b] shadow-md transition hover:bg-cyan-50"
          >
            Contact Team
          </a>
        </div>
      </div>
      <div className="border-t border-white/10 px-5 py-5 text-center text-xs font-medium uppercase tracking-[0.2em] text-slate-400">
        © 2026. All rights reserved.
      </div>
    </footer>
  )
}

function RoutedDivisions({ onProducts }) {
  return (
    <section className="bg-white py-20">
      <style>{`@keyframes therapy-float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-7px); } }`}</style>
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mx-auto grid max-w-5xl gap-6 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#0f5f6f]">Therapy Portfolio</p>
          <h2 className="text-3xl font-semibold leading-tight text-slate-950 md:text-5xl">
            Focused portfolios for priority healthcare relationships.
          </h2>
          <p className="mx-auto max-w-2xl text-base leading-8 text-slate-600">
            Three therapy-led divisions give partners a clear view of Adshine’s women’s health,
            orthopaedic care, and everyday medicine focus.
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {divisions.map((division) => {
            const theme = divisionThemes[division.slug]
            const cardLabels = {
              'womens-health': 'Gynaec Care',
              'orthopaedic-care': 'Orthopaedic Care',
              'general-medicine': 'General Medicine',
            }
            const cardTitle = cardLabels[division.slug] || division.title

            return (
              <button
                type="button"
                key={division.title}
                className={`group relative min-h-[470px] overflow-hidden rounded-3xl border border-slate-200/70 bg-white/92 text-left shadow-2xl ${theme.glow} outline-none ring-1 ring-white/80 backdrop-blur transition-all duration-500 hover:-translate-y-2 hover:border-teal-100 hover:shadow-[0_42px_90px_rgba(15,23,42,0.18)] focus-visible:ring-4 focus-visible:ring-teal-100`}
                onClick={() => onProducts(division.slug)}
              >
                <div className={`relative m-3 flex h-60 items-center justify-center overflow-hidden rounded-[1.55rem] bg-gradient-to-br ${theme.panel} shadow-inner ring-1 ring-white/70`}>
                  <div className={`absolute -left-10 -top-8 h-36 w-36 rounded-full ${theme.halo} blur-3xl transition duration-500 group-hover:scale-125`} />
                  <div className="absolute -right-8 top-8 h-40 w-40 rounded-full bg-white/55 blur-3xl transition duration-500 group-hover:scale-125" />
                  <div className={`absolute inset-x-0 top-0 h-24 bg-gradient-to-b ${theme.glass} opacity-80`} />
                  <img
                    src={division.image}
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover opacity-72 saturate-[0.92] transition duration-700 group-hover:scale-[1.04]"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#06162b]/38 via-white/5 to-white/12" />
                  <div className="pointer-events-none absolute inset-0 overflow-hidden">
                    {theme.watermarkProducts.map((product) => (
                      <img
                        key={product.image}
                        src={product.image}
                        alt=""
                        className={`absolute object-contain saturate-[0.92] drop-shadow-xl transition duration-700 group-hover:scale-[1.04] ${product.className}`}
                        loading="lazy"
                      />
                    ))}
                    <div className="absolute inset-y-0 left-0 w-3/5 bg-gradient-to-r from-white/18 via-white/8 to-transparent" />
                  </div>
                  <div className="therapy-float relative grid size-32 place-items-center rounded-[2rem] border border-white/80 bg-white/36 shadow-[0_24px_60px_rgba(15,23,42,0.16)] backdrop-blur-md transition duration-500 group-hover:scale-[1.04]" style={{ animation: 'therapy-float 5.5s ease-in-out infinite' }}>
                    <div className="absolute inset-3 rounded-[1.75rem] border border-white/70 bg-white/32" />
                    <div className="absolute inset-8 rounded-full bg-white/55 blur-xl" />
                    <div className="relative">
                      <TherapyDivisionIcon type={theme.icon} accent={theme.accent} />
                    </div>
                  </div>
                </div>
                <div className="flex min-h-[210px] flex-col px-7 pb-7 pt-4">
                  <div className="mb-5 flex items-start justify-between gap-4">
                    <span className={`rounded-full px-3.5 py-1.5 text-[10px] font-bold uppercase leading-tight tracking-[0.12em] ${theme.pill}`}>
                      {cardTitle}
                    </span>
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white text-slate-400 shadow-lg shadow-slate-950/[0.06] ring-1 ring-slate-900/[0.04] transition duration-300 group-hover:-translate-y-1.5 group-hover:translate-x-1.5 group-hover:text-[#0f5f6f]">
                      ↗
                    </span>
                  </div>
                  <h3 className="text-[1.55rem] font-semibold leading-tight text-slate-950">{cardTitle}</h3>
                  <p className="mt-4 text-sm leading-7 text-slate-600">{division.desc}</p>
                  <span className="mt-auto inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#06162b] to-[#0f5f6f] px-5 py-3.5 text-sm font-bold text-white shadow-xl shadow-teal-950/12 transition duration-300 group-hover:shadow-[0_18px_46px_rgba(15,95,111,0.26)]">
                    View Products
                    <svg className="size-4 transition duration-300 group-hover:translate-x-1.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 12h14" />
                      <path d="m13 6 6 6-6 6" />
                    </svg>
                  </span>
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function RoutedAboutLeadership() {
  return (
    <section className="relative bg-[#f7fbff] py-14">
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 md:px-8 lg:grid-cols-[0.92fr_1.08fr]">
        <motion.div
          className="max-w-2xl"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-120px' }}
          variants={fadeUpBlur}
          transition={softEaseOut}
        >
          <SectionHeading
            eyebrow="About Adshine"
            title="Leadership driven by trust, innovation, and healthcare excellence."
            copy="Adshine Pharmaceuticals is guided by a vision to deliver quality-driven therapeutic formulations through ethical practices, dependable partnerships, and a deep commitment to better healthcare outcomes."
          />
          <p className="mt-4 text-base leading-8 text-slate-600 md:text-lg">
            Under the leadership of Srikanth, Adshine continues to build strong relationships with doctors,
            clinics, hospitals, and healthcare providers through consistency, trust, and formulation excellence.
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {aboutPoints.map((item) => (
              <motion.div
                key={item}
                className="flex items-center gap-3 rounded-xl bg-white/88 px-4 py-3 shadow-lg shadow-slate-950/[0.04] ring-1 ring-slate-900/[0.04]"
                variants={fadeUpBlur}
                transition={{ duration: 0.75, ease: 'easeOut' }}
              >
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#0f5f6f]/10 text-[#0f5f6f]">✓</span>
                <p className="text-sm font-semibold leading-6 text-slate-800">{item}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
        <motion.div
          className="relative"
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-120px' }}
          transition={{ duration: 0.9, ease: 'easeOut', delay: 0.08 }}
        >
          <div className="absolute -left-10 top-12 h-64 w-64 animate-[about-glow-pulse_6s_ease-in-out_infinite] rounded-full bg-teal-300/20 blur-3xl" />
          <div className="absolute -right-8 bottom-10 h-72 w-72 animate-[about-glow-pulse_7.5s_ease-in-out_infinite] rounded-full bg-[#06162b]/18 blur-3xl" />
          <div className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-3 shadow-2xl shadow-slate-950/14 ring-1 ring-white/70">
            <div className="flex max-h-[560px] overflow-hidden rounded-t-3xl bg-white">
              <img src="/ceo.jpg" alt="Srikanth, Founder and Managing Director of Adshine Pharmaceuticals" className="max-h-[560px] w-full bg-white object-contain object-center" />
            </div>
            <div className="rounded-b-[1.35rem] bg-gradient-to-br from-[#06162b] via-[#0a3146] to-[#0f5f6f] px-6 py-5 text-white">
              <p className="text-2xl font-semibold leading-none tracking-tight">Srikanth</p>
              <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.22em] text-teal-100">Founder &amp; Managing Director</p>
              <p className="mt-3 text-base font-medium leading-7 text-white/90">
                Committed to advancing dependable healthcare formulations with trust, quality, and patient-first innovation.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function RoutedQualityCards() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#f3f9ff] via-white to-[#eaf7fb] py-20">
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          eyebrow="Quality & certifications"
          title="Quality Standards"
          copy="Quality at Adshine is treated as a disciplined operating system built on ethical sourcing, documentation checks, formulation consistency, and reliable healthcare partnerships."
          align="center"
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {qualityCards.map((card) => (
            <article key={card.title} className="group rounded-3xl border border-white/80 bg-white/95 p-5 text-center shadow-2xl shadow-slate-950/[0.08] ring-1 ring-slate-900/[0.04] transition duration-300 hover:-translate-y-2 hover:border-teal-100 hover:shadow-[0_30px_70px_rgba(15,95,111,0.16)]">
              <div className="relative flex h-44 items-center justify-center overflow-hidden rounded-[1.4rem] bg-gradient-to-br from-[#f8fcff] via-white to-[#e6f5fa] shadow-inner ring-1 ring-slate-900/[0.04]">
                <div className="relative grid size-32 place-items-center rounded-3xl bg-white shadow-xl shadow-slate-950/[0.08] ring-1 ring-slate-900/[0.04] transition duration-300 group-hover:scale-105">
                  <QualityCertificationIcon type={card.type} accent={card.accent} />
                </div>
              </div>
              <h3 className="mt-7 text-xl font-semibold text-[#06162b]">{card.title}</h3>
              <p className="mt-2 text-sm font-medium leading-6 text-slate-500">{card.subtitle}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function RoutedContactForm() {
  return (
    <form className="grid gap-5 rounded-[1.75rem] border border-slate-200/80 bg-white/78 p-6 shadow-2xl shadow-slate-950/[0.08] ring-1 ring-white/70 backdrop-blur-xl md:p-8">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#0f5f6f]">Enterprise enquiry form</p>
        <h2 className="mt-3 text-3xl font-semibold leading-tight text-[#06162b]">Start a Healthcare Partnership</h2>
        <p className="mt-4 text-sm leading-7 text-slate-600">
          Connect with Adshine for portfolio discussions, institutional partnerships, quality documentation requests, and healthcare business enquiries.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <input className="h-13 rounded-xl border border-slate-300/70 bg-white/72 px-4 text-sm shadow-sm outline-none transition focus:border-[#0f5f6f]/40 focus:ring-4 focus:ring-[#0f5f6f]/12" placeholder="Full name" />
        <input className="h-13 rounded-xl border border-slate-300/70 bg-white/72 px-4 text-sm shadow-sm outline-none transition focus:border-[#0f5f6f]/40 focus:ring-4 focus:ring-[#0f5f6f]/12" placeholder="Organization" />
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <input className="h-13 rounded-xl border border-slate-300/70 bg-white/72 px-4 text-sm shadow-sm outline-none transition focus:border-[#0f5f6f]/40 focus:ring-4 focus:ring-[#0f5f6f]/12" placeholder="Email address" />
        <input className="h-13 rounded-xl border border-slate-300/70 bg-white/72 px-4 text-sm shadow-sm outline-none transition focus:border-[#0f5f6f]/40 focus:ring-4 focus:ring-[#0f5f6f]/12" placeholder="Phone number" />
      </div>
      <textarea className="min-h-32 resize-none rounded-xl border border-slate-300/70 bg-white/72 p-4 text-sm shadow-sm outline-none transition focus:border-[#0f5f6f]/40 focus:ring-4 focus:ring-[#0f5f6f]/12" placeholder="Tell us about your requirement" />
      <div className="grid gap-3 sm:grid-cols-3">
        {contactTrustChips.map((chip) => (
          <div key={chip} className="rounded-2xl border border-slate-200 bg-white/80 px-4 py-3 text-xs font-bold leading-5 text-[#06162b] shadow-sm">
            <span className="mb-2 block h-1 w-7 rounded-full bg-[#0f5f6f]" />
            {chip}
          </div>
        ))}
      </div>
      <button type="button" onClick={() => { window.location.href = primaryTel }} className="h-14 rounded-xl bg-gradient-to-r from-[#06162b] to-[#0f5f6f] px-7 text-sm font-bold text-white shadow-xl shadow-teal-950/18 transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_52px_rgba(15,95,111,0.24)]">
        Submit enquiry
      </button>
    </form>
  )
}

function RoutedHome({ onProducts }) {
  return (
    <>
      <section
        className="relative flex min-h-screen items-center overflow-hidden bg-[#06162b] pt-16 text-white"
      >
        <style>{`
          @keyframes hero-light-sweep {
            0%, 62% { transform: translateX(-130%) skewX(-14deg); opacity: 0; }
            72% { opacity: 0.18; }
            100% { transform: translateX(130%) skewX(-14deg); opacity: 0; }
          }
        `}</style>
        <motion.div
          aria-hidden="true"
          className="absolute inset-0 bg-no-repeat brightness-[1.08] contrast-[1.16] saturate-[1.1]"
          style={{
            backgroundImage: "url('/hero-pill-bg.png')",
            backgroundPosition: '72% 58%',
            backgroundSize: '110%',
          }}
          initial={{ scale: 1 }}
          animate={{ scale: 1.04 }}
          transition={{ duration: 18, ease: 'easeInOut', repeat: Infinity, repeatType: 'reverse' }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,18,42,0.86)_0%,rgba(0,18,42,0.62)_44%,rgba(0,18,42,0.26)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#06162b]/70 to-transparent" />
        <div className="absolute left-0 top-0 h-full w-[52%] bg-gradient-to-r from-[#06162b]/48 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 left-0 w-[46%] animate-[hero-light-sweep_9s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-cyan-200/20 to-transparent blur-xl" />
        <div className="relative z-10 mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-7xl flex-col justify-center px-5 pb-12 pt-16 md:px-8 md:pt-20">
          <div className="max-w-[840px]">
            <p className="text-xs font-bold uppercase tracking-[0.34em] text-cyan-100">Enterprise pharmaceutical care</p>
            <span className="mt-4 block h-px w-28 bg-cyan-300" />
            <h1 className="mt-8 text-[2.95rem] font-semibold leading-[1.01] text-white drop-shadow-2xl sm:text-[3.35rem] md:text-[4rem] lg:text-[4.85rem]">
              Precision-led<br />therapy portfolios<br />for modern<br />healthcare.
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-200 md:text-xl">
              Adshine Pharmaceuticals builds trusted specialty portfolios across women’s health, orthopaedic care, and physician-led everyday therapy needs.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <button type="button" onClick={() => onProducts('all')} className="group inline-flex items-center justify-center gap-3 rounded-md bg-white px-8 py-4 text-center text-sm font-bold text-[#06162b] shadow-2xl shadow-black/25 transition duration-300 hover:-translate-y-1 hover:bg-cyan-50 hover:shadow-[0_22px_50px_rgba(34,211,238,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/40">
                Explore our portfolio
                <svg className="size-4 transition duration-300 group-hover:translate-x-1.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14" />
                  <path d="m13 6 6 6-6 6" />
                </svg>
              </button>
              <Link to="/quality" className="group inline-flex items-center justify-center gap-3 rounded-md border border-white/25 bg-white/10 px-8 py-4 text-center text-sm font-bold text-white shadow-xl shadow-black/15 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-cyan-100 hover:bg-white/16 hover:shadow-[0_18px_46px_rgba(34,211,238,0.16)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/40">
                Our quality standards
                <svg className="size-4 transition duration-300 group-hover:translate-x-1.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14" />
                  <path d="m13 6 6 6-6 6" />
                </svg>
              </Link>
            </div>
            <div className="mt-7 grid max-w-2xl gap-3 sm:grid-cols-3">
              {heroTrustMetrics.map((metric) => (
                <div key={metric} className="rounded-xl border border-white/14 bg-white/[0.08] px-4 py-3 shadow-xl shadow-black/10 backdrop-blur">
                  <span className="mb-2 block h-1 w-7 rounded-full bg-cyan-200/80" />
                  <p className="text-xs font-bold leading-5 text-white/90">{metric}</p>
                </div>
              ))}
            </div>
          </div>
          <motion.div
            className="mt-10 grid gap-3 md:grid-cols-3"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: 'easeOut', delay: 0.28 }}
          >
            {heroStats.map(([value, label]) => (
              <div key={label} className="rounded-2xl border border-white/10 bg-[#06162b]/42 p-5 shadow-xl shadow-black/10 backdrop-blur-xl">
                <span className="mb-4 block h-1 w-9 rounded-full bg-cyan-300/80" />
                <p className="text-2xl font-semibold text-white">{value}</p>
                <p className="mt-1 text-sm font-semibold leading-6 text-slate-300">{label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <RoutedDivisions onProducts={onProducts} />

      <section className="bg-[#f7fbff] py-20">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 md:px-8 lg:grid-cols-3">
          <article className="rounded-3xl border border-slate-200/80 bg-white p-7 shadow-2xl shadow-slate-950/[0.06]">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#0f5f6f]">About Adshine</p>
            <h2 className="mt-4 text-2xl font-semibold leading-tight text-[#06162b]">
              Focused pharmaceutical growth with a trust-led operating mindset.
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              A concise portfolio approach shaped around ethical practices, dependable healthcare partnerships, and formulation excellence.
            </p>
            <Link to="/about" className="mt-7 inline-flex rounded-md bg-[#06162b] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-slate-950/10 transition hover:bg-[#0f5f6f]">
              Learn More
            </Link>
          </article>

          <article className="rounded-3xl border border-slate-200/80 bg-white p-7 shadow-2xl shadow-slate-950/[0.06]">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#0f5f6f]">Quality Snapshot</p>
            <h2 className="mt-4 text-2xl font-semibold leading-tight text-[#06162b]">
              Quality systems built for consistency, documentation, and partner confidence.
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              Adshine keeps quality visible through disciplined sourcing, product information workflows, and compliance-aware execution.
            </p>
            <Link to="/quality" className="mt-7 inline-flex rounded-md bg-[#06162b] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-slate-950/10 transition hover:bg-[#0f5f6f]">
              Learn More
            </Link>
          </article>

          <article className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#06162b] via-[#0a3146] to-[#0f5f6f] p-3 text-white shadow-2xl shadow-teal-950/18 transition duration-300 hover:-translate-y-1 hover:shadow-[0_30px_72px_rgba(15,95,111,0.22)]">
            <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-cyan-300/16 blur-3xl" />
            <div className="relative rounded-[1.3rem] border border-white/10 bg-white/[0.05] p-6 backdrop-blur-xl">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-teal-100">Trusted Therapeutic Portfolio</p>
              <div className="mt-6 grid gap-3">
                {heroPortfolioItems.map((item) => (
                  <div key={item} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.07] px-4 py-3 text-sm font-semibold text-white/90 transition duration-300 hover:-translate-y-0.5 hover:border-cyan-100/25 hover:bg-white/[0.11]">
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-cyan-300/12 text-cyan-100 shadow-[0_0_24px_rgba(34,211,238,0.16)] ring-1 ring-cyan-100/20">
                      <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="m5 12 4 4L19 6" />
                      </svg>
                    </span>
                    {item}
                  </div>
                ))}
              </div>
              <p className="mt-6 border-t border-white/10 pt-4 text-sm leading-6 text-slate-300">
                Focused formulations for dependable healthcare partnerships
              </p>
              <Link to="/products" className="mt-6 inline-flex rounded-md bg-white px-5 py-3 text-sm font-bold text-[#06162b] shadow-lg shadow-black/10 transition hover:bg-cyan-50">
                Learn More
              </Link>
            </div>
          </article>
        </div>
      </section>
    </>
  )
}

function RoutedAbout() {
  return (
    <div className="relative overflow-hidden bg-[#f7fbff]">
      <style>{`
        @keyframes about-glow-pulse {
          0%, 100% { opacity: 0.42; transform: scale(1); }
          50% { opacity: 0.72; transform: scale(1.08); }
        }
      `}</style>
      <div className="pointer-events-none absolute inset-0 opacity-[0.32]">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(15,95,111,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(15,95,111,0.08)_1px,transparent_1px)] bg-[size:56px_56px]" />
        <div className="absolute left-8 top-[520px] h-80 w-80 rounded-full border border-teal-200/35" />
        <div className="absolute left-24 top-[590px] size-2 rounded-full bg-[#0f5f6f]/30" />
        <div className="absolute left-48 top-[660px] size-1.5 rounded-full bg-[#0f5f6f]/25" />
        <div className="absolute left-24 top-[590px] h-px w-32 rotate-[28deg] bg-[#0f5f6f]/16" />
        <div className="absolute right-16 top-[980px] size-2 rounded-full bg-[#0f5f6f]/25" />
        <div className="absolute right-48 top-[1060px] size-1.5 rounded-full bg-[#06162b]/18" />
        <div className="absolute right-16 top-[980px] h-px w-36 rotate-[148deg] bg-[#0f5f6f]/14" />
      </div>
      <RoutePageHero variant="about" animated />
      <RoutedAboutLeadership />

      <section className="relative py-12">
        <motion.div
          className="mx-auto grid max-w-7xl gap-5 px-5 md:grid-cols-2 md:px-8 lg:grid-cols-4"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-120px' }}
          transition={{ staggerChildren: 0.1 }}
        >
          {aboutStats.map(([value, label]) => (
            <motion.article
              key={label}
              className="group rounded-3xl border border-white/80 bg-white p-6 shadow-2xl shadow-slate-950/[0.06] ring-1 ring-slate-900/[0.04] transition duration-300 hover:-translate-y-1 hover:border-teal-100 hover:shadow-[0_28px_64px_rgba(15,23,42,0.12)]"
              variants={fadeUpBlur}
              transition={{ duration: 0.78, ease: 'easeOut' }}
            >
              <span className="mb-5 block h-1 w-10 rounded-full bg-[#0f5f6f] transition duration-300 group-hover:w-14" />
              <p className="text-4xl font-semibold tracking-tight text-[#06162b]">{value}</p>
              <p className="mt-3 text-sm font-bold uppercase tracking-[0.16em] text-slate-500">{label}</p>
            </motion.article>
          ))}
        </motion.div>
      </section>

      <section className="relative py-16">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <motion.div
            className="mx-auto max-w-3xl text-center"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-120px' }}
            variants={fadeUpBlur}
            transition={softEaseOut}
          >
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#0f5f6f]">Our Healthcare Journey</p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight text-[#06162b] md:text-5xl">Our Healthcare Journey</h2>
          </motion.div>
          <motion.div
            className="relative mt-14 grid gap-6 lg:grid-cols-4"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-120px' }}
            transition={{ staggerChildren: 0.12 }}
          >
            <div className="absolute left-6 top-8 hidden h-px w-[calc(100%-3rem)] bg-gradient-to-r from-transparent via-[#0f5f6f]/28 to-transparent lg:block" />
            {aboutTimeline.map((item, index) => (
              <motion.article
                key={item}
                className="relative rounded-3xl border border-white/75 bg-white/90 p-6 shadow-xl shadow-slate-950/[0.05] ring-1 ring-slate-900/[0.04] backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-teal-100"
                variants={fadeUpBlur}
                transition={{ duration: 0.8, ease: 'easeOut' }}
              >
                <div className="relative mb-5 grid size-12 place-items-center rounded-full bg-[#0f5f6f]/10 text-[#0f5f6f] shadow-[0_0_32px_rgba(15,95,111,0.22)]">
                  <span className="absolute inset-2 rounded-full bg-[#0f5f6f]/12" />
                  <span className="relative text-sm font-bold">{String(index + 1).padStart(2, '0')}</span>
                </div>
                <p className="text-lg font-semibold leading-7 text-[#06162b]">{item}</p>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="relative px-5 py-10 md:px-8">
        <motion.div
          className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#06162b] via-[#0a3146] to-[#0f5f6f] p-8 text-white shadow-2xl shadow-teal-950/18 md:p-12"
          initial={{ opacity: 0, y: 28, filter: 'blur(10px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-120px' }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
        >
          <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-teal-200/16 blur-3xl" />
          <div className="absolute -bottom-24 right-10 h-80 w-80 rounded-full bg-cyan-100/12 blur-3xl" />
          <p className="relative text-7xl font-semibold leading-none text-white/15">“</p>
          <blockquote className="relative -mt-5 max-w-4xl text-2xl font-semibold leading-snug md:text-4xl">
            Healthcare trust is built through consistency, quality, and responsible innovation.
          </blockquote>
          <p className="relative mt-8 text-sm font-bold uppercase tracking-[0.22em] text-teal-100">
            Srikanth, Founder &amp; Managing Director
          </p>
        </motion.div>
      </section>

      <section className="bg-white pb-24 pt-20">
        <motion.div
          className="mx-auto grid max-w-7xl gap-6 px-5 md:px-8 lg:grid-cols-3"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-120px' }}
          transition={{ staggerChildren: 0.12 }}
        >
          {aboutCardDetails.map(([title, copy]) => (
            <motion.article
              key={title}
              className="group rounded-3xl border border-white/80 bg-white/82 p-8 shadow-2xl shadow-slate-950/[0.06] ring-1 ring-slate-900/[0.04] backdrop-blur transition duration-300 hover:-translate-y-1.5 hover:border-teal-100 hover:shadow-[0_30px_70px_rgba(15,23,42,0.12)]"
              variants={fadeUpBlur}
              transition={softEaseOut}
            >
              <span className="mb-6 grid size-11 place-items-center rounded-2xl bg-[#0f5f6f]/10 text-[#0f5f6f] shadow-inner">
                <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m5 12 4 4L19 6" />
                </svg>
              </span>
              <h2 className="text-2xl font-semibold text-[#06162b]">{title}</h2>
              <p className="mt-4 text-sm leading-7 text-slate-600">{copy}</p>
            </motion.article>
          ))}
        </motion.div>
      </section>

    </div>
  )
}

function RoutedQuality() {
  return (
    <>
      <RoutePageHero variant="quality" />
      <RoutedQualityCards />
      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 md:px-8 lg:grid-cols-[1fr_1fr]">
          <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-2xl shadow-slate-950/[0.08]">
            <h2 className="text-3xl font-semibold text-[#06162b]">Quality process</h2>
            <motion.div
              className="mt-8 grid gap-4"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-120px' }}
              transition={{ staggerChildren: 0.08 }}
            >
              {qualityPillars.map((pillar) => (
                <motion.div
                  key={pillar}
                  className="flex items-center gap-4 rounded-2xl bg-slate-50 p-5"
                  variants={fadeUpBlur}
                  transition={{ duration: 0.72, ease: 'easeOut' }}
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#0f5f6f]/10 text-[#0f5f6f]">✓</span>
                  <p className="font-semibold text-slate-800">{pillar}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
          <div className="rounded-3xl bg-gradient-to-br from-[#06162b] via-[#0a3146] to-[#0f5f6f] p-8 text-white shadow-2xl shadow-teal-950/18">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-teal-100">Compliance Statement</p>
            <p className="mt-5 text-2xl font-semibold leading-snug">
              Designed to support trusted healthcare partnerships through transparent product information,
              compliant processes, and consistent formulation standards.
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {qualityMetrics.map(([value, label]) => (
                <div key={label} className="rounded-2xl border border-white/10 bg-white/[0.08] p-4 shadow-xl shadow-black/10 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-cyan-100/25">
                  <span className="mb-3 block h-1 w-8 rounded-full bg-cyan-200/80" />
                  <p className="text-xl font-semibold leading-tight text-white">{value}</p>
                  <p className="mt-2 text-xs font-bold uppercase leading-5 tracking-[0.14em] text-teal-100">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

function RoutedContact() {
  const contactCards = [
    {
      label: 'Phone',
      value: primaryEnquiry,
      detail: secondaryContact,
      href: primaryTel,
      icon: (
        <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7A2 2 0 0 1 22 16.9Z" />
      ),
    },
    {
      label: 'Email',
      value: enquiryEmail,
      href: enquiryMailto,
      icon: (
        <>
          <path d="M4 4h16v16H4z" />
          <path d="m4 7 8 6 8-6" />
        </>
      ),
    },
    {
      label: 'WhatsApp',
      value: 'Chat on WhatsApp',
      href: primaryWhatsApp,
      external: true,
      icon: (
        <>
          <path d="M20 11.5a8 8 0 0 1-11.8 7l-4.2 1.2 1.2-4A8 8 0 1 1 20 11.5Z" />
          <path d="M8.8 8.6c.3 2.9 2 5 5 6.2" />
          <path d="M9.2 8.2 10.4 10l-1 1c.8 1.5 2 2.7 3.6 3.5l1-1 1.8 1.1" />
        </>
      ),
    },
    {
      label: 'Location',
      value: 'Mysore, Karnataka',
      icon: (
        <>
          <path d="M12 21s7-5.2 7-11a7 7 0 1 0-14 0c0 5.8 7 11 7 11Z" />
          <circle cx="12" cy="10" r="2.5" />
        </>
      ),
    },
    {
      label: 'Business Hours',
      value: 'Monday to Saturday',
      detail: 'Partner desk availability',
      icon: (
        <>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </>
      ),
    },
  ]

  return (
    <>
      <RoutePageHero variant="contact" />
      <section className="relative overflow-hidden bg-gradient-to-br from-[#f7fbff] via-white to-[#eaf7fb] py-14">
        <div className="absolute -left-24 top-24 h-72 w-72 rounded-full bg-teal-100/50 blur-3xl" />
        <div className="absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-sky-100/50 blur-3xl" />
        <motion.div
          className="relative mx-auto grid max-w-7xl gap-8 px-5 md:px-8 lg:grid-cols-[0.9fr_1.1fr]"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-120px' }}
          transition={{ staggerChildren: 0.1 }}
        >
          <motion.div variants={fadeUpBlur} transition={softEaseOut}>
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#0f5f6f]">Partner Desk</p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight text-[#06162b] md:text-5xl">Partner Desk</h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-slate-600">
              Direct contact pathways for product portfolio discussions, institutional coordination, and healthcare business enquiries.
            </p>
            <div className="mt-8 grid gap-4">
              {contactCards.map((card) => {
                const isWhatsApp = card.label === 'WhatsApp'
                const content = (
                  <>
                    <span className={`grid size-11 shrink-0 place-items-center ${isWhatsApp ? 'rounded-full bg-[#25D366] text-white shadow-[0_10px_26px_rgba(37,211,102,0.32)]' : 'rounded-2xl bg-[#0f5f6f]/10 text-[#0f5f6f] shadow-inner'}`}>
                      <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        {card.icon}
                      </svg>
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-bold uppercase tracking-[0.18em] text-[#0f5f6f]">{card.label}</span>
                      <span className="mt-1 block break-words text-lg font-semibold text-[#06162b]">{card.value}</span>
                      {card.detail && <span className="mt-1 block text-sm font-medium text-slate-500">{card.detail}</span>}
                    </span>
                  </>
                )

                return card.href ? (
                  <a
                    key={card.label}
                    href={card.href}
                    target={card.external ? '_blank' : undefined}
                    rel={card.external ? 'noopener noreferrer' : undefined}
                    className={`flex items-center gap-4 rounded-3xl border bg-white/78 p-5 shadow-xl shadow-slate-950/[0.05] ring-1 ring-slate-900/[0.04] backdrop-blur transition duration-300 hover:-translate-y-1 ${isWhatsApp ? 'border-white/80 hover:border-[#25D366]/40 hover:shadow-[0_24px_60px_rgba(37,211,102,0.22)]' : 'border-white/80 hover:border-teal-100 hover:shadow-[0_24px_60px_rgba(15,95,111,0.12)]'}`}
                  >
                    {content}
                  </a>
                ) : (
                  <div key={card.label} className="flex items-center gap-4 rounded-3xl border border-white/80 bg-white/78 p-5 shadow-xl shadow-slate-950/[0.05] ring-1 ring-slate-900/[0.04] backdrop-blur">
                    {content}
                  </div>
                )
              })}
            </div>
          </motion.div>
          <motion.div variants={fadeUpBlur} transition={{ duration: 0.85, ease: 'easeOut', delay: 0.08 }}>
            <RoutedContactForm />
          </motion.div>
        </motion.div>
      </section>
    </>
  )
}

function RoutedShell() {
  const [activeCategory, setActiveCategory] = useState('all')
  const navigate = useNavigate()

  const goProducts = (category = 'all') => {
    setActiveCategory(category)
    navigate('/products')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const goContact = () => {
    navigate('/contact')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#f7fbff] text-slate-900">
      <RoutedNavbar onProducts={goProducts} onContact={goContact} />
      <Routes>
        <Route path="/" element={<RoutedHome onProducts={goProducts} />} />
        <Route path="/about" element={<RoutedAbout />} />
        <Route path="/products" element={<ProductsPage activeCategory={activeCategory} setActiveCategory={setActiveCategory} onEnquire={() => { window.location.href = primaryTel }} />} />
        <Route path="/quality" element={<RoutedQuality />} />
        <Route path="/contact" element={<RoutedContact />} />
      </Routes>
      <RoutedFooter />
    </main>
  )
}

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' })
  }, [pathname])

  return null
}

function RoutedApp() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <RoutedShell />
    </BrowserRouter>
  )
}

export default RoutedApp
