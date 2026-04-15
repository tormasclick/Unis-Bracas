import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaWhatsapp, FaEnvelope, FaSearch } from 'react-icons/fa';
import ChatBot from '../components/chatbot/ChatBot';
import heroImage from '../assets/Unis_Bracas_agricultural_202604131629.jpeg';
import logo from '../assets/logo.png';

const Landing = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchType, setSearchType] = useState('all');

  const exportProducts = ['Avocados', 'Pineapples', 'Mango Pulp', 'Coffee', 'Honey', 'Cashews'];
  const importProducts = ['Apples', 'Oranges', 'Grapes', 'Kiwi'];

  const filteredExport = exportProducts.filter(p => p.toLowerCase().includes(searchQuery.toLowerCase()));
  const filteredImport = importProducts.filter(p => p.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <div className="min-h-screen">
      {/* Hero Section with Better Overlay */}
      <div 
        className="relative h-[500px] md:h-[550px] bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* Better Black Overlay - Gradient for depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/70"></div>
        
        <div className="relative z-10 h-full flex flex-col items-center justify-center px-4">
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6"
          >
            <div className="px-6 py-2 rounded-full text-sm font-semibold shadow-lg animate-pulse"
                 style={{ background: 'linear-gradient(135deg, #368803, #d6a649)', color: 'white' }}>
              ⚡ Since 2020 • Excellence in Global Trade
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold text-white text-center mb-4"
            style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}
          >
            Unis Bracas
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-center mb-8"
          >
            <p className="text-xl md:text-2xl text-white/95 max-w-3xl mx-auto">
              Premium Horticulture <span style={{ color: '#d6a649' }} className="font-bold">Export</span> & 
              <span style={{ color: '#d6a649' }} className="font-bold"> Import</span> Specialists
            </p>
          </motion.div>

          {/* Navigation Cards */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex flex-row gap-4 max-w-2xl w-full mx-auto px-4 mb-8"
          >
            <motion.button
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate('/export')}
              className="group relative flex-1 overflow-hidden rounded-2xl shadow-2xl"
            >
              <div className="absolute inset-0" style={{ background: '#368803' }}></div>
              <div className="absolute inset-0" style={{ background: '#2a6d02', transform: 'translateY(100%)' }} className="group-hover:translate-y-0 transition-transform duration-500"></div>
              <div className="relative p-4 md:p-6 text-white text-center">
                <div className="text-4xl md:text-5xl mb-2 transform group-hover:scale-110 transition-transform duration-300">📦</div>
                <h2 className="text-lg md:text-xl font-bold">Export With Us</h2>
                <p className="text-xs md:text-sm text-green-100 mt-1">From East Africa → Global</p>
                <div className="mt-3 inline-flex items-center gap-1 text-sm group-hover:gap-2 transition-all">
                  <span>Get Started</span>
                  <span className="text-lg">→</span>
                </div>
              </div>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate('/import')}
              className="group relative flex-1 overflow-hidden rounded-2xl shadow-2xl"
            >
              <div className="absolute inset-0" style={{ background: '#d6a649' }}></div>
              <div className="absolute inset-0" style={{ background: '#c0953a', transform: 'translateY(100%)' }} className="group-hover:translate-y-0 transition-transform duration-500"></div>
              <div className="relative p-4 md:p-6 text-white text-center">
                <div className="text-4xl md:text-5xl mb-2 transform group-hover:scale-110 transition-transform duration-300">🚚</div>
                <h2 className="text-lg md:text-xl font-bold">Import With Us</h2>
                <p className="text-xs md:text-sm text-amber-100 mt-1">World → Kenyan Market</p>
                <div className="mt-3 inline-flex items-center gap-1 text-sm group-hover:gap-2 transition-all">
                  <span>Get Started</span>
                  <span className="text-lg">→</span>
                </div>
              </div>
            </motion.button>
          </motion.div>

          {/* Fancy Intelligent Search with Filter */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="w-full max-w-2xl mx-auto px-4"
          >
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
              <div className="flex gap-2 mb-3">
                <button
                  onClick={() => setSearchType('all')}
                  className={`px-4 py-1 rounded-full text-sm transition ${searchType === 'all' ? 'bg-green-600 text-white' : 'bg-white/20 text-white'}`}
                >
                  All Products
                </button>
                <button
                  onClick={() => setSearchType('export')}
                  className={`px-4 py-1 rounded-full text-sm transition ${searchType === 'export' ? 'bg-green-600 text-white' : 'bg-white/20 text-white'}`}
                >
                  Export
                </button>
                <button
                  onClick={() => setSearchType('import')}
                  className={`px-4 py-1 rounded-full text-sm transition ${searchType === 'import' ? 'bg-green-600 text-white' : 'bg-white/20 text-white'}`}
                >
                  Import
                </button>
              </div>
              <div className="relative">
                <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search products like 'Avocados', 'Apples', 'Coffee'..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-white text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
              {searchQuery && (
                <div className="mt-3 text-white text-sm">
                  {searchType !== 'import' && filteredExport.length > 0 && (
                    <div><strong>Export:</strong> {filteredExport.join(', ')}</div>
                  )}
                  {searchType !== 'export' && filteredImport.length > 0 && (
                    <div className="mt-1"><strong>Import:</strong> {filteredImport.join(', ')}</div>
                  )}
                  {filteredExport.length === 0 && filteredImport.length === 0 && (
                    <div className="text-amber-300">No products found matching "{searchQuery}"</div>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="py-12" style={{ background: 'white' }}>
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold" style={{ color: '#368803' }}>2020</div>
              <p className="text-sm text-gray-500">Year Founded</p>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold" style={{ color: '#368803' }}>15+</div>
              <p className="text-sm text-gray-500">Countries Served</p>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold" style={{ color: '#368803' }}>50+</div>
              <p className="text-sm text-gray-500">Farm Partners</p>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold" style={{ color: '#368803' }}>100%</div>
              <p className="text-sm text-gray-500">Satisfaction</p>
            </div>
          </div>
        </div>
      </div>

      {/* About Us Preview Card */}
      <div className="bg-gradient-to-br from-gray-50 to-white py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-5xl mx-auto"
          >
            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
              <div className="grid md:grid-cols-2">
                <div className="p-8 md:p-10 text-white" style={{ background: 'linear-gradient(135deg, #368803, #2a6d02)' }}>
                  <div className="mb-4">
                    <img src={logo} alt="Logo" className="h-12 w-auto bg-white rounded-lg p-1" />
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold mb-3">About Unis Bracas</h3>
                  <p className="text-green-100 mb-4">Sustainability • Reliability • Excellence in Global Trade</p>
                  <div className="space-y-2 text-sm">
                    <p>✓ Founded in 2020 in Nairobi, Kenya</p>
                    <p>✓ Premium agricultural import-export specialists</p>
                    <p>✓ Connecting East Africa to global markets</p>
                    <p>✓ Unique buy-back guarantee for unsold products</p>
                  </div>
                  <button 
                    onClick={() => navigate('/about')}
                    className="mt-6 bg-white px-6 py-2 rounded-full font-semibold hover:shadow-lg transition inline-flex items-center gap-2 group"
                    style={{ color: '#368803' }}
                  >
                    Learn More About Us 
                    <span className="group-hover:translate-x-1 transition">→</span>
                  </button>
                </div>
                <div className="p-8 md:p-10">
                  <h4 className="text-xl font-bold mb-4" style={{ color: '#368803' }}>Why Global Partners Trust Us</h4>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-white text-sm" style={{ background: '#368803' }}>✓</div>
                      <div><strong>Ethical Sourcing</strong><p className="text-sm text-gray-500">Direct from farmers, fair trade practices</p></div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-white text-sm" style={{ background: '#368803' }}>✓</div>
                      <div><strong>Buy-Back Guarantee</strong><p className="text-sm text-gray-500">Protection for unsold fresh products</p></div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-white text-sm" style={{ background: '#368803' }}>✓</div>
                      <div><strong>Cold Chain Logistics</strong><p className="text-sm text-gray-500">Temperature-controlled supply chain</p></div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-white text-sm" style={{ background: '#368803' }}>✓</div>
                      <div><strong>Quality Certified</strong><p className="text-sm text-gray-500">GlobalG.A.P. & HACCP certified</p></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Improved CTA Section */}
      <div className="py-16 text-white" style={{ background: 'linear-gradient(135deg, #1a1a1a, #2a2a2a)' }}>
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-3xl md:text-4xl font-bold mb-4">Ready to Export or Import with Us?</h3>
          <p className="text-gray-300 mb-8 text-lg max-w-2xl mx-auto">Join hands with Unis Bracas for reliable, quality agricultural trade</p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="/export" className="px-8 py-3 rounded-full font-semibold hover:shadow-xl transition inline-flex items-center gap-2 text-white" style={{ background: '#368803' }}>
              Export with Us →
            </a>
            <a href="/import" className="px-8 py-3 rounded-full font-semibold hover:shadow-xl transition inline-flex items-center gap-2 text-white" style={{ background: '#d6a649' }}>
              Import with Us →
            </a>
            <a href="https://wa.me/254722936335" target="_blank" className="px-8 py-3 rounded-full font-semibold hover:shadow-xl transition inline-flex items-center gap-2 text-white" style={{ background: '#25D366' }}>
              <FaWhatsapp /> Partner Enquiry
            </a>
          </div>
        </div>
      </div>

      <ChatBot />
    </div>
  );
};

export default Landing;
