import { Badge } from '@/components/ui/badge';

interface Role {
  id: string;
  company: string;
  title: string;
  startDate: string;
  startLabel: string;
  endDate?: string;
  endLabel: string;
  highlights: string[];
  tech: string[];
}

const roles: Role[] = [
  {
    id: 'accent-group',
    company: 'Accent Group Limited – Offshore Team',
    title: 'Sr Quality Engineer',
    startDate: '2025',
    startLabel: '2025',
    endLabel: 'Present',
    highlights: [
      'Lead QA effort and strategy for the assigned workstream serving well-known apparel and footwear brands in the ANZ market.',
      "Establish and refine the testing workflow, recommending approaches that fit the project's specific context.",
      'Pilot the Playwright Automation Framework to streamline API and UI testing, reducing manual testing effort by 20%.',
    ],
    tech: ['Playwright', 'GraphQL', 'TypeScript', 'Jira', 'Xray'],
  },
  {
    id: 'niteco',
    company: 'Niteco Ltd VN',
    title: 'Quality Engineer',
    startDate: '2021',
    startLabel: '2021',
    endDate: '2025',
    endLabel: '2025',
    highlights: [
      'Improved defect density by 20% using shift-left testing.',
      'Reduced testing time by 15% by creating comprehensive test plans.',
      'Delivered successful sprint demos to clients, enhancing client satisfaction and project transparency.',
    ],
    tech: ['Azure DevOps', 'Playwright', 'Accessibility Testing'],
  },
  {
    id: 'nashtech',
    company: 'NashTech Vietnam (a division of Harvey Nash)',
    title: 'Quality Engineer',
    startDate: '2021-03',
    startLabel: 'MAR',
    endDate: '2021-12',
    endLabel: 'DEC 2021',
    highlights: [
      'Automated 50+ test cases, reducing manual testing effort by 30%.',
      'Collaborated with developers to reproduce and resolve high-priority defects, improving product stability.',
      'Delivered on-time testing for all user stories in a fast-paced agile environment.',
    ],
    tech: ['Jira', 'Selenium', 'Postman'],
  },
  {
    id: 'dxc',
    company: 'DXC Vietnam',
    title: 'Professional Product Test',
    startDate: '2018',
    startLabel: '2018',
    endDate: '2021',
    endLabel: '2021',
    highlights: [
      'Implemented and maintained automation scripts, reducing testing effort by 20%.',
      'Enhanced defect resolution efficiency by working closely with DevOps engineers and developers.',
      'Mentored 2 newcomers, ensuring they achieved full productivity within their first month.',
    ],
    tech: ['Jira', 'Redmine', 'Selenium', 'SQL Server'],
  },
];

export default function Experience() {
  return (
    <ol role="list" className="spotlight-list stagger-list space-y-10">
      {roles.map((role) => (
        <li
          key={role.id}
          className="spotlight-card scroll-reveal-item print-break-avoid -mx-4 grid grid-cols-1 gap-1 px-4 py-3 sm:grid-cols-[10rem_1fr] sm:gap-4"
        >
          <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            <time dateTime={role.startDate}>{role.startLabel}</time>
            {' — '}
            {role.endDate ? (
              <time dateTime={role.endDate}>{role.endLabel}</time>
            ) : (
              role.endLabel
            )}
          </p>
          <div>
            <h3 className="font-medium leading-snug text-[var(--fg-heading)]">
              {role.title} <span className="text-muted-foreground">· {role.company}</span>
            </h3>
            <ul className="mt-2 list-disc space-y-2 pl-4 text-sm leading-relaxed text-muted-foreground">
              {role.highlights.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>
            <ul
              role="list"
              aria-label={`Technologies used at ${role.company}`}
              className="tag-list mt-3"
            >
              {role.tech.map((tech) => (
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
