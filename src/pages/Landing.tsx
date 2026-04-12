import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import ChatBot from '../components/chatbot/ChatBot';
import { ChatBotErrorBoundary } from '../components/chatbot/ChatBotErrorBoundary';
import avocadosBg from '../assets/Avocados,_Pineapples,_Mango,_202604091544.jpeg';
import applesImg from '../assets/apples.jpg';
import orangesImg from '../assets/oranges.jpg';
import grapesImg from '../assets/grapes.jpg';
import avocadosImg from '../assets/avocados.jpg';
import coffeeImg from '../assets/coffee.jpg';
import pineapplesImg from '../assets/pineapples.jpg';

const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen">
      {/* Hero Section with Parallax Background Image */}
      <div 
        className="relative min-h-screen bg-cover bg-center bg-fixed"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.7)), url(${avocadosBg})`,
          backgroundSize: 'cover',
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4">
          {/* Animated Badge */}
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <div className="bg-gradient-to-r from-amber-500 to-orange-500 text-white px-6 py-2 rounded-full text-sm font-semibold shadow-lg">
              ⚡ Since 2020 • Excellence in Global Trade
            </div>
          </motion.div>

          {/* Main Title */}
          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-6xl md:text-7xl lg:text-8xl font-bold text-white text-center mb-6"
          >
            Unis Bracas
          </motion.h1>

          {/* What We Do - Clear Message */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-center mb-12"
          >
            <p className="text-2xl md:text-3xl text-green-300 font-semibold mb-3">
              Premium Horticulture Trade Specialists
            </p>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
              We <span className="text-green-400 font-bold">EXPORT</span> East Africa's Finest Produce & 
              <span className="text-orange-400 font-bold"> IMPORT</span> Premium Fruits for the Kenyan Market
            </p>
          </motion.div>

          {/* Fancy Call to Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col md:flex-row gap-6 max-w-4xl w-full mx-auto"
          >
            {/* Export CTA - Green Theme */}
            <motion.button
              whileHover={{ scale: 1.05, y: -10 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate('/export')}
              className="group relative overflow-hidden rounded-2xl shadow-2xl flex-1"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-green-600 to-emerald-600 opacity-95"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-emerald-500 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
              <div className="relative p-8 text-white text-center">
                <div className="text-7xl mb-4 transform group-hover:scale-110 transition-transform duration-300">📦</div>
                <h2 className="text-3xl font-bold mb-3">WE EXPORT</h2>
                <p className="text-lg mb-2">From East Africa to the World</p>
                <div className="flex flex-wrap justify-center gap-2 mb-4 text-sm">
                  <span className="bg-white/20 px-3 py-1 rounded-full">🥑 Avocados</span>
                  <span className="bg-white/20 px-3 py-1 rounded-full">🍍 Pineapples</span>
                  <span className="bg-white/20 px-3 py-1 rounded-full">☕ Coffee</span>
                  <span className="bg-white/20 px-3 py-1 rounded-full">🍯 Honey</span>
                  <span className="bg-white/20 px-3 py-1 rounded-full">🥜 Cashews</span>
                </div>
                <div className="inline-flex items-center gap-2 bg-white/20 px-6 py-2 rounded-full group-hover:bg-white group-hover:text-green-600 transition-all duration-300">
                  <span className="font-semibold">Explore Export Services</span>
                  <span className="text-xl group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </div>
            </motion.button>

            {/* Import CTA - Orange Theme */}
            <motion.button
              whileHover={{ scale: 1.05, y: -10 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate('/import')}
              className="group relative overflow-hidden rounded-2xl shadow-2xl flex-1"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-orange-600 opacity-95"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-orange-400 to-orange-500 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
              <div className="relative p-8 text-white text-center">
                <div className="text-7xl mb-4 transform group-hover:scale-110 transition-transform duration-300">🚚</div>
                <h2 className="text-3xl font-bold mb-3">WE IMPORT</h2>
                <p className="text-lg mb-2">For the Kenyan Market</p>
                <div className="flex flex-wrap justify-center gap-2 mb-4 text-sm">
                  <span className="bg-white/20 px-3 py-1 rounded-full">🍎 Apples</span>
                  <span className="bg-white/20 px-3 py-1 rounded-full">🍊 Oranges</span>
                  <span className="bg-white/20 px-3 py-1 rounded-full">🍇 Grapes</span>
                  <span className="bg-white/20 px-3 py-1 rounded-full">🥝 Kiwi</span>
                </div>
                <div className="inline-flex items-center gap-2 bg-white/20 px-6 py-2 rounded-full group-hover:bg-white group-hover:text-orange-600 transition-all duration-300">
                  <span className="font-semibold">Explore Import Services</span>
                  <span className="text-xl group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </div>
            </motion.button>
          </motion.div>

          {/* Key Features Badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-wrap justify-center gap-4 mt-16"
          >
            <div className="bg-white/10 backdrop-blur-md px-5 py-2 rounded-full border border-white/20 text-white text-sm">
              ✨ Buy-back Guarantee
            </div>
            <div className="bg-white/10 backdrop-blur-md px-5 py-2 rounded-full border border-white/20 text-white text-sm">
              🌱 Ethical Sourcing
            </div>
            <div className="bg-white/10 backdrop-blur-md px-5 py-2 rounded-full border border-white/20 text-white text-sm">
              ❄️ Cold Chain Logistics
            </div>
            <div className="bg-white/10 backdrop-blur-md px-5 py-2 rounded-full border border-white/20 text-white text-sm">
              🏆 100% Quality Guarantee
            </div>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          >
            <div className="animate-bounce">
              <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
                <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Floating Stats Section */}
      <div className="relative -mt-20 z-20 container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-2xl shadow-2xl p-8 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          <div className="text-center">
            <div className="text-4xl font-bold text-green-600">2020</div>
            <div className="text-gray-500">Year Founded</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-green-600">15+</div>
            <div className="text-gray-500">Countries Served</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-green-600">50+</div>
            <div className="text-gray-500">Farm Partners</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-green-600">100%</div>
            <div className="text-gray-500">Satisfaction</div>
          </div>
        </motion.div>
      </div>

      {/* Featured Products Preview */}
      <div className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-4">Our Premium Products</h2>
            <p className="text-xl text-gray-600">Sourced from the finest farms across the globe</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Export Products */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden group cursor-pointer"
              onClick={() => navigate('/export')}
            >
              <div className="h-48 overflow-hidden">
                <img src={avocadosImg} alt="Fresh Avocados" className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
              </div>
              <div className="p-4">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-bold text-lg">Fresh Avocados</h3>
                  <span className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-600">Export</span>
                </div>
                <p className="text-gray-500 text-sm">Kenya • Hass, Fuerte varieties</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden group cursor-pointer"
              onClick={() => navigate('/export')}
            >
              <div className="h-48 overflow-hidden">
                <img src={pineapplesImg} alt="Sweet Pineapples" className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
              </div>
              <div className="p-4">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-bold text-lg">Sweet Pineapples</h3>
                  <span className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-600">Export</span>
                </div>
                <p className="text-gray-500 text-sm">Kenya, Uganda • MD2, Sweet Gold</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden group cursor-pointer"
              onClick={() => navigate('/export')}
            >
              <div className="h-48 overflow-hidden">
                <img src={coffeeImg} alt="Premium Coffee" className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
              </div>
              <div className="p-4">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-bold text-lg">Premium Coffee</h3>
                  <span className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-600">Export</span>
                </div>
                <p className="text-gray-500 text-sm">Kenya, Rwanda • Arabica</p>
              </div>
            </motion.div>

            {/* Import Products */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden group cursor-pointer"
              onClick={() => navigate('/import')}
            >
              <div className="h-48 overflow-hidden">
                <img src={applesImg} alt="Fresh Apples" className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
              </div>
              <div className="p-4">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-bold text-lg">Fresh Apples</h3>
                  <span className="text-xs px-2 py-1 rounded-full bg-orange-100 text-orange-600">Import</span>
                </div>
                <p className="text-gray-500 text-sm">South Africa, Turkey</p>
              </div>
            </motion.div>
          </div>

          {/* Second Row of Products */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden group cursor-pointer"
              onClick={() => navigate('/import')}
            >
              <div className="h-48 overflow-hidden">
                <img src={orangesImg} alt="Fresh Oranges" className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
              </div>
              <div className="p-4">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-bold text-lg">Fresh Oranges</h3>
                  <span className="text-xs px-2 py-1 rounded-full bg-orange-100 text-orange-600">Import</span>
                </div>
                <p className="text-gray-500 text-sm">South Africa, Egypt</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden group cursor-pointer"
              onClick={() => navigate('/import')}
            >
              <div className="h-48 overflow-hidden">
                <img src={grapesImg} alt="Fresh Grapes" className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
              </div>
              <div className="p-4">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-bold text-lg">Fresh Grapes</h3>
                  <span className="text-xs px-2 py-1 rounded-full bg-orange-100 text-orange-600">Import</span>
                </div>
                <p className="text-gray-500 text-sm">South Africa, Egypt, Lebanon</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden group cursor-pointer"
              onClick={() => navigate('/import')}
            >
              <div className="h-48 overflow-hidden bg-gradient-to-br from-orange-100 to-orange-200 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-2">🥝</div>
                  <p className="text-gray-600">Kiwi Image</p>
                </div>
              </div>
              <div className="p-4">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-bold text-lg">Fresh Kiwi</h3>
                  <span className="text-xs px-2 py-1 rounded-full bg-orange-100 text-orange-600">Import</span>
                </div>
                <p className="text-gray-500 text-sm">New Zealand, Chile</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden group cursor-pointer"
              onClick={() => navigate('/export')}
            >
              <div className="h-48 overflow-hidden bg-gradient-to-br from-amber-100 to-amber-200 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-2">🍯</div>
                  <p className="text-gray-600">Honey Image</p>
                </div>
              </div>
              <div className="p-4">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-bold text-lg">Pokot Honey</h3>
                  <span className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-600">Export</span>
                </div>
                <p className="text-gray-500 text-sm">Kenya • Organic Cactus Honey</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Final CTA Banner */}
      <div className="bg-gradient-to-r from-green-600 to-emerald-600 py-16">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Grow Your Business?
          </h3>
          <p className="text-green-100 mb-8 text-lg">
            Join hands with Unis Bracas for reliable, quality agricultural trade
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/export')}
              className="bg-white text-green-600 px-8 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all"
            >
              Start Exporting →
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/import')}
              className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-green-600 transition-all"
            >
              Start Importing →
            </motion.button>
          </div>
        </div>
      </div>

      <ChatBotErrorBoundary>
        <ChatBot />
      </ChatBotErrorBoundary>
    </div>
  );
};

export default Landing;
