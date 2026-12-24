const contactLinks = [
  {
    label: 'Email',
    value: 'sheikhtanjimahmedsoron@gmail.com',
    href: 'mailto:sheikhtanjimahmedsoron@gmail.com',
  },
  { label: 'Phone', value: '+880 1783-854832', href: 'tel:+8801783854832' },
  { label: 'WhatsApp', value: '+880 1315-293532', href: 'https://wa.me/8801315293532' },
  {
    label: 'Location',
    value: 'Rajshahi, Bangladesh',
    href: 'https://www.google.com/maps/@24.3701003,88.6228339,1511m/data=!3m1!1e3?entry=ttu&g_ep=EgoyMDI2MDcyMS4wIKXMDSoASAFQAw%3D%3D',
  },
  { label: 'GitHub', value: '@tanjim079', href: 'https://github.com/tanjim079' },
  { label: 'LinkedIn', value: 'Sheikh Tanjim Ahmed', href: 'https://linkedin.com/in/sheikhtanjimahmed' },
  { label: 'Facebook', value: 'Sheikh Tanjim Ahmed', href: 'https://www.facebook.com/sheikhtanjim.ahmed.7' },
];

export default function Contact() {
  return (
    <>
      <p className="max-w-2xl text-xl leading-relaxed">
        Feel free to reach out for collaborations, job opportunities, or just a friendly hello. I'm always happy to connect!
      </p>

      <dl className="rows-tight mt-10">
        {contactLinks.map(({ label, value, href }) => {
          const external = href.startsWith('http');
          return (
            <div key={label} className="grid gap-x-6 gap-y-1 sm:grid-cols-[8rem_minmax(0,1fr)]">
              <dt className="text-muted">{label}</dt>
              <dd>
                <a
                  href={href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noreferrer' : undefined}
                  className="link break-words"
                >
                  {value}
                </a>
              </dd>
            </div>
          );
        })}
      </dl>
    </>
  );
}
