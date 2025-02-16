export interface WorkItem {
  slug: string;
  title: string;
  cat: string;
  img: string;
  summary: string;
  deliverables: string[];
  client: string;
  industry: string;
  timeline: string;
  stack: string[];
  impact: string;
  focus: string;
}

export const works: WorkItem[] = [
  {
    slug: 'avenue-pay',
    title: 'Avenue Pay',
    cat: 'Fintech Platform',
    img: '/img/avenue-pay.webp',
    summary: 'A premium fintech redesign focused on trust, speed, and a cleaner onboarding flow for higher-value customers.',
    deliverables: ['Product UX', 'Design system', 'Launch direction'],
    client: 'Avenue Fintech Inc.',
    industry: 'Fintech / B2B Payments',
    timeline: 'Q1 2025 (10 Weeks)',
    stack: ['Nuxt 3', 'Vite', 'TypeScript', 'Node.js'],
    impact: '+42% Onboarding Conversion',
    focus: 'For Avenue Pay, security and transparency were the primary design pillars. We completely redesigned the onboarding journey to reduce sign-up friction while maintaining strict compliance and security checks. With customized interactive previews of transactions and clean account summary cards, user trust was bolstered significantly, translating to a +42% growth in onboarding conversions.',
  },
  {
    slug: 'bespoke-co',
    title: 'Bespoke Co',
    cat: 'E-commerce Engine',
    img: '/img/bespoke-co.webp',
    summary: 'A commerce experience rebuilt around storytelling and higher-conversion merchandising for a growing lifestyle brand.',
    deliverables: ['Growth UX', 'Brand refresh', 'Content direction'],
    client: 'Bespoke Lifestyle Brand',
    industry: 'E-Commerce / Merchandising',
    timeline: 'Q4 2024 (12 Weeks)',
    stack: ['Nuxt 3', 'Vanilla CSS', 'Pinia', 'Shopify API'],
    impact: '+28% Average Order Value',
    focus: 'For Bespoke Co, we shifted the paradigm from a transactional storefront to a premium editorial story. We designed interactive product detail views, modular collections layout, and a distraction-free checkout funnel. By introducing customized typography scales and high-fidelity mockups, we elevated the brand\'s premium value, resulting in a +28% increase in average order value and a seamless shopping experience.',
  },
  {
    slug: 'aurora-analytics',
    title: 'Aurora Analytics',
    cat: 'SaaS Dashboard',
    img: '/img/aurora.webp',
    summary: 'A high-fidelity intelligent dashboard designed to simplify real-time telemetry and complex workflow scheduling.',
    deliverables: ['Telemetry UX', 'Data visualization', 'Frontend strategy'],
    client: 'Aurora SaaS Systems',
    industry: 'SaaS / DevTools',
    timeline: 'Q1 2025 (8 Weeks)',
    stack: ['Nuxt 3', 'D3.js', 'Vite', 'Serverless'],
    impact: '99.99% Event Display Coverage',
    focus: 'For Aurora Analytics, the primary challenge was displaying highly complex telemetric and server-side telemetry without overloading user workflows. We designed an layout prioritizing instant telemetry readability and interactive widget controls. We implemented a robust telemetry layout using Syne for editorial hierarchy and a dark mode interface that reduces cognitive fatigue. Interactive previews and precise diagnostic tables ensure a coverage rate of 99.99% event displays, enabling developers to configure dashboards in half the time.',
  },
];
