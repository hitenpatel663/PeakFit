"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { SITE, stats } from "@/data/site";

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="relative min-h-[100svh] overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=2000&q=80"
          alt="Athlete training at PeakFit"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[70%_center]"
        />
        <div
          className="absolute inset-0"
          style={{ background: "var(--hero-overlay)" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--background)] via-transparent to-transparent" />
      </div>

      {!reduce ? (
        <>
          <motion.div
            className="pointer-events-none absolute -left-20 top-24 h-72 w-72 rounded-full bg-peak/20 blur-3xl"
            animate={{ y: [0, 30, 0], x: [0, 20, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="pointer-events-none absolute bottom-32 right-10 h-56 w-56 rounded-full bg-peak/15 blur-3xl"
            animate={{ y: [0, -24, 0], scale: [1, 1.15, 1] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />
        </>
      ) : null}

      <Container className="relative flex min-h-[100svh] flex-col justify-center pb-36 pt-28">
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-display text-4xl font-bold tracking-tight text-[var(--foreground)] sm:text-5xl md:text-6xl"
        >
          {SITE.name}
          <span className="text-peak">.</span>
        </motion.p>

        <motion.h1
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08 }}
          className="mt-4 max-w-3xl font-display text-5xl font-bold leading-[0.95] tracking-tight text-[var(--foreground)] sm:text-7xl lg:text-8xl"
        >
          Train Hard.
          <br />
          <span className="light-gradient-text">Live Strong.</span>
        </motion.h1>

        <motion.p
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.16 }}
          className="mt-6 max-w-xl text-base leading-relaxed text-[var(--muted)] sm:text-lg"
        >
          {SITE.description}
        </motion.p>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.24 }}
          className="mt-9 flex flex-wrap gap-4"
        >
          <Button href="/membership" size="lg">
            Start Your Journey
            <ArrowRight className="h-4 w-4" />
          </Button>
          <Button href="/membership" variant="secondary" size="lg">
            Explore Membership
          </Button>
        </motion.div>
      </Container>

      <div className="absolute inset-x-0 bottom-0 border-t border-[var(--card-border)] bg-[var(--nav)] backdrop-blur-xl">
        <Container>
          <div className="grid grid-cols-2 gap-6 py-6 md:grid-cols-4 md:gap-4">
            {stats.map((stat) => (
              <div key={stat.id} className="text-center md:text-left">
                <p className="font-display text-3xl font-bold text-[var(--foreground)] sm:text-4xl">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-1 text-xs uppercase tracking-[0.18em] text-[var(--muted)]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </div>
    </section>
  );
}
