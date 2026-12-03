'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { CheckCircle2 } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { CheckboxField, FileField, InputField, SelectField, TextareaField } from '@/components/FormFields'
import { Button } from '@/components/ui/button'
import { careerPage, lgpdConsentText } from '@/lib/site-config'
import { careerFormSchema, type CareerFormValues } from '@/lib/validations'

export function CareerForm() {
  const [isSent, setIsSent] = useState(false)
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CareerFormValues>({
    resolver: zodResolver(careerFormSchema),
    mode: 'onTouched',
  })

  function handleValidSubmit() {
    setIsSent(true)
    reset()
  }

  if (isSent) {
    return (
      <div role="status" className="flex flex-col items-start gap-4 py-6">
        <CheckCircle2 className="size-10 text-primary" aria-hidden="true" />
        <p className="text-xl font-semibold text-primary">Currículo recebido</p>
        <p className="max-w-xl text-base leading-relaxed text-muted-foreground">
          Obrigado pelo interesse. Analisamos os currículos conforme as vagas abertas e entramos em contato quando houver aderência.
        </p>
        <Button
          type="button"
          variant="outline"
          onClick={() => setIsSent(false)}
          className="h-12 rounded-xl px-6 text-base"
        >
          Enviar outro currículo
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(handleValidSubmit)} noValidate className="grid gap-6 sm:grid-cols-2">
      <InputField
        id="carreira-nome"
        label="Nome completo"
        autoComplete="name"
        registration={register('name')}
        error={errors.name?.message}
      />
      <InputField
        id="carreira-email"
        label="E-mail"
        type="email"
        autoComplete="email"
        registration={register('email')}
        error={errors.email?.message}
      />
      <InputField
        id="carreira-telefone"
        label="Telefone com DDD"
        type="tel"
        autoComplete="tel"
        inputMode="tel"
        registration={register('phone')}
        error={errors.phone?.message}
      />
      <SelectField
        id="carreira-area"
        label="Área de interesse"
        options={careerPage.areas}
        registration={register('area')}
        error={errors.area?.message}
      />
      <div className="sm:col-span-2">
        <FileField
          id="carreira-curriculo"
          label="Currículo em PDF"
          hint="Arquivo PDF de até 5 MB."
          accept="application/pdf"
          registration={register('resume')}
          error={errors.resume?.message}
        />
      </div>
      <div className="sm:col-span-2">
        <TextareaField
          id="carreira-mensagem"
          label="Mensagem"
          placeholder="Conte brevemente sua experiência com obras, manutenção ou varejo"
          registration={register('message')}
          error={errors.message?.message}
        />
      </div>
      <div className="sm:col-span-2">
        <CheckboxField
          id="carreira-consentimento"
          label={lgpdConsentText}
          registration={register('consent')}
          error={errors.consent?.message}
        />
      </div>
      <div className="sm:col-span-2">
        <Button
          type="submit"
          disabled={isSubmitting}
          className="h-12 w-full rounded-xl bg-warm px-8 text-base font-semibold text-warm-foreground hover:bg-warm/90 sm:w-auto"
        >
          Enviar candidatura
        </Button>
      </div>
    </form>
  )
}
