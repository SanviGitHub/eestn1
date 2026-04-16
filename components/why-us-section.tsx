'use client'

import { useInView } from '@/hooks/use-in-view'
import { Hammer, GraduationCap, Handshake, Trophy, Heart, Users } from 'lucide-react'

const features = [
  {
    icon: Hammer,
    title: 'Aprendizaje Práctico',
    description: 'Talleres de herrería, electrónica y mecánica donde los estudiantes desarrollan habilidades técnicas reales. Aprender haciendo es nuestra filosofía.',
  },
  {
    icon: GraduationCap,
    title: 'Docentes Comprometidos',
    description: 'Profesores con vocación y pasión por la enseñanza técnica, que dedican tiempo extra para acompañar el crecimiento de cada alumno.',
  },
  {
    icon: Heart,
    title: 'Pasión y Dedicación',
    description: 'Un ambiente educativo donde directivos y docentes trabajan con entrega, transmitiendo valores de esfuerzo y responsabilidad.',
  },
  {
    icon: Users,
    title: 'Formación de Líderes',
    description: 'Desarrollamos habilidades de liderazgo y trabajo en equipo, preparando estudiantes que puedan guiar y colaborar en cualquier entorno.',
  },
  {
    icon: Handshake,
    title: 'Vinculación Laboral',
    description: 'Pasantías y convenios con empresas de la zona para que nuestros egresados ingresen al mundo del trabajo con experiencia real.',
  },
  {
    icon: Trophy,
    title: 'Competencias Técnicas',
    description: 'Participación activa en olimpíadas provinciales y nacionales, donde nuestros alumnos demuestran sus capacidades y compromiso.',
  },
]

export function WhyUsSection() {
  const { ref: headerRef, inView: headerInView } = useInView()
  const { ref: cardsRef, inView: cardsInView } = useInView({ threshold: 0.1 })

  return (
    <section id="propuesta" className="bg-surface py-24 px-[5vw]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div ref={headerRef} className={`text-center mb-14 ${headerInView ? 'animate-fade-rise' : 'opacity-0'}`}>
          <span className="text-[11px] uppercase tracking-[0.16em] text-gold-light">
            Por qué elegirnos
          </span>
          <div className="w-12 h-0.5 bg-gradient-to-r from-gold to-gold-light mx-auto my-5" />
          <h2 className="font-serif text-[clamp(2rem,4vw,3.2rem)] text-white text-balance">
            Una formación que va más allá del aula.
          </h2>
          <p className="text-muted-foreground font-light max-w-[560px] mx-auto mt-4 leading-relaxed">
            Nuestra propuesta educativa combina teoría y práctica para formar técnicos preparados para el mundo real.
          </p>
        </div>

        {/* Cards Grid */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className={`rounded-2xl px-7 py-9 bg-blue-950/10 border border-white/[0.07] hover:-translate-y-1.5 hover:border-gold/30 transition-all duration-300 ${
                cardsInView ? 'animate-fade-rise' : 'opacity-0'
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-[52px] h-[52px] rounded-[14px] bg-gradient-to-br from-gold/15 to-gold/25 flex items-center justify-center mb-5">
                <feature.icon className="w-6 h-6 text-gold-light" />
              </div>
              <h3 className="font-serif text-[1.35rem] text-white mb-3">{feature.title}</h3>
              <p className="font-light text-[13.5px] text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
