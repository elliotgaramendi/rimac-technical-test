import { zodResolver } from '@hookform/resolvers/zod'
import { ChevronDown, Loader2 } from 'lucide-react'
import { Controller, useForm } from 'react-hook-form'

import { Alert, AlertDescription } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { EXTERNAL_LINKS } from '@/constants/links'
import { cn } from '@/lib/utils'
import {
  DOCUMENT_TYPE,
  insuranceFormDefaults,
  insuranceFormSchema,
  type InsuranceFormSchema,
} from '@/schemas/insurance.schema'

type UserFormProps = {
  apiError?: string | null
  isSubmitting?: boolean
  onSubmit: (formData: InsuranceFormSchema) => Promise<void> | void
}

function onlyDigits(value: string, maxLength: number) {
  return value.replace(/\D/g, '').slice(0, maxLength)
}

export function UserForm({
  apiError,
  isSubmitting = false,
  onSubmit,
}: UserFormProps) {
  const {
    control,
    formState: { errors },
    handleSubmit,
    register,
  } = useForm<InsuranceFormSchema>({
    defaultValues: insuranceFormDefaults,
    mode: 'onTouched',
    resolver: zodResolver(insuranceFormSchema),
  })

  return (
    <form
      className="flex flex-col gap-5"
      noValidate
      onSubmit={handleSubmit(onSubmit)}
    >
      {apiError ? (
        <Alert
          className="border-destructive/30 bg-white-rimac"
          variant="destructive"
        >
          <AlertDescription>{apiError}</AlertDescription>
        </Alert>
      ) : null}

      <fieldset className="space-y-2">
        <Label
          className="text-base font-bold text-primary-text"
          htmlFor="documentNumber"
        >
          Documento
        </Label>
        <div
          className={cn(
            'grid h-12 grid-cols-[9.5rem_1fr] overflow-hidden rounded-md border border-border-rimac bg-white-rimac',
            errors.documentNumber && 'border-destructive',
          )}
        >
          <div className="relative flex items-center border-r border-border-rimac">
            <select
              aria-label="Tipo de documento"
              className="h-full w-full appearance-none bg-white-rimac px-4 text-base text-primary-text outline-none"
              {...register('documentType')}
            >
              <option value={DOCUMENT_TYPE.dni}>DNI</option>
            </select>
            <ChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute right-4 size-5 text-black-rimac"
            />
          </div>

          <Controller
            control={control}
            name="documentNumber"
            render={({ field }) => (
              <Input
                aria-invalid={Boolean(errors.documentNumber)}
                autoComplete="off"
                className="h-full rounded-none border-0 bg-white-rimac px-4 text-base shadow-none focus-visible:ring-0"
                id="documentNumber"
                inputMode="numeric"
                maxLength={8}
                value={field.value}
                onBlur={field.onBlur}
                onChange={(event) =>
                  field.onChange(onlyDigits(event.target.value, 8))
                }
              />
            )}
          />
        </div>
        {errors.documentNumber ? (
          <p className="text-sm font-medium text-destructive">
            {errors.documentNumber.message}
          </p>
        ) : null}
      </fieldset>

      <fieldset className="space-y-2">
        <Label className="text-base font-bold text-primary-text" htmlFor="phone">
          Celular
        </Label>
        <Controller
          control={control}
          name="phone"
          render={({ field }) => (
            <Input
              aria-invalid={Boolean(errors.phone)}
              autoComplete="tel"
              className="h-12 rounded-md border-border-rimac bg-white-rimac px-4 text-base"
              id="phone"
              inputMode="numeric"
              maxLength={9}
              value={field.value}
              onBlur={field.onBlur}
              onChange={(event) =>
                field.onChange(onlyDigits(event.target.value, 9))
              }
            />
          )}
        />
        {errors.phone ? (
          <p className="text-sm font-medium text-destructive">
            {errors.phone.message}
          </p>
        ) : null}
      </fieldset>

      <fieldset className="space-y-2">
        <Controller
          control={control}
          name="acceptsPrivacy"
          render={({ field }) => (
            <div className="space-y-1">
              <div className="flex items-start gap-3">
                <Checkbox
                  aria-invalid={Boolean(errors.acceptsPrivacy)}
                  checked={field.value}
                  className="mt-1 size-4 rounded border-black-rimac bg-white-rimac text-white-rimac data-checked:bg-black-rimac"
                  id="acceptsPrivacy"
                  onBlur={field.onBlur}
                  onCheckedChange={field.onChange}
                />
                <Label
                  className="text-xs font-normal leading-6 text-primary-text"
                  htmlFor="acceptsPrivacy"
                >
                  Acepto la Política de Privacidad
                </Label>
              </div>
              {errors.acceptsPrivacy ? (
                <p className="pl-8 text-xs font-medium text-destructive">
                  {errors.acceptsPrivacy.message}
                </p>
              ) : null}
            </div>
          )}
        />

        <Controller
          control={control}
          name="acceptsCommunications"
          render={({ field }) => (
            <div className="space-y-1">
              <div className="flex items-start gap-3">
                <Checkbox
                  aria-invalid={Boolean(errors.acceptsCommunications)}
                  checked={field.value}
                  className="mt-1 size-4 rounded border-black-rimac bg-white-rimac text-white-rimac data-checked:bg-black-rimac"
                  id="acceptsCommunications"
                  onBlur={field.onBlur}
                  onCheckedChange={field.onChange}
                />
                <Label
                  className="text-xs font-normal leading-6 text-primary-text"
                  htmlFor="acceptsCommunications"
                >
                  Acepto la Política Comunicaciones Comerciales
                </Label>
              </div>
              {errors.acceptsCommunications ? (
                <p className="pl-8 text-xs font-medium text-destructive">
                  {errors.acceptsCommunications.message}
                </p>
              ) : null}
            </div>
          )}
        />
      </fieldset>

      <a
        className="w-fit text-sm font-bold text-primary-text underline underline-offset-2"
        href={EXTERNAL_LINKS.privacyPolicy}
        rel="noopener noreferrer"
        target="_blank"
      >
        Aplican Términos y Condiciones.
      </a>

      <Button
        className="py-6 px-8 rounded-4xl bg-black-rimac text-lg font-black text-white-rimac hover:bg-primary-text/90 md:self-start md:py-7 md:px-10"
        disabled={isSubmitting}
        type="submit"
      >
        {isSubmitting ? (
          <>
            <Loader2 aria-hidden="true" className="size-5 animate-spin" />
            Cotizando
          </>
        ) : (
          'Cotiza aquí'
        )}
      </Button>
    </form>
  )
}
