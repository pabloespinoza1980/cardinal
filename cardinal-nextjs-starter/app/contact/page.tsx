"use client";
import { useState } from "react";

export default function ContactPage() {
  const [status, setStatus] = useState<string | null>(null);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const res = await fetch("/api/contact", {
      method: "POST",
      body: JSON.stringify({
        name: fd.get("name"),
        email: fd.get("email"),
        message: fd.get("message"),
      }),
      headers: { "Content-Type": "application/json" },
    });
    const data = await res.json();
    setStatus(data.ok ? "Enviado ✅" : "Error ❌");
  }

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Contacto</h1>
      <form onSubmit={submit} className="mt-8 grid gap-3 max-w-lg">
        <input name="name" placeholder="Tu nombre" className="px-4 py-3 rounded-xl border border-black/10" required />
        <input name="email" type="email" placeholder="Tu email" className="px-4 py-3 rounded-xl border border-black/10" required />
        <textarea name="message" placeholder="Mensaje" className="px-4 py-3 rounded-xl border border-black/10 min-h-[120px]" />
        <button className="px-5 py-3 rounded-xl bg-ink text-white hover:bg-black transition">Enviar</button>
        {status && <p className="text-sm text-ink/70">{status}</p>}
      </form>
    </section>
  );
}
