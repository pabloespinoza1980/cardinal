"use client";
import Link from "next/link";
import { useState } from "react";
import clsx from "clsx";

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-black/5">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-brand-900 flex items-center justify-center text-white font-bold">C</div>
            <div className="leading-tight">
              <div className="text-xl font-semibold tracking-tight">Cardinal</div>
              <div className="text-xs text-ink/60">Trusted Real Estate Insights</div>
            </div>
          </Link>
          <nav className="hidden md:flex items-center gap-8 text-sm">
            <a href="#solutions" className="hover:text-brand-700">Soluciones</a>
            <a href="#markets" className="hover:text-brand-700">Mercados</a>
            <Link href="/about" className="hover:text-brand-700">Nosotros</Link>
            <Link href="/contact" className="px-4 py-2 rounded-xl bg-ink text-white hover:bg-brand-800 transition-shadow shadow-soft">Demo</Link>
          </nav>
          <button onClick={() => setOpen(true)} className="md:hidden inline-flex items-center justify-center rounded-xl border border-black/10 p-2">
            <span className="sr-only">Abrir menú</span>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 6h16M4 12h16M4 18h16"/>
            </svg>
          </button>
        </div>
      </div>
      <div className={clsx("md:hidden fixed inset-0 bg-white/95 backdrop-blur-lg", open ? "" : "hidden")}>
        <div className="p-6 space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-xl bg-brand-900 flex items-center justify-center text-white font-bold">C</div>
              <div className="text-xl font-semibold">Cardinal</div>
            </div>
            <button onClick={() => setOpen(false)} className="rounded-xl border border-black/10 p-2">
              <span className="sr-only">Cerrar menú</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M6 18L18 6M6 6l12 12"/>
              </svg>
            </button>
          </div>
          <nav className="grid gap-4 text-lg">
            <a href="#solutions" className="py-2" onClick={() => setOpen(false)}>Soluciones</a>
            <a href="#markets" className="py-2" onClick={() => setOpen(false)}>Mercados</a>
            <Link href="/about" className="py-2" onClick={() => setOpen(false)}>Nosotros</Link>
            <Link href="/contact" className="py-3 text-center rounded-xl bg-ink text-white" onClick={() => setOpen(false)}>Demo</Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
