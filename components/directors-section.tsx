'use client'

import { useInView } from '@/hooks/use-in-view'
import { User, Heart, Target, Users, Sparkles } from 'lucide-react'

const directors = [
  {
    name: 'PAZ, ALBERTO',
    role: 'Director',
    commitment: 'Liderando con visión y dedicación para formar los técnicos del mañana.',
  },
  {
    name: 'LUZURRIAGA, ÁNGEL',
    role: 'Vicedirector',
    commitment: 'Acompañando cada proceso educativo con pasión y compromiso.',
  },
]

const values = [
  {
    icon: Heart,
    title: 'Pasión por Enseñar',
    description: 'Cada clase refleja el amor por la educación técnica y el desarrollo de nuestros estudiantes.',
  },
  {
    icon: Target,
    title: 'Compromiso Diario',
    description: 'Directivos y docentes trabajan codo a codo para garantizar una formación de excelencia.',
  },
  {
    icon: Users,
    title: 'Trabajo en Equipo',
    description: 'La interacción constante entre todos los actores educativos fortalece nuestra comunidad.',
  },
  {
    icon: Sparkles,
    title: 'Dedicación Permanente',
    description: 'El esfuerzo conjunto se traduce en egresados preparados y comprometidos con su profesión.',
  },
]

export function DirectorsSection() {
  const { ref: headerRef, inView: headerInView } = useInView()
  const { ref: cardsRef, inView: cardsInView } = useInView({ threshold: 0.1 })
  const { ref: valuesRef, inView: valuesInView } = useInView({ threshold: 0.1 })

  return (
    <section id="directivos" className="bg-background py-24 px-[5vw] overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div ref={headerRef} className={`text-center mb-14 ${headerInView ? 'animate-fade-rise' : 'opacity-0'}`}>
          <span className="text-[11px] uppercase tracking-[0.16em] text-gold-light">
            Liderazgo y Compromiso
          </span>
          <div className="w-12 h-0.5 bg-gradient-to-r from-gold to-gold-light mx-auto my-5" />
          <h2 className="font-serif text-[clamp(2rem,4vw,3.2rem)] text-white text-balance">
            Un equipo que guía con el ejemplo.
          </h2>
          <p className="text-muted-foreground font-light max-w-[600px] mx-auto mt-4 leading-relaxed">
            Nuestros directivos lideran con dedicación y pasión, trabajando junto a docentes comprometidos para formar estudiantes capacitados y responsables.
          </p>
        </div>

        {/* Directors Grid */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto mb-20"
        >
          {directors.map((director, index) => (
            <div
              key={director.name}
              className={`group relative flex flex-col items-center p-10 rounded-2xl border border-gold/20 bg-gradient-to-b from-gold/5 to-transparent hover:border-gold/40 transition-all duration-500 ${
                cardsInView ? 'animate-fade-rise' : 'opacity-0'
              }`}
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {/* Animated glow effect */}
              <div className="absolute inset-0 rounded-2xl bg-gold/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl" />
              
              {/* Pulse ring animation */}
              <div className="relative mb-6">
                <div className="absolute inset-0 w-24 h-24 rounded-full bg-gold/20 animate-ping-slow opacity-30" />
                <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-gold/25 to-gold/40 flex items-center justify-center border-2 border-gold/30 group-hover:border-gold/50 transition-colors">
                  <User className="w-12 h-12 text-gold-light group-hover:scale-110 transition-transform duration-300" />
                </div>
              </div>
              
              <h3 className="font-serif text-xl text-white text-center group-hover:text-gold-light transition-colors">
                {director.name}
              </h3>
              <span className="text-[12px] uppercase tracking-[0.14em] text-gold mt-2 mb-4 px-4 py-1 rounded-full bg-gold/10 border border-gold/20">
                {director.role}
              </span>
              <p className="text-[13px] text-muted-foreground text-center leading-relaxed italic">
                &ldquo;{director.commitment}&rdquo;
              </p>
            </div>
          ))}
        </div>

        {/* Values Section - Leadership & Commitment */}
        <div ref={valuesRef} className="relative">
          {/* Decorative line */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 w-px h-16 bg-gradient-to-b from-transparent via-gold/30 to-gold/10" />
          
          <h3 className={`text-center font-serif text-2xl text-white mb-10 pt-20 ${valuesInView ? 'animate-fade-rise' : 'opacity-0'}`}>
            Valores que nos definen
          </h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((value, index) => (
              <div
                key={value.title}
                className={`group relative p-6 rounded-xl border border-white/[0.07] bg-surface/30 hover:bg-surface/50 hover:border-gold/25 transition-all duration-300 ${
                  valuesInView ? 'animate-fade-rise' : 'opacity-0'
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Floating particles effect on hover */}
                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-1.5 h-1.5 rounded-full bg-gold/50 animate-float" />
                </div>
                <div className="absolute bottom-4 right-6 opacity-0 group-hover:opacity-100 transition-opacity delay-100">
                  <div className="w-1 h-1 rounded-full bg-gold/40 animate-float-delayed" />
                </div>
                
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gold/15 to-gold/25 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                  <value.icon className="w-6 h-6 text-gold-light" />
                </div>
                <h4 className="font-medium text-white mb-2 group-hover:text-gold-light transition-colors">
                  {value.title}
                </h4>
                <p className="font-light text-[12.5px] text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
