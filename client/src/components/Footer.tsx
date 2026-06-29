import { Link } from "react-router-dom";

export default function Footer() {
  const year = new Date().getFullYear();

  const links = [
    { name: "Home", path: "/" },
    { name: "Politics", path: "/politics" },
    { name: "Business", path: "/business" },
    { name: "Sports", path: "/sports" },
    { name: "Technology", path: "/technology" },
    { name: "Contact", path: "/contact" }
  ];

  return (
    <footer className="bg-black text-white mt-16">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-4 gap-10">
          
          {/* BRAND */}
          <div>
            <h2 className="text-3xl font-extrabold text-blue-400 mb-4">BBN254</h2>
            <p className="text-gray-400 leading-relaxed">
              Your trusted digital news platform bringing you updates from Kenya, Africa and the world.
            </p>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <ul className="space-y-3 text-gray-400">
              {links.map((link, index) => (
                <li key={index}>
                  <Link to={link.path} className="hover:text-blue-400 transition">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CATEGORIES */}
          <div>
            <h3 className="text-xl font-bold mb-4">Categories</h3>
            <ul className="space-y-3 text-gray-400">
              <li>📰 Breaking News</li>
              <li>🌍 Africa</li>
              <li>🌎 World</li>
              <li>⚖️ Courts</li>
              <li>💼 Business</li>
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="text-xl font-bold mb-4">Contact</h3>
            <p className="text-gray-400 mb-3">📧 info@bbn254.com</p>
            <p className="text-gray-400 mb-3">📱 +254 700 000 000</p>
            <div className="flex gap-4 mt-5">
              <a href="#" className="bg-blue-600 px-3 py-2 rounded-lg hover:bg-blue-700 transition">Facebook</a>
              <a href="#" className="bg-black px-3 py-2 rounded-lg hover:bg-gray-700 transition">X</a>
              <a href="#" className="bg-green-600 px-3 py-2 rounded-lg hover:bg-green-700 transition">WhatsApp</a>
            </div>
          </div>

        </div>

        {/* NEWSLETTER */}
        <div className="border-t border-gray-800 mt-10 pt-8 text-center">
          <h3 className="text-2xl font-bold mb-3">Stay Updated 📰</h3>
          <p className="text-gray-400 mb-5">Subscribe for latest news and updates.</p>
          <div className="flex justify-center flex-wrap gap-3">
            <input type="email" placeholder="Enter your email" className="px-5 py-3 rounded-lg text-black w-72" />
            <button className="bg-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition">Subscribe</button>
          </div>
        </div>

        {/* COPYRIGHT */}
        <div className="border-t border-gray-800 mt-10 pt-6 text-center text-gray-500">
        © {new Date().getFullYear()} Digital Newsroom · All rights reserved
          <p className="mt-2 text-sm">Trusted news. Trusted voices. Trusted stories.</p>
        </div>

      </div>
    </footer>
  );
}