export interface WorkItem {
  slug: string;
  title: string;
  cat: string;
  img: string;
  summary: string;
  deliverables: string[];
}

export const works: WorkItem[] = [
  {
    slug: 'avenue-pay',
    title: 'Avenue Pay',
    cat: 'Fintech Platform',
    img: '/img/avenue-pay.jpg',
    summary: 'A premium fintech redesign focused on trust, speed, and a cleaner onboarding flow for higher-value customers.',
    deliverables: ['Product UX', 'Design system', 'Launch direction'],
  },
  {
    slug: 'bespoke-co',
    title: 'Bespoke Co',
    cat: 'E-commerce Engine',
    img: '/img/bespoke-co.jpg',
    summary: 'A commerce experience rebuilt around storytelling and higher-conversion merchandising for a growing lifestyle brand.',
    deliverables: ['Growth UX', 'Brand refresh', 'Content direction'],
  },
  {
    slug: 'aurora-analytics',
    title: 'Aurora Analytics',
    cat: 'SaaS Dashboard',
    img: '/img/aurora.png',
    summary: 'A high-fidelity intelligent dashboard designed to simplify real-time telemetry and complex workflow scheduling.',
    deliverables: ['Telemetry UX', 'Data visualization', 'Frontend strategy'],
  },
];
