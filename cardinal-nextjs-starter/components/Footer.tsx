export function Footer() {
  return (
    <footer className="border-t border-black/5">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 text-sm text-ink/60">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div>© {new Date().getFullYear()} Cardinal. All rights reserved.</div>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-ink">Privacidad</a>
            <a href="#" className="hover:text-ink">Términos</a>
            <a href="#" className="hover:text-ink">Contacto</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
