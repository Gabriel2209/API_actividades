import z from 'zod'

const taskSchema = z.object({
  title: z
    .string({ error: 'El título debe ser un texto y es obligatorio' })
    .trim()
    .min(3, 'El titulo debe ser de 3 caractes como minimo')
    .max(100, 'El titulo debe ser de 100 caractes como maximo'),

  description: z
    .string({ error: 'La descripción debe ser un texto y es obligatoria' })
    .trim()
    .min(5, 'La Descripcion debe ser de 5 caracteres minimos')
    .max(500, 'La Descripcion es muy larga'),

  date: z
    .string({ error: 'La fecha debe ser un texto con formato YYYY-MM-DD' })
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Formato de fecha invalido (usa YYYY-MM-DD)')
    .refine((value) => {
      const [year, month, day] = value.split('-').map(Number)
      const date = new Date(Date.UTC(year, month - 1, day))
      return date.getUTCFullYear() === year &&
        date.getUTCMonth() === month - 1 &&
        date.getUTCDate() === day
    }, 'La fecha no existe'),

  time: z
    .string({ error: 'La hora debe ser un texto con formato HH:MM' })
    .regex(/^([01]\d|2[0-3]):([0-5]\d)$/, 'Formato de hora invalido, (usa HH:MM)'),

  priority: z
    .enum(['Alta', 'Media', 'Baja'], {
      error: 'La prioridad debe ser "Alta", "Media" o "Baja"'
    }),
  status: z
    .enum(['pendiente', 'completado'])

})
export function taskValidator (object) {
  return taskSchema.safeParse(object)
}
export function taskValidatorPartial (object) {
  return taskSchema.partial().refine(
    (value) => Object.keys(value).length > 0,
    'Debes enviar al menos un campo para actualizar'
  ).safeParse(object)
}
