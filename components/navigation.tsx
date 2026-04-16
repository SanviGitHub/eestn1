'use client'

import Image from 'next/image'
import Link from 'next/link'

const navLinks = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#historia', label: 'Historia' },
  { href: '#propuesta', label: 'Propuesta' },
  { href: '#especialidades', label: 'Especialidades' },
  { href: '#directivos', label: 'Directivos' },
  { href: '#contacto', label: 'Contacto' },
]

export function Navigation() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50">
      <div className="flex items-center justify-between px-[5vw] py-[18px] max-w-7xl mx-auto">
        {/* Logo */}
        <Link href="#inicio" className="flex items-center gap-3">
          <div className="relative w-12 h-12 animate-float">
            <Image
              src="https://i.ibb.co/kVfKw7KS/image.png"
              alt="Escudo E.T. N°1 Grand Bourg"
              fill
              className="rounded-full border-2 border-gold/50 object-cover"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-serif text-lg text-white">E.T. N°1 Grand Bourg</span>
            <span className="text-[10px] uppercase tracking-widest text-gold-light">
              Gral. José de San Martín
            </span>
          </div>
        </Link>

        {/* Center Nav Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground hover:text-white transition-colors duration-300"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* CTA Button */}
        <Link
          href="#contacto"
          className="btn-gold rounded-full px-5 py-2.5 text-xs uppercase tracking-wider font-medium hover:scale-[1.04] transition-transform"
        >
          Inscripciones
        </Link>
      </div>
    </nav>
  )
}
