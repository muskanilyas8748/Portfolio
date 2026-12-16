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
      "A full-stack MERN hotel management platform with separate dashboards for Admin, Manager, Receptionist, Housekeeping, Maintenance and Guests. It covers room booking, check-in/out, billing and payments, housekeeping and maintenance workflows, staff duty rosters, promo codes and reports. AI features (Groq) add a guest concierge chatbot, review analysis and an Autopilot for task dispatch and dynamic pricing.",
    tech: ["React", "Vite", "Node.js", "Express", "MongoDB", "Mongoose", "JWT"],
    image: "/projects/luxurystay.webp",
    color: "#c8475f", // glow colour, taken from the thumbnail
    video: "/videos/luxurystay.mp4",
    github: "", // add your repo link
    live: "", // add your live link
  },
  {
    id: 2,
    type: "web",
    title: "Glamouraé Luxe",
    subtitle: "Cosmetics & Jewellery E-Commerce Store",
    description:
      "A full-stack online boutique built with PHP and MySQL. Customers can browse and filter products, compare them side by side, add items to a cart and place cash-on-delivery orders. Store owners manage products, stock and sales from a private admin dashboard.",
    tech: ["PHP", "MySQL", "JavaScript", "Bootstrap 5", "HTML5", "CSS3"],
    image: "/projects/glamourae-luxe.webp",
    color: "#d9a85c", // glow colour, taken from the thumbnail
    video: "/videos/glamourae-luxe.mp4",
    github: "", // add your repo link
    live: "", // add your live link
  },
  {
    id: 3,
    type: "mobile",
    title: "CookBook",
    subtitle: "Recipe Discovery & Cooking Assistant App",
    description:
      "A Flutter-based mobile recipe application built with Firebase. Users can explore and search a variety of recipes, browse food categories, view detailed cooking instructions and ingredients, and save their favourite meals. The app also features personalized user accounts, kitchen tips, and an interactive cooking timer to make everyday cooking easier and more enjoyable.",
    tech: ["Flutter", "Dart", "Firebase Authentication", "Cloud Firestore"],
    image: "/projects/cookbook.webp",
    color: "#ff6a2b", // glow colour, taken from the thumbnail
    video: "/videos/cookbook.mp4",
    github: "", // add your repo link
    live: "", // add your live link
  },
  {
    id: 4,
    type: "mobile",
    title: "WeatherX",
    subtitle: "Real-Time Weather Forecast Application",
    description:
      "A Flutter-based weather application that allows users to search for cities and view real-time weather conditions. It displays temperature, weather descriptions and animated weather visuals, along with detailed information about humidity, wind speed and atmospheric pressure. The app features a clean dark-themed interface with dynamic Lottie animations based on current weather conditions.",
    tech: ["Flutter", "Dart", "OpenWeatherMap API"],
    image: "/projects/weatherx.webp",
    color: "#ffc21a", // glow colour, taken from the thumbnail
    video: "/videos/weatherx.mp4",
    github: "", // add your repo link
    live: "", // add your live link
  },
  {
    id: 5,
    type: "mobile",
    title: "Newslify",
    subtitle: "Real-Time News & Headlines App",
    description:
      "A Flutter-based news application powered by NewsAPI. Users can explore the latest headlines, browse news by category, filter articles from different news sources and view detailed stories. The app also features an interactive article reader with an integrated web view for accessing full news coverage.",
    tech: ["Flutter", "Dart", "NewsAPI"],
    image: "/projects/newslify.webp",
    color: "#2f7bff", // glow colour, taken from the thumbnail
    video: "/videos/newslify.mp4",
    github: "", // add your repo link
    live: "", // add your live link
  },
  {
    id: 6,
    type: "mobile",
    title: "FocusTask",
    subtitle: "Personal Notes & Task Management App",
    description:
      "A Flutter-based productivity app built with Firebase. Users can securely sign in with email or Google, create and manage personal notes, update or delete existing entries, and recover forgotten passwords. Each user's notes are stored privately in Cloud Firestore.",
    tech: ["Flutter", "Dart", "Firebase Authentication", "Cloud Firestore", "Google Sign-In", "Provider"],
    image: "/projects/focustask.webp",
    color: "#9d4dff", // glow colour, taken from the thumbnail
    video: "/videos/focustask.mp4",
    github: "", // add your repo link
    live: "", // add your live link
  },
  {
    id: 7,
    type: "mobile",
    title: "PennyPal",
    subtitle: "Money Management App",
    description:
      "A Flutter-based money management app for smarter money habits. Users can track expenses, plan budgets, grow their savings and keep improving how they spend.",
    tech: ["Flutter", "Dart"],
    image: "/projects/pennypal.webp",
    color: "#c08a52", // glow colour, taken from the thumbnail
    video: "/videos/pennypal.mp4",
    github: "", // add your repo link
    live: "", // add your live link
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