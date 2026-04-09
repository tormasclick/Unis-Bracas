import { Link } from 'react-router-dom';
import { FaFacebook, FaTwitter, FaLinkedin, FaInstagram, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">Unis Bracas</h3>
            <p className="text-gray-400 mb-4">Premium horticulture export & import specialists since 2020.</p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-green-400 transition"><FaFacebook size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-green-400 transition"><FaTwitter size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-green-400 transition"><FaLinkedin size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-green-400 transition"><FaInstagram size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-400 hover:text-green-400 transition">Home</Link></li>
              <li><Link to="/export" className="text-gray-400 hover:text-green-400 transition">Export Services</Link></li>
              <li><Link to="/import" className="text-gray-400 hover:text-green-400 transition">Import Services</Link></li>
              <li><Link to="/about" className="text-gray-400 hover:text-green-400 transition">About Us</Link></li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Products</h4>
            <ul className="space-y-2">
              <li><Link to="/export#products" className="text-gray-400 hover:text-green-400 transition">Export Products</Link></li>
              <li><Link to="/import#products" className="text-gray-400 hover:text-green-400 transition">Import Products</Link></li>
              <li><Link to="/import#shop" className="text-gray-400 hover:text-green-400 transition">Shop Online</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-gray-400"><FaMapMarkerAlt /> Nairobi, Kenya</li>
              <li className="flex items-center gap-3 text-gray-400"><FaPhone /> +254 700 000 000</li>
              <li className="flex items-center gap-3 text-gray-400"><FaEnvelope /> trade@unisbracas.com</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 Unis Bracas. All rights reserved. | Sustainability • Reliability • Excellence in Global Trade</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
