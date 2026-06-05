import { motion } from "framer-motion";

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: [0.25, 1, 0.5, 1] as any },
    },
  };

  const wordVariants = {
    hidden: { y: 15, opacity: 0 },
    visible: (custom: number) => ({
      y: 0,
      opacity: 1,
      transition: { 
        duration: 0.6, 
        ease: [0.25, 1, 0.5, 1] as any,
        delay: 0.15 + custom * 0.12 
      },
    }),
  };

  return (
    <section id="top" className="relative pt-32 pb-12 sm:pt-36 sm:pb-16 lg:pt-44 lg:pb-20 overflow-hidden bg-background">
      {/* Background soft blurs */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute top-1/4 -left-20 w-[300px] h-[300px] sm:w-[500px] sm:h-[500px] rounded-full bg-accent/10 blur-[100px] sm:blur-[140px]" />
        <div className="absolute bottom-1/4 -right-20 w-[300px] h-[300px] sm:w-[500px] sm:h-[500px] rounded-full bg-accent/5 blur-[100px] sm:blur-[140px]" />
      </div>

      <motion.div 
        variants={containerVariants as any}
        initial="hidden"
        animate="visible"
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 text-center"
      >
        {/* Top tagline - Correct colors and clean typography */}
        <motion.p 
          variants={itemVariants as any} 
          className="text-xs font-semibold tracking-[0.25em] text-muted-foreground uppercase mb-6 sm:mb-8"
        >
          SEO Expert &nbsp;·&nbsp; Lahore, Pakistan
        </motion.p>

        {/* Big Bold Title - Word-by-Word Reveal (No overflow-hidden wrapping to prevent clipping) */}
        <h1 className="font-display text-[10vw] sm:text-[7vw] lg:text-[6.5vw] font-black leading-[1.2] tracking-tighter text-foreground uppercase select-none pb-4">
          <span className="block">
            <motion.span variants={wordVariants as any} custom={0} className="inline-block mr-[0.25em]">Ranking</motion.span>
            <motion.span variants={wordVariants as any} custom={1} className="inline-block">brands</motion.span>
          </span>
          
          <span className="block">
            <motion.span variants={wordVariants as any} custom={2} className="inline-block italic font-normal text-gradient mr-[0.25em] pr-[0.15em]">not</motion.span>
            <motion.span variants={wordVariants as any} custom={3} className="inline-block italic font-normal text-gradient pr-[0.15em]">just</motion.span>
          </span>
          
          <span className="block">
            <motion.span variants={wordVariants as any} custom={4} className="inline-block">keywords</motion.span>
          </span>
        </h1>

        {/* Description paragraph */}
        <motion.p 
          variants={itemVariants as any}
          className="mt-4 sm:mt-6 max-w-xl mx-auto text-base sm:text-lg text-muted-foreground leading-relaxed px-4 font-normal"
        >
          I'm <strong className="text-foreground font-semibold">Maryam Khan</strong>, a search strategist turning audits, intent and authority into compounding organic growth for ambitious brands.
        </motion.p>

        {/* CTAs */}
        <motion.div 
          variants={itemVariants as any}
          className="mt-8 sm:mt-10 flex flex-wrap justify-center items-center gap-4 sm:gap-6"
        >
          <a 
            href="#work" 
            className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-primary text-primary-foreground hover:bg-accent hover:text-accent-foreground transition-all duration-300 transform hover:scale-105 shadow-md"
          >
            View case studies
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </a>
          <a 
            href="#contact" 
            className="text-sm font-medium underline underline-offset-4 hover:text-accent transition-colors"
          >
            Or schedule a meeting
          </a>
        </motion.div>

        {/* Active Status indicator */}
        <motion.div 
          variants={itemVariants as any}
          className="mt-12 sm:mt-16 inline-flex items-center gap-3 px-5 py-2.5 rounded-full border border-border/80 bg-secondary/80 backdrop-blur-md shadow-xs text-xs sm:text-sm font-medium text-foreground hover:border-accent/40 transition-colors duration-300"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accent"></span>
          </span>
          <span>
            Currently SEO Expert at <strong className="font-semibold text-accent">GMS Digital</strong>
          </span>
        </motion.div>
      </motion.div>
    </section>
  );
}
