# Portfolio — Valentino Villegas

Portafolio personal construido con **Next.js 15**, **TypeScript** y **Tailwind CSS**.

## Stack

- **Framework**: Next.js 15 (App Router)
- **Lenguaje**: TypeScript
- **Estilos**: Tailwind CSS
- **Animaciones**: Framer Motion
- **Deploy**: Vercel

## Estructura del proyecto

```
portfolio-valentino/
├── app/                        # Páginas (Next.js App Router)
│   ├── layout.tsx              # Layout raíz — fuentes, metadata global
│   ├── page.tsx                # Home (/)
│   ├── proyectos/
│   │   ├── page.tsx            # Listado (/proyectos)
│   │   └── [slug]/page.tsx     # Detalle (/proyectos/oracle-telegram-chatbot)
│   ├── contacto/page.tsx       # Contacto (/contacto)
│   └── globals.css             # Estilos globales + Tailwind
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx          # Navegación fija con efecto scroll
│   │   └── Footer.tsx          # Pie de página
│   └── sections/
│       ├── HeroSection.tsx     # Hero principal
│       ├── AboutSection.tsx    # Sobre mí + stats
│       ├── ProjectsSection.tsx # Proyectos con filtros (Client Component)
│       ├── SkillsSection.tsx   # Skills con barras animadas (Client Component)
│       ├── ExperienceSection.tsx # Timeline + certificaciones
│       └── ContactSection.tsx  # Formulario de contacto (Client Component)
├── lib/
│   ├── data.ts                 # ← EDITA AQUÍ todos tus datos
│   └── utils.ts                # Utilidad cn() para Tailwind
├── types/
│   └── index.ts                # Tipos TypeScript
└── public/                     # Imágenes, CV PDF, favicon
```

## Inicio rápido

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar servidor de desarrollo
npm run dev

# 3. Abrir en el browser
# http://localhost:3000
```

## Personalizar el contenido

Todo el contenido del portafolio está centralizado en **`lib/data.ts`**.
Solo necesitas editar ese archivo:

```ts
// Cambia tus datos personales
export const siteConfig = {
  name: "Valentino Villegas",
  email: "tu@email.com",
  github: "tu-usuario-github",  // ← agrega tu usuario
  linkedin: "tu-perfil",
  ...
}

// Agrega o edita proyectos
export const projects: Project[] = [...]

// Actualiza tu experiencia
export const experience: Experience[] = [...]
```

## Subir a GitHub (primera vez)

```bash
# 1. Inicializar el repositorio
git init
git add .
git commit -m "feat: initial portfolio setup"

# 2. Crear repo en github.com y luego:
git remote add origin https://github.com/TU-USUARIO/portfolio.git
git branch -M main
git push -u origin main
```

## Deploy en Vercel (gratis)

1. Ve a [vercel.com](https://vercel.com) → "New Project"
2. Importa tu repo de GitHub
3. Vercel detecta Next.js automáticamente
4. Click en "Deploy" — en ~2 minutos está en vivo

A partir de ahí, cada `git push` al branch `main` re-despliega automáticamente.

## Agregar tu foto

Coloca tu foto en `public/foto.jpg` y actualiza `AboutSection.tsx`:

```tsx
import Image from "next/image"

<Image
  src="/foto.jpg"
  alt="Valentino Villegas"
  width={80}
  height={80}
  className="rounded-full"
/>
```

## Agregar tu CV para descarga

Coloca el PDF en `public/cv-valentino-villegas.pdf`.
El link en el Navbar ya apunta a esa ruta.
