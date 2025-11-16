# Cardinal — Next.js + Tailwind (Figma handoff)

**Cómo usar (sin instalar nada):**
1. Abre https://stackblitz.com o https://codesandbox.io
2. Importa este ZIP como proyecto (arrastrar y soltar).
3. Espera a que se instalen dependencias y haz clic en “Run” o “Preview”.

**Local (si tienes Node):**
```bash
npm install
npm run dev
```

**Dónde editar:**
- `app/page.tsx` — Home (Hero, ValueGrid, Cases, CTA)
- `app/about/page.tsx` — Sobre nosotros
- `app/contact/page.tsx` — Contacto + formulario
- `components/*` — Navbar, Footer y secciones
- `app/api/contact/route.ts` — Endpoint para el formulario (conecta tu email/CRM)

**Fuentes:**
- Este proyecto incluye `Host Grotesk` en `/public/fonts/host-grotesk` y se usa en `app/globals.css`.
- Si tu Figma usa otra fuente, reemplázala aquí.

**Tokens (colores, radios, sombras):**
- Ajusta `tailwind.config.js` con los valores exactos de tu Figma (Variables/Styles).
- Todo el UI usa esos tokens para evitar drift del diseño.

**Próximos pasos:**
- Reemplaza textos/datos con el contenido real de tu Figma.
- Sustituye el hero con tu imagen/mapa del prototipo.
- Conecta el endpoint de contacto a tu proveedor preferido (Resend/Sendgrid/Airtable/etc.).
- Despliega en Vercel para tener una URL pública.
