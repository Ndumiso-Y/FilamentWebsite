import { siteConfig } from './siteConfig.js';

export const seoData = {
  home: {
    title: `${siteConfig.name} | ${siteConfig.tagline}`,
    description: 'Filament works at the intersection of operational excellence and human development — helping mining environments improve how work flows while creating practical exposure for emerging talent.',
    path: '/',
  },
  about: {
    title: `About Us | ${siteConfig.shortName}`,
    description: 'Learn about Filament, our vision, mission, values, and our commitment to productivity transformation.',
    path: '/about',
  },
  whatWeDo: {
    title: `What We Do | ${siteConfig.shortName}`,
    description: 'Explore our capability areas, practical improvement services, and execution disciplines including TOC and Lean Transformation.',
    path: '/what-we-do',
  },
  ourApproach: {
    title: `Our Approach | ${siteConfig.shortName}`,
    description: 'Discover how we diagnose system constraints, run productivity sprints, and implement Lean transformation for sustained improvement.',
    path: '/our-approach',
  },
  people: {
    title: `People & Leadership | ${siteConfig.shortName}`,
    description: 'Meet the Filament executive leadership and Enterprise Transformation Partner Bench driving operational excellence.',
    path: '/people',
  },
  insights: {
    title: `Insights & Evidence | ${siteConfig.shortName}`,
    description: 'Read our latest insights, case evidence, and articles on productivity transformation in the mining sector.',
    path: '/insights',
  },
  contact: {
    title: `Contact Us | ${siteConfig.shortName}`,
    description: 'Get in touch with Filament for transformation and business enquiries.',
    path: '/contact',
  },
};
