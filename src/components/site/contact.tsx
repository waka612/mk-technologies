import { Info, Mail, MessageCircle } from "lucide-react";
import { type FormEvent, useId, useState } from "react";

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
import { brand, contact, contactDetails, projectTypes } from "@/lib/site-content";

import { Cta, ctaVariants } from "./cta";
import { Section } from "./section";

type Errors = Partial<Record<"name" | "email" | "message", string>>;
type Channel = "whatsapp" | "email";

const fieldClass =
  "h-12 rounded-xl border-input bg-background/40 text-base text-foreground placeholder:text-muted-foreground/70";

export function Contact() {
  const id = useId();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [projectType, setProjectType] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [ready, setReady] = useState<{ channel: Channel; href: string } | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const submitter = (event.nativeEvent as SubmitEvent).submitter;
    const channel: Channel =
      submitter instanceof HTMLButtonElement && submitter.value === "email" ? "email" : "whatsapp";

    const next: Errors = {};
    if (!name.trim()) next.name = "Please enter your name.";
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      next.email = "Please enter a valid email address.";
    if (!message.trim()) next.message = "Please tell us a little about your project.";
    setErrors(next);
    if (Object.keys(next).length > 0) {
      setReady(null);
      return;
    }

    const text = [
      `Name: ${name.trim()}`,
      ...(email.trim() ? [`Email: ${email.trim()}`] : []),
      `Project type: ${projectType || "Not specified"}`,
      "",
      message.trim(),
    ].join("\n");

    const href =
      channel === "whatsapp"
        ? `${contact.whatsappHref}?text=${encodeURIComponent(text)}`
        : `${contact.emailHref}?subject=${encodeURIComponent("New project enquiry")}&body=${encodeURIComponent(text)}`;

    setReady({ channel, href });
    if (channel === "whatsapp") window.open(href, "_blank", "noopener,noreferrer");
    else window.location.href = href;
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
                <dt className="font-mono text-xs tracking-[0.2em] text-muted-foreground uppercase">
                  {detail.label}
                </dt>
                <dd className="mt-2 text-base break-words text-foreground">
                  {detail.href ? (
                    <a
                      href={detail.href}
                      {...(detail.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="underline decoration-primary/50 underline-offset-4 transition-colors hover:text-primary-glow"
                    >
                      {detail.value}
                    </a>
                  ) : (
                    detail.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 flex flex-col gap-3">
            <Cta href={contact.whatsappHref} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="size-4" aria-hidden />
              Chat on WhatsApp
            </Cta>
            <Cta href={contact.emailHref} variant="glass">
              <Mail className="size-4" aria-hidden />
              Email us
            </Cta>
          </div>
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
              <Label htmlFor={`${id}-email`}>Email (optional)</Label>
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

            <div className="flex flex-col gap-4 sm:col-span-2">
              <p className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                <Info className="mt-0.5 size-4 shrink-0 text-primary-glow" aria-hidden />
                <span>
                  This form doesn't send anything on its own. It opens WhatsApp or your email app
                  with your enquiry filled in, and you press send there.
                </span>
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <button type="submit" name="channel" value="whatsapp" className={ctaVariants()}>
                  <MessageCircle className="size-4" aria-hidden />
                  Continue on WhatsApp
                </button>
                <button
                  type="submit"
                  name="channel"
                  value="email"
                  className={ctaVariants({ variant: "glass" })}
                >
                  <Mail className="size-4" aria-hidden />
                  Continue by email
                </button>
              </div>
            </div>
          </form>

          <div role="status" aria-live="polite" className="mt-6 empty:mt-0">
            {ready ? (
              <div className="rounded-2xl border border-primary/40 bg-accent/60 p-5">
                <p className="font-medium text-foreground">
                  Your enquiry is ready — it has not been sent yet.
                </p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {ready.channel === "whatsapp"
                    ? `Press send in WhatsApp to deliver it to ${brand.name}.`
                    : `Press send in your email app to deliver it to ${brand.name}.`}{" "}
                  If nothing opened,{" "}
                  <a
                    href={ready.href}
                    {...(ready.channel === "whatsapp"
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="text-foreground underline decoration-primary/50 underline-offset-4 hover:text-primary-glow"
                  >
                    {ready.channel === "whatsapp" ? "open WhatsApp here" : "open your email app here"}
                  </a>
                  .
                </p>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </Section>
  );
}
