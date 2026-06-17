import { organizationSchema, localBusinessSchema, serviceSchema } from '@/lib/seo'

interface JsonLdProps {
  type?: 'organization' | 'localBusiness' | 'services'
}

export function JsonLd({ type = 'organization' }: JsonLdProps) {
  const schemas = {
    organization: organizationSchema,
    localBusiness: localBusinessSchema,
    services: serviceSchema,
  }

  const schema = schemas[type]

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema, null, 2),
      }}
    />
  )
}