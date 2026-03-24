import { sitetext } from "@/lib/sitetext";

export default function Hero() {
  return (
    <section className="relative min-h-[850px] flex items-center overflow-hidden bg-background">
      <div className="absolute inset-0 z-0 flex items-center justify-center">
        <img className="w-full h-full object-cover scale-110 opacity-20 botanical-overlay" data-alt="large delicate blue line drawing of a blossom branch filling the background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDtXfWk9GSK6ESv8H_4vhjP9ESVN6zaeGfH2sSCtmX2CGwKP1yITIaPgDrnBRr8SMs57OYql4Xte3uKUxHW-U_uEcYTEIKmVxdzL3EeylcU8NYCpfaxUYTL_9pKpjHvyL9_ErBuLaxLdpxt7gGuzCubISPE2UMLphRLBKRP5JFVNcA7R2hjn3C2A0WerYb39AIDCaxDqNC07r8tLHep8tonP1kBz7pG1L-JCLvKicCD7cIy7GHQpz_I3Cvs7ZVa9QidDJLP1vJd8yw"/>
      </div>
      <div className="container mx-auto px-8 relative z-10">
        <div className="max-w-3xl mx-auto text-center md:text-left">
          <span className="text-primary font-label font-bold tracking-[0.2em] uppercase text-sm mb-4 block">{sitetext.hero.tagline}</span>
          <h1 className="font-headline text-6xl md:text-9xl text-primary leading-tight mb-8">
            {sitetext.hero.titleLine1} <br/><span className="italic">{sitetext.hero.titleLine2}</span>
          </h1>
          <p className="text-on-surface-variant text-xl md:text-2xl mb-12 leading-relaxed max-w-2xl">
            {sitetext.hero.description}
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center md:justify-start">
            <a href="#contact" className="flex items-center justify-center text-center gradient-cta text-on-primary px-10 py-5 rounded-full font-bold text-lg shadow-xl shadow-primary/20 hover:scale-105 transition-transform">{sitetext.hero.ctaPrimary}</a>
            <a href="#services" className="flex items-center justify-center text-center px-10 py-5 rounded-full font-bold text-lg text-primary bg-white border border-[#c1c6d7]/15 hover:bg-surface-container transition-colors shadow-sm">{sitetext.hero.ctaSecondary}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
