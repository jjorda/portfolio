---
name: linkedin-mapper
description: Extrae información en bruto de un perfil o PDF de LinkedIn y la transforma en un objeto TypeScript tipado para src/data/profile.ts sin inventar datos.
---

# Instrucciones de Mapeo LinkedIn → `src/data/profile.ts`

1. **Fidelidad de datos:** Extrae exclusivamente puestos, fechas, empresas, formación, idiomas y tecnologías presentes en el texto o PDF facilitado por el usuario. No inventes métricas ni empresas. Si falta algún dato opcional (como URL de GitHub o email), deja un placeholder claro (`"https://github.com/..."` o `"hola@jjorda.com"`) y lístalo al final de tu respuesta.
2. **Síntesis de experiencia:** Convierte párrafos largos de LinkedIn en un máximo de 3 puntos clave por puesto orientados a impacto técnico y responsabilidades reales.
3. **Sección de Proyectos escalable:** Incluye en `src/data/profile.ts` un array `projects` con 2-3 entradas iniciales (pueden ser proyectos destacados del perfil o tarjetas plantilla listas para rellenar con tus apps futuras, marcadas con `featured: true`).
4. **Idioma:** Mantén todo el contenido en español neutro y profesional, conservando los nombres técnicos de tecnologías en inglés.