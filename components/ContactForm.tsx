'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { CheckCircle2 } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { CheckboxField, InputField, SelectField, TextareaField } from '@/components/FormFields'
import { Button } from '@/components/ui/button'
import { contactPage, lgpdConsentText } from '@/lib/site-config'
import { contactFormSchema, type ContactFormValues } from '@/lib/validations'

export function ContactForm() {
  const [isSent, setIsSent] = useState(false)
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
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
        <p className="text-xl font-semibold text-primary">Solicitação enviada</p>
        <p className="max-w-xl text-base leading-relaxed text-muted-foreground">
          Recebemos os dados do seu pedido. Em breve nossa equipe entra em contato pelo telefone ou e-mail informado.
        </p>
        <Button
          type="button"
          variant="outline"
          onClick={() => setIsSent(false)}
          className="h-12 rounded-xl px-6 text-base"
        >
          Enviar outra solicitação
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(handleValidSubmit)} noValidate className="grid gap-6 sm:grid-cols-2">
      <InputField
        id="contato-nome"
        label="Nome completo"
        autoComplete="name"
        registration={register('name')}
        error={errors.name?.message}
      />
      <InputField
        id="contato-empresa"
        label="Empresa"
        autoComplete="organization"
        registration={register('company')}
        error={errors.company?.message}
      />
      <InputField
        id="contato-email"
        label="E-mail corporativo"
        type="email"
        autoComplete="email"
        registration={register('email')}
        error={errors.email?.message}
      />
      <InputField
        id="contato-telefone"
        label="Telefone com DDD"
        type="tel"
        autoComplete="tel"
        inputMode="tel"
        registration={register('phone')}
        error={errors.phone?.message}
      />
      <div className="sm:col-span-2">
        <SelectField
          id="contato-assunto"
          label="Assunto"
          options={contactPage.interests}
          registration={register('interest')}
          error={errors.interest?.message}
        />
      </div>
      <div className="sm:col-span-2">
        <TextareaField
          id="contato-mensagem"
          label="Descreva a necessidade"
          placeholder="Ex.: loja com infiltração no forro e prazo para atendimento esta semana"
          registration={register('message')}
          error={errors.message?.message}
        />
      </div>
      <div className="sm:col-span-2">
        <CheckboxField
          id="contato-consentimento"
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
          Enviar solicitação
        </Button>
      </div>
    </form>
  )
}
