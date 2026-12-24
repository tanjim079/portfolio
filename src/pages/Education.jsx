const education = [
  {
    period: 'Aug 2023 - Present',
    degree: 'B.Sc. Engineering in Electronics & Telecommunication Engineering',
    school: 'Rajshahi University of Engineering & Technology (RUET)',
  },
  {
    period: '2022',
    degree: 'Higher Secondary Certificate',
    school: 'Notre Dame College, Dhaka',
  },
  {
    period: '2020',
    degree: 'Secondary School Certificate',
    school: "St. Joseph's School & College, Natore",
  },
];

export default function Education() {
  return (
    <div className="rows">
      {education.map(({ period, degree, school }) => (
        <div key={degree} className="flex flex-col gap-1 sm:flex-row-reverse sm:justify-between sm:gap-8">
          <p className="shrink-0 text-sm leading-7 text-muted">{period}</p>
          <div>
            <h3 className="text-lg font-medium leading-7">{degree}</h3>
            <p className="mt-1 text-muted">{school}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
