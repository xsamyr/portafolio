import { Mail } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '@/components/icons/BrandIcons'
import type { Profile, SocialLink } from '@/types'

export const profile: Profile = {
  name: 'Samyr Hydeki Jauregui Angulo',
  shortName: 'Samyr Jauregui',
  initials: 'S.',
  role: 'Full stack Developer',
  headline: 'Ingeniero Informático',
  description:
    'Desarrollo aplicaciones web modernas y completas, desde interfaces intuitivas y responsivas hasta soluciones backend eficientes. Me apasiona el desarrollo Full Stack, la arquitectura de software y el aprendizaje continuo, siempre buscando crear soluciones escalables y de calidad',
  email: 'samyrjauregui@gmail.com',
  phone: '+51 934913721',
  github: 'https://github.com/xsamyr',
  linkedin: 'https://www.linkedin.com/in/samyr-jauregui-angulo-5a8172301/',
  cvUrl: '/cv/Samyr-CV.pdf',
  about: [


    'Soy Ingeniero Informático con grado de bachiller, con una sólida formación en los fundamentos de la computación y el desarrollo de software.',
    'Me especializo en el desarrollo Full Stack, disfrutando tanto de crear interfaces modernas, intuitivas y responsivas como de desarrollar la lógica y los servicios que hacen funcionar las aplicaciones.',
    'Me enfoco en construir aplicaciones web completas, aplicando buenas prácticas, arquitectura limpia y código mantenible, seguro y escalable.',
    'Me apasiona el aprendizaje continuo y la exploración de nuevas tecnologías, buscando mejorar constantemente mis habilidades y crear soluciones que aporten valor.'

  ]
}

export const socialLinks: SocialLink[] = [
  { label: 'GitHub', href: profile.github, icon: GithubIcon },
  { label: 'LinkedIn', href: profile.linkedin, icon: LinkedinIcon },
  { label: 'Correo', href: `mailto:${profile.email}`, icon: Mail },
]
