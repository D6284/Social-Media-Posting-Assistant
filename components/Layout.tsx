
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Globe, Heart, Church, MapPin, Phone, Mail, Youtube, Facebook, MessageCircle } from 'lucide-react';
import { TRANSLATIONS } from '../constants';
import { Language } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  lang: Language;
  setLang: (l: Language) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, lang, setLang }) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const location = useLocation();
  const t = TRANSLATIONS[lang];

  const navItems = [
    { name: t.home, path: '/' },
    { name: t.about, path: '/about' },
    { name: t.sermons, path: '/sermons' },
    { name: t.giving, path: '/giving' },
    { name: t.prayer, path: '/prayer' },
    { name: t.membership, path: '/membership' },
    { name: t.contact, path: '/contact' },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20">
            <div className="flex items-center">
              <Link to="/" className="flex items-center space-x-2">
                <Church className="h-10 w-10 text-church-primary" />
                <div className="flex flex-col">
                  <span className="text-2xl font-bold text-church-primary brand-font tracking-tight">GLORIOUS</span>
                  <span className="text-xs uppercase tracking-[0.2em] text-church-gold font-bold">Church</span>
                </div>
              </Link>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-6">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`text-sm font-medium transition-colors hover:text-church-gold ${
                    location.pathname === item.path ? 'text-church-gold' : 'text-slate-600'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
              <div className="flex items-center space-x-2 border-l pl-6 ml-2">
                <button
                  onClick={() => setLang(lang === 'en' ? 'fr' : 'en')}
                  className="flex items-center text-sm font-medium text-slate-600 hover:text-church-primary"
                >
                  <Globe className="h-4 w-4 mr-1" />
                  {lang.toUpperCase()}
                </button>
                <Link
                  to="/live"
                  className="bg-red-600 text-white px-4 py-2 rounded-full text-xs font-bold animate-pulse"
                >
                  {t.live}
                </Link>
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-slate-600 hover:text-church-primary focus:outline-none"
              >
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-2 rounded-md text-base font-medium text-slate-600 hover:text-church-primary hover:bg-slate-50"
                >
                  {item.name}
                </Link>
              ))}
              <div className="flex flex-col space-y-2 p-3">
                <button
                  onClick={() => { setLang(lang === 'en' ? 'fr' : 'en'); setIsOpen(false); }}
                  className="flex items-center px-3 py-2 text-base font-medium text-slate-600"
                >
                  <Globe className="h-5 w-5 mr-2" />
                  {lang === 'en' ? 'Switch to French' : 'Changer en Anglais'}
                </button>
                <Link
                  to="/live"
                  onClick={() => setIsOpen(false)}
                  className="bg-red-600 text-white px-4 py-2 rounded-md text-center font-bold"
                >
                  {t.live}
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center space-x-2 mb-6">
                <Church className="h-8 w-8 text-church-gold" />
                <span className="text-xl font-bold text-white brand-font tracking-tight">GLORIOUS CHURCH</span>
              </div>
              <p className="text-sm leading-relaxed">
                Spread the gospel, touch lives, and build a community anchored in Christ. We are more than a church; we are a family.
              </p>
              <div className="flex space-x-4 mt-6">
                <a href="#" className="hover:text-church-gold"><Facebook className="h-5 w-5" /></a>
                <a href="#" className="hover:text-church-gold"><Youtube className="h-5 w-5" /></a>
                <a href="#" className="hover:text-church-gold"><MessageCircle className="h-5 w-5" /></a>
              </div>
            </div>

            <div>
              <h3 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Service Times</h3>
              <ul className="space-y-3 text-sm">
                <li><span className="text-church-gold font-medium">Sundays:</span> 8:00 AM & 10:30 AM</li>
                <li><span className="text-church-gold font-medium">Wednesdays:</span> 6:30 PM (Mid-week Service)</li>
                <li><span className="text-church-gold font-medium">Fridays:</span> 11:00 PM (Night Vigil)</li>
              </ul>
            </div>

            <div>
              <h3 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Quick Links</h3>
              <ul className="space-y-3 text-sm">
                <li><Link to="/about" className="hover:text-church-gold">Our Vision</Link></li>
                <li><Link to="/sermons" className="hover:text-church-gold">Archive</Link></li>
                <li><Link to="/giving" className="hover:text-church-gold">Online Giving</Link></li>
                <li><Link to="/contact" className="hover:text-church-gold">Contact Us</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Contact Us</h3>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start">
                  <MapPin className="h-5 w-5 mr-3 text-church-gold flex-shrink-0" />
                  <span>123 Gospel Way, Heaven's Gate City, HG 45678</span>
                </li>
                <li className="flex items-center">
                  <Phone className="h-5 w-5 mr-3 text-church-gold flex-shrink-0" />
                  <span>+1 (234) 567-890</span>
                </li>
                <li className="flex items-center">
                  <Mail className="h-5 w-5 mr-3 text-church-gold flex-shrink-0" />
                  <span>info@gloriouschurch.org</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 text-center text-xs">
            <p>&copy; {new Date().getFullYear()} Glorious Church. All rights reserved. Developed for the glory of God.</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/1234567890"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-green-500 text-white p-4 rounded-full shadow-2xl hover:bg-green-600 transition-transform hover:scale-110 z-50"
      >
        <MessageCircle className="h-6 w-6" />
      </a>
    </div>
  );
};

export default Layout;
