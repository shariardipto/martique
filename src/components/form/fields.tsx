"use client";

import { Eye, EyeOff } from "lucide-react";
import { useId, useState, type ComponentProps, type ReactNode } from "react";
import type { FieldValues, Path } from "react-hook-form";
import { Controller } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import type { AnyForm } from "@/lib/forms";
import { cn } from "@/lib/utils";

interface FieldProps {
  id: string;
  label: string;
  hint?: ReactNode;
  error?: string;
  optional?: boolean;
  className?: string;
  children: ReactNode;
}

/** Label, control, help and error, the same way in every form. */
export function Field({ id, label, hint, error, optional, className, children }: FieldProps) {
  return (
    <div className={cn("grid content-start gap-2", className)}>
      <Label htmlFor={id} className="text-[0.95rem] font-semibold">
        {label}
        {optional && <span className="font-normal text-dim"> (optional)</span>}
      </Label>
      {children}
      {error ? (
        <p id={`${id}-note`} role="alert" className="text-sm font-medium text-danger">
          {error}
        </p>
      ) : (
        hint && (
          <div id={`${id}-note`} className="text-sm text-dim">
            {hint}
          </div>
        )
      )}
    </div>
  );
}

interface Common<T extends FieldValues> {
  form: AnyForm<T>;
  name: Path<T>;
  label: string;
  hint?: ReactNode;
  optional?: boolean;
  className?: string;
}

/** The first error message for a field, also when the field is a list. */
export function errorOf<T extends FieldValues>(form: AnyForm<T>, name: Path<T>) {
  const { error } = form.getFieldState(name, form.formState);
  if (!error) return undefined;
  return error.message ?? (Array.isArray(error) ? error.find(Boolean)?.message : undefined) ?? "Please check this";
}

export function TextField<T extends FieldValues>({
  form,
  name,
  label,
  hint,
  optional,
  className,
  type = "text",
  ...input
}: Common<T> & Omit<ComponentProps<"input">, "form" | "name">) {
  const id = useId();
  const [shown, setShown] = useState(false);
  const [caps, setCaps] = useState(false);
  const error = errorOf(form, name);
  const secret = type === "password";
  return (
    <Field {...{ id, label, hint, optional, error, className }}>
      <div
        className="relative"
        data-secret={secret ? (shown ? "shown" : "hidden") : undefined}
        onKeyUp={secret ? (event) => setCaps(event.getModifierState("CapsLock")) : undefined}
      >
        <Input
          id={id}
          type={secret && shown ? "text" : type}
          aria-invalid={Boolean(error)}
          aria-describedby={error || hint ? `${id}-note` : undefined}
          className={secret ? "pr-12" : undefined}
          {...input}
          {...form.register(name, type === "number" ? { setValueAs: (v) => (v === "" || v === null ? null : Number(v)) } : {})}
        />
        {secret && (
          <button
            type="button"
            onClick={() => setShown(!shown)}
            aria-label={shown ? "Hide password" : "Show password"}
            className="absolute inset-y-0 right-0 grid w-11 place-items-center text-dim hover:text-ink"
          >
            {shown ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
          </button>
        )}
      </div>
      {caps && (
        <p role="status" className="text-sm font-medium text-warning">
          Caps Lock is on.
        </p>
      )}
    </Field>
  );
}

export function TextAreaField<T extends FieldValues>({
  form,
  name,
  label,
  hint,
  optional,
  className,
  ...input
}: Common<T> & Omit<ComponentProps<"textarea">, "form" | "name">) {
  const id = useId();
  const error = errorOf(form, name);
  return (
    <Field {...{ id, label, hint, optional, error, className }}>
      <Textarea
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error || hint ? `${id}-note` : undefined}
        {...input}
        {...form.register(name)}
      />
    </Field>
  );
}

export interface Option {
  value: string;
  label: string;
}

export function SelectField<T extends FieldValues>({
  form,
  name,
  label,
  hint,
  optional,
  className,
  options,
  placeholder = "Choose one",
}: Common<T> & { options: Option[]; placeholder?: string }) {
  const id = useId();
  const error = errorOf(form, name);
  return (
    <Field {...{ id, label, hint, optional, error, className }}>
      <Controller
        control={form.control}
        name={name}
        render={({ field }) => (
          <Select value={field.value ?? ""} onValueChange={field.onChange}>
            <SelectTrigger id={id} ref={field.ref} onBlur={field.onBlur} aria-invalid={Boolean(error)} className="w-full">
              <SelectValue placeholder={placeholder} />
            </SelectTrigger>
            <SelectContent>
              {options.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      />
    </Field>
  );
}
