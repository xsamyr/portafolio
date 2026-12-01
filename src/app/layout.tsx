import type { Metadata, Viewport } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import { MotionConfig } from 'motion/react'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Samyr | Full Stack Developer',
    template: '%s | Samyr',
  },
  description:
    'Portafolio de Samyr, Ingeniero Informático y Full Stack Developer especializado en el desarrollo de aplicaciones web con React, Next.js y TypeScript.',
  keywords: [
    'Full Stack Developer',
    'Next.js',
    'React',
    'TypeScript',
    'Samyr',
    'portafolio',
    'desarrollo web',
  ],
  icons: { icon: '/favicon.svg' },
  openGraph: {
    title: 'Samyr | Full Stack Developer',
    description:
      'Portafolio de Samyr, Ingeniero Informático y Full Stack Developer especializado en el desarrollo de aplicaciones web con React, Next.js y TypeScript.',
    type: 'website',
    locale: 'es_ES',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#050505',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="es"
      className={`dark ${inter.variable} ${spaceGrotesk.variable}`}
    >
      <body className="font-sans antialiased">
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </body>
    </html>
  )
}
