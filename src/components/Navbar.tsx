import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars, faTimes, faShoppingCart, faGlobe, faChevronDown } from '@fortawesome/free-solid-svg-icons';
import NavLink from "./NavLink";
import logo from "../assets/logo.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [isResourcesOpen, setIsResourcesOpen] = useState(false);
  const [selectedLang, setSelectedLang] = useState("EN");
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setIsLangOpen(false);
    setIsResourcesOpen(false);
  }, [location]);

  const languages = [
    { code: "EN", name: "English", flag: "🇬🇧" },
    { code: "ZH", name: "中文", flag: "🇨🇳" },
    { code: "AR", name: "العربية", flag: "🇸🇦" },
  ];

  const navItems = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About" },
    { path: "/products", label: "Products" },
    { path: "/exports", label: "Exports" },
    { path: "/imports", label: "Imports" },
    { path: "/shop", label: "Shop" },
  ];

  const resourcesItems = [
    { path: "/gallery", label: "Gallery" },
    { path: "/blog", label: "Blog" },
    { path: "/faqs", label: "FAQs" },
  ];

  const isActive = (path) => location.pathname === path || location.pathname.startsWith(path + '/');

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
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
          <div className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <div key={item.path} className="relative">
                <Link
                  to={item.path}
                  className={`text-sm font-medium tracking-wide transition-colors duration-300 py-2 ${
                    isActive(item.path)
                      ? "text-amber-700"
                      : "text-gray-700 hover:text-amber-700"
                  }`}
                >
                  {item.label}
                </Link>
                {isActive(item.path) && (
                  <motion.div
                    layoutId="navbar-underline"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-amber-600 to-amber-500"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </div>
            ))}
            
            {/* Resources Dropdown */}
            <div className="relative">
              <button
                onMouseEnter={() => setIsResourcesOpen(true)}
                onMouseLeave={() => setIsResourcesOpen(false)}
                className="flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-amber-700 transition-colors py-2"
              >
                Resources
                <motion.div
                  animate={{ rotate: isResourcesOpen ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <FontAwesomeIcon icon={faChevronDown} className="h-3 w-3" />
                </motion.div>
              </button>
              <AnimatePresence>
                {isResourcesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    onMouseEnter={() => setIsResourcesOpen(true)}
                    onMouseLeave={() => setIsResourcesOpen(false)}
                    className="absolute top-full left-0 mt-3 bg-white rounded-xl shadow-2xl border border-gray-100 py-3 min-w-[180px] backdrop-blur-sm"
                  >
                    {resourcesItems.map((item) => (
                      <Link
                        key={item.path}
                        to={item.path}
                        className="block px-5 py-3 text-sm text-gray-700 hover:bg-amber-50 hover:text-amber-700 transition-colors whitespace-nowrap font-medium"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            
            {/* Cart Icon */}
            <motion.div whileHover={{ scale: 1.1 }} transition={{ duration: 0.2 }}>
              <Link to="/shop" className="relative text-gray-700 hover:text-amber-700 transition-colors text-lg">
                <FontAwesomeIcon icon={faShoppingCart} />
                <span className="absolute -top-2 -right-3 bg-amber-700 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-semibold">0</span>
              </Link>
            </motion.div>
            
            {/* Language Selector */}
            <div className="relative">
              <motion.button
                whileHover={{ scale: 1.02 }}
                onClick={() => setIsLangOpen(!isLangOpen)}
                className="flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-amber-700 transition-colors px-4 py-2 rounded-full bg-gray-50 hover:bg-gray-100 border border-gray-200"
              >
                <FontAwesomeIcon icon={faGlobe} className="text-base" />
                <span>{selectedLang}</span>
                <motion.div
                  animate={{ rotate: isLangOpen ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <FontAwesomeIcon icon={faChevronDown} className="h-3 w-3" />
                </motion.div>
              </motion.button>
              <AnimatePresence>
                {isLangOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="absolute top-full right-0 mt-3 bg-white rounded-xl shadow-2xl border border-gray-100 py-3 min-w-[150px]"
                  >
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => { setSelectedLang(lang.code); setIsLangOpen(false); }}
                        className={`w-full px-5 py-3 text-left flex items-center gap-2 text-sm transition-colors font-medium ${
                          selectedLang === lang.code 
                            ? "bg-amber-50 text-amber-700" 
                            : "text-gray-700 hover:bg-gray-50 hover:text-amber-700"
                        }`}
                      >
                        <span>{lang.flag}</span> {lang.name}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            
            {/* Contact Us Button */}
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link to="/contact">
                <button className="bg-gradient-to-r from-amber-700 to-amber-600 hover:from-amber-800 hover:to-amber-700 text-white px-7 py-2.5 rounded-full transition-all duration-300 font-semibold text-sm tracking-wide shadow-lg hover:shadow-xl">
                  Contact Us
                </button>
              </Link>
            </motion.div>
          </div>

          {/* Mobile menu button */}
          <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden z-10 text-gray-800 focus:outline-none">
            <FontAwesomeIcon icon={isOpen ? faTimes : faBars} size="lg" />
          </button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden overflow-hidden bg-white/95 backdrop-blur-sm rounded-xl shadow-lg mb-4 border border-gray-100"
            >
              <div className="flex flex-col space-y-1 py-4">
                {navItems.map((item) => (
                  <Link 
                    key={item.path} 
                    to={item.path} 
                    className={`px-6 py-3 text-sm font-medium transition-colors ${
                      isActive(item.path)
                        ? "text-amber-700 bg-amber-50"
                        : "text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
                
                <div className="px-6 py-3">
                  <p className="text-gray-500 text-xs font-semibold mb-2 uppercase tracking-wider">Resources</p>
                  <div className="pl-2 flex flex-col space-y-2">
                    {resourcesItems.map((item) => (
                      <Link 
                        key={item.path} 
                        to={item.path} 
                        className="py-2 text-sm text-gray-600 hover:text-amber-700 transition-colors font-medium"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
                
                <Link to="/shop" className="px-6 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2">
                  <FontAwesomeIcon icon={faShoppingCart} /> Cart
                </Link>
                
                <div className="px-6 py-3 border-t border-gray-100 mt-2">
                  <p className="text-xs text-gray-500 font-semibold mb-2 uppercase tracking-wider">Language</p>
                  <div className="flex gap-2">
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => setSelectedLang(lang.code)}
                        className={`px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                          selectedLang === lang.code 
                            ? "bg-amber-700 text-white" 
                            : "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {lang.flag} {lang.code}
                      </button>
                    ))}
                  </div>
                </div>
                
                <Link to="/contact">
                  <button className="mx-6 mt-3 w-[calc(100%-3rem)] bg-gradient-to-r from-amber-700 to-amber-600 hover:from-amber-800 hover:to-amber-700 text-white px-6 py-3 rounded-full transition-all font-semibold text-sm">
                    Contact Us
                  </button>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
};

export default Navbar;
