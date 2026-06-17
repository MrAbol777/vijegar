import { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface SectionProps {
  children: ReactNode
  className?: string
  id?: string
  dark?: boolean
}

export function Section({ children, className, id, dark = false }: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        'py-20 md:py-24 lg:py-32',
        dark ? 'bg-primary text-white' : 'bg-white',
        !dark && 'bg-background-alt',
        className
      )}
    >
      {children}
    </section>
  )
}