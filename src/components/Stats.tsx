import { motion } from "framer-motion";

export default function Stats() {
  return (
    <section id="work" className="py-12 sm:py-16 lg:py-20 bg-background relative z-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Hero Highlight Stat */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
            className="lg:col-span-5 bg-secondary/40 border border-border/80 rounded-3xl p-8 sm:p-12 text-center sm:text-left shadow-xs"
          >
            <p className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4">
              Core Metric
            </p>
            <div className="font-display text-7xl sm:text-8xl lg:text-[7.5rem] font-black leading-none text-accent tracking-tighter mb-4">
              320%
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-foreground mb-2">
              Average Organic Traffic Lift
            </h3>
            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
              Proven increase across client sites within the first 6–9 months of applying technical and content-led search strategies.
            </p>
          </motion.div>

          {/* Right Metrics Panel & Progress Tracks */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="mb-2"
            >
              <p className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.3em] text-muted-foreground mb-3">
                Key Deliverables
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl leading-[1.1] tracking-tight text-foreground font-extrabold">
                Numbers that <em className="italic text-accent font-normal">move</em> the needle.
              </h2>
            </motion.div>

            {/* List items with dividers & custom progress bars */}
            <div className="space-y-6">
              
              {/* Stat 1 */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="flex items-center justify-between border-b border-border/60 pb-4"
              >
                <div>
                  <h4 className="text-base sm:text-lg font-bold text-foreground">Keywords Ranked Page 1</h4>
                  <p className="text-muted-foreground text-xs sm:text-sm">High-intent search query ranking</p>
                </div>
                <div className="text-3xl sm:text-4xl font-black text-accent tracking-tight">150+</div>
              </motion.div>

              {/* Stat 2 */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="flex items-center justify-between border-b border-border/60 pb-4"
              >
                <div>
                  <h4 className="text-base sm:text-lg font-bold text-foreground">Sites Audited & Optimized</h4>
                  <p className="text-muted-foreground text-xs sm:text-sm">Local, E-commerce, and SaaS audits</p>
                </div>
                <div className="text-3xl sm:text-4xl font-black text-accent tracking-tight">40+</div>
              </motion.div>

              {/* Stat 3 - Visual DR Track Bar */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="space-y-3 pt-2"
              >
                <div className="flex justify-between items-baseline">
                  <div>
                    <h4 className="text-base sm:text-lg font-bold text-foreground">Domain Authority Growth</h4>
                    <p className="text-muted-foreground text-xs sm:text-sm">Avg. Ahrefs Domain Rating (DR) growth in 9 months</p>
                  </div>
                  <div className="text-sm font-bold text-accent">DR 25 → 58</div>
                </div>
                {/* Visual Progress bar */}
                <div className="relative w-full h-2.5 bg-secondary rounded-full overflow-hidden border border-border/40">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: "58%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, ease: [0.25, 1, 0.5, 1], delay: 0.4 }}
                    className="absolute top-0 bottom-0 left-0 bg-gradient-to-r from-accent/70 to-accent rounded-full"
                  />
                  {/* Start Point */}
                  <div className="absolute top-0 bottom-0 left-[25%] w-[1.5px] bg-background/90" />
                </div>
              </motion.div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
