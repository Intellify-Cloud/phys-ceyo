import { sitetext } from "@/lib/sitetext";

export default function PracticeInfo() {
  const { groups, heading } = sitetext.practiceInfo;

  return (
    <section className="py-16 px-8 bg-background border-t border-[#c1c6d7]/15">
      <div className="max-w-7xl mx-auto">
        <h2 className="font-headline text-3xl text-primary mb-10 text-center md:text-left">
          {heading}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {groups.map((group) => (
            <div key={group.title} className="flex flex-col gap-3">
              {/* Category header */}
              <div className="flex items-center gap-2 mb-1">
                <span className="material-symbols-outlined text-primary text-2xl">
                  {group.icon}
                </span>
                <h3 className="font-bold text-on-surface text-sm uppercase tracking-widest">
                  {group.title}
                </h3>
              </div>

              {/* Items */}
              <ul className="space-y-2">
                {group.items.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-on-surface-variant text-sm">
                    <span className="material-symbols-outlined text-primary/60 text-base">
                      check_circle
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
