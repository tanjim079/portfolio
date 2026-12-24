export default function SectionWrapper({ id, title, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="shell">
      <div className="grid gap-8 border-t border-line py-16 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-12 md:py-24">
        <h2
          id={`${id}-title`}
          className="text-xl font-semibold tracking-tight md:sticky md:top-24 md:self-start md:text-base md:leading-7 md:tracking-normal"
        >
          {title}
        </h2>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}
