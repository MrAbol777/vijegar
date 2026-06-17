import type { Metadata } from 'next'
import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { Badge } from '@/components/ui/Badge'
import { ContactForm } from '@/components/forms/ContactForm'
import { siteConfig } from '@/lib/constants'
import { Mail, Phone, MapPin, Clock } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Get in touch with NemoneSherkati. Schedule a free consultation to discuss your digital marketing needs. We typically respond within 24 hours.',
}

const contactInfo = [
  {
    icon: Mail,
    title: 'Email',
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
  },
  {
    icon: Phone,
    title: 'Phone',
    value: siteConfig.phone,
    href: `tel:${siteConfig.phone.replace(/[^+\d]/g, '')}`,
  },
  {
    icon: MapPin,
    title: 'Address',
    value: siteConfig.address,
    href: '#',
  },
  {
    icon: Clock,
    title: 'Business Hours',
    value: 'Mon-Fri: 9AM-6PM PST',
    href: '#',
  },
]

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-slate-50 to-blue-50 py-20 md:py-28">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <Badge className="mb-4">Contact Us</Badge>
            <h1 className="text-4xl md:text-5xl font-bold text-primary mb-6">
              Let&apos;s Start a Conversation
            </h1>
            <p className="text-lg text-slate-600">
              Have a project in mind? We&apos;d love to hear about it. Drop us a
              message and we&apos;ll get back to you within 24 hours.
            </p>
          </div>
        </Container>
      </section>

      {/* Contact Section */}
      <Section id="contact-form">
        <Container>
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <div>
              <h2 className="text-3xl font-bold text-primary mb-6">
                Get in Touch
              </h2>
              <p className="text-slate-600 mb-10">
                Whether you have a question about our services, pricing, or just
                want to say hello — we&apos;re here for you. Fill out the form or
                reach us directly.
              </p>

              <div className="space-y-6">
                {contactInfo.map((item) => (
                  <a
                    key={item.title}
                    href={item.href}
                    className="flex items-start gap-4 group"
                  >
                    <div className="h-12 w-12 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0 group-hover:bg-accent transition-colors">
                      <item.icon className="h-6 w-6 text-accent group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-primary mb-1">
                        {item.title}
                      </h3>
                      <p className="text-slate-600">{item.value}</p>
                    </div>
                  </a>
                ))}
              </div>

              {/* Map Placeholder */}
              <div className="mt-10 bg-slate-200 border-2 border-dashed rounded-2xl h-64" />
            </div>

            {/* Contact Form */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100">
              <h3 className="text-xl font-bold text-primary mb-6">
                Send Us a Message
              </h3>
              <ContactForm />
            </div>
          </div>
        </Container>
      </Section>
    </>
  )
}