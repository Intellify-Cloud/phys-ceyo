import { sitetext } from "@/lib/sitetext";

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-8 bg-background">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row rounded-2xl overflow-hidden shadow-2xl shadow-primary/5">
        <div className="lg:w-1/2 min-h-[450px] relative flex flex-col">
          <iframe
            className="w-full flex-1 border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            src={`https://maps.google.com/maps?q=${encodeURIComponent(sitetext.contact.map.query)}&z=${sitetext.contact.map.zoom}&output=embed`}
            title="Practice location"
          />
          <a
            href={sitetext.contact.map.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-primary text-on-primary py-3 font-bold text-sm tracking-wide hover:opacity-90 transition-opacity"
          >
            <span className="material-symbols-outlined text-lg">directions</span>
            {sitetext.contact.map.directionsText}
          </a>
        </div>
        <div className="lg:w-1/2 bg-white p-12 md:p-16">
          <h2 className="font-headline text-4xl text-primary mb-8">{sitetext.contact.heading}</h2>
          <form className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-2">{sitetext.contact.form.fullName}</label>
                <input className="w-full bg-surface-container-low border-none rounded-xl p-4 focus:bg-surface-container-lowest focus:ring-[2px] focus:ring-primary/20 transition-all" placeholder={sitetext.contact.form.fullNamePlaceholder} type="text"/>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-2">{sitetext.contact.form.email}</label>
                <input className="w-full bg-surface-container-low border-none rounded-xl p-4 focus:bg-surface-container-lowest focus:ring-[2px] focus:ring-primary/20 transition-all" placeholder={sitetext.contact.form.emailPlaceholder} type="email"/>
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-2">{sitetext.contact.form.reason}</label>
              <select className="w-full bg-surface-container-low border-none rounded-xl p-4 focus:bg-surface-container-lowest focus:ring-[2px] focus:ring-primary/20 transition-all">
                {sitetext.contact.form.reasonOptions.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-2">{sitetext.contact.form.message}</label>
              <textarea className="w-full bg-surface-container-low border-none rounded-xl p-4 focus:bg-surface-container-lowest focus:ring-[2px] focus:ring-primary/20 transition-all" placeholder={sitetext.contact.form.messagePlaceholder} rows={4}></textarea>
            </div>
            <button className="w-full gradient-cta text-on-primary font-bold py-4 rounded-full shadow-xl shadow-primary/20 hover:scale-[1.01] active:scale-[0.99] transition-all" type="submit">
              {sitetext.contact.form.submit}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
