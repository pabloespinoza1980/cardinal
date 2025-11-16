export function Cases() {
  return (
    <section id="cases">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-2xl font-semibold tracking-tight">Casos recientes</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <article className="rounded-2xl border border-black/10 p-6">
            <div className="text-sm text-ink/60">Baja California Sur</div>
            <h3 className="text-lg font-semibold mt-1">Filtro de predios en corredor turístico</h3>
            <p className="mt-2 text-ink/70">Fusión de título + zonificación + flood para recortar 60% del tiempo de due diligence.</p>
          </article>
          <article className="rounded-2xl border border-black/10 p-6">
            <div className="text-sm text-ink/60">Sinaloa</div>
            <h3 className="text-lg font-semibold mt-1">Factibilidad de infill industrial</h3>
            <p className="mt-2 text-ink/70">Mapeo de servicios + tráfico para elegir el único lote viable en el radio objetivo.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
