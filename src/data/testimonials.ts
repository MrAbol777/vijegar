export interface Testimonial {
  id: string
  name: string
  role: string
  company: string
  content: string
  avatar: string
}

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Mitchell',
    role: 'CEO',
    company: 'StyleNova Fashion',
    content: 'Working with this team transformed our online business. The new website exceeded all expectations and our sales have never been better.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80',
  },
  {
    id: '2',
    name: 'Dr. James Chen',
    role: 'Owner',
    company: 'Summit Dental Care',
    content: 'The SEO results speak for themselves. We went from invisible in search results to dominating our local market.',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&q=80',
  },
  {
    id: '3',
    name: 'Emily Rodriguez',
    role: 'Marketing Director',
    company: 'CloudTask SaaS',
    content: 'Their Google Ads expertise helped us scale profitably. We went from losing money on ads to a 5x ROAS.',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&q=80',
  },
]