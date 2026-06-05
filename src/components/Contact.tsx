import { motion } from "framer-motion";

export default function Contact() {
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
    <section id="contact" className="py-16 sm:py-20 lg:py-24 relative overflow-hidden bg-background">
      {/* Background blurs */}
      <div className="absolute inset-0 pointer-events-none -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] sm:w-[600px] sm:h-[600px] rounded-full bg-accent/5 blur-[100px] sm:blur-[140px]" />
      </div>

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-10 text-center relative z-10">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="space-y-6"
        >
          <motion.p 
            variants={wordVariants as any}
            custom={0}
            className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.3em] text-muted-foreground mb-6"
          >
            Let's collaborate
          </motion.p>
          
          {/* Word-by-word sequential heading animation */}
          <h2 className="font-display text-5xl sm:text-7xl lg:text-[6.5vw] leading-[1.05] tracking-tight text-foreground font-extrabold select-none uppercase">
            <span className="block overflow-hidden pb-1 sm:pb-2">
              <motion.span variants={wordVariants as any} custom={1} className="inline-block mr-[0.25em]">Have</motion.span>
              <motion.span variants={wordVariants as any} custom={2} className="inline-block mr-[0.25em]">a</motion.span>
              <motion.span variants={wordVariants as any} custom={3} className="inline-block mr-[0.25em]">site</motion.span>
              <motion.span variants={wordVariants as any} custom={4} className="inline-block">that</motion.span>
            </span>
            <span className="block overflow-hidden pb-1">
              <motion.span variants={wordVariants as any} custom={5} className="inline-block italic text-accent font-normal mr-[0.25em]">deserves</motion.span>
              <motion.span variants={wordVariants as any} custom={6} className="inline-block mr-[0.25em]">to</motion.span>
              <motion.span variants={wordVariants as any} custom={7} className="inline-block mr-[0.25em]">be</motion.span>
              <motion.span variants={wordVariants as any} custom={8} className="inline-block text-gradient">found?</motion.span>
            </span>
          </h2>
          
          <motion.p 
            variants={wordVariants as any}
            custom={9}
            className="mt-6 sm:mt-8 text-base sm:text-lg text-muted-foreground max-w-xl mx-auto px-4 leading-relaxed"
          >
            I'm taking on a handful of clients each quarter. Send a note and let's schedule a strategy meeting to discuss your goals.
          </motion.p>
          
          <motion.div 
            variants={wordVariants as any}
            custom={10}
            className="mt-8 sm:mt-10 flex flex-wrap justify-center gap-4"
          >
            <a 
              href="mailto:maryam225khan@gmail.com" 
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-full bg-primary text-primary-foreground hover:bg-accent hover:text-accent-foreground transition-all duration-300 transform hover:scale-105 text-sm sm:text-base font-semibold shadow-md"
            >
              maryam225khan@gmail.com
            </a>
            <a 
              href="https://wa.me/923148886960" 
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-full border border-border/80 hover:border-accent hover:text-accent transition-all duration-300 transform hover:scale-105 text-sm sm:text-base font-medium bg-card shadow-xs"
            >
              WhatsApp
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
