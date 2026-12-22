import type { Metadata } from 'next'
import Link from 'next/link'
import { MapPin, Phone, ArrowRight } from 'lucide-react'
import { locationCities } from '@/lib/locations-data'

const BASE = 'https://frontechsecurity.com'
const PAGE_URL = `${BASE}/locations`

export const metadata: Metadata = {
  title: 'Service Areas — Security Camera Installation Across USA & Canada',
  description:
    'FrontechSecurity installs security cameras and smart doorbells in major metro areas across the USA and Canada — Los Angeles, New York, Chicago, Toronto, Vancouver and more. Same-day service from $49.99.',
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: 'Security Camera Installation Service Areas',
    description: 'Certified installation across major USA & Canada metro areas. Same-day service from $49.99.',
    url: PAGE_URL,
    type: 'website',
    siteName: 'FrontechSecurity',
    images: [{ url: `${BASE}/og-image.png`, width: 1200, height: 630, alt: 'FrontechSecurity Service Areas' }],
  },
}

const hubSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: BASE },
        { '@type': 'ListItem', position: 2, name: 'Service Areas', item: PAGE_URL },
      ],
    },
    {
      '@type': 'CollectionPage',
      '@id': `${PAGE_URL}#page`,
      name: 'FrontechSecurity Service Areas',
      url: PAGE_URL,
      description: 'Metro areas across the USA and Canada where FrontechSecurity provides security camera and smart doorbell installation services.',
    },
  ],
}

export default function LocationsHub() {
  const us = locationCities.filter((c) => c.country === 'US')
  const ca = locationCities.filter((c) => c.country === 'CA')
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(hubSchema) }} />
      <div className="bg-white text-[#1a1a1a]">
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-14 pb-10">
          <p className="text-sm font-semibold tracking-wide text-[#0066cc] uppercase mb-3">Service Areas</p>
          <h1 className="font-serif text-4xl sm:text-5xl font-black leading-tight mb-5 text-balance">
            Where We Install Security Cameras &amp; Doorbells
          </h1>
          <p className="text-lg text-[#4a5568] max-w-3xl leading-relaxed">
            Certified technicians across major metro areas in the United States and Canada. Every city page below
            covers what is genuinely different about installing in that market — the housing stock, the weather your
            hardware has to survive, and how scheduling works locally.
          </p>
          <div className="flex flex-wrap gap-4 mt-8">
            <Link href="/book" className="inline-flex items-center gap-2 rounded-xl bg-[#0066cc] px-6 py-3.5 text-white font-bold hover:bg-[#0052a3] transition-colors">
              Book Installation <ArrowRight size={18} />
            </Link>
            <a href="tel:+18449667866" className="inline-flex items-center gap-2 rounded-xl border-2 border-[#0066cc] px-6 py-3.5 text-[#0066cc] font-bold hover:bg-[#0066cc]/5 transition-colors">
              <Phone size={18} /> +1 (844) 966-7866
            </a>
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-8">
          <h2 className="font-serif text-2xl sm:text-3xl font-black mb-6">United States</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {us.map((c) => (
              <Link
                key={c.slug}
                href={`/locations/${c.slug}`}
                className="group rounded-2xl border border-gray-200 p-6 hover:border-[#0066cc] hover:shadow-lg transition-all"
              >
                <div className="flex items-center gap-2 text-[#0066cc] mb-2">
                  <MapPin size={17} />
                  <span className="text-xs font-bold uppercase tracking-wide">{c.stateAbbr} · {c.metro}</span>
                </div>
                <h3 className="font-serif text-xl font-black mb-2 group-hover:text-[#0066cc] transition-colors">
                  Security Camera Installation in {c.city}
                </h3>
                <p className="text-sm text-[#4a5568] leading-relaxed line-clamp-3">{c.intro}</p>
                <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0066cc] mt-4">
                  View local details <ArrowRight size={15} />
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-16">
          <h2 className="font-serif text-2xl sm:text-3xl font-black mb-6 mt-6">Canada</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {ca.map((c) => (
              <Link
                key={c.slug}
                href={`/locations/${c.slug}`}
                className="group rounded-2xl border border-gray-200 p-6 hover:border-[#0066cc] hover:shadow-lg transition-all"
              >
                <div className="flex items-center gap-2 text-[#0066cc] mb-2">
                  <MapPin size={17} />
                  <span className="text-xs font-bold uppercase tracking-wide">{c.stateAbbr} · {c.metro}</span>
                </div>
                <h3 className="font-serif text-xl font-black mb-2 group-hover:text-[#0066cc] transition-colors">
                  Security Camera Installation in {c.city}
                </h3>
                <p className="text-sm text-[#4a5568] leading-relaxed line-clamp-3">{c.intro}</p>
                <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0066cc] mt-4">
                  View local details <ArrowRight size={15} />
                </span>
              </Link>
            ))}
          </div>
          <p className="text-[#4a5568] mt-10 max-w-3xl leading-relaxed">
            Don&apos;t see your city? We serve many surrounding communities beyond the metros listed here.
            Call <a href="tel:+18449667866" className="text-[#0066cc] font-semibold">+1 (844) 966-7866</a> to
            confirm availability in your area.
          </p>
        </section>
      </div>
    </>
  )
}
