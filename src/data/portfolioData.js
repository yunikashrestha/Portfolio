export const hero = {
  name: "Yunika Shrestha",
  roles: [
    "Full Stack Developer",
    "AI/ML Developer",
    "RAG Developer",
    "UI/UX",
  ],
  tagline:
    "I craft digital experiences that live at the intersection of design and engineering.",
  email: "yunikashrestha4@gmail.com",
  github: "https://github.com/yunikashrestha",
  linkedin: "https://www.linkedin.com/in/yunikashrestha/",
  twitter: "https://twitter.com",
  cv: "/CV.pdf",
};

export const about = {
  title: "About Me",
  description: `I'm a passionate AI/ML developer with experience in Agentic RAG Development with an interest in fullstack development.
  I specialize in Python, RAG, React, TypeScript, and cloud technologies. 
  I believe in writing clean, maintainable code and creating user experiences that delight.`,
  stats: [
    { label: "Years of Experience", value: 1 },
    { label: "Projects Completed", value: 7 },
    { label: "Happy Clients", value: 0 },
    { label: "GitHub Contributions", value: "2.5K+" },
  ],
  quote: "Build things that matter. Code with intention. Design for impact.",
};

export const skills = {
  aiml: ["Python", "RAG", "Crawl4AI", "Qdrant"],
  frontend: ["React", "TypeScript", "Next.js", "Tailwind CSS", "Framer Motion"],
  backend: ["Node.js", "Express.js", "MongoDB", "PostgreSQL", "REST APIs"],
  tools: ["Git", "Docker", "AWS", "Vite", "Postman"],
  design: ["Figma"],
};

export const experience = [
  {
    id: 1,
    company: "Autolab Technologies Pvt. Ltd.",
    role: "AI/ML Developer (Agentic RAG)",
    duration: "Sept 2025 - Present",
    description: "Started as an AI/ML Intern and developed various rag systems",
    responsibilities: [
      "Developed agentic RAG for laptop products",
      "Developed multi-agentic RAG for mechanical parts",
      "Generated 3D JSON for various mechanical parts",
    ],
  },
];

export const projects = [
  {
    id: 1,
    title: "KanunMitra - Your Legal Assistant",
    description:
      "Agentic RAG system that answers legal queries acting like a personal AI lawyer",
    longDescription:
      "An agentic RAG system that enables user to upload PDF of the rules and policies and then RAG learns from it and answers user's query in a chatbot as per the uploaded document in Streamlit UI.",
    tags: ["Python", "Streamlit"],
    category: "Web",
    image: "https://via.placeholder.com/600x400?text=Analytics+Dashboard",
    github: "https://github.com",
    live: "https://example.com",
    featured: true,
  },
  {
    id: 2,
    title: "Yatra Diaries: Travel Blogging App With Blog Auto Categorization",
    description:
      "A travel blogging website where user can add blogs and view other travel blogs for travelling in Nepal.",
    longDescription:
      "A full stack travel blogging website with auto blog categorization while adding the blogs using TF-IDF and Naive Bayes Algorithm for blog categorization and MERN stack for building the application",
    tags: [
      "React.js",
      "Express.js",
      "MongoDB",
      "Python(Machine Learning)",
      "Fast API",
    ],
    category: "Web",
    image: "https://via.placeholder.com/600x400?text=E-Commerce",
    github: "https://github.com",
    live: "https://example.com",
    featured: false,
  },
  {
    id: 3,
    title: "Interior Designing App",
    description:
      "An ecommerce platform where house interiors could be purchased",
    longDescription:
      "A fully fledged ecommerce platform that enables user to view and buy house interiors like furniture. User can also add items to cart and favorites and login to save their choice.",
    tags: ["React Native", "Firebase", "Redux"],
    category: "Web",
    image: "https://via.placeholder.com/600x400?text=Todo+App",
    github: "https://github.com",
    live: "https://example.com",
    featured: false,
  },
];

export const education = [
  {
    id: 1,
    institution: "National College of Computer Studies",
    degree:
      "Bachelor in Science in Computer Science and Information Technologies",
    year: "2022-2026",
    gpa: "-/-",
    honors: "Hackathon Leader",
    achievements: ["Topped in 6 Semesters", "Hackathon Leader"],
    logo: "/nccs.png",
  },
  {
    id: 2,
    institution: "Xavier College",
    degree: "+2 in Science",
    year: "2021",
    gpa: "3.58/4",
    honors: "Top Graduate",
    achievements: ["Top Graduate"],
    logo: "/xavier.png",
  },
];

export const certifications = [
  {
    id: 1,
    name: "AWS Certified Solutions Architect",
    issuer: "Amazon Web Services",
    year: 2023,
    credentialUrl: "https://example.com",
  },
  {
    id: 2,
    name: "Google Cloud Professional Data Engineer",
    issuer: "Google Cloud",
    year: 2023,
    credentialUrl: "https://example.com",
  },
  {
    id: 3,
    name: "Certified Kubernetes Administrator",
    issuer: "Linux Foundation",
    year: 2022,
    credentialUrl: "https://example.com",
  },
  {
    id: 4,
    name: "Advanced React Patterns",
    issuer: "Frontend Masters",
    year: 2022,
    credentialUrl: "https://example.com",
  },
];

export const contact = {
  title: "Let's Build Something Together",
  description:
    "I'm always interested in hearing about new projects and opportunities.",
  email: "yunikashrestha4@gmail.com",
  location: "Kathmandu, Nepal",
  availability: "Open to freelance projects and full-time opportunities",
  socials: [
    {
      name: "GitHub",
      url: "https://github.com/yunikashrestha",
      icon: "FiGithub",
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/yunikashrestha/",
      icon: "FiLinkedin",
    },
    { name: "Twitter", url: "https://twitter.com", icon: "FiTwitter" },
    { name: "Email", url: "mailto:yunikashrestha4@gmail.com", icon: "FiMail" },
  ],
};

export const navigation = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];
