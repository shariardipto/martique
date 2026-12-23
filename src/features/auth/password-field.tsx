"use client";

import { Check } from "lucide-react";
import { useId } from "react";
import { useWatch, type FieldValues, type Path, type UseFormReturn } from "react-hook-form";
import { TextField } from "@/components/form/fields";
import { passwordRules } from "@/lib/auth/validation";
import { cn } from "@/lib/utils";

/** A field for a new password, with its rules. Each gets a tick as soon as it is met. */
export function NewPasswordField<T extends FieldValues>({ form, name, label }: { form: UseFormReturn<T>; name: Path<T>; label: string }) {
  const rules = useId();
  const value = String(useWatch({ control: form.control, name }) ?? "");
  return (
    <div className="grid gap-2">
      <TextField form={form} name={name} label={label} type="password" autoComplete="new-password" aria-describedby={rules} />
      <ul id={rules} className="flex flex-wrap gap-x-2 gap-y-1 text-[0.8rem] text-dim sm:gap-x-4 sm:text-sm">
        {passwordRules.map(({ label: rule, test }) => {
          const done = test(value);
          return (
            <li key={rule} className={cn("flex items-center gap-1 sm:gap-1.5", done && "font-medium text-success")}>
              <Check className={cn("size-3.5 sm:size-4", !done && "opacity-25")} aria-hidden />
              {rule}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
