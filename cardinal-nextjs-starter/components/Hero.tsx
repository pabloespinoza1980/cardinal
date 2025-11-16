export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight">
              Trusted Real Estate Insights. <span className="text-brand-800">No Surprises.</span>
            </h1>
            <p className="mt-5 text-lg text-ink/70 max-w-xl">
              Convierte datos dispersos del suelo en decisiones claras de inversión. Cardinal unifica catastro,
              zonificación, comparables y due diligence en una sola vista.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="/contact" className="px-5 py-3 rounded-2xl bg-brand-900 text-white hover:bg-brand-800 transition shadow-soft">Solicitar demo</a>
              <a href="#solutions" className="px-5 py-3 rounded-2xl border border-black/10 hover:border-black/20">Ver soluciones</a>
            </div>
            <div className="mt-6 flex items-center gap-4 text-sm text-ink/60">
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-limey"></span> Exportables para analista
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-limey"></span> Ingesta por API/CSV
              </span>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[16/10] w-full rounded-2xl border border-black/10 shadow-soft overflow-hidden bg-gradient-to-br from-brand-900 to-ink"></div>
            <p className="mt-3 text-sm text-ink/60 text-center">Sustituir con tu hero (mapa/dashboard) de Figma</p>
          </div>
        </div>
      </div>
    </section>
  );
}
