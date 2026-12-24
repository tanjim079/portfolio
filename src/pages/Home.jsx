import { Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import SignalLine from '../components/SignalLine';

const socialLinks = [
  { icon: FaGithub, label: 'GitHub', href: 'https://github.com/tanjim079' },
  { icon: FaLinkedin, label: 'LinkedIn', href: 'https://linkedin.com/in/sheikhtanjimahmed' },
  { icon: Mail, label: 'Email', href: 'mailto:sheikhtanjimahmedsoron@gmail.com' },
];

export default function Home() {
  return (
    <section id="home" className="shell">
      <div className="flex flex-col-reverse items-start gap-10 pb-10 pt-16 md:flex-row md:items-center md:justify-between md:gap-16 md:pb-16 md:pt-28">
        <div className="rise max-w-xl">
          <h1 className="text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
            Sheikh Tanjim Ahmed
          </h1>
          <p className="mt-3 text-xl text-muted sm:text-2xl">Full-Stack Web Developer</p>
          <p className="mt-6 text-lg leading-relaxed text-muted">
            Crafting scalable web solutions with React, Node.js, and modern technologies.
            Passionate about solving real-world problems.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn-primary">View projects</a>
            <a href="/Resume_Tanjim.pdf" download className="btn-secondary">Download resume</a>
            <div className="-ml-2.5 flex items-center sm:ml-3">
              {socialLinks.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noreferrer' : undefined}
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center text-muted transition-colors hover:text-ink"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <img
          src="/profile-640.jpg"
          alt="Sheikh Tanjim Ahmed"
          width="640"
          height="640"
          className="fade-in h-32 w-32 shrink-0 rounded-lg object-cover md:h-64 md:w-64"
        />
      </div>
      <SignalLine />
    </section>
  );
}
