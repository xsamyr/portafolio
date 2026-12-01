'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Check, Loader2, Mail, Send } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { profile } from '@/data'

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'El nombre es obligatorio')
    .min(2, 'Escribe tu nombre (mínimo 2 caracteres)'),
  email: z
    .string()
    .trim()
    .min(1, 'El correo es obligatorio')
    .email('Escribe un correo electrónico válido'),
  message: z
    .string()
    .trim()
    .min(1, 'El mensaje es obligatorio')
    .min(10, 'Cuéntame un poco más (mínimo 10 caracteres)'),
})

type ContactValues = z.infer<typeof contactSchema>

type Status = 'idle' | 'opening' | 'opened'

const buildGmailUrl = (subject?: string, body?: string) => {
  const query = [
    'view=cm',
    'fs=1',
    `to=${encodeURIComponent(profile.email)}`,
    ...(subject ? [`su=${encodeURIComponent(subject)}`] : []),
    ...(body ? [`body=${encodeURIComponent(body)}`] : []),
  ].join('&')

  return `https://mail.google.com/mail/?${query}`
}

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
    const subject = `Mensaje de ${values.name} <${values.email}> - portafolio`
    const body = `${values.message}\n\n— ${values.name} (${values.email})`

    setStatus('opening')
    window.open(buildGmailUrl(subject, body), '_blank', 'noopener,noreferrer')
    window.setTimeout(() => setStatus('opened'), 350)
  }

  const handleInput = () => {
    if (status === 'opened') setStatus('idle')
  }

  const isPreparing = status === 'opening'

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      onInput={handleInput}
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
        disabled={isSubmitting || isPreparing}
        aria-busy={isPreparing}
        className="glow-violet mt-6 h-11 w-full gap-2 px-6"
      >
        {isPreparing ? (
          <>
            <Loader2 className="size-4 animate-spin" />
            Abriendo Gmail...
          </>
        ) : status === 'opened' ? (
          <>
            <Check className="size-4" />
            Correo preparado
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
              Debería haberse abierto Gmail en una pestaña nueva con el mensaje
              listo para enviar. Si no ocurrió nada, escríbeme directamente a{' '}
              <a
                href={buildGmailUrl()}
                target="_blank"
                rel="noopener noreferrer"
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
