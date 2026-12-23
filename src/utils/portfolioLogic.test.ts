import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PROJECTS,
  TECH_STACK,
  PORTFOLIO_PROFILE,
  EXPERIENCE_TIMELINE,
} from '../data/portfolioData';
import {
  filterProjects,
  filterSkills,
  validateContactForm,
  createInquiryRecord,
  generateResumeDocument,
} from './portfolioLogic';

test('filterProjects returns all 7 featured projects when featuredOnly is true', () => {
  const result = filterProjects(PROJECTS, {
    category: 'All',
    techFilter: null,
    searchQuery: '',
    featuredOnly: true,
  });
  assert.equal(result.length, 7);
  assert.equal(result[0].title, 'Dawat e Mustafa');
  assert.equal(result[6].title, 'Urdu Calendar');
});

test('filterProjects filters by category and technology tag accurately', () => {
  const mobileApps = filterProjects(PROJECTS, {
    category: 'Mobile Apps',
    techFilter: null,
    searchQuery: '',
    featuredOnly: false,
  });
  assert.ok(mobileApps.length >= 2);
  assert.ok(mobileApps.every((p) => p.category === 'Mobile Apps'));

  const laravelProjects = filterProjects(PROJECTS, {
    category: 'All',
    techFilter: 'Laravel',
    searchQuery: '',
    featuredOnly: false,
  });
  assert.ok(laravelProjects.length >= 2);
  assert.ok(laravelProjects.some((p) => p.id === 'dawat-e-mustafa'));
  assert.ok(laravelProjects.some((p) => p.id === 'rashid-book'));
});

test('filterProjects matches search queries across title, subtitle, and stack', () => {
  const results = filterProjects(PROJECTS, {
    category: 'All',
    techFilter: null,
    searchQuery: 'webrtc',
    featuredOnly: false,
  });
  assert.equal(results.length, 1);
  assert.equal(results[0].id, 'matchmate');
});

test('filterSkills returns exact subset for a given category', () => {
  const all = filterSkills(TECH_STACK, 'All');
  assert.equal(all.length, TECH_STACK.length);

  const mobile = filterSkills(TECH_STACK, 'Mobile');
  assert.ok(mobile.every((s) => s.category === 'Mobile'));
  assert.ok(mobile.some((s) => s.name === 'Flutter'));
});

test('validateContactForm rejects empty and malformed inputs with specific errors', () => {
  const emptyResult = validateContactForm({
    name: '',
    email: '',
    projectType: '',
    message: '',
  });
  assert.equal(emptyResult.isValid, false);
  assert.ok(emptyResult.errors.name);
  assert.ok(emptyResult.errors.email);
  assert.ok(emptyResult.errors.projectType);
  assert.ok(emptyResult.errors.message);

  const badEmail = validateContactForm({
    name: 'Aarav Sharma',
    email: 'not-an-email',
    projectType: 'Mobile App Development',
    message: 'Looking to build a Flutter app for our retail brand.',
  });
  assert.equal(badEmail.isValid, false);
  assert.ok(badEmail.errors.email);
  assert.equal(badEmail.errors.name, undefined);
});

test('validateContactForm accepts valid input and createInquiryRecord formats cleanly', () => {
  const valid = validateContactForm({
    name: '  Sarah Jenkins  ',
    email: 'sarah@example.com',
    projectType: 'Full Stack Web Platform',
    message: 'We need a scalable Laravel and React portal for our SaaS team.',
  });
  assert.equal(valid.isValid, true);
  assert.deepEqual(valid.errors, {});

  const record = createInquiryRecord(
    {
      name: '  Sarah Jenkins  ',
      email: 'sarah@example.com',
      projectType: 'Full Stack Web Platform',
      message: 'We need a scalable Laravel and React portal for our SaaS team.',
    },
    1766441234567
  );
  assert.equal(record.referenceCode, 'SNPIE-4567');
  assert.equal(record.name, 'Sarah Jenkins');
});

test('generateResumeDocument produces structured text containing core sections', () => {
  const text = generateResumeDocument(
    PORTFOLIO_PROFILE,
    EXPERIENCE_TIMELINE,
    TECH_STACK,
    PROJECTS
  );
  assert.match(text, /TAZIRUL KHAN/);
  assert.match(text, /Founder & Lead Full Stack Architect/);
  assert.match(text, /Dawat e Mustafa/);
  assert.match(text, /Flutter/);
});
