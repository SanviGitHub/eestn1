'use client'

import Link from 'next/link'

export function HeroSection() {
  return (
    <section id="inicio" className="relative min-h-screen flex flex-col justify-center text-center px-[5vw] pt-24 pb-20">
      {/* Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
      >
        <source
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4"
          type="video/mp4"
        />
      </video>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/60 to-black/90 z-[1]" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center">
        {/* Badge */}
        <div className="liquid-glass rounded-full px-4 py-2 inline-flex items-center gap-2 animate-fade-rise">
          <span className="w-2 h-2 rounded-full bg-gold animate-pulse-dot" />
          <span className="text-[11px] uppercase tracking-[0.14em] text-gold-light">
            Escuela Técnica Pública · Malvinas Argentinas
          </span>
        </div>

        {/* H1 */}
        <h1 className="font-serif text-[clamp(2.8rem,7vw,5.8rem)] leading-[1.0] tracking-[-0.02em] font-normal mt-8 animate-fade-rise delay-1">
          <span className="block text-white">Formamos los</span>
          <em className="block text-gold-light not-italic">líderes técnicos</em>
          <em className="block text-muted-foreground not-italic">del mañana.</em>
        </h1>

        {/* Subtext */}
        <p className="font-sans font-light text-[clamp(0.85rem,1.6vw,1.1rem)] text-muted-foreground max-w-2xl mx-auto mt-8 leading-relaxed animate-fade-rise delay-2">
          Educación técnica de excelencia en Grand Bourg. Formamos profesionales con conocimiento, valores y vocación de servicio para transformar nuestra comunidad.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-12 animate-fade-rise delay-3">
          <Link
            href="#especialidades"
            className="btn-gold rounded-full px-9 py-[14px] text-sm uppercase tracking-wider font-medium"
          >
            Ver especialidades
          </Link>
          <Link
            href="#propuesta"
            className="liquid-glass rounded-full px-9 py-[14px] text-sm uppercase tracking-wider text-white border border-white/20 hover:bg-white/10 transition-colors"
          >
            Conocer el colegio
          </Link>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 animate-fade-rise delay-4">
          <div className="w-px h-12 bg-gradient-to-b from-white/30 to-transparent" />
          <span className="text-[10px] uppercase tracking-[0.15em] text-white/30">Scroll</span>
        </div>
      </div>
    </section>
  )
}
