'use client'

import { motion } from 'framer-motion'
import type { CaseStudy } from '@/data/case-studies'

interface PortfolioCardProps {
  caseStudy: CaseStudy
  index: number
}

export function PortfolioCard({ caseStudy, index }: PortfolioCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100"
    >
      {/* Image */}
      <div className="relative h-56 overflow-hidden">
        <img
          src={caseStudy.image}
          alt={caseStudy.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="absolute top-4 left-4">
          <span className="inline-flex items-center rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-primary">
            {caseStudy.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <p className="text-sm text-accent font-medium mb-2">{caseStudy.client}</p>
        <h3 className="text-lg font-bold text-primary mb-3 group-hover:text-accent transition-colors">
          {caseStudy.title}
        </h3>

        {/* Results */}
        <div className="flex flex-wrap gap-3 mt-4">
          {caseStudy.results.slice(0, 2).map((result, i) => (
            <div
              key={i}
              className="bg-slate-50 rounded-lg px-3 py-2 text-center"
            >
              <div className="text-lg font-bold text-accent">{result.value}</div>
              <div className="text-xs text-slate-500">{result.metric}</div>
            </div>
          ))}
        </div>
      </div>
    </motion.article>
  )
}