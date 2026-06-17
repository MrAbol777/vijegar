export interface Service {
  id: string
  title: string
  description: string
  icon: string
  features: string[]
}

export const services: Service[] = [
  {
    id: 'web-design',
    title: 'Web Design',
    description: 'Beautiful, responsive websites that convert visitors into customers with modern design and intuitive UX.',
    icon: 'Monitor',
    features: ['Responsive Design', 'SEO Optimized', 'Fast Loading', 'CMS Integration'],
  },
  {
    id: 'seo',
    title: 'SEO',
    description: 'Dominate search rankings with data-driven SEO strategies that drive organic traffic and growth.',
    icon: 'Search',
    features: ['Keyword Research', 'On-Page SEO', 'Technical SEO', 'Link Building'],
  },
  {
    id: 'google-ads',
    title: 'Google Ads',
    description: 'Maximize ROI with strategic paid advertising campaigns that reach your target audience.',
    icon: 'Target',
    features: ['Campaign Strategy', 'Ad Copywriting', 'Conversion Tracking', 'A/B Testing'],
  },
  {
    id: 'social-media',
    title: 'Social Media',
    description: 'Build your brand presence and engage audiences across all major social platforms.',
    icon: 'Share2',
    features: ['Content Strategy', 'Community Management', 'Paid Social', 'Analytics'],
  },
]