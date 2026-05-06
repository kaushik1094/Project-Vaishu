export const profile = {
  name: 'Vaishnavi Awaru',
  firstName: 'Vaishnavi',
  role: 'Full Stack Developer',
  tagline:
    'Building responsive, secure & scalable web experiences with React.js and .NET.',
  about:
    "I'm a Full-Stack developer with 5+ years of experience crafting reliable, high-quality web applications. My day-to-day blends React.js on the front end with .NET on the back end, with a strong focus on clean architecture, accessibility, and shipping software that solves real problems. I'm continuously learning, deeply detail-oriented, and motivated to grow alongside great teams.",
  location: 'Hyderabad, Telangana, India',
  email: 'mailto:vaishnavi.awaru@example.com',
  socials: {
    linkedin: 'https://www.linkedin.com/in/vaishnavi-awaru-25b301171/',
    github: 'https://github.com/',
  },
  highlights: [
    { value: '5+', label: 'Years of Experience' },
    { value: '3.2', label: 'Years on React + .NET' },
    { value: '3', label: 'Cloud Certifications' },
    { value: '∞', label: 'Cups of Curiosity' },
  ],
};

export const experience = [
  {
    company: 'insightsoftware',
    role: 'Software Engineer',
    period: 'Feb 2024 — Present',
    location: 'Hyderabad, India',
    description:
      'Developing and maintaining product features end-to-end across React and .NET stacks. Focused on performance, scalability, and shipping polished UI for finance & analytics workflows.',
    accent: 'pink',
  },
  {
    company: 'Accenture',
    role: 'Application Development Senior Analyst',
    period: 'Dec 2023 — Feb 2024',
    location: 'Hyderabad, India',
    description:
      'Led delivery of enterprise application modules, mentored teammates, and partnered with stakeholders to translate business needs into clean, testable code.',
    accent: 'purple',
  },
  {
    company: 'Accenture',
    role: 'Application Development Analyst',
    period: 'Dec 2021 — Nov 2023',
    location: 'Hyderabad, India',
    description:
      'Built reusable React components and .NET services for large-scale client products. Collaborated across squads to ship features on tight timelines without compromising quality.',
    accent: 'blue',
  },
  {
    company: 'Accenture',
    role: 'Application Development Associate',
    period: 'Nov 2020 — Nov 2021',
    location: 'Hyderabad, India',
    description:
      'Started my professional journey building full-stack features, writing tests, and learning the craft of clean, maintainable enterprise code.',
    accent: 'cyan',
  },
  {
    company: 'Delisis Informatics Pvt. Ltd.',
    role: 'Summer Intern',
    period: 'Jun 2019',
    location: 'India',
    description:
      'First taste of professional engineering — exposure to real-world workflows, version control, and shipping software with a team.',
    accent: 'teal',
  },
];

export const skills = [
  {
    group: 'Frontend',
    color: 'var(--pink)',
    items: ['React.js', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'Redux'],
  },
  {
    group: 'Backend',
    color: 'var(--blue)',
    items: ['.NET', 'C#', 'REST APIs', 'Entity Framework', 'SQL Server'],
  },
  {
    group: 'Cloud & Tools',
    color: 'var(--purple)',
    items: ['Azure', 'Google Cloud', 'Power Platform', 'Git', 'Azure DevOps'],
  },
  {
    group: 'Practices',
    color: 'var(--teal)',
    items: [
      'Responsive Design',
      'Accessibility',
      'Code Reviews',
      'Agile / Scrum',
      'Unit Testing',
    ],
  },
];

export const certifications = [
  {
    title: 'Associate Cloud Engineer',
    issuer: 'Google Cloud',
    year: '2022',
    accent: 'var(--blue)',
  },
  {
    title: 'Power Platform Fundamentals (PL-900)',
    issuer: 'Microsoft',
    year: '2022',
    accent: 'var(--magenta)',
  },
  {
    title: 'Azure Fundamentals (AZ-900)',
    issuer: 'Microsoft',
    year: '2021',
    accent: 'var(--cyan)',
  },
];

export const education = {
  degree: 'B.Tech, Computer Science',
  school: 'Sreenidhi Institute of Science and Technology',
  period: '2016 — 2020',
  location: 'Hyderabad, India',
};

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];
