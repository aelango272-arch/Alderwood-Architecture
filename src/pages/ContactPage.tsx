import { useEffect, useState } from 'react';
import { CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { OFFICE_LOCATIONS, SERVICES } from '../data/siteData';
import {
  createSubmissionRecord,
  validateContactForm,
  type ContactFormValues,
  type InquiryRecord,
} from '../utils/logic';

interface ContactPageProps {
  prefillService?: string;
  prefillNotes?: string;
}

const STORAGE_KEY = 'alderwood_inquiries_v1';

const BUDGET_OPTIONS = [
  'Under $250k (Feasibility / Study)',
  '$250k – $500k',
  '$500k – $1.5M',
  '$1.5M – $5M',
  '$5M+',
];

function loadSavedInquiries(): InquiryRecord[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function ContactPage({ prefillService = '', prefillNotes = '' }: ContactPageProps) {
  const [values, setValues] = useState<ContactFormValues>({
    name: '',
    email: '',
    phone: '',
    company: '',
    serviceType: prefillService || '',
    budgetRange: '',
    message: prefillNotes || '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormValues, string>>>({});
  const [submittedRecord, setSubmittedRecord] = useState<InquiryRecord | null>(null);
  const [savedInquiries, setSavedInquiries] = useState<InquiryRecord[]>(() =>
    loadSavedInquiries(),
  );

  useEffect(() => {
    if (prefillService || prefillNotes) {
      setValues((prev) => ({
        ...prev,
        serviceType: prefillService || prev.serviceType,
        message: prefillNotes || prev.message,
      }));
    }
  }, [prefillService, prefillNotes]);

  const handleChange = (field: keyof ContactFormValues, nextValue: string) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validation = validateContactForm(values);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    const record = createSubmissionRecord(values);
    const updatedList = [record, ...savedInquiries].slice(0, 5);
    setSavedInquiries(updatedList);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedList));
    } catch {
      // Ignore storage quota errors in restricted environments
    }

    setErrors({});
    setSubmittedRecord(record);
    setValues({
      name: '',
      email: '',
      phone: '',
      company: '',
      serviceType: '',
      budgetRange: '',
      message: '',
    });
  };

  const handleClearHistory = () => {
    setSavedInquiries([]);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  return (
    <div className="pt-10 md:pt-14">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="space-y-4 max-w-2xl">
          <p className="text-xs font-medium text-slate-500">Contact &amp; Project Inquiries</p>
          <h1 className="font-display text-[clamp(2rem,3.6vw,3rem)] leading-[1.1] font-semibold tracking-tight text-slate-900 [text-wrap:balance]">
            Start a conversation with our studio.
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            Tell us about your property, target schedule, and architectural scope. A principal architect responds within one business day.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Contact Form Column */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-lg p-6 sm:p-8">
            {submittedRecord ? (
              <div className="space-y-6" role="status" aria-live="polite">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="space-y-1">
                    <h2 className="font-display text-2xl font-semibold text-slate-900">
                      Inquiry received
                    </h2>
                    <p className="text-sm text-slate-600">
                      Thank you, {submittedRecord.name}. Your project brief has been logged for review by our Seattle and Portland principals.
                    </p>
                  </div>
                </div>

                <dl className="border-t border-slate-200 divide-y divide-slate-200 text-sm">
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-slate-500">Reference ID</dt>
                    <dd className="font-mono font-medium text-slate-900 tabular-nums">
                      {submittedRecord.id}
                    </dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-slate-500">Service Scope</dt>
                    <dd className="font-medium text-slate-900 text-right">
                      {submittedRecord.serviceType}
                    </dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-slate-500">Budget Band</dt>
                    <dd className="font-medium text-slate-900">{submittedRecord.budgetRange}</dd>
                  </div>
                  <div className="pt-3 space-y-1">
                    <dt className="text-slate-500">Project Summary</dt>
                    <dd className="text-slate-700 leading-relaxed">{submittedRecord.message}</dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={() => setSubmittedRecord(null)}
                  className="px-4 py-2.5 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-md transition-colors cursor-pointer"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label htmlFor="contact-name" className="block text-sm font-medium text-slate-900">
                      Full Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={values.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      placeholder="Elena Rostova"
                      className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-neutral-50 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-700 ${
                        errors.name ? 'border-red-600' : 'border-slate-300'
                      }`}
                    />
                    {errors.name && (
                      <p id="contact-name-error" className="text-xs text-red-700">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-email" className="block text-sm font-medium text-slate-900">
                      Work Email <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={values.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      placeholder="elena@company.com"
                      className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-neutral-50 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-700 ${
                        errors.email ? 'border-red-600' : 'border-slate-300'
                      }`}
                    />
                    {errors.email && (
                      <p id="contact-email-error" className="text-xs text-red-700">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label htmlFor="contact-phone" className="block text-sm font-medium text-slate-900">
                      Phone Number
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      value={values.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                      placeholder="(206) 555-0190"
                      className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-neutral-50 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-700 ${
                        errors.phone ? 'border-red-600' : 'border-slate-300'
                      }`}
                    />
                    {errors.phone && (
                      <p id="contact-phone-error" className="text-xs text-red-700">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-company" className="block text-sm font-medium text-slate-900">
                      Organization
                    </label>
                    <input
                      id="contact-company"
                      name="company"
                      type="text"
                      value={values.company}
                      onChange={(e) => handleChange('company', e.target.value)}
                      placeholder="Cascadia Bio"
                      className="w-full px-3.5 py-2.5 text-sm rounded-md border border-slate-300 bg-neutral-50 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-700"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label htmlFor="contact-service" className="block text-sm font-medium text-slate-900">
                      Primary Service Scope <span className="text-red-600">*</span>
                    </label>
                    <select
                      id="contact-service"
                      name="serviceType"
                      required
                      value={values.serviceType}
                      onChange={(e) => handleChange('serviceType', e.target.value)}
                      aria-invalid={Boolean(errors.serviceType)}
                      aria-describedby={errors.serviceType ? 'contact-service-error' : undefined}
                      className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-neutral-50 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-700 ${
                        errors.serviceType ? 'border-red-600' : 'border-slate-300'
                      }`}
                    >
                      <option value="">Select a discipline...</option>
                      {SERVICES.map((service) => (
                        <option key={service.id} value={service.title}>
                          {service.title}
                        </option>
                      ))}
                    </select>
                    {errors.serviceType && (
                      <p id="contact-service-error" className="text-xs text-red-700">
                        {errors.serviceType}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-budget" className="block text-sm font-medium text-slate-900">
                      Estimated Construction Budget <span className="text-red-600">*</span>
                    </label>
                    <select
                      id="contact-budget"
                      name="budgetRange"
                      required
                      value={values.budgetRange}
                      onChange={(e) => handleChange('budgetRange', e.target.value)}
                      aria-invalid={Boolean(errors.budgetRange)}
                      aria-describedby={errors.budgetRange ? 'contact-budget-error' : undefined}
                      className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-neutral-50 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-700 ${
                        errors.budgetRange ? 'border-red-600' : 'border-slate-300'
                      }`}
                    >
                      <option value="">Select budget band...</option>
                      {BUDGET_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    {errors.budgetRange && (
                      <p id="contact-budget-error" className="text-xs text-red-700">
                        {errors.budgetRange}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-message" className="block text-sm font-medium text-slate-900">
                    Project Location, Area &amp; Goals <span className="text-red-600">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={values.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    placeholder="Share your site city, approximate square footage, occupancy target, or permitting timeline..."
                    className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-neutral-50 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-700 ${
                      errors.message ? 'border-red-600' : 'border-slate-300'
                    }`}
                  />
                  {errors.message && (
                    <p id="contact-message-error" className="text-xs text-red-700">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-slate-500">
                    Required fields marked with <span className="text-red-600">*</span>
                  </p>
                  <button
                    type="submit"
                    className="px-6 py-3 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-md transition-colors cursor-pointer"
                  >
                    Send Project Inquiry
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Office Details & Saved Inquiries Sidebar */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-6">
              <h2 className="font-display text-lg font-semibold text-slate-900 border-b border-slate-200 pb-3">
                Regional Studios
              </h2>

              <div className="space-y-6">
                {OFFICE_LOCATIONS.map((office) => (
                  <div key={office.city} className="space-y-2 text-sm text-slate-600">
                    <h3 className="font-medium text-slate-900">{office.city}</h3>
                    <p className="flex items-start gap-2.5">
                      <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>
                        {office.address}, {office.suite}
                      </span>
                    </p>
                    <p className="flex items-center gap-2.5 font-mono text-xs tabular-nums">
                      <Phone className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                      <span>{office.phone}</span>
                    </p>
                    <p className="flex items-center gap-2.5">
                      <Mail className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                      <span>{office.email}</span>
                    </p>
                    <p className="text-xs text-slate-500 pl-6">{office.hours}</p>
                  </div>
                ))}
              </div>
            </div>

            {savedInquiries.length > 0 && (
              <div
                data-testid="saved-inquiries-panel"
                className="bg-white border border-slate-200 rounded-lg p-6 space-y-4"
              >
                <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                  <h2 className="font-display text-base font-semibold text-slate-900">
                    Submitted Inquiries ({savedInquiries.length})
                  </h2>
                  <button
                    type="button"
                    onClick={handleClearHistory}
                    className="text-xs font-medium text-slate-500 hover:text-slate-900 cursor-pointer"
                  >
                    Clear History
                  </button>
                </div>

                <ul className="divide-y divide-slate-200">
                  {savedInquiries.map((item) => (
                    <li
                      key={item.id}
                      className="py-3 first:pt-0 last:pb-0 space-y-1 text-xs"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono font-medium text-blue-700 tabular-nums">
                          {item.id}
                        </span>
                        <span className="text-slate-500">{item.budgetRange}</span>
                      </div>
                      <p className="font-medium text-slate-900">{item.serviceType}</p>
                      <p className="text-slate-600 line-clamp-2">{item.message}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
