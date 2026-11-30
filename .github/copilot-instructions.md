# Instrucciones del Proyecto — Portfolio jjorda.com

## Stack y Arquitectura
- **Framework:** Next.js (App Router) con TypeScript estricto y Tailwind CSS.
- **Iconografía:** Exclusivamente `lucide-react`. No instalar librerías de UI pesadas (ni MUI, ni Chakra, ni Framer Motion salvo petición explícita).
- **Fuente única de verdad:** Todo el contenido textual, experiencia, stack y enlaces deben residir tipados en `src/data/profile.ts`. Los componentes UI nunca deben tener datos personales hardcodeados.

## Diseño y UX
- Estética minimalista, sobria y orientada a ingeniería de software (*dark-first* con paleta `zinc-950` / `zinc-900`, bordes sutiles `zinc-800` y acentos limpios).
- Diseño *mobile-first*, totalmente responsive y de carga instantánea (sin animaciones bloqueantes ni dependencias innecesarias).
- Estructura en una sola página (*single-page*) con navegación ancla suave (`#sobre-mi`, `#experiencia`, `#proyectos`, `#stack`, `#contacto`).
- La sección `#proyectos` debe estar diseñada mediante tarjetas modulares alimentadas desde un array en `src/data/profile.ts` para añadir futuros proyectos fácilmente.

## Reglas de Código y Verificación
- Usar componentes de servidor (React Server Components) por defecto; añadir `'use client'` solo si hay interactividad real (ej. botón de copiar email o menú móvil).
- Antes de dar por terminada cualquier tarea, ejecutar `npm run build` y corregir cualquier error de TypeScript o ESLint.