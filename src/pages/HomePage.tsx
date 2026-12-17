import { ArrowRight } from 'lucide-react';
import { CASE_STUDIES, SERVICES, SITE_IMAGES, type PageRoute, type ServiceDiscipline } from '../data/siteData';
import { ImageWithFallback } from '../components/ImageWithFallback';

interface HomePageProps {
  onNavigate: (route: PageRoute, options?: { discipline?: ServiceDiscipline; serviceName?: string }) => void;
}

const STUDIO_METRICS = [
  { value: '42', label: 'Completed Commercial Projects', context: 'Across WA & OR since 2009' },
  { value: '38%', label: 'Average Carbon Reduction', context: 'Mass timber vs. steel baseline' },
  { value: '98%', label: 'On-Schedule Permit Approval', context: 'First-cycle municipal submittals' },
  { value: '1.4%', label: 'Median GMP Cost Variance', context: 'Schematic estimate to closeout' },
];

export function HomePage({ onNavigate }: HomePageProps) {
  const featuredServices = SERVICES.filter((s) => s.featured);

  return (
    <div className="space-y-20 md:space-y-28">
      {/* Hero Section */}
      <section className="pt-8 md:pt-14">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between py-2 space-y-6">
              <div className="space-y-4">
                <p className="text-xs font-medium tracking-wide text-slate-500">
                  Seattle &amp; Portland · Commercial Architecture
                </p>
                <h1 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.08] font-semibold tracking-tight text-slate-900 [text-wrap:balance]">
                  Buildings engineered for daylight, durability, and budget certainty.
                </h1>
                <p className="text-base text-slate-600 leading-relaxed max-w-[48ch]">
                  Alderwood Architecture designs ground-up mass-timber commercial spaces, structural adaptive reuse retrofits, and calm acoustic workplaces across the Pacific Northwest.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-5 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-700"
                >
                  Schedule Discovery Call
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <a
                  href="/services"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('services');
                  }}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 hover:text-slate-900 py-2 border-b border-slate-300 hover:border-slate-900 transition-colors whitespace-nowrap shrink-0"
                >
                  Explore Capabilities
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="h-full min-h-[260px] sm:min-h-[360px] lg:min-h-[440px] rounded-lg overflow-hidden border border-slate-200 bg-slate-100">
                <ImageWithFallback
                  src={SITE_IMAGES.heroPavilion}
                  alt="Contemporary mass-timber and glass commercial pavilion surrounded by Pacific Northwest evergreens at dusk"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Full-width 4-column studio proof strip */}
          <div className="mt-10 pt-8 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {STUDIO_METRICS.map((metric) => (
              <div key={metric.label} className="space-y-1">
                <p className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 tabular-nums">
                  {metric.value}
                </p>
                <p className="text-sm font-medium text-slate-800">{metric.label}</p>
                <p className="text-xs text-slate-500">{metric.context}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Capabilities — Asymmetric Bento Grid */}
      <section aria-labelledby="capabilities-heading">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-6">
            <div className="space-y-2">
              <p className="text-xs font-medium text-slate-500">Core Capabilities</p>
              <h2
                id="capabilities-heading"
                className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 [text-wrap:balance]"
              >
                Integrated architecture, structural engineering, and interiors
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-700 hover:text-blue-800 whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
            >
              View all 6 services
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {featuredServices.map((service, index) => {
              const isWide = index === 0;
              return (
                <article
                  key={service.id}
                  className={`bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col ${
                    isWide ? 'lg:col-span-2 lg:grid lg:grid-cols-12 items-stretch' : ''
                  }`}
                >
                  {service.image && (
                    <div
                      className={`${
                        isWide ? 'lg:col-span-7 min-h-[240px] lg:min-h-[340px]' : 'aspect-[4/3]'
                      } bg-slate-100 overflow-hidden`}
                    >
                      <ImageWithFallback
                        src={service.image}
                        alt={service.imageAlt || service.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}

                  <div
                    className={`p-6 sm:p-8 flex flex-col justify-between space-y-6 ${
                      isWide ? 'lg:col-span-5' : ''
                    }`}
                  >
                    <div className="space-y-3">
                      <p className="text-xs text-slate-500">
                        <span>{service.disciplineLabel}</span>
                        <span className="mx-2" aria-hidden="true">·</span>
                        <span className="tabular-nums">{service.typicalTimeline}</span>
                      </p>
                      <h3 className="font-display text-xl font-semibold text-slate-900">
                        {service.number}. {service.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{service.summary}</p>
                    </div>

                    <div className="pt-2 flex items-center justify-between border-t border-slate-100">
                      <button
                        type="button"
                        onClick={() =>
                          onNavigate('services', {
                            discipline: service.discipline,
                          })
                        }
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-700 hover:text-blue-800 cursor-pointer"
                      >
                        Inspect deliverables
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Proof of Impact — Case Studies & Attributable Client Testimonial */}
      <section aria-labelledby="case-studies-heading">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="space-y-2 border-b border-slate-200 pb-6">
            <p className="text-xs font-medium text-slate-500">Measured Outcomes</p>
            <h2
              id="case-studies-heading"
              className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 [text-wrap:balance]"
            >
              Recent commercial commissions and verified building performance
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {CASE_STUDIES.map((study) => (
              <article
                key={study.id}
                className="bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col"
              >
                <div className="aspect-[16/9] bg-slate-100 overflow-hidden">
                  <ImageWithFallback
                    src={study.image}
                    alt={study.imageAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 sm:p-8 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-3">
                    <p className="text-xs text-slate-500">
                      <span>{study.location}</span>
                      <span className="mx-2" aria-hidden="true">·</span>
                      <span className="tabular-nums">{study.year}</span>
                      <span className="mx-2" aria-hidden="true">·</span>
                      <span>{study.sector}</span>
                    </p>
                    <h3 className="font-display text-xl font-semibold text-slate-900">
                      {study.title}
                    </h3>
                    <p className="text-sm font-medium text-blue-700 tabular-nums">
                      {study.headlineMetric}
                    </p>
                    <p className="text-sm text-slate-600 leading-relaxed">{study.summary}</p>
                  </div>
                  <p className="pt-4 border-t border-slate-100 text-xs text-slate-600">
                    <span className="font-medium text-slate-900">Delivery result: </span>
                    {study.outcome}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* Attributable Testimonial adjacent to proof */}
          <blockquote className="bg-white border border-slate-200 rounded-lg p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <p className="lg:col-span-8 text-base sm:text-lg text-slate-800 leading-relaxed">
              “Before Alderwood joined our Ballard warehouse conversion, two contractors told us a second-level mezzanine would require deep foundation micropiles. Their structural team engineered a truss-hung steel deck that kept us under budget and brought our 85-person engineering team online four weeks early.”
            </p>
            <footer className="lg:col-span-4 lg:border-l lg:border-slate-200 lg:pl-8 space-y-1">
              <p className="font-display text-base font-semibold text-slate-900">
                Hannah Lindstrom
              </p>
              <p className="text-sm text-slate-600">VP of Operations, Northsound Robotics</p>
              <p className="text-xs text-slate-500">Ballard Marine Foundry HQ · 2024</p>
            </footer>
          </blockquote>
        </div>
      </section>

      {/* Conversion Band */}
      <section>
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-900 text-white rounded-lg p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-xl">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight [text-wrap:balance]">
                Evaluating a commercial site, lease, or seismic retrofit?
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Share your target square footage and timeline. We respond within one business day with a clear feasibility scope or use our interactive estimator first.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="px-5 py-3 text-sm font-medium text-white bg-blue-700 hover:bg-blue-600 rounded-md transition-colors whitespace-nowrap cursor-pointer"
              >
                Schedule Discovery Call
              </button>
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="px-5 py-3 text-sm font-medium text-slate-200 border border-slate-700 hover:border-slate-500 rounded-md transition-colors whitespace-nowrap cursor-pointer"
              >
                Estimate Scope &amp; Fees
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
