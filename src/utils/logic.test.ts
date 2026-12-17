import test from 'node:test';
import assert from 'node:assert/strict';
import { FAQ_ITEMS, SERVICES } from '../data/siteData';
import {
  calculateProjectEstimate,
  createSubmissionRecord,
  filterFaqs,
  filterServices,
  normalizeRoute,
  routeToPath,
  validateContactForm,
} from './logic';

test('normalizeRoute maps paths to valid PageRoute values', () => {
  assert.equal(normalizeRoute('/'), 'home');
  assert.equal(normalizeRoute('/about/'), 'about');
  assert.equal(normalizeRoute('/Services'), 'services');
  assert.equal(normalizeRoute('/faq'), 'faq');
  assert.equal(normalizeRoute('/contact'), 'contact');
  assert.equal(normalizeRoute('/unknown'), 'home');
});

test('routeToPath produces canonical clean URLs', () => {
  assert.equal(routeToPath('home'), '/');
  assert.equal(routeToPath('services'), '/services');
  assert.equal(routeToPath('contact'), '/contact');
});

test('filterServices filters by discipline accurately', () => {
  assert.equal(filterServices(SERVICES, 'all').length, SERVICES.length);
  const interiors = filterServices(SERVICES, 'interiors');
  assert.ok(interiors.length > 0);
  assert.ok(interiors.every((item) => item.discipline === 'interiors'));
});

test('calculateProjectEstimate scales with area and sustainability target', () => {
  const baseline = calculateProjectEstimate({
    squareFeet: 5000,
    projectType: 'tenant-improvement',
    sustainabilityTarget: 'code-baseline',
  });
  const netZero = calculateProjectEstimate({
    squareFeet: 5000,
    projectType: 'tenant-improvement',
    sustainabilityTarget: 'net-zero',
  });

  assert.ok(baseline.minFeeUsd > 0 && baseline.maxFeeUsd > baseline.minFeeUsd);
  assert.ok(netZero.minFeeUsd > baseline.minFeeUsd);
  assert.equal(netZero.minWeeks, baseline.minWeeks + 4);
});

test('filterFaqs filters by category and search query', () => {
  const allFaqs = filterFaqs(FAQ_ITEMS, 'All', '');
  assert.equal(allFaqs.length, FAQ_ITEMS.length);

  const permitMatches = filterFaqs(FAQ_ITEMS, 'All', 'permit');
  assert.ok(permitMatches.length >= 1);
  assert.ok(
    permitMatches.some((item) => item.id === 'faq-timeline'),
  );

  const feesOnly = filterFaqs(FAQ_ITEMS, 'Fees & Contracts', '');
  assert.ok(feesOnly.every((item) => item.category === 'Fees & Contracts'));
});

test('validateContactForm rejects empty or invalid inputs and accepts valid submissions', () => {
  const invalidEmpty = validateContactForm({
    name: '',
    email: 'invalid-email',
    phone: 'abc',
    company: '',
    serviceType: '',
    budgetRange: '',
    message: 'Too short',
  });

  assert.equal(invalidEmpty.valid, false);
  assert.ok(invalidEmpty.errors.name);
  assert.ok(invalidEmpty.errors.email);
  assert.ok(invalidEmpty.errors.phone);
  assert.ok(invalidEmpty.errors.serviceType);
  assert.ok(invalidEmpty.errors.budgetRange);
  assert.ok(invalidEmpty.errors.message);

  const valid = validateContactForm({
    name: 'Elena Rostova',
    email: 'elena@cascadiabio.com',
    phone: '(206) 555-0184',
    company: 'Cascadia Bio',
    serviceType: 'Acoustic Workplace & Tenant Interiors',
    budgetRange: '$500k – $1.5M',
    message: 'We are planning a 12,000 sq ft laboratory and office build-out in South Lake Union.',
  });

  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('createSubmissionRecord generates structured ID and trims values', () => {
  const record = createSubmissionRecord(
    {
      name: '  Marcus Chen  ',
      email: ' marcus@example.com ',
      phone: ' ',
      company: ' Harbor Labs ',
      serviceType: 'Ground-Up Commercial Architecture',
      budgetRange: '$1.5M – $5M',
      message: 'Seeking architectural design for a 22,000 sq ft facility in Portland.',
    },
    new Date('2026-06-15T12:00:00.000Z'),
    4821,
  );

  assert.equal(record.id, 'AW-2026-4821');
  assert.equal(record.name, 'Marcus Chen');
  assert.equal(record.email, 'marcus@example.com');
  assert.equal(record.submittedAt, '2026-06-15T12:00:00.000Z');
});
