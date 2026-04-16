export function Footer() {
  return (
    <footer className="bg-navy-dark border-t border-white/[0.07] py-12 px-[5vw]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center md:items-start gap-1">
          <span className="font-serif text-lg text-white/50">
            E.T. N°1 Grand Bourg
          </span>
          <span className="font-light text-[11px] text-white/30">
            Formando técnicos desde 1998
          </span>
        </div>
        <div className="flex flex-col items-center md:items-end gap-1">
          <span className="font-light text-[12px] text-white/30 text-center">
            Batalla de Chacabuco 249, Grand Bourg
          </span>
          <span className="font-light text-[11px] text-white/20 text-center">
            © {new Date().getFullYear()} Escuela Técnica N°1 · Gral. José de San Martín
          </span>
        </div>
      </div>
    </footer>
  )
}
