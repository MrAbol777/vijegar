'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Monitor, Search, Target, Share2, ArrowRight } from 'lucide-react'
import type { Service } from '@/data/services'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/utils'

const iconMap: Record<string, React.ElementType> = {
  Monitor,
  Search,
  Target,
  Share2,
}

interface ServiceCardProps {
  service: Service
  index: number
}

export function ServiceCard({ service, index }: ServiceCardProps) {
  const Icon = iconMap[service.icon] || Monitor

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8 }}
      className="group relative bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100"
    >
      {/* Icon */}
      <div className="h-14 w-14 rounded-xl bg-accent/10 flex items-center justify-center mb-6 group-hover:bg-accent group-hover:scale-110 transition-all duration-300">
        <Icon className="h-7 w-7 text-accent group-hover:text-white transition-colors" />
      </div>

      {/* Title */}
      <h3 className="text-xl font-bold text-primary mb-3">
        {service.title}
      </h3>

      {/* Description */}
      <p className="text-slate-600 mb-6">
        {service.description}
      </p>

      {/* Features */}
      <ul className="space-y-2 mb-6">
        {service.features.map((feature, i) => (
          <li key={i} className="flex items-center text-sm text-slate-500">
            <svg
              className="h-4 w-4 text-accent mr-2 flex-shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
            {feature}
          </li>
        ))}
      </ul>

      {/* CTA */}
      <Link
        href={`/services#${service.id}`}
        className={cn(
          'inline-flex items-center text-sm font-medium text-accent',
          'hover:text-blue-700 transition-colors'
        )}
      >
        Learn More
        <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
      </Link>

      {/* Hover Accent Line */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-accent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 rounded-b-2xl" />
    </motion.div>
  )
}