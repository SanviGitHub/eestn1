'use client'

import { useInView } from '@/hooks/use-in-view'
import { MapPin, Phone, Clock, Mail, Instagram, Facebook } from 'lucide-react'

const contactInfo = [
  {
    icon: MapPin,
    label: 'Dirección',
    value: 'Batalla de Chacabuco 249, Grand Bourg, Provincia de Buenos Aires',
  },
  {
    icon: Phone,
    label: 'Teléfono',
    value: '02320 48-0129',
  },
  {
    icon: Clock,
    label: 'Horarios',
    value: 'Lunes a Viernes 7:15 AM – 10:00 PM',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'infotecnica1@tec1gralsanmartin.com',
  },
]

const socialLinks = [
  {
    icon: Instagram,
    label: '@tecnica1grandbourg',
    href: 'https://www.instagram.com/tecnica1grandbourg/',
  },
  {
    icon: Facebook,
    label: 'E.T. N°1 Grand Bourg',
    href: 'https://www.facebook.com/tecnica1grandbourg/',
  },
]

export function ContactSection() {
  const { ref: headerRef, inView: headerInView } = useInView()
  const { ref: contentRef, inView: contentInView } = useInView({ threshold: 0.1 })

  return (
    <section id="contacto" className="bg-surface py-24 px-[5vw]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div ref={headerRef} className={`text-center mb-14 ${headerInView ? 'animate-fade-rise' : 'opacity-0'}`}>
          <span className="text-[11px] uppercase tracking-[0.16em] text-gold-light">
            Contacto
          </span>
          <div className="w-12 h-0.5 bg-gradient-to-r from-gold to-gold-light mx-auto my-5" />
          <h2 className="font-serif text-[clamp(2rem,4vw,3.2rem)] text-white text-balance">
            Encontranos.
          </h2>
        </div>

        {/* Content Grid */}
        <div
          ref={contentRef}
          className={`grid grid-cols-1 lg:grid-cols-2 gap-8 ${contentInView ? 'animate-fade-rise' : 'opacity-0'}`}
        >
          {/* Contact Info */}
          <div className="flex flex-col gap-4">
            {contactInfo.map((info) => (
              <div
                key={info.label}
                className="flex gap-4 p-5 rounded-[12px] border border-white/[0.07] bg-background/40"
              >
                <div className="w-10 h-10 rounded-lg bg-gold/15 flex items-center justify-center flex-shrink-0">
                  <info.icon className="w-5 h-5 text-gold-light" />
                </div>
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-gold-light block mb-1">
                    {info.label}
                  </span>
                  <p className="text-sm text-white font-light">{info.value}</p>
                </div>
              </div>
            ))}

            {/* Social Links */}
            <div className="flex flex-wrap gap-3 mt-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-[12px] uppercase tracking-wider border border-white/[0.18] bg-white/5 hover:bg-gold/15 hover:border-gold/50 hover:text-gold-light transition-all duration-300"
                >
                  <social.icon className="w-4 h-4" />
                  {social.label}
                </a>
              ))}
            </div>
          </div>

          {/* Map */}
          <div className="rounded-2xl overflow-hidden h-[360px] border border-white/10">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3285.3507834671395!2d-58.72890882425636!3d-34.50595197295988!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95bcbd65f3faaaab%3A0x7e50d4f5d6e5d9a0!2sGrand%20Bourg%2C%20Buenos%20Aires%20Province%2C%20Argentina!5e0!3m2!1sen!2sus!4v1710000000000!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="map-dark"
              title="Ubicación Escuela Técnica N°1 Grand Bourg"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
