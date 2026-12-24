const highlights = [
  { title: 'Education', desc: 'Electronics & Telecommunication Engineering at RUET' },
  { title: 'Full-stack development', desc: 'Building scalable web apps with React, Node, Supabase' },
  { title: 'Backend & APIs', desc: 'Developing robust server-side logic and seamless database integrations' },
  { title: 'Leadership', desc: 'Active roles in extracurricular tech organizations' },
];

export default function About() {
  return (
    <>
      <div className="max-w-2xl space-y-5 leading-relaxed text-muted">
        <p className="text-xl leading-relaxed text-ink">
          I am a passionate Full-Stack Web Developer and an Electronics & Telecommunication Engineering student at RUET. I enjoy bridging the gap between hardware and software, creating comprehensive solutions that solve real-world problems.
        </p>
        <p>
          My expertise lies in building scalable, responsive web applications with a strong focus on user experience and performance. I work extensively with React.js, Node.js, and modern tools to bring ideas to life.
        </p>
        <p>
          In addition to web development, I am deeply interested in IoT systems and embedded development, constantly exploring how the digital and physical worlds interact. I thrive in collaborative environments and am always eager to learn and adopt new technologies.
        </p>
      </div>

      <dl className="mt-12 grid gap-x-12 gap-y-8 sm:grid-cols-2">
        {highlights.map(({ title, desc }) => (
          <div key={title}>
            <dt className="font-medium">{title}</dt>
            <dd className="mt-1 leading-relaxed text-muted">{desc}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}
