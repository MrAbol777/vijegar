import type { Metadata } from 'next'
import Link from 'next/link'
import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Hero } from '@/components/sections/Hero'
import { ServiceCard } from '@/components/sections/ServiceCard'
import { PortfolioCard } from '@/components/sections/PortfolioCard'
import { TestimonialCard } from '@/components/sections/TestimonialCard'
import { Stats } from '@/components/sections/Stats'
import { services } from '@/data/services'
import { caseStudies } from '@/data/case-studies'
import { testimonials } from '@/data/testimonials'
import { stats } from '@/data/team'
import { siteConfig } from '@/lib/constants'
import { ArrowRight, TrendingUp, Zap, Award } from 'lucide-react'

export const metadata: Metadata = {
  title: `${siteConfig.name} | Digital Marketing Agency`,
  description:
    'Transform your online presence with expert digital marketing. We specialize in web design, SEO, Google Ads, and social media marketing that delivers results.',
}

export default function HomePage() {
  const featuredCases = caseStudies.filter((c) => c.featured)

  return (
    <>
      {/* Hero Section */}
      <Hero />

      {/* Services Preview */}
      <Section id="services">
        <Container>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge className="mb-4">Our Services</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Digital Solutions That Drive Growth
            </h2>
            <p className="text-slate-600 text-lg">
              From stunning websites to data-driven campaigns, we provide
              end-to-end digital marketing services.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/services">
              <Button variant="outline">
                View All Services
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </Container>
      </Section>

      {/* Why Choose Us */}
      <Section id="why-us" dark>
        <Container>
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <Badge className="mb-4 bg-white/10 text-white">Why Choose Us</Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                We Don&apos;t Just Market — We Transform
              </h2>
              <p className="text-slate-300 text-lg mb-8">
                We combine creativity with data to build digital strategies that
                actually move the needle. No fluff, just results.
              </p>

              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="h-12 w-12 rounded-xl bg-accent/20 flex items-center justify-center flex-shrink-0">
                    <TrendingUp className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white mb-1">
                      Data-Driven Strategy
                    </h3>
                    <p className="text-slate-400 text-sm">
                      Every decision backed by analytics and real user insights.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="h-12 w-12 rounded-xl bg-accent/20 flex items-center justify-center flex-shrink-0">
                    <Zap className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white mb-1">
                      Fast Results
                    </h3>
                    <p className="text-slate-400 text-sm">
                      See measurable improvements within weeks, not months.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="h-12 w-12 rounded-xl bg-accent/20 flex items-center justify-center flex-shrink-0">
                    <Award className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white mb-1">
                      Proven Track Record
                    </h3>
                    <p className="text-slate-400 text-sm">
                      200+ clients and $50M+ in generated revenue.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-accent/20 rounded-3xl blur-3xl" />
              <img
                src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&q=80"
                alt="Team collaboration"
                className="relative rounded-2xl shadow-2xl w-full h-auto"
              />
            </div>
          </div>
        </Container>
      </Section>

      {/* Featured Portfolio */}
      <Section id="portfolio">
        <Container>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge className="mb-4">Our Work</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Results That Speak for Themselves
            </h2>
            <p className="text-slate-600 text-lg">
              See how we&apos;ve helped businesses like yours achieve their goals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredCases.map((caseStudy, index) => (
              <PortfolioCard
                key={caseStudy.id}
                caseStudy={caseStudy}
                index={index}
              />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/portfolio">
              <Button variant="outline">
                View All Case Studies
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </Container>
      </Section>

      {/* Stats */}
      <Stats stats={stats} />

      {/* Testimonials */}
      <Section id="testimonials">
        <Container>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge className="mb-4">Testimonials</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              What Our Clients Say
            </h2>
            <p className="text-slate-600 text-lg">
              Don&apos;t just take our word for it — hear from the businesses
              we&apos;ve helped grow.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard
                key={testimonial.id}
                testimonial={testimonial}
                index={index}
              />
            ))}
          </div>
        </Container>
      </Section>

      {/* CTA Section */}
      <Section className="bg-gradient-to-br from-accent to-blue-600">
        <Container className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Grow Your Business?
          </h2>
          <p className="text-white/80 text-lg max-w-2xl mx-auto mb-10">
            Let&apos;s discuss how we can help you achieve your digital marketing
            goals. No commitment, just insights.
          </p>
          <Link href="/contact">
            <Button
              size="lg"
              className="bg-white text-accent hover:bg-slate-100"
            >
              Get Your Free Consultation
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </Container>
      </Section>
    </>
  )
}