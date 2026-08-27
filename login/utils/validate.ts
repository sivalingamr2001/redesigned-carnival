import type { ZodError, ZodType } from "zod";

export type FieldErrors = Record<string, string>;

function toFieldErrors(error: ZodError): FieldErrors {
  const result: FieldErrors = {};
  for (const issue of error.issues) {
    const key = issue.path.join(".");
    if (!result[key]) result[key] = issue.message;
  }
  return result;
}

export function validate<T>(
  schema: ZodType<T>,
  value: unknown,
): { data: T; fieldErrors?: undefined } | { data?: undefined; fieldErrors: FieldErrors } {
  const result = schema.safeParse(value);
  if (result.success) return { data: result.data };
  return { fieldErrors: toFieldErrors(result.error) };
}
