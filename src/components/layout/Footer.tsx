"use client";

import { useForm } from "react-hook-form";
import Link from "next/link";
import { Camera, Mail, MapPin, Phone, Share2, Video } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { navLinks, SITE } from "@/data/site";

type NewsletterForm = {
  email: string;
};

export function Footer() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitSuccessful },
  } = useForm<NewsletterForm>();

  const onSubmit = handleSubmit(() => {
    reset();
  });

  return (
    <footer className="relative mt-24 border-t border-[var(--card-border)] bg-[var(--background)]">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-peak/50 to-transparent" />
      <Container className="py-16">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <Link
              href="/"
              className="font-display text-3xl font-bold tracking-tight text-[var(--foreground)]"
            >
              {SITE.name}
              <span className="text-peak">.</span>
            </Link>
            <p className="mt-2 text-lg font-medium text-peak">{SITE.tagline}</p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[var(--muted)]">
              Premium fitness & wellness for people who train with purpose.
              Expert coaching. Modern equipment. Results that last.
            </p>
            <div className="mt-6 flex gap-3">
              {[
                { Icon: Camera, label: "Instagram" },
                { Icon: Share2, label: "X" },
                { Icon: Video, label: "YouTube" },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--card-border)] text-[var(--muted)] transition hover:border-peak hover:text-peak"
                  aria-label={label}
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--foreground)]">
              Explore
            </h3>
            <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[var(--muted)] transition hover:text-peak"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--foreground)]">
              Newsletter
            </h3>
            <p className="mt-5 text-sm text-[var(--muted)]">
              Training tips, member stories, and PeakFit drops—straight to your inbox.
            </p>
            <form onSubmit={onSubmit} className="mt-4 space-y-3" noValidate>
              <label className="sr-only" htmlFor="newsletter-email">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                placeholder="you@email.com"
                className="focus-ring w-full rounded-full border border-[var(--card-border)] bg-[var(--card)] px-5 py-3 text-sm text-[var(--foreground)] placeholder:text-[var(--muted)]"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Enter a valid email",
                  },
                })}
              />
              {errors.email ? (
                <p className="text-xs text-red-400">{errors.email.message}</p>
              ) : null}
              {isSubmitSuccessful ? (
                <p className="text-xs text-peak">You&apos;re on the list. Welcome.</p>
              ) : null}
              <Button type="submit" className="w-full">
                Subscribe
              </Button>
            </form>
          </div>
        </div>

        <div className="mt-14 grid gap-4 border-t border-[var(--card-border)] pt-8 text-sm text-[var(--muted)] sm:grid-cols-3">
          <p className="inline-flex items-center gap-2">
            <MapPin className="h-4 w-4 text-peak" />
            {SITE.address}, {SITE.city}
          </p>
          <a
            href={`mailto:${SITE.email}`}
            className="inline-flex items-center gap-2 transition hover:text-peak"
          >
            <Mail className="h-4 w-4 text-peak" />
            {SITE.email}
          </a>
          <a
            href={`tel:${SITE.phone.replace(/[^\d+]/g, "")}`}
            className="inline-flex items-center gap-2 transition hover:text-peak"
          >
            <Phone className="h-4 w-4 text-peak" />
            {SITE.phone}
          </a>
        </div>

        <p className="mt-8 text-center text-xs text-[var(--muted)]">
          © {new Date().getFullYear()} {SITE.name}. All rights reserved.
        </p>
      </Container>
    </footer>
  );
}
