import { sitetext } from "@/lib/sitetext";

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md shadow-sm dark:shadow-none">
      <div className="flex justify-between items-center px-8 py-4 max-w-7xl mx-auto">
        <div className="font-serif text-2xl font-bold text-blue-800 dark:text-blue-200">
          {sitetext.nav.brand}
        </div>
        <div className="hidden md:flex space-x-8 items-center font-serif text-lg tracking-wide">
          <a className="text-blue-700 dark:text-blue-400 border-b-2 border-transparent hover:border-blue-600 font-semibold transition-colors duration-300" href="#services">{sitetext.nav.links.services}</a>
          <a className="text-slate-600 dark:text-slate-300 hover:text-blue-600 transition-colors duration-300" href="#team">{sitetext.nav.links.team}</a>
        </div>
        <a href="#contact" className="gradient-cta text-on-primary px-6 py-2.5 rounded-full font-semibold tracking-wide shadow-lg shadow-primary/20 hover:opacity-90 transition-all active:scale-[0.98]">
          {sitetext.nav.cta}
        </a>
      </div>
    </nav>
  );
}
