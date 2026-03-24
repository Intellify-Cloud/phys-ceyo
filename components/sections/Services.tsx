import { sitetext } from "@/lib/sitetext";

export default function Services() {
  return (
    <section id="services" className="py-24 px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="font-headline text-4xl text-primary mb-2">{sitetext.specializedCare.heading}</h2>
          <div className="h-1 w-20 bg-primary-container rounded-full"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Manual Therapy */}
          <div className="group bg-surface-container-lowest p-10 rounded-xl transition-all hover:-translate-y-2 relative overflow-hidden">
            <div className="w-14 h-14 rounded-xl bg-primary-container/10 flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-primary text-3xl" data-icon="accessibility_new">accessibility_new</span>
            </div>
            <h3 className="font-headline text-2xl text-on-surface mb-4">{sitetext.specializedCare.cards.manualTherapy.title}</h3>
            <p className="text-on-surface-variant leading-relaxed mb-6">{sitetext.specializedCare.cards.manualTherapy.description}</p>
            {/* <a className="text-primary font-bold flex items-center gap-2 group/link" href="#">
              {sitetext.specializedCare.learnMore} <span className="material-symbols-outlined group-hover/link:translate-x-1 transition-transform" data-icon="arrow_forward">arrow_forward</span>
            </a> */}
          </div>
          {/* Sports Rehab */}
          <div className="group bg-surface-container-lowest p-10 rounded-xl transition-all hover:-translate-y-2 relative overflow-hidden">
            <div className="w-14 h-14 rounded-xl bg-primary-container/10 flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-primary text-3xl" data-icon="psychology">psychology</span>
            </div>
            <h3 className="font-headline text-2xl text-on-surface mb-4">{sitetext.specializedCare.cards.sportsRehab.title}</h3>
            <p className="text-on-surface-variant leading-relaxed mb-6">{sitetext.specializedCare.cards.sportsRehab.description}</p>
            {/* <a className="text-primary font-bold flex items-center gap-2 group/link" href="#">
              {sitetext.specializedCare.learnMore} <span className="material-symbols-outlined group-hover/link:translate-x-1 transition-transform" data-icon="arrow_forward">arrow_forward</span>
            </a> */}
          </div>
          {/* Pelvic Health */}
          <div className="group bg-surface-container-lowest p-10 rounded-xl transition-all hover:-translate-y-2 relative overflow-hidden">
            <div className="w-14 h-14 rounded-xl bg-primary-container/10 flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-primary text-3xl" data-icon="skeleton">skeleton</span>
            </div>
            <h3 className="font-headline text-2xl text-on-surface mb-4">{sitetext.specializedCare.cards.pelvicHealth.title}</h3>
            <p className="text-on-surface-variant leading-relaxed mb-6">{sitetext.specializedCare.cards.pelvicHealth.description}</p>
            {/* <a className="text-primary font-bold flex items-center gap-2 group/link" href="#">
              {sitetext.specializedCare.learnMore} <span className="material-symbols-outlined group-hover/link:translate-x-1 transition-transform" data-icon="arrow_forward">arrow_forward</span>
            </a> */}
          </div>
        </div>
      </div>
    </section>
  );
}
