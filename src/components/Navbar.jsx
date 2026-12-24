import { useState, useEffect } from 'react';
import { Menu, X, Moon, Sun } from 'lucide-react';

const navLinks = [
  { name: 'About', id: 'about' },
  { name: 'Experience', id: 'experience' },
  { name: 'Projects', id: 'projects' },
  { name: 'Skills', id: 'skills' },
  { name: 'Education', id: 'education' },
  { name: 'Achievements', id: 'achievements' },
  { name: 'Contact', id: 'contact' },
];

const iconButton = 'flex h-10 w-10 items-center justify-center text-muted transition-colors hover:text-ink';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(null);
  const [darkMode, setDarkMode] = useState(() =>
    document.documentElement.classList.contains('dark')
  );

  // Scroll spy
  useEffect(() => {
    const handleScroll = () => {
      let current = null;
      for (const { id } of navLinks) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= 120) current = id;
      }
      // The last section can be too short to ever reach the top of the viewport
      const { scrollHeight } = document.documentElement;
      if (window.scrollY > 0 && window.innerHeight + window.scrollY >= scrollHeight - 2) {
        current = navLinks[navLinks.length - 1].id;
      }
      setActiveSection(current);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const closeOnEscape = (e) => e.key === 'Escape' && setIsOpen(false);
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [isOpen]);

  const toggleDarkMode = () => {
    const next = !darkMode;
    document.documentElement.classList.toggle('dark', next);
    localStorage.theme = next ? 'dark' : 'light';
    setDarkMode(next);
  };

  const linkClass = (id) =>
    `transition-colors hover:text-ink ${activeSection === id ? 'text-ink' : 'text-muted'}`;

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-page">
      <div className="shell flex h-16 items-center justify-between">
        <a href="#home" onClick={() => setIsOpen(false)} className="font-semibold tracking-tight">
          Sheikh Tanjim Ahmed
        </a>

        <div className="flex items-center gap-6">
          <nav aria-label="Main" className="hidden items-center gap-6 text-sm lg:flex">
            {navLinks.map(({ name, id }) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={activeSection === id ? 'true' : undefined}
                className={linkClass(id)}
              >
                {name}
              </a>
            ))}
          </nav>

          <div className="-mr-2.5 flex items-center">
            <button
              type="button"
              onClick={toggleDarkMode}
              className={iconButton}
              aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {darkMode ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
            </button>
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className={`${iconButton} lg:hidden`}
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <nav
          id="mobile-menu"
          aria-label="Main"
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-line bg-page lg:hidden"
        >
          <div className="shell flex flex-col py-3">
            {navLinks.map(({ name, id }) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => setIsOpen(false)}
                className={`py-3 ${linkClass(id)}`}
              >
                {name}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
