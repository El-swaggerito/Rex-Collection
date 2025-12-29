import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, ArrowRight } from 'lucide-react';
const TikTokIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20" aria-hidden="true" {...props}>
    <path d="M12 3h2.2c1.2 1.8 3.2 3 5.3 3v2.4c-2.4-.1-4.6-1.1-6.5-2.7V14a4.5 4.5 0 1 1-3.6-4.4V12a2.3 2.3 0 1 0 1.6 2.2V3Z"/>
  </svg>
);
const SnapchatIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20" aria-hidden="true" {...props}>
    <path d="M12 2c2.7 0 4.9 2 5.2 4.6.1.8.5 1.3 1.1 1.7.7.5 1.3 1.1 1.3 2 0 1.1-1 1.6-2 1.8-.3.1-.6.2-.6.5s.3.5.6.6c.5.2 1.2.4 1.2.9s-.7.8-1.3.9c-.6.2-1.3.3-1.6.7-.5.6-.1 1.3-.7 1.8-.6.5-1.6.3-2.3.2-.7 0-1.4-.1-2-.1s-1.3.1-2 .1c-.7.1-1.7.3-2.3-.2-.6-.5-.1-1.2-.7-1.8-.3-.4-1-.6-1.6-.7-.6-.1-1.3-.4-1.3-.9s.7-.7 1.2-.9c.3-.1.6-.3.6-.6s-.3-.4-.6-.5c-1-.2-2-.7-2-1.8 0-.9.6-1.5 1.3-2 .6-.4 1-.9 1.1-1.7C7.1 4 9.3 2 12 2Z"/>
  </svg>
);
export function Footer() {
  return <footer className="bg-black text-white pt-20 pb-10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          {/* Brand Column */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2">
              <div className="h-10 w-10 bg-white rounded-full flex items-center justify-center">
                <span className="text-black font-bold text-xs">REX</span>
              </div>
              <span className="text-2xl font-bold tracking-widest">REX</span>
            </Link>
            <p className="text-gray-400 max-w-xs leading-relaxed">
              Redefining modern streetwear with minimalist aesthetics and
              premium quality materials.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.instagram.com/_rex.collections?igsh=a2VuYm5wZ3F6M2h4" target="_blank" rel="noopener noreferrer" className="p-2 bg-gray-900 rounded-full hover:bg-white hover:text-black transition-colors" aria-label="Instagram">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="https://www.tiktok.com/@_rex.collections?_r=1&_t=ZS-92R62C9d56n" target="_blank" rel="noopener noreferrer" className="p-2 bg-gray-900 rounded-full hover:bg-white hover:text-black transition-colors" aria-label="TikTok">
                <TikTokIcon className="h-5 w-5" />
              </a>
              <a href="https://snapchat.com/t/HgcqRUkA" target="_blank" rel="noopener noreferrer" className="p-2 bg-gray-900 rounded-full hover:bg-white hover:text-black transition-colors" aria-label="Snapchat">
                <SnapchatIcon className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold uppercase tracking-wider mb-6">
              Explore
            </h3>
            <ul className="space-y-4">
              <li>
                <Link to="/shop" className="text-gray-400 hover:text-white transition-colors">
                  Shop All
                </Link>
              </li>
              <li>
                <Link to="/shop?category=Tops" className="text-gray-400 hover:text-white transition-colors">
                  Tops
                </Link>
              </li>
              <li>
                <Link to="/shop?category=Bottoms" className="text-gray-400 hover:text-white transition-colors">
                  Bottoms
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-400 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-400 hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-bold uppercase tracking-wider mb-6">
              Stay Updated
            </h3>
            <p className="text-gray-400 mb-6">
              Subscribe to our newsletter for exclusive drops and early access.
            </p>
            <form className="flex flex-col space-y-3" onSubmit={e => e.preventDefault()}>
              <div className="relative">
                <input type="email" placeholder="Enter your email" className="w-full bg-gray-900 border border-gray-800 text-white px-4 py-3 focus:outline-none focus:border-white transition-colors" />
                <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-gray-400 hover:text-white transition-colors">
                  <ArrowRight className="h-5 w-5" />
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="border-t border-gray-900 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>© 2024 REX Clothing. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>;
}
