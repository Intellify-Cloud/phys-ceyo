import { sitetext } from "@/lib/sitetext";

export default function Footer() {
  return (
    <footer className="w-full mt-20 bg-slate-50">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 px-8 py-12 max-w-7xl mx-auto">
        <div className="col-span-1 md:col-span-1">
          <div className="font-serif text-xl font-semibold text-blue-800 mb-6">{sitetext.footer.brand}</div>
          <p className="font-sans text-sm tracking-tight text-slate-500">
            {sitetext.footer.tagline}
          </p>
        </div>
        <div className="col-span-1">
          <h5 className="text-blue-700 font-bold mb-4 uppercase text-xs tracking-widest">{sitetext.footer.connect.heading}</h5>
          <ul className="space-y-6 font-sans text-sm tracking-tight">
            <li><a className="text-slate-500 hover:text-blue-600 underline transition-all" href="#">{sitetext.footer.connect.links.contact}</a></li>
            <li><a className="text-slate-500 hover:text-blue-600 underline transition-all" href="#">{sitetext.footer.connect.links.instagram}</a></li>
            <li><a className="text-slate-500 hover:text-blue-600 underline transition-all" href="#">{sitetext.footer.connect.links.linkedin}</a></li>
          </ul>
        </div>
        <div className="col-span-1">
          <h5 className="text-blue-700 font-bold mb-4 uppercase text-xs tracking-widest">{sitetext.footer.legal.heading}</h5>
          <ul className="space-y-6 font-sans text-sm tracking-tight">
            <li><a className="text-slate-500 hover:text-blue-600 underline transition-all" href="#">{sitetext.footer.legal.links.privacy}</a></li>
            <li><a className="text-slate-500 hover:text-blue-600 underline transition-all" href="#">{sitetext.footer.legal.links.terms}</a></li>
            <li><a className="text-slate-500 hover:text-blue-600 underline transition-all" href="#">{sitetext.footer.legal.links.accessibility}</a></li>
          </ul>
        </div>
        <div className="col-span-1">
          <h5 className="text-blue-700 font-bold mb-4 uppercase text-xs tracking-widest">{sitetext.footer.location.heading}</h5>
          <p className="text-slate-500 text-sm leading-relaxed">
            {sitetext.footer.location.address}<br/>
            {sitetext.footer.location.suite}<br/>
            {sitetext.footer.location.city}
          </p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-8 pb-8 text-center md:text-left">
        <p className="font-sans text-sm tracking-tight text-slate-400">{sitetext.footer.copyright}</p>
      </div>
    </footer>
  );
}
