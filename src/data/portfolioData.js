export const personal = {
  name: "Muskan",
  role: "Full Stack Developer",
  greeting: "Hello, I'm",
  tagline:
    "I design and build fast, accessible and scalable web applications, from the interface users touch to the API that powers it.",
  typedRoles: [
    "Full Stack Developer",
    "React Specialist",
    "Node.js Engineer",
    "Problem Solver",
  ],
  email: "muskan.ilyas8748@gmail.com", // replace with your email
  whatsapp: "92XXXXXXXXXX", // your number with country code, digits only (e.g. 923001234567)
  location: "Pakistan",
  availability: "Open to freelance and full-time opportunities",
  availabilityShort: "Available for work",
  timezone: "Asia/Karachi", // used for the live local time in the top bar
  resumeUrl: "/resume.pdf", // place resume.pdf inside the public folder
  image: "/hero.png", // place hero.png (transparent PNG) inside the public folder
};

// Text shown in the popup that opens from the profile icon
export const profileModal = {
  title: "Every expert once wrote their first line of code.",
  text: "I'm at the start of my journey, and I'm excited about it. I love turning ideas into clean, responsive websites, and every project teaches me something new. I may not have years of experience yet, but I bring curiosity, patience and the will to keep improving.",
  quote: "Small steps, every day. That is how big things get built.",
};

export const socials = [
  { label: "GitHub", href: "https://github.com/", icon: "github" },
  { label: "Email", href: "mailto:muskan.ilyas8748@gmail.com", icon: "mail" },
];

export const navLinks = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "Journey", id: "experience" },
  { label: "Contact", id: "contact" },
];

export const sectionIds = navLinks.map((link) => link.id);

// Skills that orbit around the hero image
export const floatingSkills = [
  { name: "React", icon: "react" },
  { name: "Node.js", icon: "node" },
  { name: "JavaScript", icon: "js" },
  { name: "MongoDB", icon: "mongodb" },
  { name: "Tailwind", icon: "tailwind" },
  { name: "Git", icon: "git" },
];

export const about = {
  eyebrow: "About Me",
  heading: "Building software that works well and feels right.",
  paragraphs: [
    "I am a Full Stack Developer who cares about the details that make a product feel effortless: clear layouts, responsive behaviour, readable code and dependable performance.",
    "I build interfaces with React and back them with Node.js, Express and MongoDB. I focus on clean architecture, thoughtful user experience and code that is easy for a team to maintain and grow.",
    "When I am not coding, I am learning new tools, refining my workflow and looking for better ways to solve real problems.",
  ],
  highlights: [
    "Clean, reusable component architecture",
    "Responsive and accessible interfaces",
    "Secure and well-structured REST APIs",
  ],
  stats: [
    { value: "18", label: "Tools in My Toolkit" },
    { value: "7", label: "Featured Projects" },
    { value: "100%", label: "Eager to Learn" },
  ],
};

export const skillsIntro = {
  eyebrow: "Skills",
  heading: "Tools I use to turn ideas into products.",
  description:
    "From the interface to the database, plus the design and office tools that keep the work organised.",
};

export const skillGroups = [
  {
    title: "Frontend",
    description: "Responsive, accessible interfaces built with modern web tools.",
    skills: [
      { name: "HTML5", icon: "html" },
      { name: "CSS3", icon: "css" },
      { name: "JavaScript", icon: "js" },
      { name: "Bootstrap", icon: "bootstrap" },
      { name: "React.js", icon: "react" },
    ],
  },
  {
    title: "Backend",
    description: "Secure server-side logic and dependable APIs.",
    skills: [
      { name: "PHP", icon: "php" },
      { name: "C#", icon: "csharp" },
      { name: "ASP.NET MVC Core", icon: "dotnet" },
      { name: "Node.js", icon: "node" },
      { name: "Express.js", icon: "express" },
    ],
  },
  {
    title: "Databases",
    description: "Well-structured data, from relational to cloud.",
    skills: [
      { name: "MySQL", icon: "mysql" },
      { name: "SQL Server", icon: "sqlserver" },
      { name: "MongoDB", icon: "mongodb" },
      { name: "Firebase", icon: "firebase" },
    ],
  },
  {
    title: "Mobile",
    description: "Cross-platform apps from a single codebase.",
    skills: [
      { name: "Flutter", icon: "flutter" },
      { name: "Dart", icon: "dart" },
    ],
  },
  {
    title: "Design & Workflow",
    description: "From the first design to the final commit.",
    skills: [
      { name: "Figma", icon: "figma" },
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" },
    ],
  },
  {
    title: "Office & Data",
    description: "Fast, accurate and organised with everyday office work.",
    skills: [
      { name: "MS Office", icon: "office" },
      { name: "Data Entry", icon: "dataentry" },
    ],
  },
];

export const projectsIntro = {
  eyebrow: "Projects",
  heading: "Selected work.",
  description:
    "A few projects that show how I approach design, architecture and problem solving.",
};

// To add a video, put the mp4 in public/videos with the same name as below.
export const projects = [
  {
    id: 1,
    type: "web",
    title: "LuxuryStay",
    subtitle: "Hotel Management System",
    description:
      "A full-stack MERN hotel management platform with role-based dashboards for Admin, Manager, Receptionist, Housekeeping and Guests. It handles room booking, billing, housekeeping tasks and reports, with an AI guest concierge chatbot.",
    tech: ["React", "Node.js", "Express", "MongoDB", "JWT"],
    image: "/projects/luxurystay.webp",
    video: "/videos/luxurystay.mp4",

  },
  {
    id: 2,
    type: "web",
    title: "Glamouraé Luxe",
    subtitle: "Cosmetics & Jewellery E-Commerce Store",
    description:
      "A full-stack online boutique built with PHP and MySQL. Customers can browse, filter and compare products, add items to a cart and place cash-on-delivery orders, while owners manage stock and sales from an admin dashboard for store control.", tech: ["PHP", "MySQL", "JavaScript", "Bootstrap 5"],
    image: "/projects/glamourae-luxe.webp",
    video: "/videos/glamourae-luxe.mp4",
  },
  {
    id: 3,
    type: "mobile",
    title: "CookBook",
    subtitle: "Recipe Discovery & Cooking Assistant App",
    description:
      "A full-stack online boutique built with PHP and MySQL. Customers can browse, filter and compare products, add items to a cart and place cash-on-delivery orders, while owners manage stock and sales from an admin dashboard for store control.", tech: ["Flutter", "Dart", "Firebase Auth", "Cloud Firestore"],
    image: "/projects/cookbook.webp",
    video: "/videos/cookbook.mp4",
  },
  {
    id: 4,
    type: "mobile",
    title: "WeatherX",
    subtitle: "Real-Time Weather Forecast Application",
    description:
      "A Flutter weather app provides live updates for any searched city. It displays temperature, humidity, wind speed and pressure, with animated Lottie visuals that adapt to weather conditions in a sleek dark-themed interface with ease daily.", tech: ["Flutter", "Dart", "OpenWeatherMap API", "Lottie"],
    image: "/projects/weatherx.webp",
    video: "/videos/weatherx.mp4",

  },
  {
    id: 5,
    type: "mobile",
    title: "Newslify",
    subtitle: "Real-Time News & Headlines App",
    description:
      "A Flutter news app powered by NewsAPI provides the latest headlines. Users can explore articles by category, filter news by source, read story summaries and open full reports in an integrated in-app webview for a smooth reading experience.", tech: ["Flutter", "Dart", "NewsAPI", "WebView"],
    image: "/projects/newslify.webp",
    video: "/videos/newslify.mp4",
  },
  {
    id: 6,
    type: "mobile",
    title: "FocusTask",
    subtitle: "Personal Notes & Task Management App",
    description:
      "A Flutter productivity app built with Firebase. Users sign in with email or Google, create, edit and delete personal notes and recover forgotten passwords, with every user's notes stored privately in Firestore for secure access by each app user.", tech: ["Flutter", "Dart", "Firebase Auth", "Cloud Firestore"],
    image: "/projects/focustask.webp",
    video: "/videos/focustask.mp4",

  },
  {
    id: 7,
    type: "mobile",
    title: "PennyPal",
    subtitle: "Money Management App",
    description:
      "A Flutter money management app designed for smarter financial habits. Users can track daily expenses, plan monthly budgets, monitor spending patterns, manage savings goals and improve their financial decisions through a simple and organized mobile experience.", tech: ["Flutter", "Dart", "Firebase Auth", "Cloud Firestore"],
    image: "/projects/pennypal.webp",
    video: "/videos/pennypal.mp4",

  },
];

export const projectFilters = [
  { id: "all", label: "All" },
  { id: "web", label: "Web" },
  { id: "mobile", label: "Mobile" },
];

export const experienceIntro = {
  eyebrow: "Journey",
  heading: "My learning journey.",
  description: "How I am building my skills, one project at a time.",
};

export const experience = [
  {
    role: "Diploma in Software Engineering (HDSE)",
    company: "Aptech Institute",
    period: "Continue...",
    points: [],
  },
  {
    role: "Intermediate",
    company: "Government College For Girls",
    period: "2022 - 2024",
    points: [],
  },
  {
    role: "Matriculation",
    company: "Muslim Public School",
    period: "2020 - 2022",
    points: [],
  },
  {
    role: "Basic English Language (Certificate)",
    company: "Memon Industrial & Technical Institute",
    period: "2020",
    points: [],
  },
  {
    role: "Building Projects",
    company: "Personal Practice",
    period: "Now",
    points: [
      "Practising React by building complete, responsive pages.",
      "Using Git and GitHub to organise and save my work.",
    ],
  },
  {
    role: "Learning the Foundations",
    company: "Self-Learning",
    period: "Earlier",
    points: [
      "Studied HTML, CSS and JavaScript, the base of every website.",
      "Learned by experimenting, making mistakes and fixing them.",
    ],
  },
];

export const contact = {
  eyebrow: "Contact",
  heading: "Every great idea starts with a conversation.",
  description:
    "Have a project in mind or an opportunity to discuss? Pick whichever way is easiest for you, and I will get back to you within 24 hours.",
};

export const footer = {
  text: "Designed and built by Muskan.",
};