'use client'

import { useInView } from '@/hooks/use-in-view'

const stats = [
  { number: '1998', label: 'desde' },
  { number: '800+', label: 'alumnos' },
  { number: '2', label: 'especialidades' },
  { number: '100%', label: 'educación pública' },
]

export function StatsBar() {
  const { ref, inView } = useInView({ threshold: 0.2 })

  return (
    <div className="relative z-30 -mt-16 px-[5vw] max-w-7xl mx-auto">
      <div
        ref={ref}
        className={`liquid-glass rounded-2xl border border-white/10 overflow-hidden ${inView ? 'animate-fade-rise' : 'opacity-0'}`}
      >
        <div className="grid grid-cols-2 md:grid-cols-4">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`py-7 px-6 text-center bg-surface/70 ${
                index < stats.length - 1 ? 'border-r border-white/10' : ''
              } ${index < 2 ? 'border-b md:border-b-0 border-white/10' : ''}`}
            >
              <div className="font-serif text-4xl text-gold-light">{stat.number}</div>
              <div className="text-[11px] uppercase tracking-[0.1em] text-muted-foreground mt-2">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
