const contactChannels = [
  {
    label: "EMAIL",
    value: "patelanjali930@gmail.com",
    href: "mailto:patelanjali930@gmail.com",
  },
  {
    label: "LINKEDIN",
    value: "LinkedIn profile",
    href: "https://www.linkedin.com/in/anjali-patel-bba460276/",
  },
  {
    label: "GITHUB",
    value: "GitHub profile",
    href: "https://github.com/anjalipatel01",
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-[var(--border)] bg-[var(--surface)]"
    >
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-20">
          <div>
            <p className="font-mono text-xs font-medium tracking-[0.18em] text-[var(--accent-bright)]">
              CONTACT / HIRE ME
            </p>
            <h2
              id="contact-heading"
              className="font-display mt-5 max-w-2xl text-5xl font-semibold leading-[1.02] tracking-[-0.03em] text-[var(--foreground)] sm:text-6xl"
            >
              Let&apos;s build something useful.
            </h2>
            <p className="mt-8 max-w-xl text-base leading-8 text-[var(--muted)] sm:text-lg">
              I&apos;m interested in frontend engineering, modern web applications,
              AI-assisted development, and opportunities where technology can solve
              real problems.
            </p>
            <a
              href="mailto:patelanjali930@gmail.com"
              className="mt-10 inline-flex min-h-12 items-center justify-center rounded-md bg-[var(--accent)] px-5 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-bright)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--cyan)]"
            >
              Let&apos;s connect <span aria-hidden="true" className="ml-2">&rarr;</span>
            </a>
          </div>

          <address className="not-italic">
            <dl className="border-t border-[var(--border-strong)]">
              {contactChannels.map((channel) => (
                <div
                  key={channel.label}
                  className="grid gap-2 border-b border-[var(--border)] py-5 sm:grid-cols-[7rem_1fr] sm:items-center sm:gap-5"
                >
                  <dt className="font-mono text-xs tracking-[0.14em] text-[var(--muted)]">
                    {channel.label}
                  </dt>
                  <dd>
                    <a
                      href={channel.href}
                      target={channel.href.startsWith("http") ? "_blank" : undefined}
                      rel={channel.href.startsWith("http") ? "noreferrer" : undefined}
                      className="break-words text-sm text-[var(--foreground)] underline decoration-[var(--accent)] underline-offset-4 transition-colors hover:text-[var(--accent-bright)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--cyan)]"
                    >
                      {channel.value}
                    </a>
                  </dd>
                </div>
              ))}
              <div className="grid gap-2 py-5 sm:grid-cols-[7rem_1fr] sm:items-center sm:gap-5">
                <dt className="font-mono text-xs tracking-[0.14em] text-[var(--muted)]">
                  LOCATION
                </dt>
                <dd className="text-sm text-[var(--foreground)]">India &middot; Open to Remote</dd>
              </div>
            </dl>
          </address>
        </div>
      </div>
    </section>
  );
}