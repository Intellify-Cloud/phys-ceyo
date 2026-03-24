import { sitetext } from "@/lib/sitetext";

export default function Seniors() {
  return (
    <section className="bg-primary text-on-primary py-20 min-h-[160px] overflow-hidden flex items-center">
      <div className="container mx-auto px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <span className="material-symbols-outlined text-secondary-container text-4xl" data-icon="elderly">elderly</span>
          <div>
            <h4 className="font-headline text-xl">{sitetext.seniors.title}</h4>
            <p className="text-secondary-container text-sm">{sitetext.seniors.description}</p>
          </div>
        </div>
        <div className="flex items-center gap-8">
          <div className="bg-white/10 backdrop-blur-sm px-6 py-2 rounded-full border border-white/20">
            <span className="font-bold">{sitetext.seniors.offer}</span>
            <span className="opacity-80 ml-2">{sitetext.seniors.schedule}</span>
          </div>
          <a href="#contact" className="bg-white text-primary px-8 py-2.5 rounded-full font-bold hover:bg-secondary-fixed transition-colors whitespace-nowrap">
            {sitetext.seniors.cta}
          </a>
        </div>
      </div>
    </section>
  );
}
