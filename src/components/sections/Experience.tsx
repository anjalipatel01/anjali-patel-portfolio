const employmentHistory = [
  {
    company: "IBM",
    role: "Application Developer",
    period: "October 2021 - Present",
    engagements: [
      {
        context: "Enterprise Automotive Application - IBM Consulting",
        period: "October 28, 2025 - Present",
        summary:
          "Contributing to frontend engineering and API integration for an enterprise automotive application through IBM Consulting. Expanded into GraphQL and AWS AppSync while learning the existing implementation and applying that knowledge to project functionality.",
        highlights: [
          "Contributed to GraphQL integrations for a PreProduction Create Workspace feature while independently learning existing schemas, APIs, documentation and subscription patterns.",
          "Took responsibility for understanding, maintaining and enhancing an existing real-time AWS AppSync implementation after its original technical owner moved out of the project.",
          "Contributed to designing frontend functionality from scratch for a Conflicts and Requirements feature, collaborating with Solution Architects, Business Analysts and SVE/backend teams as requirements evolved.",
        ],
        technologies: [
          "React",
          "TypeScript",
          "GraphQL",
          "AWS AppSync",
          "API integration",
          "BFF/API integration",
        ],
      },
      {
        context: "Cockpit / BI Platform",
        period: "October 2021 - October 2025",
        summary:
          "Worked on a web-based portal involving analytical and BI capabilities.",
        highlights: ["Contributed to frontend development for the platform."],
        technologies: ["React", "JavaScript", "TypeScript", "HTML/CSS", "Next.js"],
      },
    ],
  },
  {
    company: "Amdocs",
    role: "Software Developer",
    period: "August 2019 - October 2021",
    engagements: [
      {
        context: "Client project contexts: British Telecommunications (BT) and Vodafone Italy (VFIT)",
        period: "",
        summary:
          "Worked on client-facing web applications through Amdocs across British Telecommunications (BT) and Vodafone Italy (VFIT) project contexts.",
        highlights: [
          "Built the Excalibur web project from scratch using ReactJS, Redux, JSX, SCSS and Bootstrap.",
          "Developed reusable and modular UI components.",
          "Played a key role in the November 2020 go-live.",
        ],
        technologies: ["ReactJS", "Redux", "JSX", "SCSS", "Bootstrap"],
      },
    ],
  },
  {
    company: "Infosys Private Limited",
    role: "Senior Systems Engineer",
    period: "August 2016 - August 2019",
    engagements: [
      {
        context: "Client project contexts: Allstate and Morgan Stanley",
        period: "",
        summary:
          "Contributed to frontend application development through Infosys across Allstate and Morgan Stanley project contexts.",
        highlights: [
          "Contributed to ReactJS development, REST API integration and UI/UX work.",
          "Supported requirement gathering, analysis, design, coding and testing.",
          "Worked on application migration to ReactJS and the development of dynamic web components.",
          "Supported application maintenance, support and bug fixing.",
        ],
        technologies: ["ReactJS", "REST API integration", "UI/UX"],
      },
    ],
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-t border-[var(--border)]"
    >
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="font-mono text-xs font-medium tracking-[0.18em] text-[var(--accent-bright)]">
              EXPERIENCE
            </p>
            <h2
              id="experience-heading"
              className="font-display mt-5 max-w-md text-4xl font-semibold leading-tight tracking-[-0.025em] text-[var(--foreground)] sm:text-5xl"
            >
              10 years of professional experience building enterprise web applications.
            </h2>
          </div>

          <div className="relative border-l border-[var(--border-strong)] pl-6 sm:pl-8">
            {employmentHistory.map((employment, employmentIndex) => (
              <article
                key={employment.company}
                className={`relative ${employmentIndex === employmentHistory.length - 1 ? "" : "pb-16"}`}
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[29px] top-1 size-2 rounded-full bg-[var(--accent-bright)] shadow-[0_0_14px_rgba(34,197,94,0.8)] sm:-left-[37px]"
                />

                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
                  <div>
                    <p className="font-mono text-xs tracking-[0.14em] text-[var(--muted)]">
                      COMPANY / EMPLOYMENT
                    </p>
                    <h3 className="font-display mt-3 text-2xl font-semibold text-[var(--foreground)] sm:text-3xl">
                      {employment.company}
                    </h3>
                    <p className="mt-2 text-base text-[var(--muted)]">{employment.role}</p>
                  </div>
                      <p className="shrink-0 font-mono text-xs tracking-[0.08em] text-[var(--accent-bright)]">
                        {employment.period}
                      </p>
                </div>

                <div className="mt-8 space-y-8 border-t border-[var(--border)] pt-8">
                  {employment.engagements.map((engagement) => (
                    <section
                      key={engagement.context}
                      aria-labelledby={`${employment.company}-${engagement.context}`}
                      className="border-l border-[var(--border)] pl-5 sm:pl-6"
                    >
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                        <div>
                          <p className="font-mono text-xs tracking-[0.14em] text-[var(--cyan)]">
                            PROJECT / ENGAGEMENT
                          </p>
                          <h4
                            id={`${employment.company}-${engagement.context}`}
                            className="font-display mt-3 text-xl font-semibold text-[var(--foreground)] sm:text-2xl"
                          >
                            {engagement.context}
                          </h4>
                        </div>
                        {engagement.period ? (
                          <p className="shrink-0 font-mono text-xs tracking-[0.08em] text-[var(--muted)]">
                            {engagement.period}
                          </p>
                        ) : null}
                      </div>

                      <p className="mt-5 max-w-3xl text-base leading-8 text-[var(--muted)] sm:text-lg">
                        {engagement.summary}
                      </p>

                      {engagement.highlights.length > 0 ? (
                        <div className="mt-6">
                          <p className="font-mono text-xs tracking-[0.14em] text-[var(--muted)]">
                            KEY CONTRIBUTIONS
                          </p>
                          <ul className="mt-4 space-y-3 text-sm leading-7 text-[var(--muted)]">
                          {engagement.highlights.map((highlight) => (
                            <li key={highlight}>{highlight}</li>
                          ))}
                          </ul>
                        </div>
                      ) : null}

                      <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${engagement.context} technologies`}>
                        {engagement.technologies.map((technology) => (
                          <li
                            key={technology}
                            className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs text-[var(--foreground)]"
                          >
                            {technology}
                          </li>
                        ))}
                      </ul>
                    </section>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}