import { type AnyZodObject, z, type ZodTypeAny } from 'zod'

/** Parses search params against a query schema, coercing its numbers. */
export function parseQuery<Schema extends AnyZodObject>(
  schema: Schema,
  params: URLSearchParams
): z.SafeParseReturnType<z.input<Schema>, z.output<Schema>> {
  const shape = schema.shape as Record<string, ZodTypeAny>
  const raw = Object.fromEntries([...params].map(([key, value]) => [key, isNumber(shape[key]) ? Number(value) : value]))

  return schema.safeParse(raw)
}

function isNumber(schema: undefined | ZodTypeAny): boolean {
  if (schema instanceof z.ZodOptional || schema instanceof z.ZodNullable) return isNumber(schema.unwrap() as ZodTypeAny)
  if (schema instanceof z.ZodDefault) return isNumber(schema.removeDefault() as ZodTypeAny)

  return schema instanceof z.ZodNumber
}
