export interface CaseStudy {
  id: string
  title: string
  client: string
  category: string
  image: string
  problem: string
  solution: string
  results: {
    metric: string
    value: string
  }[]
  featured: boolean
}

export const caseStudies: CaseStudy[] = [
  {
    id: 'ecommerce-growth',
    title: '300% Revenue Growth in 6 Months',
    client: 'StyleNova Fashion',
    category: 'Web Design',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80',
    problem: 'StyleNova had an outdated website with poor mobile experience, resulting in a 78% bounce rate and declining sales.',
    solution: 'We redesigned their e-commerce platform with a modern, mobile-first approach, optimized product pages, and streamlined checkout process.',
    results: [
      { metric: 'Revenue Growth', value: '+300%' },
      { metric: 'Bounce Rate', value: '-45%' },
      { metric: 'Conversion Rate', value: '+180%' },
    ],
    featured: true,
  },
  {
    id: 'local-seo-domination',
    title: 'Local SEO Market Leadership',
    client: 'Summit Dental Care',
    category: 'SEO',
    image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&q=80',
    problem: 'Summit Dental was struggling to rank locally despite offering superior services compared to competitors.',
    solution: 'Implemented comprehensive local SEO strategy including GMB optimization, local content marketing, and review management.',
    results: [
      { metric: 'Organic Traffic', value: '+450%' },
      { metric: 'Local Rankings', value: '#1-3' },
      { metric: 'New Patients', value: '+200/mo' },
    ],
    featured: true,
  },
  {
    id: 'saas-ads-scaling',
    title: 'Profitable Scale with ROAS',
    client: 'CloudTask SaaS',
    category: 'Google Ads',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
    problem: 'CloudTask was spending $50K/month on Google Ads with poor targeting and no clear ROI visibility.',
    solution: 'Restructured campaigns with proper audience segmentation, implemented conversion tracking, and optimized ad creative based on data.',
    results: [
      { metric: 'ROAS', value: '5.2x' },
      { metric: 'CPA Reduction', value: '-62%' },
      { metric: 'Monthly Leads', value: '+340%' },
    ],
    featured: true,
  },
  {
    id: 'social-brand-launch',
    title: 'Viral Brand Launch',
    client: 'Bloom Skincare',
    category: 'Social Media',
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800&q=80',
    problem: 'New skincare brand needed to build brand awareness and following from zero.',
    solution: 'Executed influencer partnership strategy combined with engaging content calendar and community building.',
    results: [
      { metric: 'Followers', value: '50K+' },
      { metric: 'Engagement Rate', value: '8.5%' },
      { metric: 'Brand Mentions', value: '10K+' },
    ],
    featured: false,
  },
  {
    id: 'restaurant-website',
    title: 'Restaurant Digital Transformation',
    client: 'Olive Garden Bistro',
    category: 'Web Design',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80',
    problem: 'Restaurant had no online presence and relied solely on foot traffic.',
    solution: 'Created an appetizing website with online ordering, reservation system, and menu showcase.',
    results: [
      { metric: 'Online Orders', value: '300+/week' },
      { metric: 'Reservations', value: '+150%' },
      { metric: 'Revenue', value: '+$15K/mo' },
    ],
    featured: false,
  },
  {
    id: 'law-firm-leads',
    title: 'Legal Firm Lead Generation',
    client: 'Morgan & Associates',
    category: 'Google Ads',
    image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&q=80',
    problem: 'Law firm competing in saturated market with high client acquisition costs.',
    solution: 'Implemented localized Google Ads campaigns with precise keyword targeting and compelling ad copy.',
    results: [
      { metric: 'Leads/Month', value: '85+' },
      { metric: 'Cost Per Lead', value: '-$45' },
      { metric: 'Case Conversions', value: '22%' },
    ],
    featured: false,
  },
]

export const categories = ['All', 'Web Design', 'SEO', 'Google Ads', 'Social Media']