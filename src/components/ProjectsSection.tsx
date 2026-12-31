import { useRef, useState } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import {
  ExternalLink,
  Github,
  Folder,
  ArrowUpRight,
  X,
  CheckCircle2,
  Sparkles,
  Plus,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  projects,
  projectCategories,
  profile,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/portfolioData";

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  onSelect: (project: ProjectItem) => void;
}

const ProjectCard = ({ project, index, onSelect }: ProjectCardProps) => {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 28, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 16, scale: 0.95 }}
      transition={{
        duration: 0.42,
        delay: Math.min(index * 0.05, 0.25),
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -6 }}
      onClick={() => onSelect(project)}
      className="group glass-card-hover overflow-hidden flex flex-col cursor-pointer"
    >
      {/* Image */}
      <div className="relative overflow-hidden aspect-video bg-secondary/40">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/35 to-transparent opacity-40 group-hover:opacity-95 transition-opacity duration-300" />

        {/* Overlay Links */}
        <div className="absolute inset-0 flex items-center justify-center gap-3 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 translate-y-0 sm:translate-y-2 sm:group-hover:translate-y-0 transition-all duration-300">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            aria-label={`Open live site for ${project.title}`}
            className="w-11 h-11 rounded-full bg-primary flex items-center justify-center text-primary-foreground shadow-lg shadow-primary/30 hover:scale-110 transition-transform"
          >
            <ExternalLink className="w-4 h-4" />
          </a>
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              aria-label={`View GitHub repo for ${project.title}`}
              className="w-11 h-11 rounded-full bg-card/90 border border-border flex items-center justify-center text-foreground hover:border-primary hover:text-primary hover:scale-110 transition-all"
            >
              <Github className="w-4 h-4" />
            </a>
          )}
        </div>

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
          {project.featured ? (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-primary text-primary-foreground text-[11px] font-semibold rounded-full shadow-md">
              <Sparkles className="w-3 h-3" />
              Featured
            </span>
          ) : (
            <span />
          )}
          <span className="px-2.5 py-1 bg-background/75 backdrop-blur-md border border-border/60 text-[11px] font-medium text-foreground rounded-full">
            {project.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 sm:p-6 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-3 mb-2.5">
          <h3 className="font-display text-lg sm:text-xl font-semibold group-hover:text-primary transition-colors">
            {project.title}
          </h3>
          <Folder className="w-5 h-5 text-primary/80 flex-shrink-0 mt-0.5 group-hover:text-primary transition-colors" />
        </div>

        <p className="text-muted-foreground text-sm mb-4 line-clamp-2 leading-relaxed">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-1.5 mt-auto mb-4">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 text-[11px] font-medium bg-secondary/70 border border-border/50 rounded-full text-muted-foreground"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="pt-3 border-t border-border/50 flex items-center justify-between text-xs font-medium">
          <span className="text-muted-foreground">{project.role}</span>
          <span className="inline-flex items-center gap-1 text-primary group-hover:translate-x-0.5 transition-transform">
            Details <ArrowUpRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
    </motion.article>
  );
};

const ProjectsSection = () => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  const getCategoryCount = (category: ProjectCategory) =>
    category === "All"
      ? projects.length
      : projects.filter((p) => p.category === category).length;

  return (
    <section id="projects" className="py-16 sm:py-24 lg:py-32 relative" ref={ref}>
      <div className="section-container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 sm:mb-12"
        >
          <span className="section-eyebrow">My Work</span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A curated showcase of web and mobile applications I&apos;ve built —
            click any project card to view highlights, role, and live links.
          </p>
        </motion.div>

        {/* Animated Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="flex justify-center mb-12"
        >
          <div className="inline-flex flex-wrap justify-center gap-1.5 p-1.5 rounded-2xl sm:rounded-full bg-card/70 border border-border/60 backdrop-blur-md">
            {projectCategories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  type="button"
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`relative px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-colors duration-200 flex items-center gap-2 ${
                    isActive
                      ? "text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="projectFilterPill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute inset-0 bg-primary rounded-full -z-10 shadow-md shadow-primary/25"
                    />
                  )}
                  <span>{category}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                      isActive
                        ? "bg-primary-foreground/20 text-primary-foreground"
                        : "bg-secondary text-muted-foreground"
                    }`}
                  >
                    {getCategoryCount(category)}
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                onSelect={setSelectedProject}
              />
            ))}

            {/* Symmetrical More Projects CTA Card */}
            {activeCategory === "All" && (
              <motion.a
                key="more-projects-card"
                layout
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                whileHover={{ y: -6 }}
                className="group glass-card border-dashed border-primary/35 hover:border-primary/70 p-6 sm:p-8 flex flex-col items-center justify-center text-center min-h-[240px] sm:min-h-[320px] transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/15 border border-primary/30 flex items-center justify-center text-primary mb-5 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                  <Plus className="w-7 h-7" />
                </div>
                <h3 className="font-display text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                  More Projects Coming Soon
                </h3>
                <p className="text-sm text-muted-foreground mb-5 max-w-xs leading-relaxed">
                  Exploring new React, TypeScript &amp; animated UI builds. View
                  more repositories and experiments on my GitHub.
                </p>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                  <Github className="w-4 h-4" />
                  Visit GitHub
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </motion.a>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-background/85 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 24 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl max-h-[90dvh] overflow-y-auto glass-card bg-card/95 border border-primary/30 shadow-2xl"
            >
              {/* Modal Image */}
              <div className="relative aspect-video bg-secondary/40 overflow-hidden">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-background/80 backdrop-blur-md border border-border flex items-center justify-center text-foreground hover:border-primary hover:text-primary transition-colors"
                  aria-label="Close project details"
                >
                  <X className="w-4 h-4" />
                </button>
                <div className="absolute bottom-3 left-4 right-4 flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-semibold">
                    {selectedProject.category}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-background/80 backdrop-blur-md border border-border/60 text-xs font-medium text-foreground">
                    {selectedProject.role}
                  </span>
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-5 sm:p-8">
                <h3 className="font-display text-2xl sm:text-3xl font-bold mb-3">
                  {selectedProject.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-6 text-sm sm:text-base">
                  {selectedProject.longDescription}
                </p>

                <div className="mb-6">
                  <h4 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
                    Key Highlights
                  </h4>
                  <div className="space-y-2">
                    {selectedProject.highlights.map((item) => (
                      <div
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-foreground/90"
                      >
                        <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mb-7">
                  <h4 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
                    Technologies Used
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1.5 text-xs font-medium bg-secondary/80 border border-border/60 rounded-full text-foreground/90"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1"
                  >
                    <Button className="w-full rounded-xl gap-2 glow-effect">
                      <ExternalLink className="w-4 h-4" />
                      Live Preview
                    </Button>
                  </a>
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1"
                    >
                      <Button
                        variant="outline"
                        className="w-full rounded-xl gap-2 border-border/80 hover:border-primary/50"
                      >
                        <Github className="w-4 h-4" />
                        Source Code
                      </Button>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default ProjectsSection;
