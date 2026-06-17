import type { Metadata } from 'next'
import Link from 'next/link'
import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { ServiceCard } from '@/components/sections/ServiceCard'
import { services } from '@/data/services'
import { siteConfig } from '@/lib/constants'
import { ArrowRight, CheckCircle } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Explore our digital marketing services: Web Design, SEO, Google Ads, and Social Media Marketing. Data-driven strategies that deliver real results.',
}

const process = [
  { step: 1, title: 'Discovery', desc: 'We analyze your business, competitors, and target audience.' },
  { step: 2, title: 'Strategy', desc: 'We create a customized plan tailored to your goals.' },
  { step: 3, title: 'Execution', desc: 'We implement the strategy with precision and expertise.' },
  { step: 4, title: 'Optimization', desc: 'We continuously monitor and improve for maximum results.' },
]

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-slate-50 to-blue-50 py-20 md:py-28">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <Badge className="mb-4">Our Services</Badge>
            <h1 className="text-4xl md:text-5xl font-bold text-primary mb-6">
              Digital Marketing Services That Drive Results
            </h1>
            <p className="text-lg text-slate-600">
              Comprehensive digital solutions designed to help your business grow
              online. From stunning websites to data-driven campaigns.
            </p>
          </div>
        </Container>
      </section>

      {/* Services Grid */}
      <Section id="web-design">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))}
          </div>
        </Container>
      </Section>

      {/* Detailed Services */}
      {services.map((service, serviceIndex) => (
        <Section
          key={service.id}
          id={service.id}
          dark={serviceIndex % 2 === 1}
        >
          <Container>
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className={serviceIndex % 2 === 1 ? 'lg:order-2' : ''}>
                <Badge className="mb-4">{service.title}</Badge>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  {serviceIndex % 2 === 0 ? (
                    <span className="text-white">{service.title}</span>
                  ) : (
                    <span className="text-primary">{service.title}</span>
                  )}
                </h2>
                <p className="text-lg mb-8">
                  {service.description}
                </p>
                <ul className="space-y-4">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-accent flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <Link href="/contact">
                    <Button>
                      Get Started with {service.title}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </div>
              <div className={serviceIndex % 2 === 1 ? 'lg:order-1' : ''}>
                <div className="bg-slate-200 border-2 border-dashed rounded-2xl h-80" />
              </div>
            </div>
          </Container>
        </Section>
      ))}

      {/* Process */}
      <Section id="process">
        <Container>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge className="mb-4">Our Process</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              How We Work
            </h2>
            <p className="text-slate-600 text-lg">
              A proven methodology that delivers consistent results for every client.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((item, index) => (
              <div key={item.step} className="relative">
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
                  <div className="h-12 w-12 rounded-full bg-accent text-white flex items-center justify-center text-xl font-bold mb-4">
                    {item.step}
                  </div>
                  <h3 className="text-lg font-bold text-primary mb-2">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 text-sm">{item.desc}</p>
                </div>
                {index < process.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <ArrowRight className="h-8 w-8 text-slate-200" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* CTA */}
      <Section className="bg-gradient-to-br from-accent to-blue-600">
        <Container className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-white/80 text-lg max-w-2xl mx-auto mb-10">
            Let&apos;s discuss which services are right for your business goals.
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-white text-accent hover:bg-slate-100">
              Schedule a Consultation
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </Container>
      </Section>
    </>
  )
}