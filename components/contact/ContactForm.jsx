"use client";

import Button from "@/components/ui/Button";

/* UI only: the submit is prevented, nothing is sent anywhere. */

const label = "text-xs font-medium tracking-wide text-[#775840] uppercase";

const field =
  "w-full rounded-2xl border border-taupe-9/60 bg-transparent px-4 text-[15px] tracking-[-0.01em] text-primary-14 outline-none transition-colors placeholder:text-[#A89786] focus-visible:border-primary-17";

export default function ContactForm() {
  return (
    <div className="md:rounded-4xl md:border md:border-taupe-9/70 md:bg-white-30-13 md:p-6 lg:p-10">
      <p className="text-sm font-medium tracking-[-0.03em] text-primary-17 uppercase">
        / Send a note
      </p>

      <h2 className="mt-4 text-[clamp(1.875rem,1.2rem+1.5vw,2.25rem)] leading-[1.1] font-medium tracking-[-0.04em] text-primary-14">
        How can we help?
      </h2>

      <p className="mt-5 text-base leading-[1.35] tracking-[-0.02em] text-[#57473A]">
        Tell us as much or as little as you like. There are no required fields
        beyond the three we genuinely need to write back.
      </p>

      <form
        onSubmit={(e) => e.preventDefault()}
        className="mt-6 flex flex-col gap-6"
      >
        <div className="grid gap-6 sm:grid-cols-2 sm:gap-5">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="contact-name" className={label}>
              Name
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              placeholder="Your name"
              className={`${field} h-12`}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="contact-email" className={label}>
              Email
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder="you@email.com"
              className={`${field} h-12`}
            />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="contact-message" className={label}>
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            required
            placeholder="Tell us what you’re after. If it’s a room, describe it — light, size, what’s already in it."
            className={`${field} min-h-29 resize-y py-3.5 leading-snug`}
          />
        </div>

        <Button
          type="submit"
          variant="dark"
          size="sm"
          className="h-12! w-full bg-[#2B1D14]! text-[15px]! hover:bg-primary-14!"
        >
          Send message
        </Button>

        <p className="text-[13px] leading-snug tracking-[-0.01em] text-[#978372]">
          No newsletter sign-up hidden in here. We won’t add you to anything.
        </p>
      </form>
    </div>
  );
}
