import { Check, Copy, Info } from "lucide-react";
import { type FormEvent, useId, useRef, useState } from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { contactDetails, projectTypes } from "@/lib/site-content";

import { ctaVariants } from "./cta";
import { Section } from "./section";

type Errors = Partial<Record<"name" | "email" | "message", string>>;

const fieldClass =
  "h-12 rounded-xl border-input bg-background/40 text-base text-foreground placeholder:text-muted-foreground/70";

export function Contact() {
  const id = useId();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [projectType, setProjectType] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [draft, setDraft] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const draftRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next: Errors = {};
    if (!name.trim()) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      next.email = "Please enter a valid email address.";
    if (!message.trim()) next.message = "Please tell us a little about your project.";
    setErrors(next);
    setCopied(false);
    if (Object.keys(next).length > 0) {
      setDraft(null);
      return;
    }
    setDraft(
      [
        `Name: ${name.trim()}`,
        `Email: ${email.trim()}`,
        `Project type: ${projectType || "Not specified"}`,
        "",
        message.trim(),
      ].join("\n"),
    );
  };

  const copyDraft = async () => {
    if (!draft) return;
    try {
      await navigator.clipboard.writeText(draft);
      setCopied(true);
    } catch {
      draftRef.current?.select();
    }
  };

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Start a project."
      description="Tell us what you're building. A short note about your business and what you need is enough to begin."
    >
      <div className="grid gap-4 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <aside className="reveal glass rounded-3xl p-6 sm:p-8" aria-label="Contact details">
          <h3 className="font-display text-xl font-semibold text-foreground">Direct contact</h3>
          <dl className="mt-6 space-y-5">
            {contactDetails.map((detail) => (
              <div key={detail.label}>
                <dt className="flex flex-wrap items-center gap-2 font-mono text-xs tracking-[0.2em] text-muted-foreground uppercase">
                  {detail.label}
                  {detail.isPlaceholder ? (
                    <span className="rounded-full border border-primary/50 px-2 py-0.5 text-[0.65rem] tracking-[0.15em] text-primary-glow">
                      Placeholder
                    </span>
                  ) : null}
                </dt>
                <dd className="mt-2 text-base text-foreground">{detail.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 flex gap-3 rounded-2xl border border-border bg-accent/60 p-4 text-sm leading-relaxed text-muted-foreground">
            <Info className="mt-0.5 size-4 shrink-0 text-primary-glow" aria-hidden />
            <span>
              These contact details are placeholders. The real business email and WhatsApp number
              will appear here once they are supplied.
            </span>
          </p>
        </aside>

        <div className="reveal glass rounded-3xl p-6 sm:p-8">
          <form noValidate onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor={`${id}-name`}>Name</Label>
              <Input
                id={`${id}-name`}
                name="name"
                autoComplete="name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? `${id}-name-error` : undefined}
                className={fieldClass}
              />
              {errors.name ? (
                <p id={`${id}-name-error`} className="text-sm text-destructive">
                  {errors.name}
                </p>
              ) : null}
            </div>

            <div className="space-y-2">
              <Label htmlFor={`${id}-email`}>Email</Label>
              <Input
                id={`${id}-email`}
                name="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? `${id}-email-error` : undefined}
                className={fieldClass}
              />
              {errors.email ? (
                <p id={`${id}-email-error`} className="text-sm text-destructive">
                  {errors.email}
                </p>
              ) : null}
            </div>

            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor={`${id}-type`}>Project type (optional)</Label>
              <Select value={projectType} onValueChange={setProjectType}>
                <SelectTrigger id={`${id}-type`} className={`${fieldClass} w-full data-[size=default]:h-12`}>
                  <SelectValue placeholder="Choose a service" />
                </SelectTrigger>
                <SelectContent>
                  {projectTypes.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor={`${id}-message`}>About your project</Label>
              <Textarea
                id={`${id}-message`}
                name="message"
                rows={5}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? `${id}-message-error` : undefined}
                className={`${fieldClass} h-auto min-h-32 py-3`}
              />
              {errors.message ? (
                <p id={`${id}-message-error`} className="text-sm text-destructive">
                  {errors.message}
                </p>
              ) : null}
            </div>

            <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-muted-foreground">
                This form does not send messages yet — it prepares your enquiry to copy.
              </p>
              <button type="submit" className={ctaVariants({ className: "shrink-0" })}>
                Prepare enquiry
              </button>
            </div>
          </form>

          <div role="status" aria-live="polite" className="mt-6 empty:mt-0">
            {draft ? (
              <div className="rounded-2xl border border-primary/40 bg-accent/60 p-5">
                <p className="font-medium text-foreground">Your enquiry has not been sent.</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  This form isn't connected to an inbox yet. Copy your enquiry below and send it to
                  MK TECH directly once contact details are published.
                </p>
                <label htmlFor={`${id}-draft`} className="sr-only">
                  Prepared enquiry
                </label>
                <textarea
                  id={`${id}-draft`}
                  ref={draftRef}
                  readOnly
                  value={draft}
                  rows={6}
                  className="mt-4 w-full resize-none rounded-xl border border-input bg-background/60 p-3 font-mono text-sm text-foreground"
                />
                <button
                  type="button"
                  onClick={copyDraft}
                  className={ctaVariants({ variant: "glass", size: "sm", className: "mt-3" })}
                >
                  {copied ? (
                    <Check className="size-4" aria-hidden />
                  ) : (
                    <Copy className="size-4" aria-hidden />
                  )}
                  {copied ? "Copied" : "Copy enquiry"}
                </button>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </Section>
  );
}
