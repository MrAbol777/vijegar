import { siteConfig } from './constants'

export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: siteConfig.name,
  url: siteConfig.url,
  logo: `${siteConfig.url}/logo.png`,
  description: siteConfig.description,
  contactPoint: {
    '@type': 'ContactPoint',
    email: siteConfig.email,
    telephone: siteConfig.phone,
    contactType: 'customer service',
    availableLanguage: 'English',
  },
  address: {
    '@type': 'PostalAddress',
    streetAddress: '123 Marketing Street',
    addressLocality: 'San Francisco',
    addressRegion: 'CA',
    postalCode: '94102',
    addressCountry: 'US',
  },
  sameAs: [
    siteConfig.social.twitter,
    siteConfig.social.linkedin,
    siteConfig.social.instagram,
  ],
}

export const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': siteConfig.url,
  name: siteConfig.name,
  image: `${siteConfig.url}/og-image.png`,
  url: siteConfig.url,
  telephone: siteConfig.phone,
  email: siteConfig.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: '123 Marketing Street',
    addressLocality: 'San Francisco',
    addressRegion: 'CA',
    postalCode: '94102',
    addressCountry: 'US',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 37.7749,
    longitude: -122.4194,
  },
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '09:00',
    closes: '18:00',
  },
  priceRange: '$$',
  sameAs: [
    siteConfig.social.twitter,
    siteConfig.social.linkedin,
    siteConfig.social.instagram,
  ],
}

export const serviceSchema = [
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Web Design',
    description: 'Beautiful, responsive websites that convert visitors into customers.',
    provider: {
      '@type': 'Organization',
      name: siteConfig.name,
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'SEO Services',
    description: 'Data-driven SEO strategies that drive organic traffic and growth.',
    provider: {
      '@type': 'Organization',
      name: siteConfig.name,
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Google Ads Management',
    description: 'Strategic paid advertising campaigns that maximize ROI.',
    provider: {
      '@type': 'Organization',
      name: siteConfig.name,
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Social Media Marketing',
    description: 'Build your brand presence and engage audiences across social platforms.',
    provider: {
      '@type': 'Organization',
      name: siteConfig.name,
    },
  },
]

export function generateBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  }
}