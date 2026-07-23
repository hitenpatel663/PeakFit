import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden pt-24">
      <div className="mesh-bg pointer-events-none absolute inset-0" />
      <Container className="relative text-center">
        <p className="font-display text-8xl font-bold text-peak sm:text-9xl">404</p>
        <h1 className="mt-4 font-display text-4xl font-bold text-[var(--foreground)] sm:text-5xl">
          Page not found
        </h1>
        <p className="mx-auto mt-4 max-w-md text-[var(--muted)]">
          This route doesn&apos;t exist—but your next workout still does. Head back to PeakFit.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button href="/">Back Home</Button>
          <Button href="/contact" variant="secondary">
            Contact Us
          </Button>
        </div>
        <p className="mt-10 text-sm text-[var(--muted)]">
          Or explore{" "}
          <Link href="/programs" className="text-peak hover:underline">
            programs
          </Link>{" "}
          and{" "}
          <Link href="/membership" className="text-peak hover:underline">
            membership
          </Link>
          .
        </p>
      </Container>
    </section>
  );
}
