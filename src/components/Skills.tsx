import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { IconType } from "react-icons";
import {
  FaReact,
  FaJs,
  FaNodeJs,
  FaGitAlt,
  FaHtml5,
  FaCss3Alt,
} from "react-icons/fa";
import {
  SiTailwindcss,
  SiVite,
  SiTypescript,
  SiNextdotjs,
  SiFramer,
  SiMongodb,
} from "react-icons/si";
import { X, CheckCircle2, Sparkles } from "lucide-react";

interface SkillItem {
  name: string;
  icon: IconType;
  color: string;
  level: string;
  topics: string[];
}

const skills: SkillItem[] = [
  {
    name: "React",
    icon: FaReact,
    color: "#61DAFB",
    level: "Core Specialty",
    topics: [
      "Hooks (useState, useEffect, useMemo, custom hooks)",
      "Context API & Clean State Management",
      "React Router & Protected Routes",
      "Reusable Component Architecture",
      "Performance & Re-render Optimization",
    ],
  },
  {
    name: "TypeScript",
    icon: SiTypescript,
    color: "#3178C6",
    level: "Daily Driver",
    topics: [
      "Strong Typing for Props & State",
      "Interfaces, Generics & Utility Types",
      "Type-Safe API Responses",
      "Refactor Confidence & Safer Codebases",
    ],
  },
  {
    name: "JavaScript",
    icon: FaJs,
    color: "#F7DF1E",
    level: "Core Specialty",
    topics: [
      "Modern ES6+ Syntax & Modules",
      "Async / Await & Promises",
      "DOM Manipulation & Browser Events",
      "Closures, Scope & Event Loop",
      "Clean Array & Object Transformations",
    ],
  },
  {
    name: "Tailwind CSS",
    icon: SiTailwindcss,
    color: "#38BDF8",
    level: "Expert UI Workflow",
    topics: [
      "Mobile-First Responsive Design",
      "Design Tokens & Custom Themes",
      "Flexbox & CSS Grid Systems",
      "Dark Mode & Glassmorphism",
      "Utility-First Rapid Prototyping",
    ],
  },
  {
    name: "Framer Motion",
    icon: SiFramer,
    color: "#FBBF24",
    level: "UI Motion",
    topics: [
      "Scroll-Triggered Reveals & Progress Bars",
      "Shared Layout Animations (layoutId)",
      "AnimatePresence Modals & Transitions",
      "Micro-Interactions & Reduced Motion Support",
    ],
  },
  {
    name: "Next.js",
    icon: SiNextdotjs,
    color: "#E2E8F0",
    level: "Modern Web",
    topics: [
      "App Router & Nested Layouts",
      "Image & Font Optimization",
      "SEO Metadata & Fast Rendering",
      "Full-Stack API Routes",
    ],
  },
  {
    name: "HTML5",
    icon: FaHtml5,
    color: "#E34F26",
    level: "Strong Foundation",
    topics: [
      "Semantic HTML5 Structure",
      "Accessibility (ARIA & Keyboard Nav)",
      "SEO-Friendly Markup",
      "Forms, Validation & Web Storage",
    ],
  },
  {
    name: "CSS3",
    icon: FaCss3Alt,
    color: "#2965F1",
    level: "Strong Foundation",
    topics: [
      "CSS Animations & Keyframes",
      "Custom Properties (CSS Variables)",
      "Flexbox & Complex Grid Layouts",
      "Fluid Typography & Media Queries",
    ],
  },
  {
    name: "Node.js",
    icon: FaNodeJs,
    color: "#339933",
    level: "Backend Support",
    topics: [
      "Express.js Server Architecture",
      "RESTful API Design & Routing",
      "JWT Authentication & Middleware",
      "Deployment on Render & Vercel",
    ],
  },
  {
    name: "MongoDB",
    icon: SiMongodb,
    color: "#47A248",
    level: "Database",
    topics: [
      "Schema Design with Mongoose",
      "CRUD Operations & Aggregation Basics",
      "Atlas Cloud Integration",
      "Indexing & Data Modeling",
    ],
  },
  {
    name: "Git",
    icon: FaGitAlt,
    color: "#F05032",
    level: "Workflow",
    topics: [
      "Branching, PRs & Code Reviews",
      "Clean Commit Hygiene",
      "Merge Conflict Resolution",
      "GitHub Collaboration Workflows",
    ],
  },
  {
    name: "Vite",
    icon: SiVite,
    color: "#A78BFA",
    level: "Build Tooling",
    topics: [
      "Lightning-Fast HMR Dev Server",
      "Optimized Production Bundling",
      "Environment Variables & Aliases",
      "Plugin Ecosystem Integration",
    ],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 22, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
};

const Skills = () => {
  const [selectedSkill, setSelectedSkill] = useState<SkillItem | null>(null);

  return (
    <section
      id="skills"
      className="py-24 lg:py-32 bg-secondary/15 relative overflow-hidden"
    >
      {/* Subtle Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="section-container relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <span className="section-eyebrow">Interactive Toolkit</span>
          <h2 className="font-display text-4xl lg:text-5xl font-bold mb-4">
            My <span className="gradient-text">Tech Stack</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Click any technology below to explore the specific concepts and
            practices I use to build modern, reliable web apps.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-5"
        >
          {skills.map((skill) => (
            <motion.button
              type="button"
              key={skill.name}
              variants={itemVariants}
              whileHover={{ y: -6, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setSelectedSkill(skill)}
              className="group glass-card-hover p-6 sm:p-7 flex flex-col items-center justify-center gap-3.5 cursor-pointer relative overflow-hidden text-center"
            >
              <div
                className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-24 h-24 rounded-full blur-2xl opacity-0 group-hover:opacity-25 transition-opacity duration-300 pointer-events-none"
                style={{ backgroundColor: skill.color }}
              />
              <skill.icon
                size={38}
                style={{ color: skill.color }}
                className="transition-transform duration-300 group-hover:scale-110 relative z-10"
              />
              <div className="relative z-10">
                <span className="block font-display font-semibold text-foreground group-hover:text-primary transition-colors">
                  {skill.name}
                </span>
                <span className="block text-[11px] text-muted-foreground mt-0.5">
                  {skill.level}
                </span>
              </div>
            </motion.button>
          ))}
        </motion.div>
      </div>

      {/* Skill Detail Modal */}
      <AnimatePresence>
        {selectedSkill && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedSkill(null)}
              className="absolute inset-0 bg-background/80 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              className="relative w-full max-w-lg max-h-[90dvh] overflow-y-auto glass-card bg-card/95 p-5 sm:p-8 border border-primary/30 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Background Glow */}
              <div className="absolute inset-0 overflow-hidden rounded-2xl pointer-events-none">
                <div
                  className="absolute -top-24 -right-24 w-52 h-52 blur-[90px] opacity-25 rounded-full"
                  style={{ backgroundColor: selectedSkill.color }}
                />
              </div>

              <div className="flex justify-between items-start mb-6 relative z-10">
                <div className="flex items-center gap-4">
                  <div className="p-3.5 bg-secondary/80 rounded-2xl border border-border/70">
                    <selectedSkill.icon
                      size={32}
                      style={{ color: selectedSkill.color }}
                    />
                  </div>
                  <div className="text-left">
                    <h3 className="font-display text-2xl font-bold text-foreground">
                      {selectedSkill.name}
                    </h3>
                    <p className="text-xs font-medium text-primary flex items-center gap-1 mt-0.5">
                      <Sparkles className="w-3 h-3" />
                      {selectedSkill.level}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedSkill(null)}
                  className="p-2 hover:bg-secondary rounded-xl transition-colors text-muted-foreground hover:text-foreground"
                  aria-label="Close skill details"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-3 text-left relative z-10">
                <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-widest px-1">
                  Key Areas I Work With
                </h4>
                <div className="grid gap-2.5">
                  {selectedSkill.topics.map((topic, index) => (
                    <motion.div
                      key={topic}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="flex items-center gap-3 p-3 bg-secondary/50 rounded-xl border border-border/60"
                    >
                      <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                      <span className="text-foreground/90 font-medium text-sm">
                        {topic}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>

              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSelectedSkill(null)}
                className="w-full mt-7 bg-primary text-primary-foreground font-semibold py-3 px-6 rounded-xl hover:opacity-90 transition-opacity shadow-lg shadow-primary/20 relative z-10"
              >
                Close Details
              </motion.button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Skills;
