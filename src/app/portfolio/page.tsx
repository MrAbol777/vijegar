import type { Metadata } from 'next'
import { Container } from '@/components/ui/Container'
import { Badge } from '@/components/ui/Badge'
import { PortfolioFilter } from '@/components/sections/PortfolioFilter'
import { siteConfig } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Portfolio',
  description:
    'Explore our portfolio of successful digital marketing campaigns. See how we\'ve helped businesses achieve remarkable growth through strategic web design, SEO, and advertising.',
}

export default function PortfolioPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-slate-50 to-blue-50 py-20 md:py-28">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <Badge className="mb-4">Our Portfolio</Badge>
            <h1 className="text-4xl md:text-5xl font-bold text-primary mb-6">
              Real Results for Real Businesses
            </h1>
            <p className="text-lg text-slate-600">
              Browse our collection of case studies showcasing the measurable
              impact we&apos;ve created for clients across various industries.
            </p>
          </div>
        </Container>
      </section>

      {/* Portfolio Grid with Filters */}
      <section className="py-16 md:py-24 bg-background-alt">
        <Container>
          <PortfolioFilter />
        </Container>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-accent to-blue-600">
        <Container className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Be Our Next Success Story?
          </h2>
          <p className="text-white/80 text-lg max-w-2xl mx-auto mb-10">
            Let&apos;s discuss how we can create similar results for your business.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 bg-white text-accent hover:bg-slate-100 shadow-md px-8 py-4 text-lg"
          >
            Start Your Project
          </a>
        </Container>
      </section>
    </>
  )
}