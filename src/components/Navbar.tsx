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
  const location = useLocation();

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

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md"
    >
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-3">
          {/* Logo - Made bigger */}
          <Link to="/" className="flex items-center z-10 shrink-0">
            <img src={logo} alt="Logo" className="h-14 w-auto object-contain" />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-6">
            {navItems.map((item) => (
              <NavLink key={item.path} to={item.path}>
                {item.label}
              </NavLink>
            ))}
            
            {/* Resources Dropdown */}
            <div className="relative">
              <button
                onMouseEnter={() => setIsResourcesOpen(true)}
                onMouseLeave={() => setIsResourcesOpen(false)}
                className="flex items-center gap-1 text-gray-700 hover:text-[#e69c34] transition-colors font-medium py-1.5 px-1"
              >
                Resources
                <FontAwesomeIcon icon={faChevronDown} className={`h-3 w-3 transition-transform ${isResourcesOpen ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence>
                {isResourcesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    onMouseEnter={() => setIsResourcesOpen(true)}
                    onMouseLeave={() => setIsResourcesOpen(false)}
                    className="absolute top-full left-0 mt-1 bg-white rounded-lg shadow-xl border border-gray-100 py-1 min-w-[140px]"
                  >
                    {resourcesItems.map((item) => (
                      <Link
                        key={item.path}
                        to={item.path}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-amber-50 hover:text-[#e69c34] transition-colors whitespace-nowrap"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            
            {/* Cart Icon */}
            <Link to="/shop" className="relative text-gray-700 hover:text-[#e69c34] transition-colors">
              <FontAwesomeIcon icon={faShoppingCart} className="text-xl" />
              <span className="absolute -top-2 -right-3 bg-[#e69c34] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">0</span>
            </Link>
            
            {/* Language Selector */}
            <div className="relative">
              <button
                onClick={() => setIsLangOpen(!isLangOpen)}
                className="flex items-center gap-1.5 text-gray-700 hover:text-[#e69c34] transition-colors px-3 py-1.5 rounded-full bg-gray-50 hover:bg-gray-100"
              >
                <FontAwesomeIcon icon={faGlobe} className="text-base" />
                <span className="font-medium">{selectedLang}</span>
                <FontAwesomeIcon icon={faChevronDown} className={`h-3 w-3 transition-transform ${isLangOpen ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence>
                {isLangOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-full right-0 mt-1 bg-white rounded-lg shadow-xl border border-gray-100 py-1 min-w-[130px]"
                  >
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => { setSelectedLang(lang.code); setIsLangOpen(false); }}
                        className="w-full px-3 py-1.5 text-left hover:bg-gray-50 flex items-center gap-2 text-sm text-gray-700 hover:text-[#e69c34] transition-colors"
                      >
                        <span>{lang.flag}</span> {lang.name}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            
            {/* Contact Us Button - Made bigger */}
            <Link to="/contact">
              <button className="bg-[#e69c34] hover:bg-[#d48a24] text-white px-6 py-2.5 rounded-full transition-all transform hover:scale-105 font-semibold shadow-md">
                Contact Us
              </button>
            </Link>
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
              className="lg:hidden overflow-hidden bg-white rounded-lg shadow-lg mb-4"
            >
              <div className="flex flex-col space-y-1 py-3">
                {navItems.map((item) => (
                  <Link key={item.path} to={item.path} className="px-4 py-2 text-gray-700 hover:bg-amber-50 hover:text-[#e69c34] transition-colors">
                    {item.label}
                  </Link>
                ))}
                
                <div className="px-4 py-2">
                  <p className="text-gray-500 text-sm mb-1">Resources</p>
                  <div className="pl-3 flex flex-col space-y-1">
                    {resourcesItems.map((item) => (
                      <Link key={item.path} to={item.path} className="py-1.5 text-sm text-gray-600 hover:text-[#e69c34] transition-colors">
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
                
                <Link to="/shop" className="px-4 py-2 text-gray-700 hover:bg-amber-50 hover:text-[#e69c34] transition-colors flex items-center gap-2">
                  <FontAwesomeIcon icon={faShoppingCart} /> Cart
                </Link>
                
                <div className="px-4 py-2 border-t border-gray-100 mt-2">
                  <p className="text-sm text-gray-500 mb-1">Language</p>
                  <div className="flex gap-2">
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => setSelectedLang(lang.code)}
                        className={`px-2.5 py-1 rounded-full text-xs transition-colors ${selectedLang === lang.code ? "bg-[#e69c34] text-white" : "bg-gray-100 text-gray-700"}`}
                      >
                        {lang.flag} {lang.code}
                      </button>
                    ))}
                  </div>
                </div>
                
                <Link to="/contact">
                  <button className="mx-4 mt-2 bg-[#e69c34] hover:bg-[#d48a24] text-white px-6 py-2.5 rounded-full transition-all font-semibold">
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
