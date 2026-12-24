const skillCategories = [
  {
    title: 'Programming Languages',
    skills: [
      { name: 'JavaScript', level: 'Expert' },
      { name: 'Python', level: 'Intermediate' },
      { name: 'C', level: 'Intermediate' },
      { name: 'C++', level: 'Intermediate' },
      { name: 'HTML/CSS', level: 'Expert' },
    ]
  },
  {
    title: 'Web Technologies',
    skills: [
      { name: 'React.js', level: 'Expert' },
      { name: 'Node.js', level: 'Intermediate' },
      { name: 'Tailwind CSS', level: 'Expert' },
      { name: 'Express', level: 'Intermediate' },
      { name: 'TypeScript', level: 'Intermediate' },
    ]
  },
  {
    title: 'Databases',
    skills: [
      { name: 'MySQL', level: 'Intermediate' },
      { name: 'Supabase', level: 'Intermediate' },
      { name: 'MongoDB', level: 'Beginner' },
    ]
  },
  {
    title: 'Tools & Platforms',
    skills: [
      { name: 'Git/GitHub', level: 'Expert' },
      { name: 'VS Code', level: 'Expert' },
      { name: 'Arduino IDE', level: 'Beginner' },
      { name: 'MATLAB', level: 'Expert' },
    ]
  }
];

export default function Skills() {
  return (
    <div className="grid gap-x-12 gap-y-12 sm:grid-cols-2">
      {skillCategories.map((category) => (
        <div key={category.title}>
          <h3 className="mb-4 text-lg font-medium leading-7">{category.title}</h3>
          <ul className="rows-tight">
            {category.skills.map((skill) => (
              <li key={skill.name} className="flex items-baseline justify-between gap-4">
                <span>{skill.name}</span>
                <span className="text-sm text-muted">{skill.level}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
