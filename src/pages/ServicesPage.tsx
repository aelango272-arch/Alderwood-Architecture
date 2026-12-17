import { useMemo, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { SERVICES, type PageRoute, type ServiceDiscipline } from '../data/siteData';
import {
  calculateProjectEstimate,
  filterServices,
  formatUsd,
  type EstimatorInput,
} from '../utils/logic';
import { ImageWithFallback } from '../components/ImageWithFallback';

interface ServicesPageProps {
  initialDiscipline?: ServiceDiscipline;
  onNavigate: (
    route: PageRoute,
    options?: {
      serviceName?: string;
      estimateSummary?: string;
    },
  ) => void;
}

const DISCIPLINE_TABS: { value: ServiceDiscipline; label: string }[] = [
  { value: 'all', label: 'All Services' },
  { value: 'architecture', label: 'Architecture' },
  { value: 'adaptive-reuse', label: 'Adaptive Reuse' },
  { value: 'interiors', label: 'Interiors' },
];

const PROJECT_TYPES: { value: EstimatorInput['projectType']; label: string; serviceName: string }[] = [
  {
    value: 'tenant-improvement',
    label: 'Workplace Interiors',
    serviceName: 'Acoustic Workplace & Tenant Interiors',
  },
  {
    value: 'adaptive-reuse',
    label: 'Adaptive Reuse',
    serviceName: 'Historic Warehouse & Adaptive Reuse',
  },
  {
    value: 'new-build',
    label: 'Ground-Up Build',
    serviceName: 'Ground-Up Commercial Architecture',
  },
];

const SUSTAINABILITY_TARGETS: { value: EstimatorInput['sustainabilityTarget']; label: string }[] = [
  { value: 'code-baseline', label: 'Energy Code Baseline' },
  { value: 'leed-gold', label: 'LEED Gold Target' },
  { value: 'net-zero', label: 'Net-Zero Electric' },
];

export function ServicesPage({ initialDiscipline = 'all', onNavigate }: ServicesPageProps) {
  const [discipline, setDiscipline] = useState<ServiceDiscipline>(initialDiscipline);
  const [squareFeet, setSquareFeet] = useState<number>(12000);
  const [projectType, setProjectType] = useState<EstimatorInput['projectType']>('adaptive-reuse');
  const [sustainabilityTarget, setSustainabilityTarget] =
    useState<EstimatorInput['sustainabilityTarget']>('leed-gold');

  const visibleServices = useMemo(
    () => filterServices(SERVICES, discipline),
    [discipline],
  );

  const estimate = useMemo(
    () =>
      calculateProjectEstimate({
        squareFeet,
        projectType,
        sustainabilityTarget,
      }),
    [squareFeet, projectType, sustainabilityTarget],
  );

  const handleCarryEstimate = () => {
    const matchedType = PROJECT_TYPES.find((t) => t.value === projectType);
    const matchedTarget = SUSTAINABILITY_TARGETS.find((s) => s.value === sustainabilityTarget);
    const summary = `Estimated scope from calculator: ${squareFeet.toLocaleString()} sq ft ${matchedType?.label ?? projectType} (${matchedTarget?.label ?? sustainabilityTarget}), projected fee ${formatUsd(estimate.minFeeUsd)}–${formatUsd(estimate.maxFeeUsd)}, ${estimate.minWeeks}–${estimate.maxWeeks} weeks design & permitting.`;
    onNavigate('contact', {
      serviceName: matchedType?.serviceName,
      estimateSummary: summary,
    });
  };

  return (
    <div className="pt-10 md:pt-14 space-y-20">
      {/* Header & Interactive Discipline Filter */}
      <section>
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-4 max-w-2xl">
            <p className="text-xs font-medium text-slate-500">Capabilities &amp; Deliverables</p>
            <h1 className="font-display text-[clamp(2rem,3.6vw,3rem)] leading-[1.1] font-semibold tracking-tight text-slate-900 [text-wrap:balance]">
              Architectural services structured for predictable delivery.
            </h1>
            <p className="text-base text-slate-600 leading-relaxed">
              Filter our disciplines below to review technical deliverables, typical permitting durations, and project fee planning.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
            <div
              role="group"
              aria-label="Filter services by discipline"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg self-start"
            >
              {DISCIPLINE_TABS.map((tab) => {
                const active = discipline === tab.value;
                return (
                  <button
                    key={tab.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setDiscipline(tab.value)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <p className="text-xs text-slate-500 tabular-nums" aria-live="polite">
              Showing {visibleServices.length} of {SERVICES.length} services
            </p>
          </div>

          {/* Filtered Services Grid */}
          {(() => {
            const mediaServices = visibleServices.filter((s) => Boolean(s.image));
            const typographicServices = visibleServices.filter((s) => !s.image);

            const renderServiceCard = (service: (typeof visibleServices)[number]) => (
              <article
                key={service.id}
                className="bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col justify-between"
              >
                <div>
                  {service.image && (
                    <div className="aspect-[4/3] bg-slate-100 overflow-hidden border-b border-slate-200">
                      <ImageWithFallback
                        src={service.image}
                        alt={service.imageAlt || service.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <div className="p-6 space-y-4">
                    <div className="space-y-2">
                      <p className="text-xs text-slate-500">
                        <span>{service.disciplineLabel}</span>
                        <span className="mx-2" aria-hidden="true">·</span>
                        <span className="tabular-nums">{service.typicalTimeline}</span>
                      </p>
                      <h2 className="font-display text-xl font-semibold text-slate-900">
                        {service.number}. {service.title}
                      </h2>
                      <p className="text-sm text-slate-600 leading-relaxed">{service.summary}</p>
                    </div>

                    <ul className="space-y-2 pt-3 border-t border-slate-100">
                      {service.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                          <Check
                            className="w-4 h-4 text-blue-700 shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-6 py-4 bg-neutral-50 border-t border-slate-200 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => onNavigate('contact', { serviceName: service.title })}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-700 hover:text-blue-800 cursor-pointer"
                  >
                    Request Scope Proposal
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );

            return (
              <div className="space-y-8">
                {mediaServices.length > 0 && (
                  <div
                    className={`grid grid-cols-1 gap-6 ${
                      mediaServices.length === 1
                        ? 'md:grid-cols-1 max-w-2xl'
                        : mediaServices.length === 2
                          ? 'md:grid-cols-2'
                          : 'md:grid-cols-2 lg:grid-cols-3'
                    }`}
                  >
                    {mediaServices.map(renderServiceCard)}
                  </div>
                )}

                {typographicServices.length > 0 && (
                  <div
                    className={`grid grid-cols-1 gap-6 ${
                      typographicServices.length === 1
                        ? 'md:grid-cols-1 max-w-2xl'
                        : typographicServices.length === 2
                          ? 'md:grid-cols-2'
                          : 'md:grid-cols-2 lg:grid-cols-3'
                    }`}
                  >
                    {typographicServices.map(renderServiceCard)}
                  </div>
                )}
              </div>
            );
          })()}
        </div>
      </section>

      {/* Interactive Project Scope & Fee Estimator */}
      <section aria-labelledby="estimator-heading">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-slate-200 rounded-lg p-6 sm:p-10 space-y-8">
            <div className="space-y-2 border-b border-slate-200 pb-6">
              <p className="text-xs font-medium text-slate-500">Interactive Planning Tool</p>
              <h2
                id="estimator-heading"
                className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900"
              >
                Project Scope &amp; Design Fee Estimator
              </h2>
              <p className="text-sm text-slate-600 max-w-2xl">
                Adjust gross floor area, building type, and performance targets to preview typical Pacific Northwest design durations and architectural fee bands.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Controls */}
              <div className="lg:col-span-7 space-y-6">
                <div className="space-y-2.5">
                  <span className="block text-sm font-medium text-slate-900">
                    1. Project Type
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {PROJECT_TYPES.map((type) => {
                      const selected = projectType === type.value;
                      return (
                        <button
                          key={type.value}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => setProjectType(type.value)}
                          className={`px-3.5 py-2.5 text-sm font-medium rounded-md border text-left transition-colors cursor-pointer ${
                            selected
                              ? 'border-blue-700 bg-blue-50 text-blue-900'
                              : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                          }`}
                        >
                          {type.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <label htmlFor="area-slider" className="text-sm font-medium text-slate-900">
                      2. Gross Floor Area
                    </label>
                    <span className="font-mono text-sm font-medium text-blue-700 tabular-nums">
                      {squareFeet.toLocaleString()} sq ft
                    </span>
                  </div>
                  <input
                    id="area-slider"
                    type="range"
                    min={1500}
                    max={50000}
                    step={500}
                    value={squareFeet}
                    onChange={(e) => setSquareFeet(Number(e.target.value))}
                    className="w-full accent-blue-700 cursor-pointer"
                  />
                  <div className="flex justify-between text-xs text-slate-500 font-mono tabular-nums">
                    <span>1,500 sq ft</span>
                    <span>25,000 sq ft</span>
                    <span>50,000 sq ft</span>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <span className="block text-sm font-medium text-slate-900">
                    3. Energy &amp; Sustainability Target
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {SUSTAINABILITY_TARGETS.map((target) => {
                      const selected = sustainabilityTarget === target.value;
                      return (
                        <button
                          key={target.value}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => setSustainabilityTarget(target.value)}
                          className={`px-3.5 py-2.5 text-sm font-medium rounded-md border text-left transition-colors cursor-pointer ${
                            selected
                              ? 'border-blue-700 bg-blue-50 text-blue-900'
                              : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                          }`}
                        >
                          {target.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Live Readout Panel */}
              <div className="lg:col-span-5 bg-neutral-50 border border-slate-200 rounded-lg p-6 space-y-6">
                <div className="space-y-4">
                  <div>
                    <p className="text-xs font-medium text-slate-500">
                      Estimated Design &amp; Engineering Fee
                    </p>
                    <p
                      data-testid="estimator-fee-range"
                      className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 tabular-nums mt-1"
                    >
                      {formatUsd(estimate.minFeeUsd)} – {formatUsd(estimate.maxFeeUsd)}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-200 grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-slate-500">Design &amp; Permitting</p>
                      <p
                        data-testid="estimator-timeline"
                        className="font-mono text-base font-medium text-slate-900 tabular-nums mt-0.5"
                      >
                        {estimate.minWeeks}–{estimate.maxWeeks} weeks
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Est. Construction Band</p>
                      <p className="font-mono text-sm font-medium text-slate-900 tabular-nums mt-0.5">
                        {formatUsd(estimate.estimatedConstructionMinUsd)} – {formatUsd(estimate.estimatedConstructionMaxUsd)}
                      </p>
                    </div>
                  </div>
                </div>

                <p className="text-xs text-slate-500 leading-relaxed">
                  Includes architectural design, structural &amp; MEP coordination, and municipal permit submittals. Actual fees are confirmed after site review.
                </p>

                <button
                  type="button"
                  onClick={handleCarryEstimate}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-md transition-colors cursor-pointer"
                >
                  Carry Estimate into Contact Form
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
