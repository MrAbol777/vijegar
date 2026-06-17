'use client'

import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { PortfolioCard } from '@/components/sections/PortfolioCard'
import { caseStudies, categories } from '@/data/case-studies'
import { cn } from '@/lib/utils'

export function PortfolioFilter() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filteredCases = useMemo(() => {
    if (activeCategory === 'All') return caseStudies
    return caseStudies.filter((c) => c.category === activeCategory)
  }, [activeCategory])

  return (
    <div>
      {/* Filter Buttons */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={cn(
              'px-5 py-2 rounded-full text-sm font-medium transition-all duration-200',
              activeCategory === category
                ? 'bg-accent text-white shadow-md'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            )}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        <AnimatePresence mode="popLayout">
          {filteredCases.map((caseStudy, index) => (
            <motion.div
              key={caseStudy.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
            >
              <PortfolioCard caseStudy={caseStudy} index={index} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Empty State */}
      {filteredCases.length === 0 && (
        <div className="text-center py-20">
          <p className="text-slate-500">No case studies found in this category.</p>
        </div>
      )}
    </div>
  )
}