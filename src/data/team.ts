export interface TeamMember {
  id: string
  name: string
  role: string
  bio: string
  image: string
  linkedin?: string
}

export const team: TeamMember[] = [
  {
    id: '1',
    name: 'Alex Thompson',
    role: 'Founder & CEO',
    bio: 'Digital marketing veteran with 15+ years of experience helping brands scale online.',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80',
    linkedin: '#',
  },
  {
    id: '2',
    name: 'Maya Patel',
    role: 'Head of Design',
    bio: 'Award-winning designer specializing in creating beautiful, conversion-focused websites.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80',
    linkedin: '#',
  },
  {
    id: '3',
    name: 'Jordan Lee',
    role: 'SEO Director',
    bio: 'Data-driven SEO strategist with proven results in competitive industries.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
    linkedin: '#',
  },
  {
    id: '4',
    name: 'Rachel Kim',
    role: 'PPC Manager',
    bio: 'Google Ads certified expert specializing in high-ROI campaign optimization.',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80',
    linkedin: '#',
  },
]

export const stats = [
  { label: 'Years Experience', value: '12+' },
  { label: 'Happy Clients', value: '200+' },
  { label: 'Revenue Generated', value: '$50M+' },
  { label: 'Average ROI', value: '300%' },
]