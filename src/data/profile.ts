import { Mail } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '@/components/icons/BrandIcons'
import type { Profile, SocialLink } from '@/types'

export const profile: Profile = {
  name: 'Samyr Hydeki Jauregui Angulo',
  shortName: 'Samyr Jauregui',
  initials: 'S.',
  role: 'Frontend Developer',
  headline: 'Ingeniero Informático',
  description:
    'Desarrollo aplicaciones web modernas, funcionales y con una experiencia de usuario cuidada. Me apasiona el frontend, la arquitectura de software y el aprendizaje continuo.',
  email: 'samyrjauregui@gmail.com', // TODO: reemplazar con tu correo real
  phone: '+51 934913721',
  github: 'https://github.com/xsamyr', // TODO: reemplazar con tu usuario real de GitHub
  linkedin: 'https://www.linkedin.com/in/samyr-jauregui-angulo-5a8172301/', // TODO: reemplazar con tu perfil real de LinkedIn
  cvUrl: '/cv/Samyr-CV.pdf',
  about: [
    'Soy Ingeniero Informático egresado, con una formación sólida en los fundamentos de la computación y el desarrollo de software.',
    'Mi interés se centra en el desarrollo frontend: disfruto transformar ideas en interfaces modernas, funcionales y agradables de usar.',
    'Me enfoco en crear aplicaciones web con arquitectura limpia, buenas prácticas y código que sea fácil de mantener y escalar.',
    'Valoro el aprendizaje continuo: cada proyecto es una oportunidad para profundizar en nuevas tecnologías y mejorar mi forma de construir.',
  ],
}

export const socialLinks: SocialLink[] = [
  { label: 'GitHub', href: profile.github, icon: GithubIcon },
  { label: 'LinkedIn', href: profile.linkedin, icon: LinkedinIcon },
  { label: 'Correo', href: `mailto:${profile.email}`, icon: Mail },
]
