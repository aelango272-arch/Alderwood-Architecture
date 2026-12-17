import { ArrowRight } from 'lucide-react';
import { SITE_IMAGES, TEAM_MEMBERS, type PageRoute } from '../data/siteData';
import { ImageWithFallback } from '../components/ImageWithFallback';

interface AboutPageProps {
  onNavigate: (route: PageRoute) => void;
}

const STUDIO_PRINCIPLES = [
  {
    number: '01',
    title: 'Single-contract accountability',
    body: 'Architecture, structural engineering, and workplace interiors sit at the same drafting table. Clients receive one coordinated BIM model instead of conflicting consultant packages.',
  },
  {
    number: '02',
    title: 'Existing structures first',
    body: 'The lowest-carbon building is the one already standing. We prioritize seismic upgrades and thermal envelope renewals on existing Pacific Northwest commercial stock before recommending demolition.',
  },
  {
    number: '03',
    title: 'Real-time cost discipline',
    body: 'Every schematic package is benchmarked against regional trade unit pricing and general contractor constructability checks before permit submission.',
  },
];

const MILESTONES = [
  { year: '2009', event: 'Founded in Pioneer Square, Seattle with three architects and a structural engineer.' },
  { year: '2014', event: 'Completed first unreinforced masonry seismic retrofit and timber mezzanine conversion.' },
  { year: '2019', event: 'Opened Portland studio in the Pearl District to support Oregon mass-timber projects.' },
  { year: '2023', event: 'Adopted mandatory whole-building embodied carbon tracking across all commercial commissions.' },
  { year: '2026', event: 'Surpassed 1.4 million square feet of completed commercial and civic floor area.' },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="pt-10 md:pt-14 space-y-20">
      {/* Studio Overview Split */}
      <section>
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <p className="text-xs font-medium text-slate-500">About Alderwood Architecture</p>
                <h1 className="font-display text-[clamp(2rem,3.6vw,3rem)] leading-[1.1] font-semibold tracking-tight text-slate-900 [text-wrap:balance]">
                  Architects and structural engineers working under one roof.
                </h1>
                <p className="text-base text-slate-600 leading-relaxed">
                  Founded in Seattle in 2009, Alderwood is a 24-person architecture, structural engineering, and interior design practice. We partner with mid-market employers, civic institutions, and commercial property owners across Washington and Oregon.
                </p>
                <p className="text-base text-slate-600 leading-relaxed">
                  Our work bridges technical rigor with quiet Pacific Northwest craft—combining regional Douglas fir mass timber, high-performance glazing, and durable acoustic interiors that age gracefully over decades of occupancy.
                </p>
              </div>

              <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center gap-6 text-sm">
                <div>
                  <span className="font-display text-2xl font-semibold text-slate-900 tabular-nums">24</span>
                  <span className="block text-xs text-slate-500">Architects &amp; Engineers</span>
                </div>
                <div>
                  <span className="font-display text-2xl font-semibold text-slate-900 tabular-nums">2</span>
                  <span className="block text-xs text-slate-500">Studios (Seattle &amp; Portland)</span>
                </div>
                <div>
                  <span className="font-display text-2xl font-semibold text-slate-900 tabular-nums">1.4M+</span>
                  <span className="block text-xs text-slate-500">Sq Ft Delivered</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[280px] rounded-lg overflow-hidden border border-slate-200 bg-slate-100">
                <ImageWithFallback
                  src={SITE_IMAGES.studioTeam}
                  alt="Alderwood architects and engineers reviewing printed floor plans and timber material samples at an oak drafting table"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Practice Principles */}
      <section>
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="border-b border-slate-200 pb-5">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
              How our practice operates
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {STUDIO_PRINCIPLES.map((principle) => (
              <div key={principle.number} className="space-y-3 pt-2 border-t border-slate-200 md:border-t-0 md:pt-0">
                <p className="text-xs font-mono text-blue-700 tabular-nums">{principle.number}</p>
                <h3 className="font-display text-lg font-semibold text-slate-900">
                  {principle.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{principle.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section>
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="border-b border-slate-200 pb-5 space-y-1">
            <p className="text-xs font-medium text-slate-500">Leadership</p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
              Principals guiding every commission
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TEAM_MEMBERS.map((member) => (
              <article
                key={member.id}
                className="bg-white border border-slate-200 rounded-lg p-6 space-y-3"
              >
                <div className="space-y-1">
                  <p className="text-xs text-slate-500">{member.credentials}</p>
                  <h3 className="font-display text-xl font-semibold text-slate-900">
                    {member.name}
                  </h3>
                  <p className="text-sm font-medium text-blue-700">{member.role}</p>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">{member.bio}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Practice Milestones */}
      <section>
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-5">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-slate-900">
              Practice milestones
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-700 hover:text-blue-800 cursor-pointer self-start sm:self-auto"
            >
              Meet with our principals
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="bg-white border border-slate-200 rounded-lg divide-y divide-slate-200">
            {MILESTONES.map((item) => (
              <div
                key={item.year}
                className="px-6 py-4 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-8"
              >
                <span className="font-mono text-sm font-medium text-blue-700 tabular-nums shrink-0 w-16">
                  {item.year}
                </span>
                <span className="text-sm text-slate-700">{item.event}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
