import { z } from 'zod'

const MAX_RESUME_SIZE_BYTES = 5 * 1024 * 1024
const PDF_MIME_TYPE = 'application/pdf'
const PHONE_PATTERN = /^\(?\d{2}\)?\s?\d{4,5}-?\d{4}$/

const nameField = z.string().trim().min(3, 'Informe seu nome completo')
const emailField = z
  .string()
  .trim()
  .pipe(z.email({ error: 'Informe um e-mail válido' }))
const phoneField = z
  .string()
  .trim()
  .regex(PHONE_PATTERN, 'Informe um telefone com DDD, ex.: (11) 91234-5678')
const messageField = z
  .string()
  .trim()
  .min(10, 'Descreva sua necessidade com pelo menos 10 caracteres')
  .max(2000, 'Use no máximo 2000 caracteres')
const consentField = z
  .boolean()
  .refine((accepted) => accepted, { error: 'Confirme o consentimento para continuar' })

export const contactFormSchema = z.object({
  name: nameField,
  company: z.string().trim().min(2, 'Informe o nome da empresa'),
  email: emailField,
  phone: phoneField,
  interest: z.enum(['manutencao', 'reforma', 'construcao', 'outro'], {
    error: 'Selecione um assunto',
  }),
  message: messageField,
  consent: consentField,
})

export type ContactFormValues = z.infer<typeof contactFormSchema>

const resumeField = z
  .custom<FileList | undefined>()
  .refine((files) => files !== undefined && files.length === 1, 'Anexe seu currículo em PDF')
  .refine((files) => files?.[0]?.type === PDF_MIME_TYPE, 'O currículo deve estar no formato PDF')
  .refine(
    (files) => (files?.[0]?.size ?? 0) <= MAX_RESUME_SIZE_BYTES,
    'O arquivo deve ter no máximo 5 MB',
  )

export const careerFormSchema = z.object({
  name: nameField,
  email: emailField,
  phone: phoneField,
  area: z.enum(['engenharia', 'obras', 'compras', 'administrativo', 'outra'], {
    error: 'Selecione uma área de interesse',
  }),
  resume: resumeField,
  message: messageField,
  consent: consentField,
})

export type CareerFormValues = z.infer<typeof careerFormSchema>
