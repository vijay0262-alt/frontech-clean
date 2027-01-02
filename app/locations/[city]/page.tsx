import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { MapPin, Phone, ArrowRight, CheckCircle2, Home, Thermometer, CalendarClock, ChevronDown } from 'lucide-react'
import { locationCities, getLocationBySlug } from '@/lib/locations-data'
import { dallasFaqs, dallasInlineLinks, dallasNeighborhoods, dallasPricingRows, dallasProcessSteps, dallasSections } from '@/lib/dallas-location-detail'

const BASE = 'https://frontechsecurity.com'

export function generateStaticParams() {
  return locationCities.map((c) => ({ city: c.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ city: string }> }): Promise<Metadata> {
  const { city: slug } = await params
  const c = getLocationBySlug(slug)
  if (!c) return {}
  const url = `${BASE}/locations/${c.slug}`
  const isDallas = c.slug === 'dallas'
  const title = isDallas
    ? 'Security Camera Installation in Dallas, TX | Local Pricing & Process'
    : `Security Camera Installation in ${c.city}, ${c.stateAbbr}`
  const description = isDallas
    ? 'Dallas security camera installation with clear labor pricing, neighborhood-specific planning, hail-aware mounting, PoE and wireless guidance, FAQs, and service across DFW. Call +1 (844) 966-7866.'
    : `Professional security camera & smart doorbell installation in ${c.city}, ${c.state}. Same-day service from $49.99 — certified local technicians, all brands. Call +1 (844) 966-7866.`
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: isDallas
        ? 'Local Dallas pricing, process, neighborhood guidance, and weather-aware security camera installation across DFW.'
        : `Certified security camera installation across ${c.metro}. Same-day service from $49.99.`,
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
  const isDallas = c.slug === 'dallas'

  const serviceArea = isDallas
    ? [
        { '@type': 'City', name: 'Dallas', containedInPlace: { '@type': 'State', name: 'Texas' } },
        { '@type': 'City', name: 'Fort Worth', containedInPlace: { '@type': 'State', name: 'Texas' } },
        { '@type': 'City', name: 'Plano', containedInPlace: { '@type': 'State', name: 'Texas' } },
        { '@type': 'City', name: 'Frisco', containedInPlace: { '@type': 'State', name: 'Texas' } },
        { '@type': 'City', name: 'Arlington', containedInPlace: { '@type': 'State', name: 'Texas' } },
        { '@type': 'City', name: 'Irving', containedInPlace: { '@type': 'State', name: 'Texas' } },
        { '@type': 'City', name: 'Garland', containedInPlace: { '@type': 'State', name: 'Texas' } },
        { '@type': 'City', name: 'Richardson', containedInPlace: { '@type': 'State', name: 'Texas' } },
      ]
    : { '@type': 'City', name: c.city, containedInPlace: { '@type': 'State', name: c.state } }

  const serviceOffers = isDallas
    ? {
        '@type': 'AggregateOffer',
        priceCurrency: 'USD',
        lowPrice: '49.99',
        offerCount: '4',
        description: 'Installation labor for customer-supplied equipment. Hardware, subscriptions, unusual ladder work, and complex commercial cabling are not included.',
        offers: [
          { '@type': 'Offer', name: 'First camera or doorbell installation', price: '49.99', priceCurrency: 'USD' },
          { '@type': 'Offer', name: 'Each additional camera or doorbell installation', price: '39.99', priceCurrency: 'USD' },
          { '@type': 'Offer', name: 'Multi-device installation bundle for up to four devices', price: '129.99', priceCurrency: 'USD' },
          { '@type': 'Offer', name: 'NVR or DVR configuration add-on', price: '59.99', priceCurrency: 'USD' },
        ],
      }
    : { '@type': 'Offer', priceCurrency: c.country === 'CA' ? 'CAD' : 'USD', lowPrice: '49.99', description: 'Installation service only — hardware not included. No payment collected until job complete.' }

  const faqItems = isDallas
    ? dallasFaqs
    : [
        {
          q: `How much does security camera installation cost in ${c.city}?`,
          a: `Installation in ${c.city} starts at $49.99 for a single device, with additional cameras at $39.99 each and multi-device bundles for 4+ devices from $129.99. Pricing covers labor and setup — hardware is provided by the customer — and no payment is collected until the job is complete.`,
        },
        { q: c.faqLocal.q, a: c.faqLocal.a },
        { q: `How fast can I get an appointment in ${c.city}?`, a: c.logisticsNote },
      ]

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
        areaServed: serviceArea,
        offers: serviceOffers,
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqItems.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a },
        })),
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

        {isDallas && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-14">
            <div className="grid lg:grid-cols-[minmax(0,1fr)_320px] gap-10 items-start">
              <div className="space-y-14">
                <div>
                  <h2 className="font-serif text-2xl sm:text-3xl font-black mb-5">How much does security camera installation cost in Dallas?</h2>
                  <p className="text-[16px] text-[#4a5568] leading-relaxed mb-4">
                    {`The honest answer depends on what is being priced. FrontechSecurity's published Dallas rates cover labor and setup for equipment you buy yourself, keeping the hardware choice and warranty in your hands. Costs rise with device count, cable paths, mounting height, and network configuration.`}
                  </p>
                  <p className="text-[16px] text-[#4a5568] leading-relaxed mb-6">
                    {`For context, the Dallas cost survey we checked from Angi put the average broader camera project at $1,344, typically between $593 and $2,096. That reflects the wider installation market, not our labor-only rate card. Some quotes bundle hardware, cabling, recorder equipment, and labor; the pricing below covers professional installation and setup of customer-supplied equipment.`}
                  </p>
                  <div className="overflow-x-auto rounded-2xl border border-gray-200">
                    <table className="w-full min-w-[680px] text-left text-sm">
                      <thead className="bg-[#f7fafc] text-[#1a1a1a]">
                        <tr>
                          <th className="px-5 py-4 font-black">Dallas job type</th>
                          <th className="px-5 py-4 font-black">Published labor</th>
                          <th className="px-5 py-4 font-black">What to know</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200">
                        {dallasPricingRows.map((row) => (
                          <tr key={row.job}>
                            <th className="px-5 py-4 font-bold align-top">{row.job}</th>
                            <td className="px-5 py-4 font-black text-[#0066cc] align-top whitespace-nowrap">{row.labor}</td>
                            <td className="px-5 py-4 text-[#4a5568] leading-relaxed">{row.notes}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <p className="text-sm text-[#4a5568] leading-relaxed mt-4">
                    {`Hardware, cloud subscriptions, lifts, conduit, and complex commercial cabling are separate scope decisions. If a project needs that level of work, call before booking so the expectations are right. For a broader national breakdown, read our installation cost guide linked in the sidebar.`}
                  </p>
                </div>

                {dallasSections.map((section) => (
                  <div key={section.heading}>
                    <h2 className="font-serif text-2xl sm:text-3xl font-black mb-5">{section.heading}</h2>
                    <div className="space-y-4">
                      {section.paragraphs.map((paragraph) => (
                        <p key={paragraph.slice(0, 60)} className="text-[16px] text-[#4a5568] leading-relaxed">{paragraph}</p>
                      ))}
                    </div>
                    {section.list && (
                      <ul className="mt-5 space-y-3">
                        {section.list.map((item) => (
                          <li key={item} className="flex items-start gap-3">
                            <CheckCircle2 size={18} className="text-[#0066cc] mt-1 shrink-0" />
                            <span className="text-[15px] text-[#2d3748] leading-relaxed">{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}

                <div>
                  <h2 className="font-serif text-2xl sm:text-3xl font-black mb-5">Dallas neighborhoods and property types we plan around</h2>
                  <p className="text-[16px] text-[#4a5568] leading-relaxed mb-6">
                    {`Dallas is not one housing style repeated across a grid. A camera plan that works in a newer Frisco subdivision can miss the important access point on an older Oak Cliff lot. These are the patterns we check first when someone asks for a realistic camera count or placement recommendation.`}
                  </p>
                  <div className="grid sm:grid-cols-2 gap-5">
                    {dallasNeighborhoods.map((item) => (
                      <article key={item.area} className="rounded-2xl border border-gray-200 p-6">
                        <h3 className="font-serif text-lg font-black mb-2">{item.area}</h3>
                        <p className="text-[15px] text-[#4a5568] leading-relaxed">{item.detail}</p>
                      </article>
                    ))}
                  </div>
                </div>

                <div>
                  <h2 className="font-serif text-2xl sm:text-3xl font-black mb-5">What the Dallas installation process looks like</h2>
                  <p className="text-[16px] text-[#4a5568] leading-relaxed mb-6">
                    {`A good installation should feel methodical, not rushed. Wireless or doorbell jobs often fit inside a short appointment; multi-camera wired work can take several hours depending on height, attic access, cable paths, and recorder setup. The sequence should be the same for one doorbell in Uptown or eight cameras in North Dallas.`}
                  </p>
                  <ol className="space-y-4">
                    {dallasProcessSteps.map((step) => (
                      <li key={step.title} className="rounded-2xl border border-gray-200 p-6">
                        <h3 className="font-serif text-lg font-black mb-2">{step.title}</h3>
                        <p className="text-[15px] text-[#4a5568] leading-relaxed">{step.detail}</p>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              <aside className="lg:sticky lg:top-24 space-y-5">
                <div className="rounded-2xl bg-[#0066cc] text-white p-7">
                  <p className="text-xs font-bold uppercase tracking-widest text-white/75 mb-2">Dallas service</p>
                  <p className="font-serif text-2xl font-black mb-3">Talk through your property before you buy hardware.</p>
                  <p className="text-white/85 text-sm leading-relaxed mb-5">Call for camera-count guidance, labor pricing, and appointment availability across Dallas–Fort Worth.</p>
                  <div className="space-y-3">
                    <a href="tel:+18449667866" className="flex items-center justify-center gap-2 rounded-xl bg-white text-[#0066cc] px-5 py-3.5 font-bold hover:bg-gray-100 transition-colors">
                      <Phone size={17} /> (844) 966-7866
                    </a>
                    <Link href="/book" className="flex items-center justify-center gap-2 rounded-xl border-2 border-white px-5 py-3.5 font-bold hover:bg-white/10 transition-colors">
                      Book Dallas service <ArrowRight size={17} />
                    </Link>
                  </div>
                </div>

                <div className="rounded-2xl border border-gray-200 p-6">
                  <p className="font-serif text-xl font-black mb-4">Dallas planning guides</p>
                  <div className="space-y-3">
                    {dallasInlineLinks.map((link) => (
                      <Link key={link.href} href={link.href} className="group flex items-start gap-2 text-[15px] font-bold text-[#0066cc]">
                        <ArrowRight size={16} className="mt-1 shrink-0 transition-transform group-hover:translate-x-0.5" />
                        <span className="group-hover:underline">{link.label}</span>
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl bg-[#f7fafc] border border-gray-200 p-6">
                  <p className="font-serif text-xl font-black mb-4">Before we drill</p>
                  <ul className="space-y-3 text-sm text-[#4a5568] leading-relaxed">
                    <li>We confirm which positions are evidence-critical and which are convenience views.</li>
                    <li>You approve camera locations, labor scope, and cable paths first.</li>
                    <li>Weather sealing, app setup, playback, and motion zones are part of the finish — not extras added afterward.</li>
                  </ul>
                </div>
              </aside>
            </div>
          </section>
        )}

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
            {faqItems.map((item) => (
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
