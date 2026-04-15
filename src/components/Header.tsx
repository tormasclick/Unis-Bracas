import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaBars, FaTimes } from 'react-icons/fa';
import logo from '../assets/logo.png';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Export With Us', path: '/export', highlight: true, underline: true },
    { name: 'Import With Us', path: '/import', highlight: true, underline: true },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact Us', path: '/contact', isButton: true },
  ];

  const isActive = (path) => location.pathname === path || location.pathname.startsWith(path + '/');

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-3">
          {/* Logo Only */}
          <Link to="/" className="flex items-center">
            <img src={logo} alt="Unis Bracas" className="h-12 w-auto" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              item.isButton ? (
                <Link
                  key={item.name}
                  to={item.path}
                  className="px-5 py-2 rounded-full text-white font-semibold shadow-lg hover:shadow-xl transition-all"
                  style={{ background: '#368803' }}
                >
                  {item.name}
                </Link>
              ) : (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`relative font-bold transition-all duration-300 ${
                    isActive(item.path)
                      ? 'text-green-700'
                      : 'text-gray-700 hover:text-green-600'
                  } ${item.underline ? 'font-extrabold' : ''}`}
                >
                  {item.name}
                  {/* Fancy underline animation for all except button */}
                  <span
                    className={`absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-green-600 to-emerald-500 transition-transform duration-300 ${
                      isActive(item.path) ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                    style={{ transformOrigin: 'left' }}
                  ></span>
                </Link>
              )
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button className="lg:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden py-4 border-t">
            {navItems.map((item) => (
              item.isButton ? (
                <Link
                  key={item.name}
                  to={item.path}
                  className="block my-2 px-4 py-2 rounded-full text-white font-semibold text-center"
                  style={{ background: '#368803' }}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ) : (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`block py-3 px-4 font-bold transition ${
                    isActive(item.path) ? 'text-green-700 bg-green-50' : 'text-gray-700'
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              )
            ))}
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
