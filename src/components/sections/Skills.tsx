const skillCategories = [
  {
    title: "Frontend Engineering",
    items: [
      "React.js",
      "JavaScript",
      "TypeScript",
      "HTML/CSS",
      "Next.js",
      "UI/UX Engineering",
      "Responsive Web Applications",
    ],
    prominence: "lg:col-span-2",
  },
  {
    title: "APIs & Application Integration",
    items: [
      "REST APIs",
      "GraphQL",
      "AWS AppSync",
      "Node.js",
      "Prisma Client",
      "tRPC",
      "Nodemailer",
    ],
    prominence: "",
  },
  {
    title: "Cloud & Data",
    items: ["AWS Core Concepts", "DynamoDB", "SQL Server", "MySQL"],
    prominence: "",
  },
  {
    title: "Supporting Frontend Technologies",
    items: ["Redux", "AngularJS", "Bootstrap", "html2pdf"],
    prominence: "",
  },
  {
    title: "Tools & Delivery",
    items: [
      "Git",
      "GitHub",
      "Bitbucket",
      "Perforce / P4V",
      "Jenkins",
      "VS Code",
      "MySQL Workbench",
    ],
    prominence: "",
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-t border-[var(--border)] bg-[var(--surface)]"
    >
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="font-mono text-xs font-medium tracking-[0.18em] text-[var(--accent-bright)]">
              SKILLS
            </p>
            <h2
              id="skills-heading"
              className="font-display mt-5 max-w-md text-4xl font-semibold leading-tight tracking-[-0.025em] text-[var(--foreground)] sm:text-5xl"
            >
              Technologies and tools I work with.
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {skillCategories.map((category) => (
              <article
                key={category.title}
                className={`border-t border-[var(--border-strong)] pt-5 ${category.prominence}`}
              >
                <h3 className="font-display text-xl font-semibold text-[var(--foreground)]">
                  {category.title}
                </h3>
                <ul className="mt-5 flex flex-wrap gap-2" aria-label={category.title}>
                  {category.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-md border border-[var(--border)] px-3 py-2 text-sm text-[var(--muted)]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}