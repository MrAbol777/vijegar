'use client'

import { motion } from 'framer-motion'
import { Linkedin } from 'lucide-react'
import type { TeamMember } from '@/data/team'

interface TeamCardProps {
  member: TeamMember
  index: number
}

export function TeamCard({ member, index }: TeamCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300"
    >
      {/* Image */}
      <div className="relative h-72 overflow-hidden">
        <img
          src={member.image}
          alt={member.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        {/* LinkedIn Overlay */}
        {member.linkedin && (
          <div className="absolute inset-0 bg-primary/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <a
              href={member.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="h-12 w-12 rounded-full bg-white flex items-center justify-center hover:scale-110 transition-transform"
              aria-label={`${member.name} on LinkedIn`}
            >
              <Linkedin className="h-6 w-6 text-primary" />
            </a>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6 text-center">
        <h3 className="text-lg font-bold text-primary">{member.name}</h3>
        <p className="text-accent font-medium text-sm mt-1">{member.role}</p>
        <p className="text-slate-500 text-sm mt-3">{member.bio}</p>
      </div>
    </motion.div>
  )
}