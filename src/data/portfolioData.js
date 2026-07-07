// Portfolio Data — Guruprasath G

export const personalInfo = {
  name: "Guruprasath G",
  tagline: "MCA Student • Aspiring Full Stack Developer • Problem Solver",
  bio: "BCA graduate currently pursuing MCA with knowledge of HTML, CSS, and Java. Interested in designing and building simple web pages. Looking for an opportunity to use these skills and improve through practical work.",
  email: "prasath934500@gmail.com",
  phone: "+91 9345004763",
  location: "Sadayampatti, Sattur, Virudhunagar - 626203",
  availability: "Open to Internships",
  availabilityStatus: true,
  resumeUrl: "#", // Placeholder since no resume file was found, but can be linked to a pdf in future
  philosophyQuote: "Write code that humans can read. The computer doesn't care — your teammates do.",
};

export const socialLinks = [
  { label: "GitHub", icon: "FaGithub", url: "https://github.com/guruprasath", color: "#f0f0f0" },
  { label: "LinkedIn", icon: "FaLinkedin", url: "https://linkedin.com/in/guruprasath", color: "#0A66C2" },
  { label: "Instagram", icon: "FaInstagram", url: "https://instagram.com/guruprasath", color: "#E1306C" },
  { label: "Email", icon: "FaEnvelope", url: "mailto:prasath934500@gmail.com", color: "#2563eb" },
  { label: "LeetCode", icon: "SiLeetcode", url: "https://leetcode.com/guruprasath", color: "#FFA116" },
  { label: "HackerRank", icon: "FaHackerrank", url: "https://hackerrank.com/guruprasath", color: "#00EA64" },
];

export const education = [
  {
    id: 1,
    degree: "Master of Computer Application (MCA)",
    institution: "KGISL Institute of Information Management",
    location: "Coimbatore, Tamil Nadu",
    period: "2025 – Present",
    status: "Current",
    description: "Currently pursuing MCA. Gaining advanced knowledge of computer applications, software design, and architecture.",
    highlights: ["Advanced Computer Applications", "Software Engineering"],
  },
  {
    id: 2,
    degree: "Bachelor of Computer Application (BCA)",
    institution: "Sri Krishnasamy Arts and Science College",
    location: "Mettamalai, Sattur, Tamil Nadu",
    period: "2022 – 2025",
    status: "Completed",
    grade: "79%",
    description: "Completed BCA with aggregate of 79%. Focused on computer science concepts, database management, and programming.",
    highlights: ["79% Aggregate", "HTML, CSS, JavaScript", "Java Programming"],
  },
];

export const skills = {
  frontend: [
    { name: "HTML", icon: "FaHtml5", color: "#E34F26" },
    { name: "CSS", icon: "FaCss3Alt", color: "#1572B6" },
    { name: "JavaScript", icon: "SiJavascript", color: "#F7DF1E" },
  ],
  programming: [
    { name: "Java", icon: "FaJava", color: "#ED8B00" },
  ],
  tools: [
    { name: "Git", icon: "FaGit", color: "#F05032" },
    { name: "GitHub", icon: "FaGithub", color: "#f0f0f0" },
    { name: "VS Code", icon: "SiVisualstudiocode", color: "#007ACC" },
    { name: "Figma", icon: "FaFigma", color: "#F24E1E" },
  ],
  learning: [
    { name: "Node.js", icon: "FaNodeJs", color: "#339933" },
    { name: "Express.js", icon: "SiExpress", color: "#f0f0f0" },
    { name: "MongoDB", icon: "SiMongodb", color: "#47A248" },
  ],
};

export const projects = [
  {
    id: 1,
    title: "Secure Anti theft for Smartphones",
    subtitle: "Mobile Security System",
    category: "Security · Mobile",
    year: "2025",
    overview:
      "A security application for smartphones designed to prevent theft by tracking status and securing key features, built to work even under unauthorized conditions.",
    problem:
      "Unauthorized device handling and SIM card swaps are key vulnerabilities when a smartphone is stolen. Owners need a system that immediately detects such events.",
    solution:
      "Developed an Android application incorporating smart checks to protect devices and alert users on device security breaches.",
    features: [
      "SIM change detection",
      "Wrong PIN entry capture",
      "Device security alerts",
    ],
    techStack: ["Android", "Java", "IoT Concepts"],
    challenges: [
      "Optimizing background execution parameters to respond immediately during theft attempts without triggering normal user errors.",
    ],
    futureImprovements: [
      "Cloud status synchronization",
      "Advanced geo-fence controls",
    ],
    color: "#2563eb",
    status: "Completed",
  },
];

export const achievements = [
  {
    id: 1,
    title: "Cyber Hackathon Winner",
    subtitle: "Sri Krishna Arts and Science College",
    description:
      "Won the prize for the Cyber Hackathon event held at Sri Krishna Arts and Science College, Coimbatore.",
    icon: "FaTrophy",
    color: "#F59E0B",
    year: "2023",
    badge: "Winner",
  },
  {
    id: 2,
    title: "Internship - Internet of Things with Android",
    subtitle: "Cognitech, Thiruthangal",
    description:
      "Completed a certified internship focusing on Internet of Things with Android application components.",
    icon: "MdDevices",
    color: "#2563eb",
    year: "2024",
    badge: "Certified",
  },
];

export const interests = [
  {
    id: 1,
    title: "Website Management",
    description: "Design and maintain personal websites and blogs, employing web development and content management platforms.",
    icon: "HiCode",
    color: "#2563eb",
  },
  {
    id: 2,
    title: "3D Printing",
    description: "Model and print 3D objects, applying technical design skills to create physical prototypes from digital plans.",
    icon: "HiCube",
    color: "#8B5CF6",
  },
  {
    id: 3,
    title: "Game Development",
    description: "Design and prototype simple computer games, applying logic and creativity to produce engaging user experiences.",
    icon: "HiPuzzle",
    color: "#10B981",
  },
];

export const experience = [
  {
    id: 1,
    role: "MCA Student & Developer",
    company: "Self-driven",
    period: "2025 – Present",
    type: "Current",
    points: [
      "Studying Master of Computer Application (MCA) at KGISL Institute of Information Management",
      "Expanding skills in HTML, CSS, JavaScript, and Java",
      "Exploring web pages creation and frontend tools",
      "Interested in building clean, simple, and responsive projects",
    ],
  },
];

export const currentlyLearning = [
  { name: "React & Modern JS", progress: 60, icon: "FaReact" },
  { name: "Java Programming", progress: 80, icon: "FaJava" },
  { name: "Web Page Design", progress: 75, icon: "HiCode" },
];

export const exploringNow = [
  "Advanced JavaScript",
  "Android with IoT integration",
  "UI/UX Design principles",
];

export const funFacts = [
  { emoji: "⚡", fact: "Keen developer interested in web designs" },
  { emoji: "☕", fact: "Builds responsive pages using clean structures" },
  { emoji: "🌙", fact: "Passionate about implementing security solutions" },
];

export const techStackWall = [
  "HTML", "CSS", "JavaScript", "Java", "Android", "Git", "GitHub", "VS Code", "Figma"
];

export const quotes = [
  {
    text: "First, solve the problem. Then, write the code.",
    author: "John Johnson",
  },
  {
    text: "Code is like humor. When you have to explain it, it's bad.",
    author: "Cory House",
  },
];
