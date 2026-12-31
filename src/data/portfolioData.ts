export type ProjectCategory = "All" | "Frontend" | "Full-Stack" | "Mobile";

export interface ProjectItem {
  id: number;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  technologies: string[];
  highlights: string[];
  category: Exclude<ProjectCategory, "All">;
  role: string;
  liveUrl: string;
  githubUrl?: string;
  featured: boolean;
}

export interface ExperienceItem {
  type: "work" | "project";
  title: string;
  organization: string;
  period: string;
  description: string;
  achievements: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  details: string;
}

export interface CertificationItem {
  name: string;
  issuer: string;
  year: string;
}

export interface CertificateCardItem {
  id: number;
  title: string;
  description: string;
  image: string;
  issuer: string;
  date: string;
}

export const profile = {
  name: "Monu Pal",
  firstName: "Monu",
  lastName: "Pal",
  brand: "MonuPal",
  roleTitle: "Software Developer · Frontend & MERN",
  experienceBadge: "1+ Year Experience",
  experienceShort: "1+ Yr Exp",
  location: "Jalandhar, Punjab, India",
  email: "monupalji1122@gmail.com",
  phone: "+91 8557992893",
  phoneHref: "tel:+918557992893",
  resumeUrl: "/resume.pdf",
  resumeFilename: "Monu_Pal_Resume.pdf",
  github: "https://github.com/monupal1122",
  linkedin: "https://www.linkedin.com/in/monu-pal-2bab592a3",
  twitter: "https://twitter.com",
  typingRoles: [
    "Software Developer",
    "Frontend Developer",
    "Full-Stack MERN Developer",
    "React & Next.js Specialist",
  ],
};

export const stats = [
  { value: 1, suffix: "+", label: "Year of Experience" },
  { value: 12, suffix: "+", label: "Live & Client Projects" },
  { value: 100, suffix: "%", label: "Responsive Design" },
  { value: 15, suffix: "+", label: "Technologies & Tools" },
];

export const projectCategories: ProjectCategory[] = [
  "All",
  "Frontend",
  "Full-Stack",
  "Mobile",
];

// Add new projects here — the UI grid, counts, filters, and modal update automatically.
export const projects: ProjectItem[] = [
  {
    id: 12,
    title: "Library Management System",
    description:
      "Full-stack library app with 6+ features: real-time seat availability, student records, request approval workflow, and cash/online payment tracking.",
    longDescription:
      "Built a comprehensive library management platform allowing staff to monitor free and occupied seats in real time, assign seats to students, and maintain organized student records. Includes a multi-step seat request workflow (pending → approved) with automatic status updates, plus cash and online payment tracking for clear fee visibility.",
    image: "/librarysystem.jpg",
    technologies: ["React", "Node.js", "Express.js", "MongoDB"],
    highlights: [
      "Real-time free/occupied seat map & assignment dashboard",
      "Pending-to-approved seat request workflow with live updates",
      "Cash & online payment tracking with student fee records",
    ],
    category: "Full-Stack",
    role: "Full-Stack Developer",
    liveUrl: "https://github.com/monupal1122",
    githubUrl: "https://github.com/monupal1122",
    featured: true,
  },
  {
    id: 9,
    title: "Justice With Harsimran",
    description:
      "Official legal practice website for Advocate Harsimran Singh Sachdeva, featuring practice areas, court locations, and seamless client consultation booking.",
    longDescription:
      "Designed and developed a modern, authoritative digital portal for Advocate Harsimran Singh Sachdeva representing clients across the Punjab & Haryana High Court and Jalandhar District Courts. Focused on clear trust-building hierarchy, fast mobile navigation, structured practice areas (Criminal Defense, High Court Writs, Civil, Family & NRI Law), and instant contact/WhatsApp access.",
    image: "/justicewithharsimran.jpg",
    technologies: ["React", "Tailwind CSS", "Responsive UI", "SEO"],
    highlights: [
      "Structured practice area sections & clear legal hierarchy",
      "Direct WhatsApp, phone, and chamber location integration",
      "Mobile-first responsive layout optimized for client trust",
    ],
    category: "Frontend",
    role: "Client Project · Frontend Developer",
    liveUrl: "https://justicewithharsimran.com",
    featured: true,
  },
  {
    id: 10,
    title: "Legacy Law Partners",
    description:
      "Corporate law firm website for senior advocates across Jalandhar, Kapurthala, Mohali, and the Punjab & Haryana High Court in Chandigarh.",
    longDescription:
      "Built a refined, high-credibility web presence for Legacy Law Partners highlighting criminal defense, civil litigation, property disputes, land partition, and High Court writ services. Emphasized clean editorial typography, smooth section transitions, multi-city jurisdiction clarity, and effortless inquiry flows across desktop and mobile devices.",
    image: "/legacylawpartners.jpg",
    technologies: ["React", "Tailwind CSS", "Framer Motion", "Responsive UI"],
    highlights: [
      "Refined corporate legal aesthetic with clean typography",
      "Multi-location court jurisdiction & practice showcase",
      "Smooth animations and fast-loading responsive pages",
    ],
    category: "Frontend",
    role: "Client Project · Frontend Developer",
    liveUrl: "https://legacylawpartners.in",
    featured: true,
  },
  {
    id: 11,
    title: "Shiv Construction Company",
    description:
      "Professional website for a civil engineering & building contractor delivering luxury villas, residential homes, and commercial projects across Punjab & Himachal Pradesh.",
    longDescription:
      "Crafted a bold, modern business website for Shiv Construction showcasing turnkey residential, luxury villa, and commercial building services across Jalandhar, Ludhiana, Amritsar, Chandigarh, Mohali, and Himachal Pradesh. Focused on strong visual storytelling, mobile-friendly service breakdowns, and prominent direct inquiry calls-to-action.",
    image: "/shivconstruction.jpg",
    technologies: ["React", "Tailwind CSS", "Responsive UI", "SEO"],
    highlights: [
      "Service showcases for villas, residential & commercial builds",
      "Clear regional coverage across Punjab & Himachal Pradesh",
      "High-conversion contact & WhatsApp consultation CTAs",
    ],
    category: "Frontend",
    role: "Client Project · Frontend Developer",
    liveUrl: "https://shivconstructioncompany.in",
    featured: true,
  },
  {
    id: 1,
    title: "FreshMart Grocery App",
    description:
      "A mobile grocery shopping application built with React Native CLI featuring smart shopping lists, store locator, price comparison, and delivery tracking.",
    longDescription:
      "Designed and developed a smooth cross-platform grocery shopping experience focusing on fast browsing, intuitive cart management, real-time order updates, and responsive touch interactions for everyday mobile shoppers.",
    image: "/groceryApp.jpeg",
    technologies: ["React Native CLI", "Firebase", "Google Maps API"],
    highlights: [
      "Category-first mobile navigation and instant search",
      "Real-time cart sync and order status tracking",
      "Store locator powered by Google Maps integration",
    ],
    category: "Mobile",
    role: "Mobile & Frontend Developer",
    liveUrl: "https://freshmart-6whw.onrender.com/",
    githubUrl: "https://github.com/monupaji1122/freshmart",
    featured: true,
  },
  {
    id: 2,
    title: "Admin Analytics Dashboard",
    description:
      "A full-stack MERN admin panel for managing users, analytics, content, and system workflows with real-time updates and clean data tables.",
    longDescription:
      "Built an interactive operations dashboard with modular UI widgets, responsive sidebar navigation, user role management, and real-time analytics visualizations backed by REST APIs.",
    image: "/adminpanel.png",
    technologies: ["React", "Node.js", "Express.js", "MongoDB"],
    highlights: [
      "Reusable dashboard cards, filters, and data tables",
      "Protected admin routes with authentication flow",
      "Responsive layout tailored for desktop and tablet",
    ],
    category: "Full-Stack",
    role: "Frontend & MERN Developer",
    liveUrl: "https://admin-panel12.onrender.com/",
    githubUrl: "https://github.com/monupaji1122/admin-panel",
    featured: true,
  },
  {
    id: 3,
    title: "AI Mock Interview Platform",
    description:
      "An AI-powered interview preparation platform with modern interactive flows, authentication, and real-time feedback for job seekers.",
    longDescription:
      "Engineered a clean, distraction-free web application helping candidates practice technical and behavioral interviews with structured prompts, dynamic state transitions, and responsive UX.",
    image: "/ai-mock.png",
    technologies: ["React", "TypeScript", "Node.js", "MongoDB"],
    highlights: [
      "Smooth multi-step interview UI and feedback view",
      "Secure login/signup authentication workflows",
      "Component-driven architecture built for scalability",
    ],
    category: "Full-Stack",
    role: "Full-Stack Developer",
    liveUrl: "https://ai-mock-interview-frontend-lemon.vercel.app/",
    githubUrl: "https://github.com/monupaji1122/ai-mock",
    featured: true,
  },
  {
    id: 4,
    title: "FreshMart E-Commerce Web",
    description:
      "A complete grocery e-commerce storefront featuring category browsing, product cards, cart drawer, authentication, and checkout flow.",
    longDescription:
      "Full MERN storefront inspired by modern quick-commerce platforms. Focused heavily on fast perceived performance, clean visual hierarchy, mobile responsiveness, and smooth add-to-cart interactions.",
    image: "/project1.png",
    technologies: ["React", "Tailwind CSS", "Express.js", "MongoDB"],
    highlights: [
      "Quick-commerce inspired product grid & filters",
      "Persistent shopping cart and checkout pipeline",
      "Deployed end-to-end with responsive mobile UI",
    ],
    category: "Full-Stack",
    role: "Full-Stack Developer",
    liveUrl: "https://freshmart-6whw.onrender.com/",
    githubUrl: "https://github.com/monupaji1122/project-one",
    featured: false,
  },
  {
    id: 5,
    title: "Rangriti Fashion Website",
    description:
      "A vibrant fashion and apparel storefront designed for effortless product discovery, rich imagery, and responsive browsing across all devices.",
    longDescription:
      "Crafted a brand-forward retail web interface combining clean catalog sections, dynamic PHP/MySQL product data, and an engaging React storefront experience.",
    image: "/Rangriti.png",
    technologies: ["React", "PHP", "MySQL", "CSS3"],
    highlights: [
      "Responsive lookbook and collection showcases",
      "Structured product listing and detail views",
      "Optimized layout balance for imagery and CTAs",
    ],
    category: "Frontend",
    role: "Frontend Developer",
    liveUrl: "https://rangriti.my-style.in/",
    githubUrl: "https://github.com/monupaji1122/project-one",
    featured: false,
  },
  {
    id: 6,
    title: "Modern News & Media Portal",
    description:
      "A clean, content-first editorial web application focused on readable typography, category navigation, and responsive card layouts.",
    longDescription:
      "Built a fast media portal emphasizing scanability, visual hierarchy, article categorization, and consistent spacing across desktop and mobile viewports.",
    image: "/news.png",
    technologies: ["React", "Node.js", "Express.js", "MongoDB"],
    highlights: [
      "Editorial grid layout with crisp typography",
      "Fast category switching and structured feeds",
      "Mobile-first reading experience",
    ],
    category: "Frontend",
    role: "Frontend Developer",
    liveUrl: "https://korsimnaturals.com/",
    githubUrl: "https://github.com/monupaji1122/project-one",
    featured: false,
  },
  {
    id: 7,
    title: "Food Delivery UI Experience",
    description:
      "A sleek restaurant and food-delivery frontend showcasing modern menu cards, appetizing visual storytelling, and smooth user interactions.",
    longDescription:
      "Designed an engaging food-ordering interface focused on visual polish, responsive menus, clear pricing hierarchy, and fast browsing on both phones and desktops.",
    image: "/rest.png",
    technologies: ["React", "Tailwind CSS", "Framer Motion"],
    highlights: [
      "Modern hero section with appetite-first visuals",
      "Responsive dish cards and menu navigation",
      "Micro-interactions on hover and transitions",
    ],
    category: "Frontend",
    role: "Frontend Designer & Developer",
    liveUrl: "https://foreign-food-seven.vercel.app/",
    githubUrl: "https://github.com/monupaji1122/project-one",
    featured: false,
  },
  {
    id: 8,
    title: "SwiftBuy E-Commerce Store",
    description:
      "A responsive online retail platform with structured product catalogs, interactive cart management, and a streamlined purchase experience.",
    longDescription:
      "Developed a full storefront pairing a responsive React interface with a PHP and MySQL backend to support dynamic catalog browsing and clean checkout flows.",
    image: "/pro.png",
    technologies: ["React", "MySQL", "PHP", "Responsive UI"],
    highlights: [
      "Clean product discovery and detail pages",
      "Responsive storefront grid for all screen sizes",
      "Streamlined cart and checkout workflow",
    ],
    category: "Full-Stack",
    role: "Frontend & Web Developer",
    liveUrl: "https://swiftbuy.rf.gd/",
    githubUrl: "https://github.com/monupaji1122/project-one",
    featured: false,
  },
];

export const experiences: ExperienceItem[] = [
  {
    type: "work",
    title: "Software Developer (Freelance)",
    organization: "Independent Clients · Sole Developer",
    period: "Jun 2026 – Present",
    description:
      "Building complete websites and web software for independent clients — handling requirements gathering, planning, frontend UI, backend APIs, database setup, and live deployment.",
    achievements: [
      "End-to-end delivery: UI, API & deployment",
      "Connected React UIs to Node/Express & MongoDB",
      "Shipped live client sites across legal & construction",
    ],
  },
  {
    type: "work",
    title: "Software Developer",
    organization: "NextGrowthDigital",
    period: "Feb 2026 – Jun 2026",
    description:
      "Built responsive web pages and full-stack applications across mobile and desktop using React, Next.js, Node.js, Express, and MongoDB as part of a collaborative engineering team.",
    achievements: [
      "Connected REST APIs to 5+ live user features",
      "Responsive React & Next.js interfaces",
      "Team collaboration across MERN stack",
    ],
  },
  {
    type: "work",
    title: "Software Developer Intern",
    organization: "Hispirits Technology",
    period: "Aug 2025 – Jan 2026",
    description:
      "Partnered with senior developers to build REST APIs, link frontend and backend features, improve page speed, and strengthen responsiveness across multiple screen sizes.",
    achievements: [
      "Delivered 5+ integrated API & UI features",
      "Improved page performance & responsiveness",
      "Mastered full MERN stack & daily Git workflow",
    ],
  },
];

export const education: EducationItem[] = [
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "D.A.V. College, Jalandhar",
    period: "Jul 2022 – May 2025",
    details:
      "Core focus: Web Development, Database Management Systems (SQL), Computer Networks, and Software Engineering.",
  },
];

export const certifications: CertificationItem[] = [
  {
    name: "MANAV Society Merit Scholarship",
    issuer: "MANAV Society (Awarded for academic excellence)",
    year: "2024",
  },
  {
    name: "DevCreate BuildFest 1.0 – Hackathon",
    issuer: "CT College, Jalandhar (with Google Developer Groups)",
    year: "2025",
  },
  {
    name: "Professional Edge Program",
    issuer: "NIT Foundation (Supported by Infosys Foundation)",
    year: "2025",
  },
  {
    name: "Web Development / MERN Stack Internship",
    issuer: "Hispirits Technology",
    year: "2026",
  },
];

export const certificateCards: CertificateCardItem[] = [
  {
    id: 1,
    title: "Hackathon Certificate",
    description:
      "Awarded for active participation, rapid prototyping, and innovation in the DevCreate BuildFest 1.0 Hackathon.",
    image: "/certificate1.jpeg",
    issuer: "Google Developer Groups",
    date: "2025",
  },
  {
    id: 2,
    title: "MERN Stack & Professional Edge",
    description:
      "Certificate of completion for advanced web development, frontend engineering, and full-stack MERN training.",
    image: "/certificate2.jpeg",
    issuer: "NIT Foundation",
    date: "2024",
  },
];
