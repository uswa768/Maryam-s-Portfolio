import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";

export default function Services() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(0);

  const services = [
    {
      title: "Technical SEO",
      tags: ["Core Web Vitals", "Schema", "Audits"],
      description: "Comprehensive page audits, crawl budget optimization, rich schemas, and speed fixes that unlock search visibility.",
    },
    {
      title: "On-Page & Content",
      tags: ["Intent Mapping", "Briefs", "Copywriting"],
      description: "In-depth keyword research, topical maps, search-intent briefs, and optimized copy that ranks and converts.",
    },
    {
      title: "Off-Page & Authority",
      tags: ["Link Building", "PR", "Outreach"],
      description: "Ethical link building campaigns, digital PR, and strategic publisher outreach to increase Domain Authority.",
    },
    {
      title: "Local & E-commerce",
      tags: ["Google Map Pack", "Products", "Architecture"],
      description: "Google Business optimization, local citations, product schema, and e-commerce category structure.",
    },
  ];

  return (
    <section id="services" className="py-12 sm:py-16 lg:py-20 bg-secondary/35 border-y border-border/80 relative">
      {/* Background radial accent glow */}
      <div className="absolute inset-0 pointer-events-none -z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-accent/5 blur-[120px]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Sticky Left Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <p className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4">
              Services
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tight text-foreground font-extrabold">
              Full stack SEO, <br className="hidden lg:inline" />
              <em className="italic text-accent font-normal">end to end.</em>
            </h2>
            <p className="mt-6 text-muted-foreground max-w-sm hidden lg:block leading-relaxed">
              Hover over each service on the right to expand technical details, specialized tasks, and targeted methodologies.
            </p>
          </div>

          {/* Interactive Stack List Right Column */}
          <div className="lg:col-span-7 flex flex-col border-t border-border/80">
            {services.map((service, idx) => {
              const isHovered = hoveredIdx === idx;

              return (
                <div 
                  key={idx}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  className="border-b border-border/80 py-6 sm:py-8 cursor-pointer transition-all duration-300 relative group"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-6">
                      <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-foreground group-hover:text-accent transition-colors duration-300">
                        {service.title}
                      </h3>
                    </div>

                    <motion.div 
                      animate={{ rotate: isHovered ? 45 : 0 }}
                      className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                        isHovered ? "bg-accent text-accent-foreground" : "bg-secondary text-muted-foreground"
                      }`}
                    >
                      <Plus size={16} />
                    </motion.div>
                  </div>

                  {/* Expanded Content Drawer */}
                  <AnimatePresence initial={false}>
                    {isHovered && (
                      <motion.div
                        initial={{ height: 0, opacity: 0, marginTop: 0 }}
                        animate={{ height: "auto", opacity: 1, marginTop: 20 }}
                        exit={{ height: 0, opacity: 0, marginTop: 0 }}
                        transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pl-0 sm:pl-4 space-y-4">
                          <p className="text-muted-foreground leading-relaxed text-sm sm:text-base font-normal max-w-xl">
                            {service.description}
                          </p>
                          
                          {/* Tags list */}
                          <div className="flex flex-wrap gap-2">
                            {service.tags.map((tag, tagIdx) => (
                              <span 
                                key={tagIdx} 
                                className="text-[10px] sm:text-xs font-semibold px-3 py-1 rounded-full bg-secondary text-muted-foreground border border-border/40"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
