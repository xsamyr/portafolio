'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Loader2, Mail, Send } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { profile } from '@/data'

const contactSchema = z.object({
  name: z.string().min(2, 'Escribe tu nombre (mínimo 2 caracteres)'),
  email: z.string().email('Escribe un correo electrónico válido'),
  message: z.string().min(10, 'Cuéntame un poco más (mínimo 10 caracteres)'),
})

type ContactValues = z.infer<typeof contactSchema>

type Status = 'idle' | 'opening' | 'opened'

export function ContactForm() {
  const [status, setStatus] = useState<Status>('idle')
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    mode: 'onBlur',
  })

  const onSubmit = (values: ContactValues) => {
    setStatus('opening')
    const subject = encodeURIComponent(
      `Mensaje de ${values.name} desde tu portafolio`,
    )
    const body = encodeURIComponent(
      `${values.message}\n\n— ${values.name} (${values.email})`,
    )
    window.location.assign(
      `mailto:${profile.email}?subject=${subject}&body=${body}`,
    )
    setStatus('opened')
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="glass rounded-2xl p-6 sm:p-8"
    >
      <div className="space-y-5">
        <div className="space-y-2">
          <Label htmlFor="name">Nombre</Label>
          <Input
            id="name"
            autoComplete="name"
            aria-invalid={errors.name ? true : undefined}
            placeholder="Tu nombre"
            {...register('name')}
          />
          {errors.name && (
            <p role="alert" className="text-xs text-destructive">
              {errors.name.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">Correo</Label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            aria-invalid={errors.email ? true : undefined}
            placeholder="tu@correo.com"
            {...register('email')}
          />
          {errors.email && (
            <p role="alert" className="text-xs text-destructive">
              {errors.email.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="message">Mensaje</Label>
          <Textarea
            id="message"
            rows={5}
            aria-invalid={errors.message ? true : undefined}
            placeholder="Cuéntame sobre tu proyecto o idea..."
            {...register('message')}
          />
          {errors.message && (
            <p role="alert" className="text-xs text-destructive">
              {errors.message.message}
            </p>
          )}
        </div>
      </div>

      <Button
        type="submit"
        disabled={isSubmitting || status === 'opening'}
        className="glow-violet mt-6 h-11 w-full gap-2 px-6"
      >
        {status === 'opening' ? (
          <>
            <Loader2 className="size-4 animate-spin" />
            Preparando correo...
          </>
        ) : (
          <>
            <Send className="size-4" />
            Enviar mensaje
          </>
        )}
      </Button>

      <div aria-live="polite" className="mt-4 min-h-10">
        {status === 'opened' && (
          <div className="flex items-start gap-2 rounded-lg border border-neon/30 bg-neon/10 p-3 text-sm text-foreground">
            <Mail className="mt-0.5 size-4 shrink-0 text-neon" />
            <p>
              Se abrió tu aplicación de correo con el mensaje listo para enviar.
              Si no ocurrió nada, escríbeme directamente a{' '}
              <a
                href={`mailto:${profile.email}`}
                className="text-neon underline-offset-4 hover:underline"
              >
                {profile.email}
              </a>
              .
            </p>
          </div>
        )}
      </div>
    </form>
  )
}
