import { useCallback, useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingBag, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { SearchOverlay } from './SearchOverlay';
import { socialLinks } from '../data/social';
export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const closeSearch = useCallback(() => setIsSearchOpen(false), []);
  const location = useLocation();
  const { count } = useCart();
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  useEffect(() => {
    setIsOpen(false);
    setIsSearchOpen(false);
  }, [location]);
  const navLinks = [{
    name: 'Home',
    path: '/'
  }, {
    name: 'Shop',
    path: '/shop'
  }, {
    name: 'About',
    path: '/about'
  }, {
    name: 'Contact',
    path: '/contact'
  }];
  return <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white py-4 ${isScrolled ? 'md:bg-white/90 md:backdrop-blur-md md:shadow-sm md:py-4' : 'md:bg-transparent md:py-6'}`}>
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
          <div className="flex items-center justify-start">
            {/* Mobile Menu Button */}
            <button className="md:hidden p-2 -ml-2 text-black" onClick={() => setIsOpen(true)} aria-label="Open menu">
              <Menu className="h-6 w-6" />
            </button>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-5 lg:gap-8">
              {navLinks.map(link => <Link key={link.name} to={link.path} className={`text-sm font-medium uppercase tracking-wider hover:text-gray-600 transition-colors ${location.pathname === link.path ? 'text-black border-b-2 border-black' : 'text-gray-800'}`}>
                  {link.name}
                </Link>)}
            </nav>
          </div>

          {/* Logo (centered) */}
          <Link to="/" className="flex items-center justify-center gap-2 z-50" aria-label="Rex Collection home">
            <img src="/rex_logo.webp" alt="" className="hidden lg:block h-9 w-9 object-contain mix-blend-multiply" />
            <span className="whitespace-nowrap text-base sm:text-xl font-bold tracking-[0.12em] sm:tracking-[0.2em] text-black">
              REX COLLECTION
            </span>
          </Link>

          {/* Actions */}
          <div className="flex items-center justify-end space-x-2 sm:space-x-4">
            <button className="p-2 text-black hover:text-gray-600 transition-colors" aria-label="Search" onClick={() => setIsSearchOpen(true)}>
              <Search className="h-5 w-5" />
            </button>
            <Link to="/cart" className="p-2 text-black hover:text-gray-600 transition-colors relative" aria-label="Cart">
              <ShoppingBag className="h-5 w-5" />
              {count > 0 && <span className="absolute -top-1 -right-1 min-w-[18px] h-5 px-1 bg-black text-white text-xs rounded-full flex items-center justify-center">{count}</span>}
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && <>
            <motion.div initial={{
          opacity: 0
        }} animate={{
          opacity: 1
        }} exit={{
          opacity: 0
        }} className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={() => setIsOpen(false)} />
            <motion.div initial={{
          x: '-100%'
        }} animate={{
          x: 0
        }} exit={{
          x: '-100%'
        }} transition={{
          type: 'tween',
          duration: 0.3
        }} className="fixed top-0 left-0 bottom-0 w-[80%] max-w-sm bg-white z-50 md:hidden flex flex-col shadow-2xl">
              <div className="p-6 flex justify-between items-center border-b">
                <Link to="/" className="flex items-center gap-2">
                  <img src="/rex_logo.webp" alt="REX Logo" className="h-8 w-8 object-contain mix-blend-multiply" />
                  <span className="text-lg font-bold tracking-widest text-black">
                    REX
                  </span>
                </Link>
                <button onClick={() => setIsOpen(false)} className="p-2 -mr-2">
                  <X className="h-6 w-6" />
                </button>
              </div>
              <nav className="flex-1 p-6 flex flex-col space-y-6">
                {navLinks.map(link => <Link key={link.name} to={link.path} className="text-2xl font-medium text-black uppercase tracking-wide" onClick={() => setIsOpen(false)}>
                    {link.name}
                  </Link>)}
              </nav>
              <div className="p-6 border-t bg-gray-50">
                <p className="text-sm text-gray-500 mb-4">
                  © {new Date().getFullYear()} REX Clothing
                </p>
                <div className="flex space-x-4">
                  {socialLinks.map(({ name, href, Icon }) => <a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={name} className="w-10 h-10 flex items-center justify-center bg-gray-200 text-black rounded-full hover:bg-black hover:text-white transition-colors">
                      <Icon className="h-5 w-5" />
                    </a>)}
                </div>
              </div>
            </motion.div>
          </>}
      </AnimatePresence>

      <AnimatePresence>
        {isSearchOpen && <SearchOverlay onClose={closeSearch} />}
      </AnimatePresence>
    </header>;
}
