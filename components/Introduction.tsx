import { Badge } from '@/components/ui/badge';

const skills = [
  'JavaScript',
  'TypeScript',
  'Java',
  'GraphQL',
  'REST APIs',
  'Node.js',
  'SQL Server',
  'MySQL',
  'CMS',
  'Github',
  'Postman',
  'Jira',
  'Azure Devops',
  'Insurance',
  'eCommerce',
  'CI/CD',
  'Scrum/Agile',
];

const paragraphs = [
  "I'm a Sr Quality Assurance Engineer with a passion for testing. With over 7 years of experience in the testing industry, I've had the privilege of working with various companies, building products that make a real difference in people's lives.",
  "My focus is on understanding product risk, designing effective test coverage, and creating automation where it brings real value. I collaborate closely with developers and stakeholders to turn requirements into testable acceptance criteria, reduce escaped defects, and improve release confidence.",
  "Beyond testing, I'm an active contributor to open-source projects and enjoy sharing knowledge through technical blog posts. I believe in continuous learning and staying current with the latest technologies and best practices in software testing.",
];

export default function Introduction() {
  return (
    <div className="max-w-prose">
      <div className="spotlight-list space-y-2 leading-relaxed text-muted-foreground">
        {paragraphs.map((paragraph, i) => (
          <div key={i} className="spotlight-card -mx-4 px-4 py-2">
            <p>{paragraph}</p>
          </div>
        ))}
      </div>

      <ul role="list" aria-label="Core skills" className="tag-list stagger-list pt-3">
        {skills.map((skill) => (
          <li key={skill}>
            <Badge
              variant="secondary"
              className="rounded-full border border-[var(--accent-border)] bg-[var(--accent-bg)] px-3 py-1 text-xs font-medium text-[var(--accent-text)]"
            >
              {skill}
            </Badge>
          </li>
        ))}
      </ul>
    </div>
  );
}
