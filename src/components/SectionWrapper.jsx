import { useEffect, useRef, useState } from 'react';

export default function SectionWrapper({ id, title, divider = true, children }) {
  const contentRef = useRef(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { rootMargin: '0px 0px -10% 0px' }
    );
    observer.observe(contentRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id={id} aria-labelledby={`${id}-title`} className="shell">
      <div
        className={`grid gap-8 py-16 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-12 md:py-24 ${
          divider ? 'border-t border-line' : ''
        }`}
      >
        <h2
          id={`${id}-title`}
          className="text-xl font-semibold tracking-tight md:sticky md:top-24 md:self-start md:text-base md:leading-7 md:tracking-normal"
        >
          {title}
        </h2>
        <div ref={contentRef} className="reveal min-w-0" data-revealed={revealed}>
          {children}
        </div>
      </div>
    </section>
  );
}
