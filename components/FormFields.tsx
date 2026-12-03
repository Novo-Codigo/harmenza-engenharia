import type { ComponentProps } from 'react'
import type { UseFormRegisterReturn } from 'react-hook-form'
import { cn } from '@/lib/utils'

const controlClassName =
  'w-full rounded-xl border border-input bg-background px-4 py-3 text-base text-foreground placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-invalid:border-destructive'

type FieldMessages = { hint?: string; error?: string }

function getDescribedBy(id: string, { hint, error }: FieldMessages) {
  const ids = [hint ? `${id}-hint` : null, error ? `${id}-error` : null].filter(Boolean)
  return ids.length > 0 ? ids.join(' ') : undefined
}

function FieldShell({ id, label, hint, error, children }: FieldMessages & { id: string; label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-medium text-foreground">
        {label}
      </label>
      {children}
      {hint && (
        <p id={`${id}-hint`} className="text-sm text-muted-foreground">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="text-sm font-medium text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}

type InputFieldProps = {
  id: string
  label: string
  error?: string
  registration: UseFormRegisterReturn
} & Pick<ComponentProps<'input'>, 'type' | 'autoComplete' | 'inputMode' | 'placeholder'>

export function InputField({ id, label, error, registration, type = 'text', ...inputProps }: InputFieldProps) {
  return (
    <FieldShell id={id} label={label} error={error}>
      <input
        id={id}
        type={type}
        aria-invalid={error ? true : undefined}
        aria-describedby={getDescribedBy(id, { error })}
        className={controlClassName}
        {...inputProps}
        {...registration}
      />
    </FieldShell>
  )
}

type TextareaFieldProps = {
  id: string
  label: string
  error?: string
  registration: UseFormRegisterReturn
  placeholder?: string
}

export function TextareaField({ id, label, error, registration, placeholder }: TextareaFieldProps) {
  return (
    <FieldShell id={id} label={label} error={error}>
      <textarea
        id={id}
        rows={5}
        placeholder={placeholder}
        aria-invalid={error ? true : undefined}
        aria-describedby={getDescribedBy(id, { error })}
        className={cn(controlClassName, 'resize-y')}
        {...registration}
      />
    </FieldShell>
  )
}

type SelectFieldProps = {
  id: string
  label: string
  error?: string
  registration: UseFormRegisterReturn
  options: readonly { value: string; label: string }[]
}

export function SelectField({ id, label, error, registration, options }: SelectFieldProps) {
  return (
    <FieldShell id={id} label={label} error={error}>
      <select
        id={id}
        defaultValue=""
        aria-invalid={error ? true : undefined}
        aria-describedby={getDescribedBy(id, { error })}
        className={controlClassName}
        {...registration}
      >
        <option value="" disabled>
          Selecione uma opção
        </option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </FieldShell>
  )
}

type FileFieldProps = {
  id: string
  label: string
  hint?: string
  error?: string
  accept: string
  registration: UseFormRegisterReturn
}

export function FileField({ id, label, hint, error, accept, registration }: FileFieldProps) {
  return (
    <FieldShell id={id} label={label} hint={hint} error={error}>
      <input
        id={id}
        type="file"
        accept={accept}
        aria-invalid={error ? true : undefined}
        aria-describedby={getDescribedBy(id, { hint, error })}
        className="block w-full cursor-pointer rounded-xl border border-dashed border-input bg-background px-4 py-5 text-sm text-muted-foreground file:mr-4 file:rounded-lg file:border-0 file:bg-secondary file:px-4 file:py-2 file:font-semibold file:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-invalid:border-destructive"
        {...registration}
      />
    </FieldShell>
  )
}

type CheckboxFieldProps = {
  id: string
  label: string
  error?: string
  registration: UseFormRegisterReturn
}

export function CheckboxField({ id, label, error, registration }: CheckboxFieldProps) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground">
        <input
          id={id}
          type="checkbox"
          aria-invalid={error ? true : undefined}
          aria-describedby={getDescribedBy(id, { error })}
          className="mt-0.5 size-5 shrink-0 accent-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          {...registration}
        />
        <span>{label}</span>
      </label>
      {error && (
        <p id={`${id}-error`} className="text-sm font-medium text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}
