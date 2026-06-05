import { motion } from "framer-motion";
import type { Variants } from "framer-motion";

export default function Education() {
  const educationItems = [
    {
      degree: "BSCS (Bachelor of Science in Computer Science)",
      school: "University of the Punjab",
      status: "Continuing",
      year: "Current",
    },
    {
      degree: "ICS (Intermediate in Computer Science)",
      school: "Punjab Board",
      status: "Completed",
      year: "2021",
    },
    {
      degree: "Matriculation (Computer Science)",
      school: "Punjab Board",
      status: "Completed",
      year: "2019",
    },
  ];

  const toolCategories = [
    {
      name: "Search Strategy & Analytics",
      tools: ["Ahrefs", "Semrush", "Google Search Console", "GA4", "Looker Studio", "Moz"],
    },
    {
      name: "Technical & Content SEO",
      tools: ["Screaming Frog", "Surfer SEO", "Yoast", "Rank Math", "Ubersuggest", "ChatGPT"],
    },
  ];

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  const tagVariants: Variants = {
    hidden: { scale: 0.9, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: { type: "spring", stiffness: 150, damping: 12 },
    },
  };

  return (
    <section id="education" className="py-12 sm:py-16 lg:py-20 bg-secondary/35 border-y border-border/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 grid lg:grid-cols-12 gap-12 lg:gap-16">
        
        {/* Typographic Education timeline */}
        <div className="lg:col-span-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="mb-10"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-1">
              Education
            </p>
            <h2 className="font-display text-4xl sm:text-5xl leading-[1.05] tracking-tight text-foreground font-extrabold">
              Academic <em className="italic text-accent font-normal">foundation.</em>
            </h2>
          </motion.div>

          {/* Clean list with typography details */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-8 pl-1.5"
          >
            {educationItems.map((edu, idx) => (
              <motion.div 
                key={idx}
                variants={itemVariants}
                className="relative pl-6 border-l-2 border-border/60 hover:border-accent transition-colors duration-300 pb-2"
              >
                {/* Visual marker dot */}
                <div className="absolute -left-[5.5px] top-1.5 w-2.5 h-2.5 rounded-full bg-border group-hover:bg-accent transition-colors duration-300" />
                
                <span className="font-mono text-[10px] tracking-wider text-muted-foreground uppercase">
                  {edu.year}
                </span>
                <h3 className="text-lg sm:text-xl font-extrabold text-foreground mt-1 mb-1.5">
                  {edu.degree}
                </h3>
                <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground font-medium">
                  <span>{edu.school}</span>
                  <span className="text-border">•</span>
                  <span className="text-accent text-xs font-semibold">{edu.status}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Grouped Toolkit Section */}
        <div className="lg:col-span-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="mb-10"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-1">
              Toolkit
            </p>
            <h2 className="font-display text-4xl sm:text-5xl leading-[1.05] tracking-tight text-foreground font-extrabold">
              Tools I <em className="italic text-accent font-normal">live in.</em>
            </h2>
          </motion.div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-6"
          >
            {toolCategories.map((cat, catIdx) => (
              <div key={catIdx} className="space-y-3">
                <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-widest pl-1">
                  {cat.name}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {cat.tools.map((tool, idx) => (
                    <motion.span 
                      key={idx}
                      variants={tagVariants}
                      whileHover={{ scale: 1.04, borderColor: "var(--color-accent)", color: "var(--color-accent)", backgroundColor: "rgba(255,142,99,0.03)" }}
                      className="px-4 py-2.5 rounded-full border border-border/80 bg-card text-xs sm:text-sm font-medium text-foreground/80 cursor-default transition-all duration-300 shadow-xs"
                    >
                      {tool}
                    </motion.span>
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

      </div>
    </section>
  );
}
