'use client'

import { motion } from 'framer-motion'
import { Container } from '@/components/ui/Container'

interface StatProps {
  value: string
  label: string
  index: number
}

function Stat({ value, label, index }: StatProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="text-center"
    >
      <div className="text-4xl md:text-5xl font-bold text-accent mb-2">
        {value}
      </div>
      <div className="text-slate-600">{label}</div>
    </motion.div>
  )
}

interface StatsProps {
  stats: StatProps[]
}

export function Stats({ stats }: StatsProps) {
  return (
    <section className="py-16 bg-accent">
      <Container>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <Stat
              key={stat.label}
              value={stat.value}
              label={stat.label}
              index={index}
            />
          ))}
        </div>
      </Container>
    </section>
  )
}