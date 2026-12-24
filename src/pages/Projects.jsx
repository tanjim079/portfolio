import { ChevronDown } from 'lucide-react';

const projects = [
  {
    title: 'Developer Portfolio',
    description: 'My personal developer portfolio designed to showcase my projects, skills, and experiences.',
    tech: ['React', 'Tailwind CSS', 'Vite', 'EmailJS'],
    features: [
      'Modern, responsive, and accessible UI',
      'Dark and light mode theme support',
      'Direct email integration via EmailJS'
    ],
    github: 'https://github.com/tanjim079/protfolio',
    demo: 'https://sheikhtanjim.netlify.app/',
  },
  {
    title: 'StudyFlow AI',
    description: 'An intelligent, accessible, and offline-resilient academic study planner for university students to organize courses, manage exam deadlines, and track daily progress.',
    tech: ['Next.js 14', 'TypeScript', 'Tailwind CSS', 'Google Gemini AI', 'Zod', 'Vitest', 'Playwright'],
    features: [
      'AI-powered schedule generator using Gemini 2.5 Flash with a deterministic offline constraint-satisfaction fallback',
      'Interactive daily/weekly schedule views, real progress analytics, and RFC 5545 (.ics) calendar export',
      'Versioned localStorage persistence with JSON backup/recovery and WCAG 2.1 AA accessibility'
    ],
    github: 'https://github.com/tanjim079/study-planner-ai.git',
    demo: 'https://study-planner-ai-sigma.vercel.app/',
  },
  {
    title: 'Ukil Chamber',
    description: 'A comprehensive Legal Consultation Platform connecting users with professional lawyers.',
    tech: ['React', 'Node.js', 'Supabase'],
    features: [
      'User authentication and profile management',
      'Real-time messaging and appointment booking',
      'Secure document sharing and storage'
    ],
    github: 'https://github.com/saifulislam735/LawBaba',
    demo: 'https://ukilchamber.vercel.app/',
  },
  {
    title: 'RUET Medical Portal',
    description: 'Healthcare Management system specifically designed for the RUET medical center.',
    tech: ['React', 'Supabase'],
    features: [
      'Digital patient records and history tracking',
      'Medicine inventory management',
      'Doctor appointment scheduling'
    ],
    github: 'https://github.com/tanjim079/medicalsystem',
    demo: 'https://ruethealthcenter.netlify.app/',
  },
  {
    title: 'RUET Medical Portal Backend',
    description: 'A secure REST API for RUET Health Complex, managing authentication, role-based access, clinical records and healthcare operations.',
    tech: ['Node.js', 'PostgreSQL', 'Zod 4', 'Swagger', 'Helmet', 'CORS'],
    features: [
      'Real-time smart appointment and queue management',
      'Intelligent Notification and Reminder System',
      'QR-Based Digital Health Card and Certificate Verification',
      'Advanced Healthcare Analytics and Reporting'
    ],
    github: 'https://github.com/tanjim079/medicalsystembackend.git',
    demo: 'https://ruethealthcenter.netlify.app/',
  },
  {
    title: 'Result Management System',
    description: 'Academic platform to manage and publish student results efficiently.',
    tech: ['React', 'Supabase'],
    features: [
      'Admin dashboard for result entry',
      'Student portal for viewing results',
      'Automated CGPA calculation'
    ],
    github: 'https://github.com/tanjim079/result-management-system',
    demo: 'https://resultdesk.netlify.app/',
  },
  {
    title: 'DriveSafe',
    description: 'IoT Vehicle Safety System to prevent accidents and ensure driver safety.',
    tech: ['Arduino', 'ESP32', 'GPS'],
    features: [
      'Real-time location tracking',
      'Collision detection and alert system',
      'Driver drowsiness monitoring'
    ],
    github: 'https://github.com/tanjim079/DriveSafe-Intelligent-Vehicle-Safety-and-Tracking-System',
  },
  {
    title: '2D Car Game',
    description: 'An interactive 2D racing game built with Python.',
    tech: ['Python', 'Pygame'],
    features: [
      'Smooth controls and physics',
      'Increasing difficulty levels',
      'Score tracking and high scores'
    ],
    github: 'https://github.com/tanjim079/cargame',
  },
  {
    title: 'Technocracy Lite - HACKSPARK',
    description: 'A 10-hour onsite hackathon to build "RentPi," a real-world rental platform. Developed a microservices architecture including an API Gateway, User Service, Rental Service, Analytics Service, and an Agentic AI Service.',
    tech: ['Docker', 'Microservices', 'Node.js', 'PostgreSQL', 'MongoDB', 'React'],
    features: [
      'Built resilient microservices communicating via internal DNS and HTTP',
      'Implemented paginated product listings, complex data filtering, and real-time analytics',
      'Managed PostgreSQL and MongoDB persistence with Docker'
    ],
    github: 'https://github.com/tanjim079/hackspark-starter',
  },
  {
    title: 'ICT Fest Hackathon Preliminary',
    description: 'Developed "CoWork," a REST API for managing bookable rooms inside a coworking space across multiple tenant organizations. Included complex business logic for booking, quota management, and rate limiting.',
    tech: ['Python', 'FastAPI', 'SQLAlchemy', 'SQLite', 'Docker'],
    features: [
      'Built secure JWT authentication and role-based access control',
      'Implemented strict business rules preventing double-booking and managing user quotas',
      'Designed cancellation and refund policies adhering to strict time windows'
    ],
    github: 'https://github.com/tanjim079/ICT_Fest_Hackathon_Preliminary',
  }
];

export default function Projects() {
  return (
    <div className="rows">
      {projects.map((project) => (
        <article key={project.title}>
          <div className="flex flex-col gap-x-8 gap-y-1 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="text-lg font-medium leading-7">{project.title}</h3>
            <div className="flex gap-5 text-sm">
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${project.title} live site`}
                  className="link"
                >
                  Live site
                </a>
              )}
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                aria-label={`${project.title} source code`}
                className="link"
              >
                Source
              </a>
            </div>
          </div>

          <p className="mt-2 max-w-2xl leading-relaxed text-muted">{project.description}</p>
          <p className="mt-4 text-sm text-muted">{project.tech.join(', ')}</p>

          <details className="group mt-4">
            <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 text-sm font-medium transition-colors hover:text-accent [&::-webkit-details-marker]:hidden">
              Key features
              <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" aria-hidden="true" />
            </summary>
            <ul className="bullets mt-4 max-w-2xl">
              {project.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </details>
        </article>
      ))}
    </div>
  );
}
