# Urban Barber Club (Template)

Landing page premium de barberia construida con Next.js (App Router) + TypeScript + Tailwind CSS, pensada como **template reutilizable** para multiples clientes.

## Requisitos

- Node.js `>= 18.18`

## Desarrollo

```bash
npm install
npm run dev
```

## Build (Vercel)

```bash
npm run build
```

En Vercel:

- Root Directory: `reservas-barberia`
- Output Directory: (vacio)
- Framework: Next.js (auto-detect)

## Configuracion editable

Todos los textos y datos comerciales estan en `config/`:

- `config/site.ts` (nombre, logo, horarios, direccion, WhatsApp, redes)
- `config/services.ts` (servicios y precios)
- `config/benefits.ts` (beneficios)
- `config/gallery.ts` (imagenes de galeria)
- `config/testimonials.ts` (testimonios)

## Imagenes

El template **no incluye fotos**. Solo referencia rutas locales en `/public/images`.

Lista de nombres esperados en `public/images/PLACEHOLDERS.md`.

## Colores

La paleta esta centralizada como variables CSS en `app/globals.css`:

- `--color-primary`
- `--color-secondary`
- `--color-accent`
- `--color-background`
- `--color-text`
