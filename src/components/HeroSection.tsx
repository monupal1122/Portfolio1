import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Github,
  Linkedin,
  Twitter,
  Mail,
  Code2,
  Sparkles,
  Download,
  Layers,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { profile, stats, projects } from "@/data/portfolioData";
import AnimatedCounter from "@/components/AnimatedCounter";
import HeroThreeScene from "@/components/HeroThreeScene";

const socialLinks = [
  { icon: Github, href: profile.github, label: "GitHub" },
  { icon: Linkedin, href: profile.linkedin, label: "LinkedIn" },
  { icon: Twitter, href: profile.twitter, label: "Twitter" },
  { icon: Mail, href: `mailto:${profile.email}`, label: "Email" },
];

const HeroSection = () => {
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);

  const roles = profile.typingRoles;

  useEffect(() => {
    const currentIndex = loopNum % roles.length;
    const fullText = roles[currentIndex];

    let delay = isDeleting ? 50 : 95;
    if (!isDeleting && displayText === fullText) {
      delay = 1600;
    } else if (isDeleting && displayText === "") {
      delay = 300;
    }

    const timer = setTimeout(() => {
      if (!isDeleting && displayText === fullText) {
        setIsDeleting(true);
      } else if (isDeleting && displayText === "") {
        setIsDeleting(false);
        setLoopNum((prev) => prev + 1);
      } else {
        setDisplayText(
          isDeleting
            ? fullText.substring(0, displayText.length - 1)
            : fullText.substring(0, displayText.length + 1)
        );
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, loopNum, roles]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.12,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section
      id="home"
      className="min-h-[100dvh] flex flex-col justify-center relative overflow-hidden pt-24 sm:pt-28 pb-12 sm:pb-16"
    >
      {/* Ambient Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-grid-pattern opacity-40 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,#000_60%,transparent_100%)]" />
        <motion.div
          animate={{
            x: [0, 30, 0],
            y: [0, -25, 0],
            scale: [1, 1.08, 1],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 -left-24 w-96 h-96 bg-primary/15 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, -35, 0],
            y: [0, 20, 0],
            scale: [1, 1.12, 1],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-1/4 -right-24 w-[28rem] h-[28rem] bg-amber-500/10 rounded-full blur-3xl"
        />
      </div>

      <div className="section-container relative z-10 w-full">
        <div className="grid lg:grid-cols-12 items-center gap-10 lg:gap-8">
          {/* Left Column - Hero Copy */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-6 text-center lg:text-left"
          >
            {/* Availability Pill */}
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/30 text-xs sm:text-sm font-medium text-primary mb-6 backdrop-blur-md"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
              </span>
              <span>Available for Frontend &amp; Full-Stack Roles</span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.06] mb-5"
            >
              Hi, I&apos;m{" "}
              <span className="gradient-text inline-block">
                {profile.firstName} {profile.lastName}
              </span>
            </motion.h1>

            <motion.h2
              variants={itemVariants}
              className="text-lg sm:text-2xl lg:text-3xl text-muted-foreground mb-6 min-h-[1.6em] flex items-center justify-center lg:justify-start gap-2"
            >
              <span className="text-primary font-mono font-semibold">
                {displayText}
              </span>
              <span className="inline-block w-[3px] h-[1.1em] bg-primary rounded-full animate-pulse" />
            </motion.h2>

            <motion.p
              variants={itemVariants}
              className="text-muted-foreground text-base sm:text-lg max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed"
            >
              Frontend-focused developer with{" "}
              <span className="text-foreground font-semibold">
                1+ year of experience
              </span>{" "}
              building fast, responsive, and animated web experiences using{" "}
              <span className="text-foreground font-medium">
                React, TypeScript, Tailwind CSS, Three.js
              </span>{" "}
              and the{" "}
              <span className="text-foreground font-medium">MERN stack</span>.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-3.5 justify-center lg:justify-start mb-8"
            >
              <a href="#projects">
                <Button
                  size="lg"
                  className="glow-effect w-full sm:w-auto rounded-full gap-2 px-7 font-semibold group"
                >
                  Explore Projects
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Button>
              </a>
              <a href="#contact">
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto rounded-full px-7 border-border/80 hover:border-primary/50 hover:bg-primary/5"
                >
                  Get In Touch
                </Button>
              </a>
              <a
                href={profile.resumeUrl}
                download={profile.resumeFilename}
                target="_blank"
                rel="noopener noreferrer"
                className="sm:hidden"
              >
                <Button
                  variant="secondary"
                  size="lg"
                  className="w-full rounded-full gap-2"
                >
                  <Download className="w-4 h-4" />
                  Download Resume
                </Button>
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              variants={itemVariants}
              className="flex items-center gap-3 justify-center lg:justify-start"
            >
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    social.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  whileHover={{ y: -3, scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-11 h-11 rounded-full border border-border/80 bg-card/60 backdrop-blur-sm flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/60 hover:bg-primary/10 transition-colors duration-200"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Column - Interactive Three.js 3D Stage (No Photo) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 flex items-center justify-center"
          >
            <div className="relative w-full max-w-[500px] h-[280px] sm:h-[400px] lg:h-[480px]">
              {/* Subtle Radial Stage Glow */}
              <div className="absolute inset-8 bg-gradient-to-tr from-primary/20 via-amber-400/10 to-blue-500/10 rounded-full blur-3xl animate-pulse-slow pointer-events-none" />

              {/* Three.js WebGL Canvas */}
              <HeroThreeScene />

              {/* Floating Badge 1 - 1+ Year Experience */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0, y: [0, -8, 0] }}
                transition={{
                  opacity: { delay: 0.6, duration: 0.5 },
                  x: { delay: 0.6, duration: 0.5 },
                  y: { duration: 3.6, repeat: Infinity, ease: "easeInOut" },
                }}
                className="absolute right-1 sm:right-4 top-6 sm:top-10 glass-card px-2.5 py-2 sm:px-3.5 sm:py-2.5 rounded-2xl border-primary/30 flex items-center gap-2.5 shadow-xl pointer-events-none"
              >
                <div className="w-8 h-8 rounded-xl bg-primary/15 flex items-center justify-center text-primary">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div className="leading-tight">
                  <p className="text-sm font-bold text-foreground">1+ Year</p>
                  <p className="text-[11px] text-muted-foreground">Experience</p>
                </div>
              </motion.div>

              {/* Floating Badge 2 - Projects */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0, y: [0, 8, 0] }}
                transition={{
                  opacity: { delay: 0.75, duration: 0.5 },
                  x: { delay: 0.75, duration: 0.5 },
                  y: { duration: 4.2, repeat: Infinity, ease: "easeInOut" },
                }}
                className="absolute left-1 sm:left-4 bottom-8 sm:bottom-12 glass-card px-2.5 py-2 sm:px-3.5 sm:py-2.5 rounded-2xl border-primary/30 flex items-center gap-2.5 shadow-xl pointer-events-none"
              >
                <div className="w-8 h-8 rounded-xl bg-primary/15 flex items-center justify-center text-primary">
                  <Code2 className="w-4 h-4" />
                </div>
                <div className="leading-tight">
                  <p className="text-sm font-bold text-foreground">
                    {projects.length}+ Projects
                  </p>
                  <p className="text-[11px] text-muted-foreground">
                    Client &amp; MERN
                  </p>
                </div>
              </motion.div>

              {/* Floating Badge 3 - 3D Web / Frontend */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9, duration: 0.5 }}
                className="hidden sm:flex absolute right-6 bottom-6 items-center gap-2 px-3 py-1.5 rounded-full bg-card/75 backdrop-blur-md border border-border/70 text-[11px] text-muted-foreground font-mono pointer-events-none"
              >
                <Layers className="w-3.5 h-3.5 text-primary" />
                <span>Interactive 3D · Three.js</span>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Animated Stats Strip */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.65 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mt-12 lg:mt-16"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.75 + index * 0.08 }}
              whileHover={{ y: -4 }}
              className="glass-card-hover p-4 sm:p-5 text-center"
            >
              <p className="font-display text-2xl sm:text-3xl md:text-4xl font-bold gradient-text mb-1">
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              </p>
              <p className="text-xs sm:text-sm text-muted-foreground font-medium">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="hidden sm:flex absolute bottom-6 left-1/2 -translate-x-1/2"
      >
        <motion.a
          href="#about"
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-1 text-muted-foreground hover:text-primary transition-colors text-xs"
          aria-label="Scroll to About section"
        >
          <span>Scroll</span>
          <ArrowDown className="w-4 h-4" />
        </motion.a>
      </motion.div>
    </section>
  );
};

export default HeroSection;
