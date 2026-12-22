import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { MapPin, Phone, ArrowRight, CheckCircle2, Home, Thermometer, CalendarClock, ChevronDown } from 'lucide-react'
import { locationCities, getLocationBySlug } from '@/lib/locations-data'

const BASE = 'https://frontechsecurity.com'

export function generateStaticParams() {
  return locationCities.map((c) => ({ city: c.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ city: string }> }): Promise<Metadata> {
  const { city: slug } = await params
  const c = getLocationBySlug(slug)
  if (!c) return {}
  const url = `${BASE}/locations/${c.slug}`
  const title = `Security Camera Installation in ${c.city}, ${c.stateAbbr}`
  const description = `Professional security camera & smart doorbell installation in ${c.city}, ${c.state}. Same-day service from $49.99 — certified local technicians, all brands. Call +1 (844) 966-7866.`
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: `Certified security camera installation across ${c.metro}. Same-day service from $49.99.`,
      url,
      type: 'website',
      siteName: 'FrontechSecurity',
      images: [{ url: `${BASE}/og-image.png`, width: 1200, height: 630, alt: `Security Camera Installation in ${c.city}` }],
    },
  }
}

export default async function CityPage({ params }: { params: Promise<{ city: string }> }) {
  const { city: slug } = await params
  const c = getLocationBySlug(slug)
  if (!c) notFound()
  const url = `${BASE}/locations/${c.slug}`

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: BASE },
          { '@type': 'ListItem', position: 2, name: 'Service Areas', item: `${BASE}/locations` },
          { '@type': 'ListItem', position: 3, name: c.city, item: url },
        ],
      },
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: `Security Camera Installation in ${c.city}`,
        serviceType: 'Security Camera Installation',
        description: `Professional security camera and smart doorbell installation in ${c.city}, ${c.state}. Mounting, wiring, configuration and app setup by certified technicians.`,
        url,
        provider: { '@id': `${BASE}/#business` },
        areaServed: { '@type': 'City', name: c.city, containedInPlace: { '@type': 'State', name: c.state } },
        offers: { '@type': 'Offer', priceCurrency: c.country === 'CA' ? 'CAD' : 'USD', lowPrice: '49.99', description: 'Installation service only — hardware not included. No payment collected until job complete.' },
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: `How much does security camera installation cost in ${c.city}?`,
            acceptedAnswer: {
              '@type': 'Answer',
              text: `Security camera installation in ${c.city} starts at $49.99 for a single device, with additional cameras at $39.99 each and multi-device bundles for 4+ devices from $129.99. Pricing is for labor and setup — hardware is provided by the customer. No payment is collected until the job is complete.`,
            },
          },
          {
            '@type': 'Question',
            name: c.faqLocal.q,
            acceptedAnswer: { '@type': 'Answer', text: c.faqLocal.a },
          },
          {
            '@type': 'Question',
            name: `How fast can I get an installation appointment in ${c.city}?`,
            acceptedAnswer: { '@type': 'Answer', text: c.logisticsNote },
          },
        ],
      },
    ],
  }

  const others = locationCities.filter((x) => x.slug !== c.slug && x.country === c.country).slice(0, 6)

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="bg-white text-[#1a1a1a]">
        {/* Hero */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-14 pb-10">
          <nav className="text-sm text-[#4a5568] mb-4">
            <Link href="/" className="hover:text-[#0066cc]">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/locations" className="hover:text-[#0066cc]">Service Areas</Link>
            <span className="mx-2">/</span>
            <span>{c.city}</span>
          </nav>
          <div className="flex items-center gap-2 text-[#0066cc] mb-3">
            <MapPin size={18} />
            <span className="text-sm font-bold uppercase tracking-wide">{c.city}, {c.stateAbbr} · {c.metro}</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-black leading-tight mb-5 text-balance">
            Security Camera Installation in {c.city}, {c.stateAbbr}
          </h1>
          <p className="text-lg text-[#4a5568] max-w-3xl leading-relaxed">{c.intro}</p>
          <div className="flex flex-wrap gap-4 mt-8">
            <Link href="/book" className="inline-flex items-center gap-2 rounded-xl bg-[#0066cc] px-6 py-3.5 text-white font-bold hover:bg-[#0052a3] transition-colors">
              Book {c.city} Installation <ArrowRight size={18} />
            </Link>
            <a href="tel:+18449667866" className="inline-flex items-center gap-2 rounded-xl border-2 border-[#0066cc] px-6 py-3.5 text-[#0066cc] font-bold hover:bg-[#0066cc]/5 transition-colors">
              <Phone size={18} /> +1 (844) 966-7866
            </a>
          </div>
        </section>

        {/* Local detail sections */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-12">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-gray-200 p-7">
              <div className="w-11 h-11 rounded-xl bg-[#0066cc]/10 flex items-center justify-center mb-4">
                <Home size={22} className="text-[#0066cc]" />
              </div>
              <h2 className="font-serif text-xl font-black mb-3">Housing &amp; installation in {c.city}</h2>
              <p className="text-[15px] text-[#4a5568] leading-relaxed">{c.housingNote}</p>
            </div>
            <div className="rounded-2xl border border-gray-200 p-7">
              <div className="w-11 h-11 rounded-xl bg-[#0066cc]/10 flex items-center justify-center mb-4">
                <Thermometer size={22} className="text-[#0066cc]" />
              </div>
              <h2 className="font-serif text-xl font-black mb-3">Weather &amp; your hardware</h2>
              <p className="text-[15px] text-[#4a5568] leading-relaxed">{c.climateNote}</p>
            </div>
            <div className="rounded-2xl border border-gray-200 p-7">
              <div className="w-11 h-11 rounded-xl bg-[#0066cc]/10 flex items-center justify-center mb-4">
                <CalendarClock size={22} className="text-[#0066cc]" />
              </div>
              <h2 className="font-serif text-xl font-black mb-3">Scheduling in {c.metro}</h2>
              <p className="text-[15px] text-[#4a5568] leading-relaxed">{c.logisticsNote}</p>
            </div>
          </div>
        </section>

        {/* What's included */}
        <section className="bg-[#f7fafc]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
            <h2 className="font-serif text-2xl sm:text-3xl font-black mb-7">What a {c.city} installation includes</h2>
            <div className="grid sm:grid-cols-2 gap-x-10 gap-y-4 max-w-4xl">
              {[
                'On-site coverage planning — we walk the property with you before drilling anything',
                'Mounting, cable routing, and weatherproofing matched to local construction and climate',
                'Wi-Fi or NVR/network configuration, including coverage dead-zone resolution',
                'App setup on every household device with motion zones tuned per camera',
                'Full walkthrough — you know how to use everything before we leave',
                'No payment collected until the job is complete and working',
              ].map((f) => (
                <div key={f} className="flex items-start gap-3">
                  <CheckCircle2 size={19} className="text-[#0066cc] mt-0.5 shrink-0" />
                  <span className="text-[15px] text-[#2d3748] leading-relaxed">{f}</span>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-4 mt-8">
              <Link href="/services/security-camera-installation" className="inline-flex items-center gap-2 text-[#0066cc] font-bold hover:underline">
                Camera installation details <ArrowRight size={16} />
              </Link>
              <Link href="/services/doorbell-installation" className="inline-flex items-center gap-2 text-[#0066cc] font-bold hover:underline">
                Doorbell installation details <ArrowRight size={16} />
              </Link>
              <Link href="/pricing" className="inline-flex items-center gap-2 text-[#0066cc] font-bold hover:underline">
                See pricing <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
          <h2 className="font-serif text-2xl sm:text-3xl font-black mb-7">{c.city} installation questions</h2>
          <div className="max-w-4xl space-y-4">
            {[
              {
                q: `How much does security camera installation cost in ${c.city}?`,
                a: `Installation in ${c.city} starts at $49.99 for a single device, with additional cameras at $39.99 each and multi-device bundles for 4+ devices from $129.99. Pricing covers labor and setup — hardware is provided by the customer — and no payment is collected until the job is complete.`,
              },
              { q: c.faqLocal.q, a: c.faqLocal.a },
              { q: `How fast can I get an appointment in ${c.city}?`, a: c.logisticsNote },
            ].map((item) => (
              <details key={item.q} className="group rounded-2xl border border-gray-200 px-6 py-5 open:border-[#0066cc]/40">
                <summary className="flex items-center justify-between cursor-pointer list-none font-bold text-[16px]">
                  {item.q}
                  <ChevronDown size={19} className="text-[#0066cc] transition-transform group-open:rotate-180 shrink-0 ml-4" />
                </summary>
                <p className="mt-4 text-[15px] text-[#4a5568] leading-relaxed">{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Other cities + CTA */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-16">
          <h2 className="font-serif text-xl font-black mb-5">Other service areas{c.country === 'CA' ? ' in Canada' : ' in the USA'}</h2>
          <div className="flex flex-wrap gap-2.5 mb-10">
            {others.map((o) => (
              <Link
                key={o.slug}
                href={`/locations/${o.slug}`}
                className="rounded-full border border-gray-300 px-4 py-2 text-sm font-semibold text-[#2d3748] hover:border-[#0066cc] hover:text-[#0066cc] transition-colors"
              >
                {o.city}, {o.stateAbbr}
              </Link>
            ))}
            <Link href="/locations" className="rounded-full bg-[#0066cc]/10 px-4 py-2 text-sm font-bold text-[#0066cc]">
              All areas →
            </Link>
          </div>
          <div className="rounded-2xl bg-[#0066cc] text-white p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center gap-6 justify-between">
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-black mb-2">Book your {c.city} installation</h2>
              <p className="text-white/85 max-w-xl">Same-day and next-day appointments across {c.metro}. From $49.99 — no payment until the job is complete.</p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link href="/book" className="inline-flex items-center gap-2 rounded-xl bg-white text-[#0066cc] px-6 py-3.5 font-bold hover:bg-gray-100 transition-colors">
                Book now <ArrowRight size={18} />
              </Link>
              <a href="tel:+18449667866" className="inline-flex items-center gap-2 rounded-xl border-2 border-white px-6 py-3.5 font-bold hover:bg-white/10 transition-colors">
                <Phone size={18} /> Call us
              </a>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}
