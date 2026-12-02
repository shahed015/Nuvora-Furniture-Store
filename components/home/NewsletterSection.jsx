"use client";

import Button from "@/components/ui/Button";

/* UI only: submit is prevented, nothing is sent anywhere. */
export default function NewsletterSection() {
  return (
    <section
      id="newsletter-section"
      className="px-5 pt-20 pb-14 text-center md:px-5"
    >
      {/* eyebrow with side lines */}
      <p className="flex items-center justify-center gap-3 text-xs font-medium uppercase">
        <span className="h-px w-10 bg-white-30-13 md:w-14" />
        / Newsletter
        <span className="h-px w-10 bg-white-30-13 md:w-14" />
      </p>

      <h2 className="mt-8 text-[clamp(2.25rem,1rem+3.4vw,4rem)] leading-[1.05] font-medium tracking-[-0.04em]">
        Join the slow list now
      </h2>

      <p className="mx-auto mt-3 max-w-xl text-base leading-tight tracking-tight text-white-70-3">
        One considered email a month — new releases, workshop notes, and the
        occasional field trip. No noise, no daily deals.
      </p>

      <form
        onSubmit={(e) => e.preventDefault()}
        className="mx-auto mt-7 flex w-full max-w-100 items-center gap-2 rounded-full border border-white-10-4 bg-white-10-4 p-2 pl-5"
      >
        <input
          type="email"
          required
          aria-label="Email address"
          placeholder="you@email.com"
          className="min-w-0 flex-1 bg-transparent text-[15px] text-white-1 outline-none placeholder:text-white-75-6"
        />
        <Button type="submit" variant="light" size="sm" className="h-11!">
          Subscribe
        </Button>
      </form>
    </section>
  );
}
