---
name: portfolio-audit
description: Audita el proyecto Next.js antes de desplegar en Vercel comprobando TypeScript, ESLint, SEO metadata y build de producción.
---

# Checklist de Auditoría Pre-Despliegue

1. Verifica que no existan imágenes rotas ni rutas de archivos inexistentes en `public/`.
2. Comprueba que todos los enlaces externos (`target="_blank"`) incluyan `rel="noopener noreferrer"`.
3. Revisa que `src/app/layout.tsx` defina `metadataBase: new URL('https://jjorda.com')`.
4. Ejecuta `npx tsc --noEmit` y `npm run build`. Si aparece cualquier advertencia o error de compilación, resuélvelo antes de finalizar.