"use client";

import { useForm } from "react-hook-form";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { SITE } from "@/data/site";
import { cn } from "@/lib/utils";

type ContactFormValues = {
  name: string;
  email: string;
  phone?: string;
  interest: string;
  message: string;
};

const fieldClass =
  "focus-ring w-full rounded-2xl border border-[var(--card-border)] bg-[var(--card)] px-4 py-3.5 text-sm text-[var(--foreground)] placeholder:text-[var(--muted)]";

export function ContactSection({ compact }: { compact?: boolean }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitSuccessful, isSubmitting },
  } = useForm<ContactFormValues>({
    defaultValues: { interest: "Membership" },
  });

  const onSubmit = handleSubmit(async () => {
    await new Promise((r) => setTimeout(r, 600));
    reset({ interest: "Membership" });
  });

  return (
    <section className={cn("py-24", compact && "pt-8")} id="contact">
      <Container>
        {!compact ? (
          <SectionHeading
            eyebrow="Contact"
            title="Start the conversation"
            description="Tour the floor, ask about plans, or book an intro session. We respond within one business day."
          />
        ) : null}
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal>
            <div className="glass h-full rounded-2xl p-8">
              <h3 className="font-display text-3xl font-bold text-[var(--foreground)]">
                Visit PeakFit
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
                Walk in for a tour or reach out—our team is ready to map your first week.
              </p>
              <ul className="mt-8 space-y-5 text-sm text-[var(--muted)]">
                <li className="flex gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-peak" />
                  <span>
                    {SITE.address}
                    <br />
                    {SITE.city}
                  </span>
                </li>
                <li className="flex gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-peak" />
                  <a href={`tel:${SITE.phone.replace(/[^\d+]/g, "")}`} className="hover:text-peak">
                    {SITE.phone}
                  </a>
                </li>
                <li className="flex gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-peak" />
                  <a href={`mailto:${SITE.email}`} className="hover:text-peak">
                    {SITE.email}
                  </a>
                </li>
              </ul>
              <div className="mt-10 rounded-2xl border border-peak/20 bg-peak/10 p-5">
                <p className="text-xs uppercase tracking-[0.2em] text-peak">Hours</p>
                <p className="mt-2 text-sm text-[var(--foreground)]">
                  Member access 24/7
                  <br />
                  Staffed coaching 6 AM – 10 PM daily
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <form
              onSubmit={onSubmit}
              noValidate
              className="glass rounded-2xl p-6 sm:p-8"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm text-[var(--muted)]">
                    Name
                  </label>
                  <input
                    id="name"
                    className={fieldClass}
                    placeholder="Your name"
                    {...register("name", { required: "Name is required" })}
                  />
                  {errors.name ? (
                    <p className="mt-1 text-xs text-red-400">{errors.name.message}</p>
                  ) : null}
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block text-sm text-[var(--muted)]">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    className={fieldClass}
                    placeholder="you@email.com"
                    {...register("email", {
                      required: "Email is required",
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: "Enter a valid email",
                      },
                    })}
                  />
                  {errors.email ? (
                    <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>
                  ) : null}
                </div>
                <div>
                  <label htmlFor="phone" className="mb-2 block text-sm text-[var(--muted)]">
                    Phone
                  </label>
                  <input
                    id="phone"
                    className={fieldClass}
                    placeholder="Optional"
                    {...register("phone")}
                  />
                </div>
                <div>
                  <label htmlFor="interest" className="mb-2 block text-sm text-[var(--muted)]">
                    Interest
                  </label>
                  <select
                    id="interest"
                    className={fieldClass}
                    {...register("interest", { required: true })}
                  >
                    <option>Membership</option>
                    <option>Personal Coaching</option>
                    <option>Tour / Day Pass</option>
                    <option>Corporate</option>
                  </select>
                </div>
              </div>
              <div className="mt-4">
                <label htmlFor="message" className="mb-2 block text-sm text-[var(--muted)]">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={5}
                  className={cn(fieldClass, "resize-y")}
                  placeholder="Tell us about your goals..."
                  {...register("message", {
                    required: "Message is required",
                    minLength: { value: 10, message: "Please share a bit more" },
                  })}
                />
                {errors.message ? (
                  <p className="mt-1 text-xs text-red-400">{errors.message.message}</p>
                ) : null}
              </div>
              {isSubmitSuccessful ? (
                <p className="mt-4 text-sm text-peak" role="status">
                  Message sent. We&apos;ll be in touch soon.
                </p>
              ) : null}
              <Button type="submit" className="mt-6" disabled={isSubmitting}>
                {isSubmitting ? "Sending..." : "Send Message"}
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

export function CTASection() {
  return (
    <section className="py-16">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-peak/20 bg-gradient-to-br from-peak/20 via-[var(--card)] to-transparent px-8 py-14 text-center sm:px-16">
            <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-peak/25 blur-3xl" />
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-peak">
              Ready when you are
            </p>
            <h2 className="mx-auto mt-4 max-w-2xl font-display text-4xl font-bold tracking-tight text-[var(--foreground)] sm:text-5xl">
              Reach your peak.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[var(--muted)]">
              Join PeakFit and train in an environment built for focus, progress, and lasting strength.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button href="/membership" size="lg">
                Start Your Journey
              </Button>
              <Button href="/contact" variant="secondary" size="lg">
                Book a Tour
              </Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
