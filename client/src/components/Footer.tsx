import { Link } from 'react-router-dom';

const quickLinks = [
  { name: 'Home', path: '/' },
  { name: 'Politics', path: '/category/politics' },
  { name: 'Business', path: '/category/business' },
  { name: 'Sports', path: '/category/sports' },
  { name: 'Technology', path: '/category/technology' },
  { name: 'Contact', path: '/contact' },
];

const categories = [
  'Breaking News',
  'Africa',
  'World',
  'Courts',
  'Business',
];

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white mt-16">
      <div className="max-w-7xl mx-auto px-6 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">

          {/* Brand */}
          <div className="md:col-span-1">
            <h2 className="text-2xl font-extrabold tracking-tight mb-3">
              <span className="text-blue-400">BBN</span>
              <span className="text-red-500">254</span>
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              Your trusted digital news platform bringing you updates from Kenya, Africa, and the world.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-4">Quick Links</h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-sm text-slate-400 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-4">Categories</h3>
            <ul className="space-y-2.5">
              {categories.map((cat) => (
                <li key={cat}>
                  <span className="text-sm text-slate-400">{cat}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-4">Contact</h3>
            <div className="space-y-2.5 mb-6">
              <p className="text-sm text-slate-400">
                <a href="mailto:info@bbn254.com" className="hover:text-white transition-colors">
                  info@bbn254.com
                </a>
              </p>
              <p className="text-sm text-slate-400">
                <a href="tel:+254700000000" className="hover:text-white transition-colors">
                  +254 700 000 000
                </a>
              </p>
            </div>
            <div className="flex gap-2">
              {[
                { label: 'Facebook', href: '#', color: 'hover:bg-blue-600' },
                { label: 'X', href: '#', color: 'hover:bg-slate-600' },
                { label: 'WhatsApp', href: '#', color: 'hover:bg-green-600' },
              ].map(({ label, href, color }) => (
                <a
                  key={label}
                  href={href}
                  className={`text-xs text-slate-400 bg-slate-800 ${color} hover:text-white px-3 py-1.5 rounded-lg transition-all duration-150 font-medium`}
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-slate-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} BBN 254 · All rights reserved</p>
          <p>Trusted news. Trusted voices. Trusted stories.</p>
        </div>
      </div>
    </footer>
  );
}
