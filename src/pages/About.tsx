import { motion } from 'framer-motion';
import { 
  FaGlobe, FaLeaf, FaHandsHelping, FaChartLine, FaTruck, 
  FaShieldAlt, FaSeedling, FaAward, FaStore, FaHotel,
  FaCoffee, FaApple, FaGrape, FaWhatsapp
} from 'react-icons/fa';
import Breadcrumb from '../components/Breadcrumb';

import aboutHeroImg from '../assets/about-hero.jpg';
import aboutWelcomeImg from '../assets/about-welcome.jpg';
import welcomeFarmImg from '../assets/welcome-farm.jpg';

const About = () => {
  const fadeInUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative h-[450px] md:h-[500px] bg-cover bg-center" style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.6)), url(${aboutHeroImg})` }}>
        <div className="relative h-full flex items-center">
          <div className="container mx-auto px-4">
            <Breadcrumb />
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-6xl font-bold text-white mb-4"
            >
              About Unis Bracas
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-white/90 max-w-2xl"
            >
              Sustainability • Reliability • Excellence in Global Trade
            </motion.p>
          </div>
        </div>
      </div>

      {/* Welcome Section */}
      <div className="container mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col lg:flex-row gap-12 items-center mb-20"
        >
          <div className="lg:w-1/2">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r bg-clip-text text-transparent">
              Welcome to Unis Bracas
            </h2>
            <p className="text-gray-600 text-lg mb-4">
              Founded in <strong className="text-green-600">2020</strong> and headquartered in <strong className="text-green-600">Nairobi, Kenya</strong>, Unis Bracas (UB Holdings) has emerged as a premier agricultural import-export company connecting East Africa to global markets.
            </p>
            <p className="text-gray-600 text-lg mb-6">
              Our business model focuses on <strong className="text-green-600">exporting premium East African produce</strong> (avocados, pineapples, mango pulp, coffee, honey, cashew nuts, meat) while <strong className="text-blue-600">importing high-quality fruits</strong> (apples, oranges, grapes, kiwi) for the Kenyan market.
            </p>
            <div className="flex gap-4">
              <div className="bg-green-100 rounded-full px-4 py-2 text-green-700 text-sm">✓ Since 2020</div>
              <div className="bg-green-100 rounded-full px-4 py-2 text-green-700 text-sm">✓ Nairobi, Kenya</div>
              <div className="bg-green-100 rounded-full px-4 py-2 text-green-700 text-sm">✓ Global Trade</div>
            </div>
          </div>
          <div className="lg:w-1/2">
            <img src={aboutWelcomeImg} alt="Welcome to Unis Bracas" className="rounded-2xl shadow-2xl w-full" />
          </div>
        </motion.div>

        {/* Mission & Vision Cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-8 mb-20"
        >
          <motion.div variants={fadeInUp} className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-8 shadow-lg border border-green-100">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
              <FaLeaf className="text-green-600 text-3xl" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
            <p className="text-gray-700 text-lg">
              Deliver excellence, sustainability, and reliability in global trade.
            </p>
          </motion.div>

          <motion.div variants={fadeInUp} className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl p-8 shadow-lg border border-blue-100">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
              <FaGlobe className="text-blue-600 text-3xl" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
            <p className="text-gray-700 text-lg">
              Enrich the business community through sustainable, innovative solutions that empower growth and contribute to a brighter future.
            </p>
          </motion.div>
        </motion.div>

        {/* What We Do Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <h2 className="text-4xl font-bold text-center mb-12">What We Do</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Export Card */}
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition">
              <div className="bg-gradient-to-r p-6 text-white">
                <div className="flex items-center gap-3">
                  <span className="text-4xl">📦</span>
                  <h3 className="text-2xl font-bold">We EXPORT</h3>
                </div>
                <p className="text-green-100 mt-2">From East Africa to the World</p>
              </div>
              <div className="p-6">
                <p className="text-gray-700 mb-4">We export premium agricultural products grown locally and regionally from Kenya, Tanzania, Uganda, and Rwanda.</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="bg-green-100 px-3 py-1 rounded-full text-sm">🥑 Avocados</span>
                  <span className="bg-green-100 px-3 py-1 rounded-full text-sm">🍍 Pineapples</span>
                  <span className="bg-green-100 px-3 py-1 rounded-full text-sm">🥭 Mango Pulp</span>
                  <span className="bg-green-100 px-3 py-1 rounded-full text-sm">☕ Coffee</span>
                  <span className="bg-green-100 px-3 py-1 rounded-full text-sm">🍯 Honey</span>
                  <span className="bg-green-100 px-3 py-1 rounded-full text-sm">🥜 Cashews</span>
                  <span className="bg-green-100 px-3 py-1 rounded-full text-sm">🥩 Meat</span>
                  <span className="bg-green-100 px-3 py-1 rounded-full text-sm">🌿 Fresh Herbs</span>
                </div>
                <p className="text-sm text-gray-500">Target Markets: Europe • Middle East • Asia • North America</p>
              </div>
            </div>

            {/* Import Card */}
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition">
              <div className="bg-gradient-to-r from-orange-600 to-amber-600 p-6 text-white">
                <div className="flex items-center gap-3">
                  <span className="text-4xl">🚚</span>
                  <h3 className="text-2xl font-bold">We IMPORT</h3>
                </div>
                <p className="text-orange-100 mt-2">For the Kenyan Market</p>
              </div>
              <div className="p-6">
                <p className="text-gray-700 mb-4">We source premium fruits directly from trusted suppliers worldwide and distribute through cold-chain systems.</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="bg-orange-100 px-3 py-1 rounded-full text-sm">🍎 Apples (South Africa, Turkey)</span>
                  <span className="bg-orange-100 px-3 py-1 rounded-full text-sm">🍊 Oranges (South Africa, Egypt)</span>
                  <span className="bg-orange-100 px-3 py-1 rounded-full text-sm">🍇 Grapes (South Africa, Egypt, Lebanon)</span>
                  <span className="bg-orange-100 px-3 py-1 rounded-full text-sm">🥝 Kiwi (New Zealand, Chile)</span>
                </div>
                <p className="text-sm text-gray-500">Customers: Supermarkets • Wholesalers • Hotels • Restaurants</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Market Potential Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl p-8 mb-20 border-l-4 border-orange-500"
        >
          <div className="flex flex-col md:flex-row items-center gap-6">
            <FaChartLine className="text-orange-600 text-5xl" />
            <div>
              <h3 className="text-2xl font-bold text-orange-800 mb-2">Market Potential</h3>
              <p className="text-gray-700">Kenya has an estimated unmet export potential of over <strong className="text-orange-600">USD 5.3 billion annually</strong>, with broader opportunities reaching nearly <strong className="text-orange-600">USD 10 billion</strong>. The strongest growth areas are in agriculture, processed foods, and value-added manufacturing.</p>
            </div>
          </div>
        </motion.div>

        {/* Unique Value Proposition */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <h2 className="text-4xl font-bold text-center mb-12">Why Choose Unis Bracas?</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaLeaf className="text-green-600 text-2xl" />
              </div>
              <h3 className="font-bold text-lg mb-2">Ethical Sourcing</h3>
              <p className="text-gray-600 text-sm">Direct from farmers, fair trade practices</p>
            </div>
            <div className="text-center bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaShieldAlt className="text-green-600 text-2xl" />
              </div>
              <h3 className="font-bold text-lg mb-2">Buy-Back Guarantee</h3>
              <p className="text-gray-600 text-sm">For unsold fresh products</p>
            </div>
            <div className="text-center bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaTruck className="text-green-600 text-2xl" />
              </div>
              <h3 className="font-bold text-lg mb-2">Cold Chain Logistics</h3>
              <p className="text-gray-600 text-sm">Reliable temperature-controlled supply chain</p>
            </div>
            <div className="text-center bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaAward className="text-green-600 text-2xl" />
              </div>
              <h3 className="font-bold text-lg mb-2">Quality Assurance</h3>
              <p className="text-gray-600 text-sm">GlobalG.A.P. & HACCP certified</p>
            </div>
          </div>
        </motion.div>

        {/* Target Markets Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="bg-gray-900 rounded-2xl p-8 mb-20 text-white"
        >
          <h2 className="text-3xl font-bold text-center mb-8">Our Global Reach</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2"><FaGlobe className="text-green-400" /> Export Markets</h3>
              <ul className="space-y-2 text-gray-300">
                <li>• 🇪🇺 Europe (UK, Germany, Netherlands, France)</li>
                <li>• 🇦🇪 Middle East (UAE, Saudi Arabia, Qatar, Kuwait)</li>
                <li>• 🇨🇳 Asia (China, India, Singapore, Malaysia)</li>
                <li>• 🇺🇸 North America (USA, Canada)</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2"><FaStore className="text-orange-400" /> Import Customers (Kenya)</h3>
              <ul className="space-y-2 text-gray-300">
                <li>• 🏪 Supermarkets & grocery chains</li>
                <li>• 📦 Wholesale distributors</li>
                <li>• 🍽️ Hotels, restaurants & catering companies</li>
                <li>• 🏭 Food processing companies</li>
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Growth Strategy Timeline */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <h2 className="text-4xl font-bold text-center mb-12">Our Growth Journey</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-lg border-t-4 border-green-500">
              <div className="text-3xl font-bold text-green-600 mb-2">1-2 Years</div>
              <h3 className="text-xl font-bold mb-3">Short-Term</h3>
              <ul className="space-y-2 text-gray-600 text-sm">
                <li>✓ Expand customer base in Kenya, East Africa, Europe & Middle East</li>
                <li>✓ Strengthen digital marketing campaigns</li>
                <li>✓ Increase partnerships with East African farmers</li>
              </ul>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg border-t-4 border-blue-500">
              <div className="text-3xl font-bold text-blue-600 mb-2">3-5 Years</div>
              <h3 className="text-xl font-bold mb-3">Medium-Term</h3>
              <ul className="space-y-2 text-gray-600 text-sm">
                <li>✓ Launch branded packaged products (UB Tea, UB Coffee)</li>
                <li>✓ Explore value-added processing</li>
                <li>✓ Establish regional distribution hubs</li>
              </ul>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg border-t-4 border-purple-500">
              <div className="text-3xl font-bold text-purple-600 mb-2">5+ Years</div>
              <h3 className="text-xl font-bold mb-3">Long-Term</h3>
              <ul className="space-y-2 text-gray-600 text-sm">
                <li>✓ Become a leading African export brand</li>
                <li>✓ Diversify into other agricultural commodities</li>
                <li>✓ Invest in sustainability certifications</li>
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20"
        >
          <div className="text-center bg-white p-6 rounded-xl shadow-lg">
            <div className="text-4xl font-bold text-green-600">2020</div>
            <p className="text-gray-500">Year Founded</p>
          </div>
          <div className="text-center bg-white p-6 rounded-xl shadow-lg">
            <div className="text-4xl font-bold text-green-600">15+</div>
            <p className="text-gray-500">Countries Served</p>
          </div>
          <div className="text-center bg-white p-6 rounded-xl shadow-lg">
            <div className="text-4xl font-bold text-green-600">50+</div>
            <p className="text-gray-500">Farm Partners</p>
          </div>
          <div className="text-center bg-white p-6 rounded-xl shadow-lg">
            <div className="text-4xl font-bold text-green-600">100%</div>
            <p className="text-gray-500">Quality Guarantee</p>
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center bg-gradient-to-r rounded-2xl p-12 text-white"
        >
      {/* CTA Section */}
      <div className="py-16 text-white" style={{ background: "linear-gradient(135deg, #1a1a1a, #2a2a2a)" }}>
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-3xl md:text-4xl font-bold mb-4">Ready to Partner With Us?</h3>
          <p className="text-gray-300 mb-8 text-lg">Join hands with Unis Bracas for reliable, quality agricultural trade</p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="/export" className="px-8 py-3 rounded-full font-semibold hover:shadow-xl transition inline-flex items-center gap-2 text-white" style={{ background: "#368803" }}>
              Export with Us →
            </a>
            <a href="/import" className="px-8 py-3 rounded-full font-semibold hover:shadow-xl transition inline-flex items-center gap-2 text-white" style={{ background: "#d6a649" }}>
              Import with Us →
            </a>
            <a href="https://wa.me/254722936335" target="_blank" className="px-8 py-3 rounded-full font-semibold hover:shadow-xl transition inline-flex items-center gap-2 text-white" style={{ background: "#25D366" }}>
              <FaWhatsapp /> Partner Enquiry
            </a>
          </div>
        </div>
      </div>
        </motion.div>
      </div>

    </div>
  );
};

export default About;
// Update the CTA section at the bottom of About page
