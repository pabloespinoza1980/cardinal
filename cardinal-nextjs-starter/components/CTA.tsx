export function CTA() {
  return (
    <section id="contact" className="relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="rounded-2xl border border-black/10 p-8 md:p-10 bg-brand-900 text-white shadow-soft">
          <div className="grid md:grid-cols-2 gap-6 items-center">
            <div>
              <h3 className="text-2xl font-semibold">¿Listo para ver tu mercado con claridad?</h3>
              <p className="mt-2 text-white/80">Agenda un walkthrough de 20 minutos del dashboard de Cardinal.</p>
            </div>
            <form className="grid gap-3" action="/contact">
              <input type="text" placeholder="Tu nombre" className="px-4 py-3 rounded-xl text-ink" />
              <input type="email" placeholder="Tu email" className="px-4 py-3 rounded-xl text-ink" />
              <button type="submit" className="px-5 py-3 rounded-xl bg-limey text-ink font-medium">Solicitar demo</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
