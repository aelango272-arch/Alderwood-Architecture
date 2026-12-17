import type { FaqItem, PageRoute, ServiceDiscipline, ServiceOffering } from '../data/siteData';

export interface EstimatorInput {
  squareFeet: number;
  projectType: 'new-build' | 'adaptive-reuse' | 'tenant-improvement';
  sustainabilityTarget: 'code-baseline' | 'leed-gold' | 'net-zero';
}

export interface EstimatorOutput {
  minFeeUsd: number;
  maxFeeUsd: number;
  minWeeks: number;
  maxWeeks: number;
  estimatedConstructionMinUsd: number;
  estimatedConstructionMaxUsd: number;
}

export interface ContactFormValues {
  name: string;
  email: string;
  phone: string;
  company: string;
  serviceType: string;
  budgetRange: string;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactFormValues, string>>;
}

export interface InquiryRecord {
  id: string;
  submittedAt: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  serviceType: string;
  budgetRange: string;
  message: string;
}

export function normalizeRoute(pathname: string): PageRoute {
  const cleaned = pathname.replace(/\/+$/, '').toLowerCase() || '/';
  switch (cleaned) {
    case '/about':
      return 'about';
    case '/services':
      return 'services';
    case '/faq':
      return 'faq';
    case '/contact':
      return 'contact';
    case '/':
    case '/home':
    default:
      return 'home';
  }
}

export function routeToPath(route: PageRoute): string {
  switch (route) {
    case 'home':
      return '/';
    case 'about':
      return '/about';
    case 'services':
      return '/services';
    case 'faq':
      return '/faq';
    case 'contact':
      return '/contact';
  }
}

export function filterServices(
  services: ServiceOffering[],
  discipline: ServiceDiscipline,
): ServiceOffering[] {
  if (discipline === 'all') {
    return services;
  }
  return services.filter((service) => service.discipline === discipline);
}

export function calculateProjectEstimate(input: EstimatorInput): EstimatorOutput {
  const clampedSqFt = Math.min(50000, Math.max(1500, Math.round(input.squareFeet)));

  const costPerSqFtMap: Record<EstimatorInput['projectType'], [number, number]> = {
    'tenant-improvement': [165, 240],
    'adaptive-reuse': [260, 370],
    'new-build': [340, 480],
  };

  const feeRateMap: Record<EstimatorInput['projectType'], [number, number]> = {
    'tenant-improvement': [0.085, 0.105],
    'adaptive-reuse': [0.095, 0.12],
    'new-build': [0.08, 0.105],
  };

  const baseWeeksMap: Record<EstimatorInput['projectType'], [number, number]> = {
    'tenant-improvement': [8, 13],
    'adaptive-reuse': [14, 21],
    'new-build': [16, 25],
  };

  const sustainabilityCostMultiplier: Record<EstimatorInput['sustainabilityTarget'], number> = {
    'code-baseline': 1,
    'leed-gold': 1.07,
    'net-zero': 1.15,
  };

  const sustainabilityWeekAdd: Record<EstimatorInput['sustainabilityTarget'], number> = {
    'code-baseline': 0,
    'leed-gold': 2,
    'net-zero': 4,
  };

  const [minCostSqFt, maxCostSqFt] = costPerSqFtMap[input.projectType];
  const [minFeeRate, maxFeeRate] = feeRateMap[input.projectType];
  const [baseMinW, baseMaxW] = baseWeeksMap[input.projectType];

  const multiplier = sustainabilityCostMultiplier[input.sustainabilityTarget];
  const sizeWeeks = clampedSqFt >= 25000 ? 4 : clampedSqFt >= 10000 ? 2 : 0;

  const estimatedConstructionMinUsd = Math.round((clampedSqFt * minCostSqFt * multiplier) / 1000) * 1000;
  const estimatedConstructionMaxUsd = Math.round((clampedSqFt * maxCostSqFt * multiplier) / 1000) * 1000;

  const minFeeUsd = Math.round((estimatedConstructionMinUsd * minFeeRate) / 500) * 500;
  const maxFeeUsd = Math.round((estimatedConstructionMaxUsd * maxFeeRate) / 500) * 500;

  const minWeeks = baseMinW + sizeWeeks + sustainabilityWeekAdd[input.sustainabilityTarget];
  const maxWeeks = baseMaxW + sizeWeeks + sustainabilityWeekAdd[input.sustainabilityTarget];

  return {
    minFeeUsd,
    maxFeeUsd,
    minWeeks,
    maxWeeks,
    estimatedConstructionMinUsd,
    estimatedConstructionMaxUsd,
  };
}

export function filterFaqs(
  faqs: FaqItem[],
  category: string,
  query: string,
): FaqItem[] {
  const normalizedQuery = query.trim().toLowerCase();
  return faqs.filter((item) => {
    const matchesCategory = category === 'All' || item.category === category;
    if (!matchesCategory) {
      return false;
    }
    if (!normalizedQuery) {
      return true;
    }
    const haystack = `${item.question} ${item.answer} ${item.keywords.join(' ')}`.toLowerCase();
    return haystack.includes(normalizedQuery);
  });
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_DIGITS_REGEX = /^[0-9+\-().\s]{7,20}$/;

export function validateContactForm(values: ContactFormValues): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormValues, string>> = {};

  if (values.name.trim().length < 2) {
    errors.name = 'Enter your full name (at least 2 characters).';
  }

  if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = 'Enter a valid business or personal email address.';
  }

  if (values.phone.trim().length > 0 && !PHONE_DIGITS_REGEX.test(values.phone.trim())) {
    errors.phone = 'Enter a valid phone number or leave this field blank.';
  }

  if (!values.serviceType.trim()) {
    errors.serviceType = 'Select a primary service scope.';
  }

  if (!values.budgetRange.trim()) {
    errors.budgetRange = 'Select an estimated project budget range.';
  }

  if (values.message.trim().length < 20) {
    errors.message = 'Provide at least 20 characters describing your site, schedule, or goals.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function createSubmissionRecord(
  values: ContactFormValues,
  now: Date = new Date(),
  randomSuffix?: number,
): InquiryRecord {
  const year = now.getFullYear();
  const code = randomSuffix ?? Math.floor(1000 + Math.random() * 9000);
  return {
    id: `AW-${year}-${code}`,
    submittedAt: now.toISOString(),
    name: values.name.trim(),
    email: values.email.trim(),
    phone: values.phone.trim(),
    company: values.company.trim(),
    serviceType: values.serviceType.trim(),
    budgetRange: values.budgetRange.trim(),
    message: values.message.trim(),
  };
}

export function formatUsd(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}
