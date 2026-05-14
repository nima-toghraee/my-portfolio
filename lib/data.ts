type Project = {
  key: string;
  slug: string;
  link?: string;
  screenshots?: string[];
  video?: string;
  tech?: string[];
  github?: string;
  live?: string;
};

export const profile = {
  name: "Nima toghraee",
  title: "Frontend Developer",
  about: "As a Frontend Developer, I enjoy building modern, fast, and user-friendly web applications using React and Next.js. I'm always eager to learn and apply new technologies to create impactful digital experiences.",

  email: "toghraeen@gmail.com",
  phone: "+98 913 628 1348",
  age: "29",
  education: "Master's Degree / Metallurgical Engineering",
  location: "Esfahan/Tehran",
  socials: [
    { label: "GitHub", href: "https://github.com/nima-toghraee" },
    
  ],
};

export const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Tailwind CSS",
  "Node.js",
  "Express.js",
  "RESTful APIs",
  "SQL",
  "SQLite",
  "MySQL",
  "Prisma ORM",
  "JWT Authentication",
  "Electron",
  "Git",
  "GitHub",
  "Responsive Design",
  "Dashboard Development",
  "Admin Panel Development",
  "API Integration",
  "Database Design",
  "Full-Stack Development"
];

;

export const projects: Project[] = [
  {
    key: "eduPlatform",
    link: "#",
    screenshots: [],
    video: "",
    slug: "edu-platform",
    tech: ["Next.js","Node.js","Express","MySQL","Tailwind"],

  github: "",
  live: "",
  },
  {
    key: "teachersApp",
    link: "#",
    screenshots: [
      "/project/login.png",
      "/project/dashboard.png",
      "/project/setting.png",
      "/project/licens.png",
      "/project/school.png",
      "/project/assigment.png",
    ],
    video: "",
slug: "teachers-app",
  },
];


 export const experience = [
  {
    key: "edu",
    company: "Ministry of Education",
    period: "2024 - 2026",
    descriptionCount: 4,
  },
  {
    key: "freelance",
    company: "Freelance Project",
    period: "2025 (Approx. 3 months)",
    descriptionCount: 5,
  },
];
