export default function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="border-t border-[var(--border)]"
    >
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="font-mono text-xs font-medium tracking-[0.18em] text-[var(--accent-bright)]">
              EDUCATION &amp; LEARNING
            </p>
            <h2
              id="education-heading"
              className="font-display mt-5 max-w-md text-4xl font-semibold leading-tight tracking-[-0.025em] text-[var(--foreground)] sm:text-5xl"
            >
              Foundations for thoughtful engineering work.
            </h2>
          </div>

          <div className="grid gap-10 md:grid-cols-2 md:gap-8">
            <article className="border-t border-[var(--border-strong)] pt-5">
              <p className="font-mono text-xs tracking-[0.14em] text-[var(--cyan)]">
                EDUCATION
              </p>
              <h3 className="font-display mt-5 text-2xl font-semibold text-[var(--foreground)]">
                Bachelor of Engineering
              </h3>
              <p className="mt-2 text-base text-[var(--muted)]">Information Technology</p>

              <div className="mt-8 space-y-3 text-sm leading-7 text-[var(--muted)]">
                <p>L.N.C.T. (R.G.P.V.)</p>
                <p>Bhopal, M.P., India</p>
                <p className="font-mono text-xs tracking-[0.08em] text-[var(--accent-bright)]">
                  June 2016
                </p>
                <p>GPA: 88%</p>
              </div>

              <div className="mt-10 border-t border-[var(--border)] pt-6">
                <p className="font-mono text-xs tracking-[0.14em] text-[var(--muted)]">
                  EARLIER EDUCATION
                </p>

                <div className="mt-5 space-y-7">
                  <div>
                    <h4 className="font-display text-lg font-semibold text-[var(--foreground)]">
                      Higher Secondary Education
                    </h4>
                    <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                      D.P.S. (C.B.S.E.) &middot; Jabalpur, M.P., India
                    </p>
                    <p className="mt-1 font-mono text-xs tracking-[0.06em] text-[var(--muted)]">
                      March 2012 &middot; GPA: 84.2%
                    </p>
                  </div>

                  <div>
                    <h4 className="font-display text-lg font-semibold text-[var(--foreground)]">
                      Secondary Education
                    </h4>
                    <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                      Carmel Convent (I.C.S.E.) &middot; Bishrampur, C.G., India
                    </p>
                    <p className="mt-1 font-mono text-xs tracking-[0.06em] text-[var(--muted)]">
                      March 2010 &middot; GPA: 74%
                    </p>
                  </div>
                </div>
              </div>
            </article>

            <article className="border-t border-[var(--border-strong)] pt-5">
              <p className="font-mono text-xs tracking-[0.14em] text-[var(--cyan)]">
                PROFESSIONAL LEARNING
              </p>
              <h3 className="font-display mt-5 text-2xl font-semibold text-[var(--foreground)]">
                Applied AI Specialist
              </h3>
              <p className="mt-2 text-base text-[var(--muted)]">Front-end and Mobile</p>

              <p className="mt-8 text-sm leading-7 text-[var(--muted)]">
                Completed learning focused on AI-assisted software development,
                including code generation, debugging, requirement analysis,
                documentation and AI development tools.
              </p>

              <a
                href="/Applied%20AI%20Specialist.pdf"
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex text-sm text-[var(--foreground)] underline decoration-[var(--accent)] underline-offset-4 transition-colors hover:text-[var(--accent-bright)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--cyan)]"
              >
                View Applied AI Specialist document (PDF)
              </a>

              <div className="mt-8 border-t border-[var(--border)] pt-6">
                <p className="font-mono text-xs tracking-[0.14em] text-[var(--muted)]">
                  VERIFIED CREDENTIALS
                </p>
                <ul className="mt-4 space-y-3 text-sm leading-6">
                  <li>
                    <a
                      href="https://www.credly.com/badges/cc0ad6bd-38ee-4619-bb0d-7f14cada9592/linked_in?t=ti5ppc"
                      target="_blank"
                      rel="noreferrer"
                      className="text-[var(--foreground)] underline decoration-[var(--accent)] underline-offset-4 transition-colors hover:text-[var(--accent-bright)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--cyan)]"
                    >
                      IBM Bob Intermediate
                    </a>
                    <span className="ml-2 text-[var(--muted)]">Credly badge</span>
                  </li>
                  <li>
                    <a
                      href="https://www.credly.com/badges/62a86c41-b172-42d1-914b-ba4673d0db4f/linked_in?t=ti5pgr"
                      target="_blank"
                      rel="noreferrer"
                      className="text-[var(--foreground)] underline decoration-[var(--accent)] underline-offset-4 transition-colors hover:text-[var(--accent-bright)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--cyan)]"
                    >
                      IBM Generative &amp; Agentic AI Developer
                    </a>
                    <span className="ml-2 text-[var(--muted)]">Credly badge</span>
                  </li>
                </ul>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}