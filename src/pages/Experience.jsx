const experiences = [
  {
    id: 1,
    role: "Product Development Engineer",
    company: "Ukil Chamber – Legal Consultation Platform",
    location: "Remote",
    duration: "February 2026 - Present",
    description: [
      "Designed and developed a full-stack web application connecting clients with lawyers through appointment booking and real-time communication.",
      "Engineered role-based authentication, scheduling, availability management, and secure document sharing using Supabase services.",
      "Optimized the application with a responsive React frontend, PostgreSQL database, and real-time synchronization for an improved user experience."
    ],
    tech: ["React.js", "Supabase", "JavaScript"]
  },
  {
    id: 2,
    role: "Front-end AI Engineer",
    company: "FlyRank AI",
    location: "Chicago (Remote)",
    duration: "July 2026 - Present",
    description: [
      "Developing and maintaining user-facing features using React.js and Tailwind CSS.",
      "Integrating AI-powered backend tools to enhance frontend functionalities.",
      "Collaborating with the design team to create modern, intuitive UI/UX for AI products."
    ],
    tech: ["React.js", "Tailwind CSS", "AI Tools API"]
  },
  {
    id: 3,
    role: "Intern - Web Development",
    company: "CodeAlpha",
    location: "Lucknow (Remote)",
    duration: "June 2026 - August 2026",
    description: [
      "Working on full-stack web applications to solve business problems.",
      "Building responsive front-end interfaces and connecting them to robust backend services.",
      "Participating in code reviews and agile development processes."
    ],
    tech: ["React.js", "Node.js", "Supabase", "JavaScript"]
  }
];

export default function Experience() {
  return (
    <div className="rows">
      {experiences.map((exp) => (
        <article key={exp.id}>
          <div className="flex flex-col gap-1 sm:flex-row sm:justify-between sm:gap-8">
            <div>
              <h3 className="text-lg font-medium leading-7">{exp.role}</h3>
              <p className="mt-1">{exp.company}</p>
            </div>
            <div className="shrink-0 text-sm leading-7 text-muted sm:text-right">
              <p>{exp.duration}</p>
              <p>{exp.location}</p>
            </div>
          </div>

          <ul className="bullets mt-5 max-w-2xl">
            {exp.description.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <p className="mt-5 text-sm text-muted">{exp.tech.join(', ')}</p>
        </article>
      ))}
    </div>
  );
}
