// ---------------------------------------------------------------------------
// All content on this site is sourced directly from Aditya's resume.
// Edit this file to update the site — every section reads from here.
// ---------------------------------------------------------------------------

export const profile = {
  name: "Aditya Sharma",
  role: "Full-Stack Developer",
  status: "B.Tech CS (Coursework Completed)",
  tagline:
    "Building production-ready web apps with the MERN stack and Next.js — and wiring AI into the workflow.",
  summary:
    "Computer Science undergraduate (B.Tech, Shobhit University) who has completed academic coursework with hands-on experience in full-stack web development, AI integration, and modern JavaScript frameworks. Experienced in designing, developing, and deploying scalable web applications through internships, academic projects, and hackathons. Passionate about building reliable software solutions and contributing to collaborative engineering teams.",
  email: "mr.aditya9675@gmail.com",
  phone: "+91-9639773768",
  linkedin: "linkedin.com/in/adi029",
  linkedinUrl: "https://linkedin.com/in/adi029",
  github: "github.com/adityasharma68",
  githubUrl: "https://github.com/adityasharma68",
  location: "India",
  availability: "Open to full-stack developer roles",
  resumeFile: "/Aditya_Sharma_Resume.pdf",
};

export const experience = [
  {
    company: "Buzytech IT Solutions Pvt. Ltd.",
    location: "Noida",
    role: "Software Intern",
    period: "Jun 2026 – Present",
    current: true,
    points: [
      "Developing and maintaining production-ready web applications using Next.js (App Router), React.js, TypeScript, and Tailwind CSS.",
      "Designed reusable UI components, including a custom FeaturesTabSection, following responsive and component-based design principles.",
      "Enhanced application pages, including Terms of Use and custom 404 pages, while adhering to Next.js App Router architecture.",
      "Collaborating with the development team using Git and GitHub to implement features, resolve issues, and maintain code quality.",
    ],
  },
  {
    company: "Cyber Core Technologies",
    location: "Mohali",
    role: "Full Stack Development Intern",
    period: "Dec 2025 – May 2026",
    current: false,
    points: [
      "Supported the development and maintenance of web applications using React.js, Node.js, and Express.js.",
      "Implemented frontend components and assisted with backend feature integration for ongoing projects.",
      "Collaborated with developers using Git while following Agile software development practices.",
      "Performed debugging, testing, and code reviews to improve application reliability and maintainability.",
    ],
  },
];

export const skills = {
  "Languages & Frameworks": [
    "React.js",
    "Node.js",
    "Next.js",
    "Express.js",
    "REST API Development",
    "JWT Authentication",
    "TypeScript",
  ],
  Databases: ["MySQL", "PostgreSQL", "MongoDB"],
  "Tools & Platforms": ["Git", "GitHub", "Vercel", "Render", "AWS Amplify"],
  "Core Concepts": [
    "Data Structures",
    "MVC Architecture",
    "API Integration",
    "Testing & Debugging",
  ],
  "AI Integration": ["Groq API (Llama 3.1)"],
};

export const projects = [
  {
    slug: "taskflow",
    name: "TaskFlow",
    tagline: "AI Task Management Application",
    description:
      "Full-stack task management application with JWT authentication and user-specific task isolation.",
    points: [
      "Implemented CRUD operations, live search, and task filtering for efficient task management.",
      "Integrated Groq API (Llama 3.1) to generate AI-powered task suggestions.",
      "Applied MVC architecture and deployed the application using Vercel and Render.",
    ],
    stack: ["React", "Node.js", "Express", "JWT", "Groq API", "Vercel", "Render"],
    link: "https://task-flow-7coz.vercel.app",
    linkLabel: "task-flow-7coz.vercel.app",
    method: "GET",
    status: "200 OK",
  },
  {
    slug: "taxease",
    name: "TaxEase",
    tagline: "Tax & Compliance Management System",
    description:
      "System to manage client records, documents, tasks, and payment tracking in an organized manner.",
    points: [
      "Managed document uploads, verification workflows, and filing status tracking to improve record accessibility.",
      "Designed role-based workflows (Admin, Accountant, Client) to streamline task assignment and monitoring.",
      "Implemented role-based operations (Admin, Accountant, Client) for task coordination.",
      "Ensured efficient data organization, reporting, and smooth coordination between different user roles.",
    ],
    stack: ["React", "Node.js", "Role-based Access", "MySQL/PostgreSQL"],
    link: null,
    linkLabel: null,
    method: "GET",
    status: "200 OK",
  },
  {
    slug: "lost-and-found",
    name: "Lost and Found System",
    tagline: "Team Project — 2nd Place, Hackathon 2024",
    description:
      "Web-based Lost and Found platform built collaboratively under hackathon time constraints.",
    points: [
      "Designed responsive frontend interfaces and contributed to testing for the platform.",
      "Identified and resolved functional issues through testing and debugging, contributing to the team's 2nd place finish.",
    ],
    stack: ["React", "Responsive UI", "Testing & Debugging"],
    link: null,
    linkLabel: null,
    method: "GET",
    status: "200 OK",
  },
  {
    slug: "student-management-system",
    name: "Student Management System",
    tagline: "Team Project — 1st Place, Hackathon 2025",
    description:
      "Database-driven system built with a focus on solid architecture and data integrity.",
    points: [
      "Assisted in database design using PostgreSQL and contributed to overall system architecture.",
      "Conducted testing, debugging, and feature validation to improve application functionality.",
      "Awarded 1st Place in Hackathon 2025 for the project.",
    ],
    stack: ["PostgreSQL", "System Architecture", "Testing & Debugging"],
    link: null,
    linkLabel: null,
    method: "GET",
    status: "201 Created",
  },
];

export const education = [
  {
    school: "Shobhit University, Gangoh",
    credential: "B.Tech in Computer Science",
    period: "2022 – 2026",
    detail: "Completed academic coursework",
  },
  {
    school: "Silver Oak Public School",
    credential: "CBSE Class XII",
    period: "2020 – 2022",
    detail: null,
  },
  {
    school: "SPM DAV Public School",
    credential: "CBSE Class X",
    period: "2018 – 2020",
    detail: null,
  },
];

export const achievements = [
  {
    title: "1st Place — Hackathon 2025",
    org: "Shobhit University",
    detail: "50+ teams · Student Management System",
  },
  {
    title: "2nd Place — Hackathon 2024",
    org: "Shobhit University",
    detail: "50+ teams · Lost and Found System",
  },
];

// The resume lists a GitHub profile but does not include a LeetCode or other
// coding-judge handle. Only verified links from the resume are listed here —
// add a LeetCode / Codeforces entry once you have a public profile URL.
export const codingProfiles = [
  {
    platform: "GitHub",
    handle: "adityasharma68",
    url: profile.githubUrl,
    detail: "Source code for TaskFlow and other projects",
  },
];
