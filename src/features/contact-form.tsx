"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { SelectField, TextAreaField, TextField } from "@/components/form/fields";
import { Button } from "@/components/ui/button";
import { CONTACT_EMAIL } from "@/lib/site";

const topics = ["An order or download", "Selling on Martique", "A payment problem", "Report a product or review", "Something else"];
const schema = z.object({
  name: z.string().trim().min(2, "Enter your name"),
  topic: z.string().min(1, "Choose a topic"),
  message: z.string().trim().min(20, "Write at least 20 characters").max(1500, "Use 1,500 characters or fewer"),
});

/** Opens the visitor's own email app with everything filled in, so they also keep a copy. */
export function ContactForm() {
  const form = useForm<z.infer<typeof schema>>({ resolver: zodResolver(schema), defaultValues: { name: "", topic: "", message: "" } });
  return (
    <form
      noValidate
      className="grid gap-5"
      onSubmit={form.handleSubmit(({ name, topic, message }) => {
        const body = `${message}\n\n${name}`;
        window.location.assign(`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(topic)}&body=${encodeURIComponent(body)}`);
        toast.info("Your email app has the message ready", { description: `Nothing opened? Write to ${CONTACT_EMAIL}.` });
      })}
    >
      <TextField form={form} name="name" label="Name" autoComplete="name" />
      <SelectField form={form} name="topic" label="What is it about?" options={topics.map((topic) => ({ value: topic, label: topic }))} />
      <TextAreaField form={form} name="message" label="Message" rows={7} hint="For an order, add its number. It starts with MQ." />
      <Button type="submit" size="lg" className="justify-self-start">
        Open in email
      </Button>
    </form>
  );
}
