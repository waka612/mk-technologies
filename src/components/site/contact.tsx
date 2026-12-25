import { Info, Mail, MessageCircle, Phone } from "lucide-react";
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
import { contact, contactDetails, projectTypes } from "@/lib/site-content";

import { Cta, ctaVariants } from "./cta";
import { Section } from "./section";

type Errors = Partial<Record<"name" | "email" | "message", string>>;
type Channel = "whatsapp" | "email";

const fieldClass =
  "h-12 rounded-xl border-input bg-background/40 text-base text-foreground placeholder:text-muted-foreground/70";

const contactDescriptions: Record<string, string> = {
  Email: "Best for detailed project enquiries",
  "WhatsApp · 1": "Chat with our primary WhatsApp",
  "WhatsApp · 2": "Chat with our second WhatsApp",
  "Call · 1": "Call our primary contact number",
  "Call · 2": "Call our second contact number",
};

function getContactIcon(label: string) {
  if (label === "Email") return Mail;
  if (label.startsWith("WhatsApp")) return MessageCircle;
  return Phone;
}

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
        <aside className="reveal glass rounded-3xl p-5 sm:p-8" aria-label="Contact details">
          <div>
            <p className="eyebrow">REACH OUR TEAM</p>
            <h3 className="mt-3 font-display text-2xl font-semibold text-foreground">Let's talk.</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Choose the contact method that works best for you.
            </p>
          </div>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {contactDetails.map((detail) => {
              const Icon = getContactIcon(detail.label);
              return (
                <li key={detail.label} className="reveal min-w-0">
                  <a
                    href={detail.href}
                    {...(detail.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="contact-detail-card group flex min-w-0 items-center gap-3 rounded-2xl border border-border bg-background/35 p-4 transition duration-300 hover:-translate-y-0.5 hover:border-primary/50 hover:bg-accent/50"
                  >
                    <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary-glow transition group-hover:shadow-glow">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-mono text-[10px] tracking-[0.18em] text-muted-foreground uppercase">{detail.label}</span>
                      <span className="mt-1 block break-all text-sm font-semibold text-foreground">{detail.value}</span>
                      <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">{contactDescriptions[detail.label]}</span>
                    </span>
                    <span aria-hidden className="text-primary-glow opacity-70 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
                  </a>
                </li>
              );
            })}
          </ul>
          <div className="mt-6 rounded-2xl border border-border bg-background/25 p-4">
            <p className="text-xs leading-relaxed text-muted-foreground">
              Based in <span className="font-medium text-foreground">Bharuch, Gujarat, India</span>. We work with businesses looking for a clear, professional online presence.
            </p>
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
              {errors.name ? <p id={`${id}-name-error`} className="text-sm text-destructive">{errors.name}</p> : null}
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
              {errors.email ? <p id={`${id}-email-error`} className="text-sm text-destructive">{errors.email}</p> : null}
            </div>

            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor={`${id}-type`}>Project type (optional)</Label>
              <Select value={projectType} onValueChange={setProjectType}>
                <SelectTrigger id={`${id}-type`} className={`${fieldClass} w-full data-[size=default]:h-12`}>
                  <SelectValue placeholder="Choose a service" />
                </SelectTrigger>
                <SelectContent>
                  {projectTypes.map((type) => <SelectItem key={type} value={type}>{type}</SelectItem>)}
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
              {errors.message ? <p id={`${id}-message-error`} className="text-sm text-destructive">{errors.message}</p> : null}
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
                <button type="submit" name="channel" value="email" className={ctaVariants({ variant: "glass" })}>
                  <Mail className="size-4" aria-hidden />
                  Continue by email
                </button>
              </div>
            </div>
          </form>

          <div role="status" aria-live="polite" className="mt-6 empty:mt-0">
            {ready ? (
              <div className="rounded-2xl border border-primary/40 bg-accent/60 p-5">
                <p className="font-medium text-foreground">Your enquiry is ready — it has not been sent yet.</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {ready.channel === "whatsapp"
                    ? "Press send in WhatsApp to deliver it to MK Technologies."
                    : "Press send in your email app to deliver it to MK Technologies."}{" "}
                  If nothing opened,{" "}
                  <a
                    href={ready.href}
                    {...(ready.channel === "whatsapp" ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="text-foreground underline decoration-primary/50 underline-offset-4 hover:text-primary-glow"
                  >
                    {ready.channel === "whatsapp" ? "open WhatsApp here" : "open your email app here"}
                  </a>.
                </p>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </Section>
  );
}
