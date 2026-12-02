"use client";

import Button from "@/components/ui/Button";

/* UI only: submit is prevented, nothing is sent anywhere. */
export default function NewsletterSection() {
  return (
    <section
      id="newsletter-section"
      className="px-5 pt-16 pb-16 text-center md:px-10 md:pt-24 md:pb-20"
    >
      {/* eyebrow with side lines */}
      <p className="flex items-center justify-center gap-3 text-xs font-medium tracking-wide uppercase md:text-[13px]">
        <span className="h-px w-10 bg-white-30-13 md:w-14" />
        / Newsletter
        <span className="h-px w-10 bg-white-30-13 md:w-14" />
      </p>

      <h2 className="mt-5 text-section font-medium">Join the slow list now</h2>

      <p className="mx-auto mt-4 max-w-xl text-sm leading-snug tracking-tight text-white-70-3 md:text-[15px]">
        One considered email a month — new releases, workshop notes, and the
        occasional field trip. No noise, no daily deals.
      </p>

      <form
        onSubmit={(e) => e.preventDefault()}
        className="mx-auto mt-8 flex w-full max-w-100 items-center gap-2 rounded-full border border-white-10-4 bg-white-10-4 p-2 pl-5"
      >
        <input
          type="email"
          required
          aria-label="Email address"
          placeholder="you@email.com"
          className="min-w-0 flex-1 bg-transparent text-sm text-white-1 outline-none placeholder:text-white-60-2"
        />
        <Button type="submit" variant="light" size="xs">
          Subscribe
        </Button>
      </form>
    </section>
  );
}
