import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBars, FaTimes } from 'react-icons/fa';
import logo from '../assets/logo.png';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Export With Us', path: '/export' },
    { name: 'Import With Us', path: '/import' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact Us', path: '/contact', isButton: true },
  ];

  const isActive = (path) => location.pathname === path || location.pathname.startsWith(path + '/');

  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled 
          ? "bg-white shadow-xl backdrop-blur-sm bg-opacity-95" 
          : "bg-white/80 shadow-sm backdrop-blur-md"
      }`}
    >
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center z-10 shrink-0 group">
            <motion.img 
              src={logo} 
              alt="Unis Bracas" 
              className="h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-105" 
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              item.isButton ? (
                <motion.div key={item.name} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link
                    to={item.path}
                    className="px-7 py-2.5 rounded-full text-white font-semibold text-sm tracking-wide shadow-lg hover:shadow-xl transition-all bg-gradient-to-r from-amber-700 to-amber-600 hover:from-amber-800 hover:to-amber-700"
                  >
                    {item.name}
                  </Link>
                </motion.div>
              ) : (
                <div key={item.name} className="relative">
                  <Link
                    to={item.path}
                    className={`text-sm font-medium tracking-wide transition-colors duration-300 py-2 ${
                      isActive(item.path)
                        ? "text-amber-700"
                        : "text-gray-700 hover:text-amber-700"
                    }`}
                  >
                    {item.name}
                  </Link>
                  {isActive(item.path) && (
                    <motion.div
                      layoutId="header-underline"
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-amber-600 to-amber-500"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </div>
              )
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <motion.button 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="lg:hidden p-2 z-10 text-gray-800 focus:outline-none" 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </motion.button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden overflow-hidden py-4 border-t border-gray-100"
            >
              {navItems.map((item) => (
                item.isButton ? (
                  <motion.div key={item.name} whileHover={{ x: 4 }}>
                    <Link
                      to={item.path}
                      className="block my-2 px-6 py-3 rounded-full text-white font-semibold text-center text-sm bg-gradient-to-r from-amber-700 to-amber-600 hover:from-amber-800 hover:to-amber-700 transition-all"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item.name}
                    </Link>
                  </motion.div>
                ) : (
                  <Link
                    key={item.name}
                    to={item.path}
                    className={`block py-3 px-6 font-medium text-sm transition-all tracking-wide ${
                      isActive(item.path) ? 'text-amber-700 bg-amber-50' : 'text-gray-700 hover:text-amber-700'
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                )
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
};

export default Header;
