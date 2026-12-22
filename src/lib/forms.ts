import type { FieldValues, Path, UseFormReturn } from "react-hook-form";
import { toast } from "sonner";
import { ApiError } from "./api";

// Input and output types differ when a schema converts values, so the form's other types stay open.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type AnyForm<T extends FieldValues> = UseFormReturn<T, any, any>;

export const messageOf = (error: unknown) =>
  error instanceof Error && error.message ? error.message : "Something went wrong. Please try again.";

/** Puts the API's messages next to the right fields. */
export function showErrors<T extends FieldValues>(form: AnyForm<T>, error: unknown) {
  if (error instanceof ApiError) {
    for (const [field, message] of Object.entries(error.fields)) {
      form.setError(field as Path<T>, { message }, { shouldFocus: true });
    }
  }
  toast.error(messageOf(error));
}
