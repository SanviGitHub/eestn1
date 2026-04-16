'use client'

import { useInView } from '@/hooks/use-in-view'

const specialties = [
  {
    number: '01',
    title: 'Electrónica',
    description: 'Formación integral en circuitos electrónicos, sistemas de control, automatización industrial y mantenimiento de equipos. Nuestros egresados trabajan en industrias, empresas de servicios técnicos y telecomunicaciones.',
  },
  {
    number: '02',
    title: 'Informática',
    description: 'Desarrollo de software, programación, administración de redes, ciberseguridad y soporte técnico. Preparamos profesionales para el mercado IT con alta demanda laboral y posibilidades de continuar estudios universitarios.',
  },
]

export function SpecialtiesSection() {
  const { ref: headerRef, inView: headerInView } = useInView()
  const { ref: cardsRef, inView: cardsInView } = useInView({ threshold: 0.1 })

  return (
    <section id="especialidades" className="bg-background py-24 px-[5vw]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div ref={headerRef} className={`text-center mb-14 ${headerInView ? 'animate-fade-rise' : 'opacity-0'}`}>
          <span className="text-[11px] uppercase tracking-[0.16em] text-gold-light">
            Especialidades
          </span>
          <div className="w-12 h-0.5 bg-gradient-to-r from-gold to-gold-light mx-auto my-5" />
          <h2 className="font-serif text-[clamp(2rem,4vw,3.2rem)] text-white text-balance">
            Elegí tu camino.
          </h2>
          <p className="text-muted-foreground font-light max-w-[560px] mx-auto mt-4 leading-relaxed">
            Siete años de formación técnica con título oficial habilitante. Nuestras especialidades abren las puertas al trabajo y a la universidad.
          </p>
        </div>

        {/* Specialties Grid */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 gap-5"
        >
          {specialties.map((specialty, index) => (
            <div
              key={specialty.number}
              className={`flex gap-5 p-7 rounded-[14px] border border-white/[0.06] bg-surface/50 hover:border-gold/25 hover:bg-blue-950/20 transition-all duration-300 ${
                cardsInView ? 'animate-fade-rise' : 'opacity-0'
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <span className="font-serif text-[1.8rem] text-gold/30 flex-shrink-0">
                {specialty.number}
              </span>
              <div>
                <h3 className="font-medium text-[1rem] text-white mb-1.5">
                  {specialty.title}
                </h3>
                <p className="font-light text-[13px] text-muted-foreground leading-relaxed">
                  {specialty.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
