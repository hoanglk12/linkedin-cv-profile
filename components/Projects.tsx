import { Badge } from '@/components/ui/badge';

interface Project {
  name: string;
  startDate: string;
  startLabel: string;
  endDate?: string;
  endLabel?: string;
  description: string;
  contributions: string[];
  tech: string[];
}

const projects: Project[] = [
  {
    name: 'Accent Group Workstream',
    startDate: '2025',
    startLabel: '2025',
    endLabel: 'Present',
    description:
      "QA for the ANZ retail workstream serving shoppers of apparel, footwear, and accessories brands including Platypus, Skechers, Hype DC, and The Athlete's Foot. QC · Team of 7–10.",
    contributions: [
      'Participate in all Scrum activities and define test scope for stories and bugs.',
      'Develop automated test scripts and perform manual testing across UI and API.',
    ],
    tech: ['Jira', 'Xray', 'Playwright', 'GraphQL', 'TypeScript', 'Bitbucket', 'CMS', 'New Relic'],
  },
  {
    name: 'Niteco – Global CMS Platforms',
    startDate: '2021',
    startLabel: '2021',
    endDate: '2025',
    endLabel: '2025',
    description:
      'Customizing popular CMS platforms into tailored websites for global brands, including Panasonic, HNK, and FF. QC · Team of 5–10.',
    contributions: [
      'Defined test scope and tested both UI and API for user stories and bugs.',
      'Built comprehensive test plans from project inception and produced weekly test reports.',
    ],
    tech: ['Azure DevOps', 'Playwright', 'Accessibility Testing', 'Manual Testing'],
  },
  {
    name: 'FTX ODC (NashTech partner) – InvestCloud',
    startDate: '2021',
    startLabel: '2021',
    description:
      'InvestCloud, a global leader in wealth technology, driving digital transformation in the financial sector. QC · Team of 5–10.',
    contributions: [
      'Defined test scope and executed testing for user stories across UI and API.',
      'Developed and maintained automated test scripts for functional UI testing.',
    ],
    tech: ['Jira', 'Selenium', 'Postman', 'Automation Testing'],
  },
  {
    name: 'Sompo Insurance – P&C Platform',
    startDate: '2019',
    startLabel: '2019',
    endDate: '2021',
    endLabel: '2021',
    description:
      "A web application built by DXC to help Sompo Insurance agents (Malaysia, Indonesia P&C, and MapLife) efficiently sell property and casualty insurance contracts. QC · Team of 10–20.",
    contributions: [
      'Developed detailed manual test cases derived from Business Requirement Documents.',
      'Collaborated with DevOps to identify, report, and monitor issues from test failures.',
    ],
    tech: ['Jira', 'Redmine', 'Selenium', 'SQL Server'],
  },
];

export default function Projects() {
  return (
    <ol role="list" className="spotlight-list stagger-list space-y-10">
      {projects.map((project) => (
        <li
          key={project.name}
          className="spotlight-card scroll-reveal-item print-break-avoid -mx-4 grid grid-cols-1 gap-1 px-4 py-3 sm:grid-cols-[10rem_1fr] sm:gap-4"
        >
          <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            <time dateTime={project.startDate}>{project.startLabel}</time>
            {project.endLabel && (
              <>
                {' — '}
                {project.endDate ? (
                  <time dateTime={project.endDate}>{project.endLabel}</time>
                ) : (
                  project.endLabel
                )}
              </>
            )}
          </p>
          <div>
            <h3 className="font-medium leading-snug text-[var(--fg-heading)]">
              {project.name}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {project.description}
            </p>
            <ul className="mt-2 list-disc space-y-2 pl-4 text-sm leading-relaxed text-muted-foreground">
              {project.contributions.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>
            <ul
              role="list"
              aria-label={`Technologies used in ${project.name}`}
              className="tag-list mt-3"
            >
              {project.tech.map((tech) => (
                <li key={tech}>
                  <Badge
                    variant="secondary"
                    className="rounded-full border border-[var(--accent-border)] bg-[var(--accent-bg)] px-3 py-1 text-xs font-medium text-[var(--accent-text)]"
                  >
                    {tech}
                  </Badge>
                </li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ol>
  );
}
