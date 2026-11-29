import type { Project } from '@/types'

export const projects: Project[] = [
  {
    id: 'tesloshop',
    title: 'TesloShop',
    description:
      'E-commerce de productos (tipo Tesla) con catálogo público, carrito y panel de administración para gestionar productos. Frontend en React que consume una API REST .',
    technologies: [
      'React 19',
      'TypeScript',
      'Vite 8',
      'Tailwind CSS 4',
      'shadcn/ui + Base UI',
      'TanStack React Query',
      'Zustand',
      'React Router 7',
      'React Hook Form',
      'Axios',
      'Lucide',
      'Sonner',
    ],
    image: '/TesloShop.jpeg',
    demoUrl: 'https://teslo-shop-react-fond.netlify.app',
    repoUrl: 'https://github.com/xsamyr/teslo-shop-react-frond.git',
  },
  {
    id: 'heroes-app',
    title: 'Heroes APP',
    description:
      'SPA de superhéroes que consume una API REST local (VITE_API_URL) para listar, buscar y ver el detalle de héroes, más un área de administración protegida. Incluye paginación, búsqueda con React Query y sección de resumen.',
    technologies: [
      'React 19',
      'TypeScript 6',
      'Vite 8',
      'React Router 7',
      'TanStack React Query 5',
      'Axios',
      'Tailwind CSS 4',
      'shadcn/ui + Radix UI',
      'lucide-react',
      'Geist Font',
      'oxlint',
    ],
    image: '/hero.jpeg',
    demoUrl: 'https://tubular-shortbread-a29b30.netlify.app/',
    repoUrl: 'https://github.com/xsamyr/heroes-app-front-end',
  },
  {
    id: 'gifs-app',
    title: 'GifsApp',
    description:
      'Buscador de GIFs que consume la API de Giphy para mostrar resultados por término de búsqueda, manteniendo un historial de las últimas 8 búsquedas con caché en memoria para evitar llamadas repetidas. La interfaz incluye cabecera, barra de búsqueda, etiquetas de búsqueda previas y una cuadrícula de resultados.',
    technologies: [
      'React 19',
      'TypeScript',
      'Vite 8',
      'Tailwind CSS',
      'Axios',
      'React Compiler',
      'ESLint',
    ],
    image: '/Gifs.jpeg',
    demoUrl: 'https://superb-pony-694d7e.netlify.app/',
    repoUrl: 'https://github.com/xsamyr/gif-type-apps',
  },
]
