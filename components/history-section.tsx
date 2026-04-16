'use client'

import { useInView } from '@/hooks/use-in-view'
import { Calendar, Building, Users, Award } from 'lucide-react'

const milestones = [
  {
    icon: Calendar,
    year: '1998',
    title: 'Fundación',
    description: 'Nace la Escuela Técnica N°1 de Grand Bourg con la misión de formar técnicos para la industria regional.',
  },
  {
    icon: Building,
    year: '2000s',
    title: 'Expansión',
    description: 'Construcción de nuevos talleres y laboratorios especializados en electrónica e informática.',
  },
  {
    icon: Users,
    year: '2010s',
    title: 'Crecimiento',
    description: 'La matrícula supera los 800 alumnos consolidándose como referente educativo de la zona norte.',
  },
  {
    icon: Award,
    year: 'Hoy',
    title: 'Excelencia',
    description: 'Más de 25 años formando profesionales con título habilitante y alta inserción laboral.',
  },
]

export function HistorySection() {
  const { ref: headerRef, inView: headerInView } = useInView()
  const { ref: timelineRef, inView: timelineInView } = useInView({ threshold: 0.1 })

  return (
    <section id="historia" className="bg-surface py-24 px-[5vw]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div ref={headerRef} className={`text-center mb-14 ${headerInView ? 'animate-fade-rise' : 'opacity-0'}`}>
          <span className="text-[11px] uppercase tracking-[0.16em] text-gold-light">
            Nuestra Historia
          </span>
          <div className="w-12 h-0.5 bg-gradient-to-r from-gold to-gold-light mx-auto my-5" />
          <h2 className="font-serif text-[clamp(2rem,4vw,3.2rem)] text-white text-balance">
            Más de 25 años de trayectoria.
          </h2>
          <p className="text-muted-foreground font-light max-w-[560px] mx-auto mt-4 leading-relaxed">
            Desde 1998, formamos técnicos con excelencia académica y compromiso social para el desarrollo de nuestra comunidad.
          </p>
        </div>

        {/* Timeline */}
        <div
          ref={timelineRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {milestones.map((milestone, index) => (
            <div
              key={milestone.year}
              className={`relative p-7 rounded-2xl border border-white/[0.07] bg-background/40 hover:border-gold/30 transition-all duration-300 ${
                timelineInView ? 'animate-fade-rise' : 'opacity-0'
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gold/15 to-gold/25 flex items-center justify-center mb-4">
                <milestone.icon className="w-6 h-6 text-gold-light" />
              </div>
              <span className="font-serif text-2xl text-gold-light">{milestone.year}</span>
              <h3 className="font-medium text-white mt-2 mb-2">{milestone.title}</h3>
              <p className="font-light text-[13px] text-muted-foreground leading-relaxed">
                {milestone.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
