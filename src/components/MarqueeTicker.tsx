export default function MarqueeTicker() {
  const items = [
    "Organic Growth",
    "SERP Strategy",
    "Content That Ranks",
    "Technical SEO",
    "Link Building",
    "E-E-A-T",
    "Core Web Vitals",
  ];

  return (
    <section className="border-y border-border py-6 bg-secondary/30 overflow-hidden select-none">
      <div className="flex w-max flex-nowrap gap-8 animate-marquee-x py-1">
        {/* Double items for seamless infinite scroll loop */}
        {[...Array(4)].map((_, loopIdx) => (
          <div key={loopIdx} className="flex gap-8 items-center">
            {items.map((item, idx) => (
              <span 
                key={`${loopIdx}-${idx}`} 
                className="font-display text-2xl sm:text-3xl lg:text-4xl flex items-center gap-8 whitespace-nowrap text-foreground/90"
              >
                {item}
                <span className="text-accent text-lg sm:text-xl font-bold">/</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
