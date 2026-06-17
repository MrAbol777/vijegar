'use client'

import { motion } from 'framer-motion'
import { Quote } from 'lucide-react'
import type { Testimonial } from '@/data/testimonials'

interface TestimonialCardProps {
  testimonial: Testimonial
  index: number
}

export function TestimonialCard({ testimonial, index }: TestimonialCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 relative"
    >
      {/* Quote Icon */}
      <div className="absolute top-6 right-6 text-accent/10">
        <Quote className="h-12 w-12" />
      </div>

      {/* Content */}
      <p className="text-slate-600 text-lg leading-relaxed mb-6 relative z-10">
        &ldquo;{testimonial.content}&rdquo;
      </p>

      {/* Author */}
      <div className="flex items-center">
        <div className="h-12 w-12 rounded-full overflow-hidden bg-slate-200">
          <img
            src={testimonial.avatar}
            alt={testimonial.name}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
        <div className="ml-4">
          <div className="font-semibold text-primary">{testimonial.name}</div>
          <div className="text-sm text-slate-500">
            {testimonial.role}, {testimonial.company}
          </div>
        </div>
      </div>
    </motion.div>
  )
}