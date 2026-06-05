import { motion } from "framer-motion";
import type { Variants } from "framer-motion";

export default function Experience() {
  const experiences = [
    {
      role: "SEO Expert",
      company: "GMS Digital",
      duration: "Present",
      description: "Leading SEO strategy for client portfolios with technical audits, content roadmaps and link campaigns driving measurable organic growth.",
    },
    {
      role: "Freelance SEO Consultant",
      company: "Independent",
      duration: "Ongoing",
      description: "Partnering with startups and small businesses worldwide on keyword strategy, on page optimization and ranking recovery.",
    },
    {
      role: "SEO Intern",
      company: "GMS Digital",
      duration: "6 Months",
      description: "Hands on training in keyword research, competitor analysis, content optimization and reporting under senior strategists.",
    },
  ];

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { x: -20, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const dotVariants: Variants = {
    hidden: { scale: 0 },
    visible: {
      scale: 1,
      transition: { type: "spring", stiffness: 300, damping: 20 },
    },
  };

  return (
    <section id="experience" className="py-12 sm:py-16 lg:py-20 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 grid lg:grid-cols-12 gap-10">
        {/* Title */}
        <motion.div 
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-4"
        >
          <p className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4">
            Experience
          </p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[1] tracking-tight text-foreground font-medium">
            A short, <em className="italic text-accent font-normal">focused</em> path.
          </h2>
        </motion.div>

        {/* Timeline list */}
        <motion.ol 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="lg:col-span-8 relative border-l border-border/80 pl-6 sm:pl-8 space-y-12 sm:space-y-16"
        >
          {experiences.map((exp, idx) => (
            <motion.li 
              key={idx}
              variants={itemVariants}
              className="relative"
            >
              {/* Timeline dot */}
              <motion.span 
                variants={dotVariants}
                className="absolute -left-[31px] sm:-left-[39px] top-2 w-3.5 h-3.5 rounded-full bg-accent ring-4 ring-background"
              />
              
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                <h3 className="font-display text-2xl sm:text-3xl text-foreground font-medium">
                  {exp.role}
                </h3>
                <span className="font-mono text-[10px] sm:text-xs uppercase tracking-widest text-muted-foreground whitespace-nowrap">
                  {exp.duration}
                </span>
              </div>
              <p className="text-accent font-medium mb-3 text-sm sm:text-base">
                {exp.company}
              </p>
              <p className="text-muted-foreground max-w-2xl leading-relaxed text-sm sm:text-base">
                {exp.description}
              </p>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </section>
  );
}
