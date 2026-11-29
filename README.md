# Samyr — Portafolio Profesional

Portafolio personal de **Samyr**, Ingeniero Informático y Frontend Developer. Diseño futurista, animaciones fluidas y código con buenas prácticas.

## Stack

- **Next.js 16** (App Router, React Compiler, Turbopack)
- **TypeScript** en modo estricto
- **Tailwind CSS 4** + **shadcn/ui** (Base UI)
- **Motion** (animaciones), **Lucide React** (iconografía)
- **React Hook Form** + **Zod** (formulario de contacto)

## Comandos

```bash
npm run dev      # servidor de desarrollo (localhost:3000)
npm run build    # build de producción
npm run start    # servir el build de producción
npm run lint     # oxlint
npm run check    # tsc --noEmit (typecheck)
```

## Estructura

```
src/
├── app/
│   ├── layout.tsx      # raíz: fuentes, metadata, MotionConfig
│   ├── page.tsx        # composición de todas las secciones
│   └── globals.css     # paleta, tokens y utilidades globales
├── components/
│   ├── layout/         # Navbar, Footer
│   ├── sections/       # Hero, About, Skills, Projects, Education, Contact(+Form)
│   ├── shared/         # Reveal, SectionTitle, ProjectCard
│   ├── icons/          # BrandIcons (GitHub, LinkedIn)
│   └── ui/             # componentes shadcn/ui
├── data/               # TODO LA INFORMACIÓN EDITABLE ESTÁ AQUÍ
│   ├── profile.ts      # nombre, correo, redes, CV, párrafos "Sobre mí"
│   ├── skills.ts       # categorías y tecnologías
│   ├── projects.ts     # proyectos del portafolio
│   └── education.ts    # formación académica
├── lib/utils.ts        # utilidad cn()
└── types/index.ts      # interfaces compartidas
```

## Cómo editar tus datos

1. **Correo, GitHub, LinkedIn**: `src/data/profile.ts` (busca `TODO:`)
2. **CV**: reemplaza `public/cv/Samyr-CV.pdf` con tu CV real
3. **Proyectos**: edita `src/data/projects.ts`. Si `image`, `demoUrl` o `repoUrl` son `null`, los botones/captura no se muestran. Para imágenes externas, añade sus dominios en `images.remotePatterns` de `next.config.ts`
4. **Formación**: edita `src/data/education.ts` (institución y fechas están marcadas `TODO`)

## Notas

- El formulario de contacto valida con Zod y abre el cliente de correo (`mailto:`) con el mensaje prellenado. Para envío automático, integra un servicio externo en `src/components/sections/ContactForm.tsx`
- Las animaciones respetan `prefers-reduced-motion` vía `MotionConfig`
