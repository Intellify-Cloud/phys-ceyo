import { sitetext } from "@/lib/sitetext";

export default function Team() {
  const members = sitetext.team.members;
  const isSingle = members.length === 1;

  return (
    <section id="team" className="py-24 px-8 bg-background">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-headline text-5xl text-primary mb-6">
            {sitetext.team.heading}
          </h2>
          <p className="text-on-surface-variant max-w-2xl mx-auto text-lg leading-relaxed">
            {sitetext.team.subheading}
          </p>
        </div>

        {/* Layout: centred single card, or responsive grid for multiple */}
        <div
          className={
            isSingle
              ? "max-w-xl mx-auto"
              : "grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24"
          }
        >
          {members.map((member) => (
            <div key={member.name} className="group">
              <div className="relative mb-8 overflow-hidden rounded-2xl bg-surface-container-high grayscale hover:grayscale-0 transition-all duration-700 shadow-xl">
                <img
                  className="w-full aspect-[4/5] object-cover"
                  alt={`${member.name} — ${member.role}`}
                  src={member.photo}
                />
                <div className="absolute bottom-6 right-6 flex flex-col gap-3">
                  <button className="w-12 h-12 rounded-full bg-white shadow-xl flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all transform hover:scale-110">
                    <span className="material-symbols-outlined text-2xl">mail</span>
                  </button>
                  <button className="w-12 h-12 rounded-full bg-white shadow-xl flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all transform hover:scale-110">
                    <span className="material-symbols-outlined text-2xl">calendar_today</span>
                  </button>
                </div>
              </div>

              <h4 className="font-headline text-3xl text-on-surface">{member.name}</h4>
              <p className="text-primary font-bold text-sm tracking-widest uppercase mb-4">{member.role}</p>
              <p className="text-on-surface-variant text-lg italic leading-relaxed">{member.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}