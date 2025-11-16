export function ValueGrid() {
  return (
    <section id="solutions" className="bg-[#fafbfd] border-y border-black/5">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-2xl font-semibold tracking-tight">Qué obtienes</h2>
        <p className="text-ink/70 mt-2">Un set compacto que reduce riesgo y acelera underwriting.</p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-2xl border border-black/10 bg-white p-6 shadow-soft">
            <div className="text-sm font-semibold text-brand-800">Parcel Intelligence</div>
            <p className="mt-2 text-ink/70">Propiedad, comparables y gravámenes en una única fuente depurada.</p>
          </div>
          <div className="rounded-2xl border border-black/10 bg-white p-6 shadow-soft">
            <div className="text-sm font-semibold text-brand-800">Zonificación & Riesgo</div>
            <p className="mt-2 text-ink/70">COS/CUS, overlays, retiros, flood y banderas ambientales en reglas claras.</p>
          </div>
          <div className="rounded-2xl border border-black/10 bg-white p-6 shadow-soft">
            <div className="text-sm font-semibold text-brand-800">Market Lens</div>
            <p className="mt-2 text-ink/70">Absorción, oferta y precios por micro-mercado para alinear la tesis.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
