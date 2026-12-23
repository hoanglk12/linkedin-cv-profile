interface CertificationItem {
  startDate: string;
  startLabel: string;
  endDate?: string;
  endLabel?: string;
  title: string;
  description: string;
}

const items: CertificationItem[] = [
  {
    startDate: '2014',
    startLabel: '2014',
    endDate: '2019',
    endLabel: '2019',
    title: "Engineer's Degree, Information Systems",
    description: 'University of Information Technology, HCM National University.',
  },
  {
    startDate: '2024',
    startLabel: '2024',
    title: 'Optimizely Certified Commerce Developer',
    description: 'Certified in Optimizely (formerly Episerver) commerce development.',
  },
  {
    startDate: '2018',
    startLabel: '2018',
    endDate: '2019',
    endLabel: '2019',
    title: 'IELTS 6.0 · TOEIC 770',
    description: 'English proficiency certifications.',
  },
];

export default function Certifications() {
  return (
    <ol role="list" className="spotlight-list stagger-list space-y-8">
      {items.map((item) => (
        <li
          key={item.title}
          className="spotlight-card scroll-reveal-item print-break-avoid -mx-4 grid grid-cols-1 gap-1 px-4 py-3 sm:grid-cols-[10rem_1fr] sm:gap-4"
        >
          <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            <time dateTime={item.startDate}>{item.startLabel}</time>
            {item.endLabel && (
              <>
                {' — '}
                {item.endDate ? (
                  <time dateTime={item.endDate}>{item.endLabel}</time>
                ) : (
                  item.endLabel
                )}
              </>
            )}
          </p>
          <div>
            <h3 className="font-medium leading-snug text-[var(--fg-heading)]">
              {item.title}
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
              {item.description}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}
