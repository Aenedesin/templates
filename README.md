# Templates de Reservas (Monorepo)

Este repositorio contiene **3 proyectos Next.js independientes**, cada uno listo para ejecutarse y desplegarse en Vercel.

- `reservas-barberia` (barberia)
- `reservas-gimnasio` (gimnasio)
- `reservas-peluqueria-canina` (peluqueria canina)

## Requisitos

- Node.js `>= 18.18`

## Ejecutar localmente

Entra a la carpeta del proyecto y ejecuta:

```bash
npm install
npm run dev
```

## Despliegue en Vercel

Crea **un proyecto por carpeta** y configura:

- Root Directory: `reservas-barberia` o `reservas-gimnasio` o `reservas-peluqueria-canina`
- Output Directory: (vacio)
- Framework: Next.js (auto-detect)

No uses `vercel.json` legacy ni builders antiguos.
