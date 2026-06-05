export default function Footer() {
  return (
    <footer className="border-t border-border/60 py-8 sm:py-10 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm text-muted-foreground font-medium">
        <p>© 2026 Maryam Khan. All rights reserved.</p>
        <p className="font-mono text-[10px] sm:text-xs uppercase tracking-widest text-muted-foreground/80">
          Made with ❤️ by{" "}
          <a 
            href="https://uswa-portfolio-five.vercel.app/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="hover:text-accent underline transition-colors font-semibold"
          >
            Uswa
          </a>
        </p>
      </div>
    </footer>
  );
}
