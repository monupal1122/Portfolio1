import { useRef } from "react";
import { motion, useInView, useScroll, useSpring } from "framer-motion";
import { Briefcase, GraduationCap, Award, Calendar } from "lucide-react";
import {
  experiences,
  education,
  certifications,
} from "@/data/portfolioData";

const ExperienceSection = () => {
  const ref = useRef(null);
  const timelineRef = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 50%"],
  });

  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section
      id="experience"
      className="py-16 sm:py-24 lg:py-32 bg-secondary/15 relative overflow-hidden"
      ref={ref}
    >
      <div className="section-container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="section-eyebrow">My Journey</span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Experience &amp; <span className="gradient-text">Education</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            1+ year of hands-on experience turning designs into interactive,
            responsive web applications.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-14 items-start">
          {/* Work & Project Experience Timeline */}
          <motion.div
            initial={{ opacity: 0, x: -36 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-11 h-11 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
                <Briefcase className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <h3 className="font-display text-2xl font-semibold">
                  Experience
                </h3>
                <p className="text-xs text-primary font-medium">
                  1+ Year Frontend &amp; Full-Stack Development
                </p>
              </div>
            </div>

            <div className="relative pl-8" ref={timelineRef}>
              {/* Static background rail */}
              <div className="absolute left-[11px] top-2 bottom-2 w-[2px] bg-border/70 rounded-full" />
              {/* Scroll-animated progress rail */}
              <motion.div
                style={{ scaleY: lineScaleY }}
                className="absolute left-[11px] top-2 bottom-2 w-[2px] bg-gradient-to-b from-primary via-amber-400 to-primary/40 origin-top rounded-full"
              />

              <div className="space-y-6">
                {experiences.map((exp, index) => (
                  <motion.div
                    key={exp.title}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.45, delay: index * 0.08 }}
                    whileHover={{ x: 4 }}
                    className="glass-card-hover p-4 sm:p-6 relative"
                  >
                    {/* Timeline dot */}
                    <div className="absolute -left-[31px] top-7 w-5 h-5 rounded-full bg-background border-2 border-primary flex items-center justify-center shadow-md shadow-primary/30">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-1.5">
                      <h4 className="font-display font-semibold text-lg leading-snug">
                        {exp.title}
                      </h4>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary bg-primary/10 border border-primary/25 px-2.5 py-1 rounded-full w-fit flex-shrink-0">
                        <Calendar className="w-3 h-3" />
                        {exp.period}
                      </span>
                    </div>

                    <p className="text-muted-foreground text-sm font-medium mb-3">
                      {exp.organization}
                    </p>
                    <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                      {exp.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {exp.achievements.map((achievement) => (
                        <span
                          key={achievement}
                          className="px-2.5 py-1 text-[11px] font-medium bg-secondary/75 border border-border/50 rounded-full text-foreground/85"
                        >
                          {achievement}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Education & Certifications */}
          <div className="space-y-10">
            {/* Education */}
            <motion.div
              initial={{ opacity: 0, x: 36 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.25 }}
            >
              <div className="flex items-center gap-3 mb-8">
                <div className="w-11 h-11 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
                  <GraduationCap className="w-5 h-5 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-semibold">
                    Education
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Academic Foundation
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                {education.map((edu) => (
                  <motion.div
                    key={edu.degree}
                    whileHover={{ y: -3 }}
                    className="glass-card-hover p-4 sm:p-6"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                      <h4 className="font-display font-semibold text-lg">
                        {edu.degree}
                      </h4>
                      <span className="text-xs font-semibold text-primary bg-primary/10 border border-primary/25 px-2.5 py-1 rounded-full w-fit">
                        {edu.period}
                      </span>
                    </div>
                    <p className="text-foreground/90 text-sm font-medium mb-2">
                      {edu.institution}
                    </p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {edu.details}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Certifications */}
            <motion.div
              initial={{ opacity: 0, x: 36 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.35 }}
            >
              <div className="flex items-center gap-3 mb-8">
                <div className="w-11 h-11 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
                  <Award className="w-5 h-5 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-semibold">
                    Certifications
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Training &amp; Hackathons
                  </p>
                </div>
              </div>

              <div className="glass-card p-6">
                <div className="divide-y divide-border/60">
                  {certifications.map((cert, index) => (
                    <motion.div
                      key={cert.name}
                      initial={{ opacity: 0, x: 12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.1 + index * 0.08 }}
                      className="flex flex-wrap sm:flex-nowrap items-start justify-between gap-2 sm:gap-4 py-4 first:pt-1 last:pb-1 group"
                    >
                      <div>
                        <p className="font-semibold text-foreground group-hover:text-primary transition-colors">
                          {cert.name}
                        </p>
                        <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
                          {cert.issuer}
                        </p>
                      </div>
                      <span className="text-xs font-semibold text-primary bg-primary/10 border border-primary/25 px-2.5 py-1 rounded-full flex-shrink-0">
                        {cert.year}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
