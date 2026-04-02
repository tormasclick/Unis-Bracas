import { Link } from "react-router-dom";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebook, faTwitter, faInstagram, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import { faPhone, faEnvelope, faMapMarkerAlt } from '@fortawesome/free-solid-svg-icons';
import logo from "../assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Company Info - Logo only */}
          <div>
            <img 
              src={logo} 
              alt="Logo" 
              className="h-16 w-auto object-contain mb-4"
            />
            <p className="text-gray-400 mb-4">
              Premium agricultural products exporter and importer, connecting global markets with quality goods.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-[#e69c34] transition-colors">
                <FontAwesomeIcon icon={faFacebook} size="lg" />
              </a>
              <a href="#" className="text-gray-400 hover:text-[#e69c34] transition-colors">
                <FontAwesomeIcon icon={faTwitter} size="lg" />
              </a>
              <a href="#" className="text-gray-400 hover:text-[#e69c34] transition-colors">
                <FontAwesomeIcon icon={faInstagram} size="lg" />
              </a>
              <a href="#" className="text-gray-400 hover:text-[#e69c34] transition-colors">
                <FontAwesomeIcon icon={faLinkedin} size="lg" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/about" className="text-gray-400 hover:text-[#e69c34] transition-colors">About Us</Link></li>
              <li><Link to="/products" className="text-gray-400 hover:text-[#e69c34] transition-colors">Products</Link></li>
              <li><Link to="/exports" className="text-gray-400 hover:text-[#e69c34] transition-colors">Exports</Link></li>
              <li><Link to="/imports" className="text-gray-400 hover:text-[#e69c34] transition-colors">Imports</Link></li>
              <li><Link to="/shop" className="text-gray-400 hover:text-[#e69c34] transition-colors">Shop</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Support</h3>
            <ul className="space-y-2">
              <li><Link to="/gallery" className="text-gray-400 hover:text-[#e69c34] transition-colors">Gallery</Link></li>
              <li><Link to="/blog" className="text-gray-400 hover:text-[#e69c34] transition-colors">Blog</Link></li>
              <li><Link to="/faqs" className="text-gray-400 hover:text-[#e69c34] transition-colors">FAQs</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-[#e69c34] transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <FontAwesomeIcon icon={faMapMarkerAlt} className="text-[#e69c34] mt-1" />
                <span className="text-gray-400">123 Business Street, Nairobi, Kenya</span>
              </li>
              <li className="flex items-center space-x-3">
                <FontAwesomeIcon icon={faPhone} className="text-[#e69c34]" />
                <span className="text-gray-400">+254 123 456 789</span>
              </li>
              <li className="flex items-center space-x-3">
                <FontAwesomeIcon icon={faEnvelope} className="text-[#e69c34]" />
                <span className="text-gray-400">info@unisbracas.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 pt-8 text-center">
          <p className="text-gray-400">
            © 2026 Unis Bracas. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
