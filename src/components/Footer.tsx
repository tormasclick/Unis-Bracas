import { Link } from 'react-router-dom';
import { FaFacebook, FaTwitter, FaLinkedin, FaInstagram, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';
import logo from '../assets/logo.png';

const Footer = () => {
  return (
    <footer className="text-white" style={{ background: '#1a1a1a' }}>
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src={logo} alt="Unis Bracas Logo" className="h-12 w-auto bg-white rounded-lg p-1" />
              <h3 className="text-2xl font-bold" style={{ color: '#d6a649' }}>Unis Bracas</h3>
            </div>
            <p className="text-gray-400 mb-4">Premium horticulture export & import specialists since 2020.</p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-green-400 transition"><FaFacebook size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-green-400 transition"><FaTwitter size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-green-400 transition"><FaLinkedin size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-green-400 transition"><FaInstagram size={20} /></a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4" style={{ color: '#d6a649' }}>Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-400 hover:text-green-400 transition">Home</Link></li>
              <li><Link to="/about" className="text-gray-400 hover:text-green-400 transition">About Us</Link></li>
              <li><Link to="/export" className="text-gray-400 hover:text-green-400 transition">Export Services</Link></li>
              <li><Link to="/import" className="text-gray-400 hover:text-green-400 transition">Import Services</Link></li>
              <li><Link to="/gallery" className="text-gray-400 hover:text-green-400 transition">Gallery</Link></li>
              <li><Link to="/blog" className="text-gray-400 hover:text-green-400 transition">Blog</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4" style={{ color: '#d6a649' }}>Legal</h4>
            <ul className="space-y-2">
              <li><Link to="/terms" className="text-gray-400 hover:text-green-400 transition">Terms & Conditions</Link></li>
              <li><Link to="/privacy" className="text-gray-400 hover:text-green-400 transition">Privacy Policy</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4" style={{ color: '#d6a649' }}>Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-gray-400"><FaMapMarkerAlt style={{ color: '#368803' }} /> Mogotio 16 Road, Westlands, Nairobi</li>
              <li className="flex items-center gap-3 text-gray-400"><FaPhone style={{ color: '#368803' }} /> +254 722 936335</li>
              <li className="flex items-center gap-3 text-gray-400"><FaEnvelope style={{ color: '#368803' }} /> info@unisbracas.com</li>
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
