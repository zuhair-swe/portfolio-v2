
export const profile = {
  name: 'Zuhair Hussain',
  firstName: 'Zuhair',
  role: 'MERN Stack Developer',
  tagline: 'I build full-stack web applications.',
  intro:
    'I am a Software Engineering graduate originally from Skardu, Pakistan, currently based in Lahore. I am passionate about building modern, scalable, and user-focused web applications. Working across the MERN stack, I use React.js to create intuitive frontends and Node.js, Express.js, and MongoDB to develop reliable backend systems. I enjoy solving real-world problems, writing clean and maintainable code, and continuously exploring new technologies to turn ideas into practical digital solutions.',
  location: 'Lahore, Pakistan',
  email: 'zuhairswe@gmail.com',
  github: 'https://github.com/zuhair-swe',
  linkedin: 'https://www.linkedin.com/in/zuhair-swe',
  resume: '/Zuhair-Hussain-Resume.pdf',
  photo: '/profile.jpg',
}

export const about = {
  paragraphs: [
    'I recently completed my BS in Software Engineering at the University of Lahore (2026), then spent six months in intensive MERN Stack training at Seebiz Pvt Ltd under the Qalam Training Program — building real full-stack applications end to end, from database design to deployed UI.',
    'My strongest work so far is a Learning Management System with role-based access for admins, teachers and students, and an Interview Preparation App that helps developers practise for technical interviews. Both are full-stack: React front ends, Express APIs, MongoDB, JWT authentication.',
    'I am currently deepening my craft — stronger testing habits, cleaner architecture, and more shipped projects. The goal is simple: write code I would be proud to show another engineer.',
  ],
  highlights: [
    { value: '6', label: 'months of MERN training' },
    { value: '5+', label: 'full-stack projects' },
    { value: '2', label: 'certifications' },
  ],
}

export const skillGroups = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML5', level: 90 },
      { name: 'CSS3', level: 88 },
      { name: 'JavaScript (ES6+)', level: 85 },
      { name: 'React.js', level: 85 },
      { name: 'React Hooks', level: 82 },
      { name: 'Responsive Web Design', level: 88 },
      { name: 'Bootstrap', level: 80 },
      { name: 'Ant Design', level: 75 },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Node.js', level: 82 },
      { name: 'Express.js', level: 82 },
    ],
  },
  {
    title: 'Databases',
    skills: [
      { name: 'MongoDB', level: 80 },
      { name: 'MySQL', level: 78 },
      { name: 'Mongoose', level: 80 },
    ],
  },
  {
    title: 'APIs',
    skills: [
      { name: 'RESTful APIs', level: 85 },
      { name: 'CRUD Operations', level: 88 },
      { name: 'API Integration', level: 85 },
      { name: 'Axios', level: 85 },
    ],
  },
  {
    title: 'Auth & Security',
    skills: [
      { name: 'JWT', level: 82 },
      { name: 'Bcrypt', level: 80 },
      { name: 'CORS', level: 78 },
    ],
  },
  {
    title: 'Tools & Libraries',
    skills: [
      { name: 'Git', level: 85 },
      { name: 'GitHub', level: 85 },
      { name: 'Postman', level: 85 },
      { name: 'Multer', level: 72 },
      { name: 'Nodemailer', level: 70 },
      { name: 'Cron Jobs', level: 70 },
    ],
  },
]

// Also learning — shown separately, never claimed as experience.
export const learningNow = ['Next.js', 'TypeScript', 'PostgreSQL', 'React Native']

export const projects = [
  {
    title: 'Learning Management System',
    featured: true,
    description:
      'A full-stack LMS with role-based authentication for Admin, Teacher and Student users. Admins manage users and courses, teachers run classes, students track their learning — all behind JWT-protected routes and RESTful APIs.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Ant Design', 'JWT', 'Axios'],
    github: 'https://github.com/zuhair-swe/mern-lms-platform',
    live: null,
    highlights: ['Role-based auth (3 roles)', 'JWT + protected routes', 'RESTful APIs'],
  },
  {
    title: 'Interview Preparation App',
    featured: true,
    description:
      'A MERN app that helps developers prepare for technical interviews — browse questions by topic, practise with quizzes, and track progress. Built with a clean question bank and a quiz engine on the back end.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT'],
    github: 'https://github.com/zuhair-swe/intrview-preparation-app',
    live: null,
    highlights: ['Question bank + quizzes', 'Topic filters & search', 'Progress tracking'],
  },
  {
    title: 'Campus Life Enhancement Platform',
    featured: false,
    description:
      'Final-year project: a campus platform for students and staff, built with PHP/Laravel and MySQL. Covered academics, campus services and student life in one place.',
    tech: ['PHP', 'Laravel', 'MySQL', 'XAMPP'],
    github: 'https://github.com/zuhair-swe/campus-life-enhancement-platform',
    live: null,
    highlights: ['Final Year Project', 'Academic + campus modules'],
  },
]

export const experience = [
  {
    role: 'MERN Stack Trainee',
    company: 'Seebiz Pvt Ltd',
    program: 'Qalam Training Program',
    period: 'Sep 2025 — Feb 2026',
    location: 'Lahore, Pakistan',
    bullets: [
      'Built full-stack features with React, Node.js, Express.js and MongoDB across two production-style projects.',
      'Implemented JWT-based, role-based authentication for Admin, Teacher and Student users.',
      'Designed RESTful APIs and integrated them into React front ends with Axios.',
      'Worked in Git/GitHub with Postman for API testing and debugging.',
    ],
  },
]

export const education = [
  {
    degree: 'BS Software Engineering',
    school: 'University of Lahore',
    period: 'Feb 2022 — Feb 2026',
    note: 'Bachelor of Science, Software Engineering.',
  },
  {
    degree: 'FSc (ICS)',
    school: 'Public School and College Skardu',
    period: '2019 — 2021',
    note: 'Intermediate in Computer Science.',
  },
]

export const certifications = [
  {
    title: 'Web Development Training Program',
    issuer: 'Qalam',
    date: 'Feb 2026',
    note: 'Certificate of Completion — six months of training.',
  },
  {
    title: 'eCommerce',
    issuer: 'NAVTTC — Prime Minister’s Youth Skills Development Program',
    date: 'Oct 2024',
    note: 'Grade A+ · Shopify & WordPress.',
  },
]

export const navLinks = [
  { num: '01', label: 'About', href: '#about' },
  { num: '02', label: 'Skills', href: '#skills' },
  { num: '03', label: 'Work', href: '#work' },
  { num: '04', label: 'Experience', href: '#experience' },
  { num: '06', label: 'Contact', href: '#contact' },
]
