import type { Metadata } from 'next'
import Link from 'next/link'
import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { TeamCard } from '@/components/sections/TeamCard'
import { Stats } from '@/components/sections/Stats'
import { team, stats } from '@/data/team'
import { siteConfig } from '@/lib/constants'
import { ArrowRight, Heart, Lightbulb, Users } from 'lucide-react'

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about NemoneSherkati - a digital marketing agency passionate about helping businesses grow. Meet our team of experts driving results for 200+ clients.',
}

const values = [
  {
    icon: Lightbulb,
    title: 'Innovation',
    desc: 'We stay ahead of trends and leverage cutting-edge strategies.',
  },
  {
    icon: Users,
    title: 'Partnership',
    desc: 'Your success is our success. We treat every client like a partner.',
  },
  {
    icon: Heart,
    title: 'Integrity',
    desc: 'Honest reporting, transparent pricing, no hidden agendas.',
  },
]

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-slate-50 to-blue-50 py-20 md:py-28">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <Badge className="mb-4">About Us</Badge>
            <h1 className="text-4xl md:text-5xl font-bold text-primary mb-6">
              We&apos;re on a Mission to Transform Digital Marketing
            </h1>
            <p className="text-lg text-slate-600">
              Founded with a passion for helping businesses grow, we&apos;ve grown
              from a small team to a full-service digital marketing agency serving
              200+ clients worldwide.
            </p>
          </div>
        </Container>
      </section>

      {/* Mission Statement */}
      <Section id="mission">
        <Container>
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <Badge className="mb-4">Our Mission</Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">
                Making Digital Marketing Accessible & Effective
              </h2>
              <p className="text-slate-600 text-lg mb-6">
                We believe every business deserves access to world-class digital
                marketing. That&apos;s why we&apos;ve built a team of experts who
                combine creativity with data to deliver strategies that actually
                work.
              </p>
              <p className="text-slate-600 text-lg mb-8">
                No fluff, no empty promises — just measurable results and genuine
                partnerships that help you grow.
              </p>
              <Link href="/contact">
                <Button>
                  Work With Us
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
            <div className="bg-slate-200 border-2 border-dashed rounded-2xl h-96" />
          </div>
        </Container>
      </Section>

      {/* Stats */}
      <Stats stats={stats} />

      {/* Values */}
      <Section id="values">
        <Container>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge className="mb-4">Our Values</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              What Drives Us
            </h2>
            <p className="text-slate-600 text-lg">
              Our core values shape every decision we make and every campaign we run.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div
                key={value.title}
                className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 text-center"
              >
                <div className="h-16 w-16 rounded-xl bg-accent/10 flex items-center justify-center mx-auto mb-6">
                  <value.icon className="h-8 w-8 text-accent" />
                </div>
                <h3 className="text-xl font-bold text-primary mb-3">
                  {value.title}
                </h3>
                <p className="text-slate-600">{value.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Team */}
      <Section id="team" dark>
        <Container>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge className="mb-4 bg-white/10 text-white">Our Team</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Meet the Experts
            </h2>
            <p className="text-slate-300 text-lg">
              A passionate team of digital marketing specialists dedicated to your success.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <TeamCard key={member.id} member={member} index={index} />
            ))}
          </div>
        </Container>
      </Section>

      {/* CTA */}
      <Section className="bg-gradient-to-br from-accent to-blue-600">
        <Container className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Want to Join Our Team?
          </h2>
          <p className="text-white/80 text-lg max-w-2xl mx-auto mb-10">
            We&apos;re always looking for talented individuals who share our passion
            for digital marketing excellence.
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-white text-accent hover:bg-slate-100">
              Get in Touch
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </Container>
      </Section>
    </>
  )
}