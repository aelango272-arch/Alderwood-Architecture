import type { PageRoute } from '../data/siteData';
import { OFFICE_LOCATIONS } from '../data/siteData';
import { routeToPath } from '../utils/logic';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, route: PageRoute) => {
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <footer className="bg-white border-t border-slate-200 mt-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-slate-200">
          <div className="md:col-span-5 space-y-3">
            <a
              href={routeToPath('home')}
              onClick={(e) => handleLink(e, 'home')}
              className="inline-block font-display text-xl font-semibold tracking-tight text-slate-900"
            >
              Alderwood Architecture
            </a>
            <p className="text-sm text-slate-600 leading-relaxed max-w-sm">
              Commercial architecture, structural adaptive reuse, and acoustic workplace interiors across the Pacific Northwest.
            </p>
            <p className="text-xs text-slate-500">
              Licensed in WA &amp; OR · AIA Member Firm · Seattle &amp; Portland
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h2 className="text-sm font-semibold text-slate-900">Pages</h2>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>
                <a
                  href="/"
                  onClick={(e) => handleLink(e, 'home')}
                  className="hover:text-slate-900 transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/about"
                  onClick={(e) => handleLink(e, 'about')}
                  className="hover:text-slate-900 transition-colors"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="/services"
                  onClick={(e) => handleLink(e, 'services')}
                  className="hover:text-slate-900 transition-colors"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="/faq"
                  onClick={(e) => handleLink(e, 'faq')}
                  className="hover:text-slate-900 transition-colors"
                >
                  FAQ
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  onClick={(e) => handleLink(e, 'contact')}
                  className="hover:text-slate-900 transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h2 className="text-sm font-semibold text-slate-900">Studios</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-4 text-sm text-slate-600">
              {OFFICE_LOCATIONS.map((office) => (
                <div key={office.city}>
                  <p className="font-medium text-slate-900">{office.city}</p>
                  <p>{office.address}, {office.suite}</p>
                  <p className="font-mono text-xs text-slate-500 mt-0.5 tabular-nums">
                    {office.phone}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 Alderwood Architecture PLLC. All rights reserved.</p>
          <p>AIA · NCARB · Cascadia Green Building Council</p>
        </div>
      </div>
    </footer>
  );
}
