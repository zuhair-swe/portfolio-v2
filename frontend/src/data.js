
export const profile = {
  name: 'Zuhair Hussain',
  firstName: '</>zuhair-swe',
  role: 'MERN Stack Developer',
  tagline: 'I build full-stack web applications.',
  
intro:
  'I am a Software Engineering graduate from the University of Lahore, originally from Skardu, Pakistan, and currently based in Lahore. I specialize in full-stack web development, building modern and user-focused applications with the MERN stack. From crafting intuitive interfaces with React.js to developing robust backend systems with Node.js, Express.js, and MongoDB, I enjoy turning ideas into practical solutions. I value clean code, thoughtful problem-solving, and continuous learning, with a focus on building reliable software that makes a meaningful impact.',
  location: 'Lahore, Pakistan',
  email: 'zuhairswe@gmail.com',
  github: 'https://github.com/zuhair-swe',
  linkedin: 'https://www.linkedin.com/in/zuhair-swe',
  resume: '/Zuhair-Hussain-Resume.pdf',
  photo: '/profile.png',
}

export const about = {
  paragraphs: [
    
[
  'I am a Software Engineering graduate from the University of Lahore (2026), with a strong interest in full-stack web development. I completed a six-month MERN Stack training program at Seebiz Pvt Ltd under the Qalam Training Program, where I gained hands-on experience developing web applications and working across the frontend, backend, and database layers.',
  'My practical experience includes building a Learning Management System with role-based access for administrators, teachers, and students, along with an Interview Preparation App designed to help developers practise technical interviews. Through these projects, I have worked with React.js, Node.js, Express.js, MongoDB, RESTful APIs, authentication, and authorization.',
  'I am passionate about solving problems through technology and continuously improving my engineering skills. I focus on writing clean, maintainable code, understanding the fundamentals behind the tools I use, and building reliable applications that deliver real value. I am always looking for opportunities to learn, collaborate, and grow as a software engineer.'
]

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

export const learningNow = [
  'Machine Learning & AI','Deep Learning','Natural Language Processing (NLP)','Data Engineering','Data Science','PostgreSQL']

export const projects = [

{
  title: 'Learning Management System',
  featured: true,
  description:
    'A full-stack Learning Management System built with the MERN stack, featuring role-based authentication and authorization for Admin, Teacher, and Student users. Administrators manage platform users, while teachers can register students, manage their records, and provide account credentials through automated emails. The application includes JWT-based authentication, protected backend routes, profile image uploads, and student management with search, pagination, and data validation.',
  tech: [
    'React.js','Node.js','Express.js','MongoDB','JWT','Axios','Nodemailer','Multer','CronJob'
  ],
  github: 'https://github.com/zuhair-swe/mern-lms-platform',
  live: 'https://mern-lms-platform-one.vercel.app',
  highlights: [
    'Role-based Authentication & Authorization',
    'JWT Middleware & Protected Routes',
    'Student Management with Search & Pagination',
    'Automated Email Credential Delivery',
    'Profile Image Uploads with Multer',
    'Backend Validation & Scheduled Tasks'
  ],
}
,
  
{
  title: 'PrepForge – Interview Preparation Platform',
  featured: true,
  description:
    'A full-stack MERN interview preparation platform designed to help students and developers strengthen their technical interview skills. It features a searchable question bank with 300 JavaScript and React questions, topic-based practice, and timed mock quizzes with performance scoring. Users can track their learning progress through a personalized dashboard featuring quiz history, category-wise statistics, weak areas, and saved questions. The platform also includes an admin panel for managing questions and users, with secure JWT authentication and role-based authorization.',
  tech: [
    'React.js','React Router','Vite','Node.js','Express.js','MongoDB','Mongoose','JWT','Bcrypt.js','Axios','CSS3'
  ],
  github: 'https://github.com/zuhair-swe/interview-preparation-app',
  live: 'https://interview-preparation-app-smoky.vercel.app',
  highlights: [
    '300+ JavaScript & React Interview Questions',
    'Timed Mock Quizzes & Performance Scoring',
    'Search, Category & Difficulty Filters',
    'Personalized Dashboard & Progress Tracking',
    'Question Favourites & Study History',
    'Admin Panel with Role-Based Authorization',
    'JWT Authentication & Password Hashing'
  ],
},

 
{
  title: 'Campus Life Enhancement Platform',
  featured: false,
  description:
  'A university campus platform developed as a Final Year Project, bringing academic reviews, student council elections, event proposals, facility feedback, and discussion forums together in one place. Built with Laravel, PHP, MySQL, and JavaScript to improve student engagement and campus communication.',
  tech: [
    'PHP','Laravel','MySQL','JavaScript','HTML5','CSS3','Bootstrap','XAMPP'
  ],
  github: 'https://github.com/zuhair-swe/campus-life-enhancement-platform',
  live: null,
  highlights: [
    'Final Year Project',
    'Course and Teacher Review System',
    'Student Council Elections & Voting',
    'Event Proposal & Approval Workflow',
    'Campus Fac ilities Feedback',
    'Admin Feedback & Management'
  ],
},

{
  title: 'Portfolio Maker',
  featured: false,
  description:
    'A React-based portfolio builder that allows users to create and customize personal websites through a multi-step form with live previews. Features include profile and banner uploads, five color themes, dynamic social links, project management, browser-based data storage, and standalone HTML export without requiring a backend.',
  tech: [
    'React.js','Vite','JavaScript','HTML5','CSS3','LocalStorage'
  ],
  github: 'https://github.com/zuhair-swe/portfolio-maker',
  live: 'https://portfolio-maker-liart.vercel.app',
  highlights: [
    'Multi-Step Dynamic Form Builder',
    'Real-Time Portfolio Preview',
    'Five Customizable Themes',
    'Profile & Banner Image Uploads',
    'Dynamic Skills & Social Links',
    'LocalStorage Data Persistence',
    'Standalone HTML Portfolio Export'
  ],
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
    'Completed a six-month hands-on MERN Stack training program focused on full-stack web application development.',
    'Developed a Learning Management System with role-based authentication and authorization for Admin, Teacher, and Student users.',
    'Implemented backend functionality using Node.js, Express.js, and MongoDB, including RESTful APIs, JWT authentication, and protected middleware.',
    'Integrated React.js frontends with backend APIs using Axios and implemented features such as student management, search, pagination, and data validation.',
    'Worked with Nodemailer for automated email delivery, Multer for profile image uploads, and Postman for API testing and debugging.',
    'Used Git and GitHub for source control and project management throughout the training.'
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
