const highlights = [
  {
    number: "01",
    title: "Frontend Engineering",
    technologies: "React &bull; TypeScript &bull; Next.js",
    description:
      "Building responsive and maintainable interfaces for enterprise applications.",
  },
  {
    number: "02",
    title: "API & Integration",
    technologies: "REST &bull; GraphQL &bull; AWS AppSync",
    description:
      "Connecting frontend experiences with modern APIs and integration patterns.",
  },
  {
    number: "03",
    title: "Ownership & Collaboration",
    technologies: "Requirements &rarr; Implementation &rarr; Delivery",
    description:
      "Working across technical and business teams to understand requirements, solve problems and deliver usable solutions.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-t border-[var(--border)] bg-[var(--surface)]"
    >
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="font-mono text-xs font-medium tracking-[0.18em] text-[var(--accent-bright)]">
              ABOUT / PROFESSIONAL PROFILE
            </p>
            <h2
              id="about-heading"
              className="font-display mt-5 max-w-md text-4xl font-semibold leading-tight tracking-[-0.025em] text-[var(--foreground)] sm:text-5xl"
            >
              Building thoughtful, reliable web experiences.
            </h2>
          </div>

          <div className="max-w-3xl text-base leading-8 text-[var(--muted)] sm:text-lg">
            <p>
              I&apos;m a Frontend Software Developer with 10 years of IT experience,
              focused on building responsive, maintainable and user-centered web
              applications.
            </p>
            <p className="mt-6">
              My core experience is in frontend engineering with React, JavaScript,
              TypeScript, HTML/CSS and modern web technologies. Over time, I&apos;ve
              also expanded into API integration, GraphQL and AWS AppSync, giving me
              a broader understanding of how frontend applications connect with the
              systems behind them.
            </p>
            <p className="mt-6">
              I enjoy working through complex requirements, learning unfamiliar
              technologies and turning business needs into practical, scalable user
              experiences. I value clean implementation, collaboration and taking
              ownership of the work from understanding the problem through delivery.
            </p>
          </div>
        </div>

        <div className="mt-16 grid border-t border-[var(--border)] md:grid-cols-3">
          {highlights.map((highlight) => (
            <article
              key={highlight.number}
              className="border-b border-[var(--border)] py-7 md:border-b-0 md:border-r md:px-7 md:first:pl-0 md:last:border-r-0 md:last:pr-0"
            >
              <p className="font-mono text-xs tracking-[0.16em] text-[var(--accent-bright)]">
                {highlight.number}
              </p>
              <h3 className="font-display mt-6 text-xl font-semibold text-[var(--foreground)]">
                {highlight.title}
              </h3>
              <p
                className="mt-3 text-xs font-medium tracking-[0.08em] text-[var(--cyan)]"
                dangerouslySetInnerHTML={{ __html: highlight.technologies }}
              />
              <p className="mt-5 max-w-xs text-sm leading-7 text-[var(--muted)]">
                {highlight.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}