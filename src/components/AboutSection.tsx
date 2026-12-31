import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Code2,
  Palette,
  Rocket,
  Users,
  Smartphone,
  Sparkles,
  Accessibility,
  Layers,
  Zap,
  Globe,
  CheckCircle2,
} from "lucide-react";
import { profile } from "@/data/portfolioData";

const skillBars = [
  { name: "React / Next.js", level: 85 },
  { name: "JavaScript (ES6+) / TypeScript", level: 82 },
  { name: "Tailwind CSS & Responsive UI", level: 90 },
  { name: "HTML5 / CSS3 / Animations", level: 88 },
  { name: "Node.js & Express.js", level: 78 },
  { name: "MongoDB & PostgreSQL", level: 75 },
  { name: "REST API Integration", level: 85 },
  { name: "Git, Vite & Deployment", level: 80 },
];

const coreValues = [
  {
    icon: Code2,
    title: "Clean Code",
    description:
      "Readable, reusable components and maintainable frontend architecture.",
  },
  {
    icon: Palette,
    title: "UI/UX Craft",
    description:
      "Pixel-attentive layouts with strong typography, hierarchy, and polish.",
  },
  {
    icon: Rocket,
    title: "Performance",
    description:
      "Fast load times, lazy loading, and smooth 60fps user interactions.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description:
      "Clear Git workflows, responsive feedback loops, and team-ready code.",
  },
];

const frontendExtras = [
  {
    icon: Smartphone,
    title: "Mobile-First Responsive UI",
    description:
      "Fluid layouts built with CSS Grid, Flexbox, and Tailwind CSS that adapt seamlessly from 360px phones to ultrawide displays.",
    tag: "Responsive",
  },
  {
    icon: Sparkles,
    title: "Motion & Micro-Interactions",
    description:
      "Meaningful Framer Motion transitions, scroll-triggered reveals, hover feedback, and layout animations that elevate UX.",
    tag: "Framer Motion",
  },
  {
    icon: Layers,
    title: "Component Architecture",
    description:
      "Modular, type-safe React & TypeScript design systems with custom hooks and predictable state management.",
    tag: "Architecture",
  },
  {
    icon: Zap,
    title: "Performance Optimization",
    description:
      "Code splitting, Vite bundling, asset optimization, and smart re-render control for snappy Core Web Vitals.",
    tag: "Speed",
  },
  {
    icon: Accessibility,
    title: "Semantic & Accessible UX",
    description:
      "Keyboard-friendly navigation, semantic HTML5, proper contrast ratios, ARIA labels, and reduced-motion support.",
    tag: "A11y",
  },
  {
    icon: Globe,
    title: "Seamless API Integration",
    description:
      "Robust REST API consumption with clean loading skeletons, error handling, auth flows, and real-time UI updates.",
    tag: "Integration",
  },
];

const marqueeTech = [
  "React",
  "TypeScript",
  "Three.js",
  "JavaScript ES6+",
  "Tailwind CSS",
  "Framer Motion",
  "Next.js",
  "Node.js",
  "Express.js",
  "MongoDB",
  "PostgreSQL",
  "REST APIs",
  "Vite",
  "Git & GitHub",
  "Responsive UI",
];

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="py-16 sm:py-24 lg:py-32 relative overflow-hidden" ref={ref}>
      {/* Subtle Tech Marquee Ribbon */}
      <div className="mb-12 sm:mb-20 border-y border-border/50 bg-card/30 backdrop-blur-sm py-4 overflow-hidden select-none">
        <div className="flex w-max animate-marquee gap-8">
          {[...marqueeTech, ...marqueeTech].map((item, idx) => (
            <div
              key={`${item}-${idx}`}
              className="flex items-center gap-3 text-sm font-medium text-muted-foreground whitespace-nowrap"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-primary/80" />
              <span className="hover:text-primary transition-colors">{item}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="section-container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="section-eyebrow">Get To Know Me</span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A dedicated Frontend &amp; Full-Stack Developer turning ideas into fast,
            interactive, and visually refined digital products.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-stretch">
          {/* Left Column - Bio */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="flex"
          >
            <div className="glass-card p-5 sm:p-7 lg:p-9 flex flex-col justify-between w-full">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                  <h3 className="font-display text-2xl font-semibold">
                    Crafting Modern Web Experiences
                  </h3>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-primary/15 text-primary border border-primary/30">
                    {profile.experienceBadge}
                  </span>
                </div>

                <div className="space-y-4 text-muted-foreground leading-relaxed text-sm sm:text-base">
                  <p>
                    I&apos;m{" "}
                    <span className="text-foreground font-medium">
                      {profile.name}
                    </span>
                    , a Software Developer with{" "}
                    <span className="text-foreground font-medium">
                      1+ year of experience
                    </span>{" "}
                    building full-stack web apps across frontend and backend using
                    React, Next.js, Node.js, Express, and MongoDB. I&apos;ve
                    contributed to real products as an intern, a junior developer,
                    and now as a freelancer based in{" "}
                    <span className="text-foreground font-medium">
                      {profile.location}
                    </span>
                    .
                  </p>
                  <p>
                    I love crafting responsive, accessible, and animated
                    interfaces with Tailwind CSS, ShadCN UI, and Three.js while
                    keeping the backend clean with REST APIs, SQL, and MongoDB —
                    comfortable working independently or in a team.
                  </p>
                </div>

                {/* Quick Frontend Checklist */}
                <ul className="mt-6 space-y-2.5 text-sm">
                  {[
                    "Experience as Intern (Hispirits), Developer (NextGrowthDigital) & Freelancer",
                    "Strong focus on UI polish, responsiveness, ShadCN UI & REST API integration",
                    "BCA graduate (D.A.V. College, Jul 2022 – May 2025) & MANAV Society Scholar",
                  ].map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-muted-foreground"
                    >
                      <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Highlights Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mt-8">
                {coreValues.map((item, index) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 16 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.35 + index * 0.08 }}
                    whileHover={{ y: -3 }}
                    className="p-4 rounded-xl bg-secondary/45 border border-border/50 hover:border-primary/40 transition-colors"
                  >
                    <item.icon className="w-5 h-5 text-primary mb-2" />
                    <h4 className="font-semibold text-sm">{item.title}</h4>
                    <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                      {item.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column - Skills Progress */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="flex"
          >
            <div className="glass-card p-5 sm:p-7 lg:p-9 flex flex-col justify-between w-full">
              <div>
                <h3 className="font-display text-2xl font-semibold mb-7">
                  Technical Proficiency
                </h3>

                <div className="space-y-5">
                  {skillBars.map((skill, index) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, y: 10 }}
                      animate={isInView ? { opacity: 1, y: 0 } : {}}
                      transition={{ delay: 0.35 + index * 0.06 }}
                    >
                      <div className="flex justify-between text-sm mb-2">
                        <span className="font-medium text-foreground">
                          {skill.name}
                        </span>
                        <span className="text-primary font-mono font-medium">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="h-2 bg-secondary rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={isInView ? { width: `${skill.level}%` } : {}}
                          transition={{
                            duration: 0.9,
                            delay: 0.45 + index * 0.06,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="h-full bg-gradient-to-r from-amber-500 via-primary to-amber-300 rounded-full relative"
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Extra Tagline */}
              <div className="mt-8 pt-6 border-t border-border/60">
                <p className="text-xs uppercase tracking-wider text-muted-foreground mb-3">
                  Core Stack Focus
                </p>
                <div className="flex flex-wrap gap-2">
                  {[
                    "React",
                    "Next.js",
                    "TypeScript",
                    "Tailwind CSS",
                    "ShadCN UI",
                    "React Native",
                    "Node.js",
                    "Express",
                    "MongoDB",
                    "SQL",
                    "Docker",
                    "Postman",
                    "REST APIs",
                  ].map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-xs font-medium bg-secondary/70 border border-border/60 rounded-full text-muted-foreground hover:text-primary hover:border-primary/40 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Frontend Developer Extra Strengths */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-20"
        >
          <div className="text-center mb-12">
            <span className="section-eyebrow">Frontend Developer Edge</span>
            <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold mb-3">
              What I Bring to Every Interface
            </h3>
            <p className="text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base">
              Beyond writing code, I focus on the frontend engineering details that
              turn good websites into memorable, reliable products.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {frontendExtras.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                whileHover={{ y: -6 }}
                className="group glass-card-hover p-6 relative overflow-hidden"
              >
                <div className="absolute -top-12 -right-12 w-28 h-28 bg-primary/10 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="flex items-start justify-between mb-4 relative">
                  <div className="w-11 h-11 rounded-xl bg-primary/15 border border-primary/25 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <span className="px-2.5 py-1 text-[11px] font-medium rounded-full bg-secondary/80 border border-border/60 text-muted-foreground">
                    {item.tag}
                  </span>
                </div>

                <h4 className="font-display text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                  {item.title}
                </h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
