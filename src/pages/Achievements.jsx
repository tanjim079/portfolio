const certifications = [
  { title: 'AI Fluency: Framework & Foundations by ANTHROPIC', image: '/AI Fluency.jpg' },
  { title: 'DriveSafe: Intelligent Vehicle Safety and Tracking System', image: '/DriveSafe.png' },
  { title: 'Programming Fundamental by Grameenphone LTD.', image: '/Programming Fundamental.jpg' },
  { title: 'Aptis for Teens - Preparation Course', image: '/Aptis for Teens.jpg' },
  { title: 'Financial Inclusion: Engaging and Inspiring Youth in Banking', image: '/Financial Inclusion.jpg' },
  { title: 'CSE/ECE/ETE Job Sector after Engineering', image: '/CSEECEETE Job Sector after Engineering.png' }
];

const activities = [
  'Organizing Secretary - Notre Dame College Association of RUET',
  'Design Secretary - RUET ETE Club',
  'Graphics Design Team Lead - Notre Dame College Association of RUET',
  'Logistics Team Lead - Notre Dame College Association of RUET',
  'Assistant Organizing Secretary - Notre Dame College Association of RUET',
  'Former IT Lead - Tarunner Proyas, Bonpara, Natore (Local Voluntary Organization)',
  'Former Campus Ambassador - Trimatrik Rosikota',
  'Former Executive Member - Photographic Society of RUET',
  'Former Member - Notre Dame English Club'
];

export default function Achievements() {
  return (
    <div className="space-y-14">
      <div>
        <h3 className="mb-4 text-lg font-medium leading-7">Certifications</h3>
        <ul className="rows-tight">
          {certifications.map(({ title, image }) => (
            <li key={title} className="flex items-baseline justify-between gap-6">
              <span>{title}</span>
              <a
                href={encodeURI(image)}
                target="_blank"
                rel="noreferrer"
                aria-label={`View certificate: ${title}`}
                className="link shrink-0 text-sm"
              >
                View
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-muted">
          Detailed certificates, credentials, and endorsements are on{' '}
          <a
            href="https://linkedin.com/in/sheikhtanjimahmed"
            target="_blank"
            rel="noreferrer"
            className="link text-ink"
          >
            my LinkedIn profile
          </a>
          .
        </p>
      </div>

      <div>
        <h3 className="mb-4 text-lg font-medium leading-7">Extra-curricular activities</h3>
        <ul className="rows-tight">
          {activities.map((activity) => {
            const [role, organization] = activity.split(' - ');
            return (
              <li key={activity} className="grid gap-x-8 gap-y-1 sm:grid-cols-2">
                <span>{role}</span>
                <span className="text-muted">{organization}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
