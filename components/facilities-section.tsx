'use client'

import { useInView } from '@/hooks/use-in-view'
import { Cpu, Wrench, Monitor, BookOpen, Flame, Hammer } from 'lucide-react'

const facilities = [
  {
    icon: Flame,
    title: 'Taller de Herrería',
    description: 'Espacio técnico para el trabajo con metales donde los estudiantes desarrollan habilidades prácticas en forja, soldadura y construcción metálica.',
    featured: true,
  },
  {
    icon: Monitor,
    title: 'Laboratorios de Informática',
    description: 'Equipamiento para prácticas en programación, redes y soporte técnico. Los alumnos trabajan con herramientas reales del mercado laboral.',
    featured: false,
  },
  {
    icon: Cpu,
    title: 'Taller de Electrónica',
    description: 'Instrumental para prácticas en circuitos, soldadura de componentes y reparación de equipos electrónicos.',
    featured: false,
  },
  {
    icon: Hammer,
    title: 'Taller de Ajuste y Montaje',
    description: 'Espacio dedicado al trabajo manual con herramientas de precisión, donde se forma la disciplina técnica desde el primer año.',
    featured: false,
  },
  {
    icon: Wrench,
    title: 'Taller Mecánico',
    description: 'Área práctica donde los estudiantes aprenden mantenimiento, reparación y construcción de piezas mecánicas.',
    featured: false,
  },
  {
    icon: BookOpen,
    title: 'Biblioteca Técnica',
    description: 'Material bibliográfico especializado y recursos para investigación y estudio complementario.',
    featured: false,
  },
]

export function FacilitiesSection() {
  const { ref: headerRef, inView: headerInView } = useInView()
  const { ref: cardsRef, inView: cardsInView } = useInView({ threshold: 0.1 })

  return (
    <section id="instalaciones" className="bg-background py-24 px-[5vw]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div ref={headerRef} className={`text-center mb-14 ${headerInView ? 'animate-fade-rise' : 'opacity-0'}`}>
          <span className="text-[11px] uppercase tracking-[0.16em] text-gold-light">
            Instalaciones
          </span>
          <div className="w-12 h-0.5 bg-gradient-to-r from-gold to-gold-light mx-auto my-5" />
          <h2 className="font-serif text-[clamp(2rem,4vw,3.2rem)] text-white text-balance">
            Donde las manos construyen el futuro.
          </h2>
          <p className="text-muted-foreground font-light max-w-[560px] mx-auto mt-4 leading-relaxed">
            Nuestros talleres son espacios de formación profesional donde cada estudiante desarrolla habilidades técnicas reales bajo la guía de docentes comprometidos.
          </p>
        </div>

        {/* Facilities Grid */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {facilities.map((facility, index) => (
            <div
              key={facility.title}
              className={`group p-6 rounded-xl border transition-all duration-300 ${
                facility.featured 
                  ? 'md:col-span-2 lg:col-span-1 border-gold/40 bg-gradient-to-br from-gold/10 to-gold/5 hover:from-gold/15 hover:to-gold/10 hover:border-gold/60 animate-pulse-glow' 
                  : 'border-white/[0.07] bg-surface/30 hover:bg-surface/50 hover:border-gold/25'
              } ${cardsInView ? 'animate-fade-rise' : 'opacity-0'}`}
              style={{ animationDelay: `${index * 0.08}s` }}
            >
              <div className="flex items-start gap-4">
                <div className={`w-11 h-11 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors ${
                  facility.featured 
                    ? 'bg-gold/30 group-hover:bg-gold/40' 
                    : 'bg-gold/15 group-hover:bg-gold/25'
                }`}>
                  <facility.icon className={`w-5 h-5 ${facility.featured ? 'text-gold' : 'text-gold-light'}`} />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <h3 className={`font-medium ${facility.featured ? 'text-gold-light' : 'text-white'}`}>
                      {facility.title}
                    </h3>
                    {facility.featured && (
                      <span className="text-[9px] uppercase tracking-wider bg-gold/20 text-gold px-2 py-0.5 rounded-full">
                        Destacado
                      </span>
                    )}
                  </div>
                  <p className="font-light text-[13px] text-muted-foreground leading-relaxed">
                    {facility.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
