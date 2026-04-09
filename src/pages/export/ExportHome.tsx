import { useState } from 'react';
import { 
  FaTruck, FaShieldAlt, FaGlobe, FaLeaf, FaWhatsapp, 
  FaSeedling, FaChartLine, FaBox, FaSearch, FaChevronDown, FaChevronUp,
  FaArrowUp
} from 'react-icons/fa';
import Breadcrumb from '../../components/Breadcrumb';
import Footer from '../../components/Footer';

import avocadosImg from '../../assets/avocados.jpg';
import pineapplesImg from '../../assets/pineapples.jpg';
import coffeeImg from '../../assets/coffee.jpg';
import honeyImg from '../../assets/honey.jpg';
import cashewsImg from '../../assets/cashews.jpg';
import mangoPulpImg from '../../assets/mango-pulp.jpg';

const ExportHome = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [openFaq, setOpenFaq] = useState(null);
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Show/hide back to top button
  if (typeof window !== 'undefined') {
    window.addEventListener('scroll', () => {
      setShowBackToTop(window.scrollY > 300);
    });
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const products = [
    { name: 'Avocados', icon: '🥑', image: avocadosImg, origin: 'Kenya', varieties: 'Hass, Fuerte', season: 'March - September' },
    { name: 'Pineapples', icon: '🍍', image: pineapplesImg, origin: 'Kenya, Uganda', varieties: 'MD2, Sweet Gold', season: 'Year-round' },
    { name: 'Mango Pulp', icon: '🥭', image: mangoPulpImg, origin: 'Kenya, Tanzania', varieties: 'Aseptic, Organic', season: 'November - February' },
    { name: 'Coffee', icon: '☕', image: coffeeImg, origin: 'Kenya, Rwanda', varieties: 'Arabica, Robusta', season: 'October - December' },
    { name: 'Honey', icon: '🍯', image: honeyImg, origin: 'Kenya (Pokot)', varieties: 'Cactus Honey, Organic', season: 'Year-round' },
    { name: 'Cashew Nuts', icon: '🥜', image: cashewsImg, origin: 'Tanzania', varieties: 'Raw, Roasted', season: 'September - November' },
  ];

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.origin.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const faqs = [
    { q: "What is the minimum order quantity?", a: "Avocados: 1 pallet (500kg), Pineapples: 1 pallet (600 units), Mango Pulp: 20ft container, Coffee: 300 bags." },
    { q: "How do you ensure quality?", a: "100% inspection and grading at source with GlobalG.A.P. and HACCP certifications." },
    { q: "What shipping options are available?", a: "FOB Mombasa or CIF to any major port worldwide with cold chain logistics." },
    { q: "Do you offer buy-back guarantee?", a: "Yes! We offer buy-back guarantee on qualified orders to protect our partners." },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative h-96 bg-cover bg-center" style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.6)), url(${avocadosImg})` }}>
        <div className="relative h-full flex items-center">
          <div className="container mx-auto px-4">
            <Breadcrumb />
            <h1 className="text-5xl font-bold text-white mb-4">Export Services</h1>
            <p className="text-xl text-white/90">Taking East Africa's finest products to global markets</p>
          </div>
        </div>
      </div>

      {/* Navigation Cards */}
      <div className="container mx-auto px-4 -mt-16 relative z-20">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {[
            { name: 'Products', icon: <FaBox />, color: 'green', link: '#products' },
            { name: 'Process', icon: <FaTruck />, color: 'blue', link: '#process' },
            { name: 'Quality', icon: <FaShieldAlt />, color: 'purple', link: '#quality' },
            { name: 'FAQs', icon: <FaLeaf />, color: 'orange', link: '#faqs' },
            { name: 'Enquire', icon: <FaWhatsapp />, color: 'green', link: '#enquire' },
          ].map((item, idx) => (
            <a key={idx} href={item.link} className="bg-white rounded-xl shadow-lg p-4 text-center hover:shadow-xl transition hover:-translate-y-1">
              <div className={`w-12 h-12 bg-${item.color}-100 rounded-full flex items-center justify-center mx-auto mb-3`}>
                <div className={`text-${item.color}-600 text-xl`}>{item.icon}</div>
              </div>
              <h3 className="font-bold">{item.name}</h3>
              <p className="text-xs text-gray-500 mt-1">Click to explore</p>
            </a>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        {/* Market Potential */}
        <div className="bg-amber-50 border-l-4 border-orange-500 p-6 rounded-lg mb-12">
          <div className="flex items-start gap-4">
            <FaChartLine className="text-orange-600 text-3xl" />
            <div>
              <h3 className="font-bold text-lg">Market Potential</h3>
              <p>Kenya has unmet export potential of <strong>USD 5.3 billion annually</strong>, reaching nearly <strong>USD 10 billion</strong>.</p>
            </div>
          </div>
        </div>

        {/* Products Section with Search */}
        <div id="products" className="mb-16">
          <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
            <h2 className="text-3xl font-bold flex items-center gap-2">
              <FaSeedling className="text-green-600" /> Our Export Products
            </h2>
            <div className="relative w-full md:w-96">
              <FaSearch className="absolute left-3 top-3 text-gray-400" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500"
              />
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((p, i) => (
              <div key={i} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition">
                <img src={p.image} className="w-full h-48 object-cover" />
                <div className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-2xl">{p.icon}</span>
                    <h3 className="text-xl font-bold">{p.name}</h3>
                  </div>
                  <p className="text-gray-600 text-sm"><strong>Origin:</strong> {p.origin}</p>
                  <p className="text-gray-600 text-sm"><strong>Varieties:</strong> {p.varieties}</p>
                  <p className="text-gray-600 text-sm mb-3"><strong>Season:</strong> {p.season}</p>
                  <a href="#enquire" className="block bg-green-600 text-white text-center py-2 rounded-lg hover:bg-green-700">Enquire Now →</a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Process Section */}
        <div id="process" className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-center">Our Export Process</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {['Consultation', 'Sourcing', 'Quality Control', 'Packaging', 'Logistics', 'Delivery'].map((step, i) => (
              <div key={i} className="bg-white p-6 rounded-xl shadow-lg text-center">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-green-600 font-bold">{i+1}</span>
                </div>
                <h3 className="font-bold">{step}</h3>
              </div>
            ))}
          </div>
        </div>

        {/* Quality Section */}
        <div id="quality" className="bg-green-50 rounded-2xl p-8 mb-16">
          <h2 className="text-3xl font-bold mb-6 text-center">Why Choose Us</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center"><FaShieldAlt className="text-green-600 text-4xl mx-auto mb-2" /><h3 className="font-bold">Quality</h3><p className="text-sm">100% inspection</p></div>
            <div className="text-center"><FaTruck className="text-green-600 text-4xl mx-auto mb-2" /><h3 className="font-bold">Logistics</h3><p className="text-sm">Cold chain</p></div>
            <div className="text-center"><FaLeaf className="text-green-600 text-4xl mx-auto mb-2" /><h3 className="font-bold">Sustainable</h3><p className="text-sm">Ethical sourcing</p></div>
            <div className="text-center"><FaGlobe className="text-green-600 text-4xl mx-auto mb-2" /><h3 className="font-bold">Global</h3><p className="text-sm">15+ countries</p></div>
          </div>
        </div>

        {/* FAQs Section */}
        <div id="faqs" className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-center">FAQs</h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white rounded-xl shadow-lg overflow-hidden">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full px-6 py-4 flex justify-between items-center hover:bg-gray-50">
                  <span className="font-semibold">{faq.q}</span>
                  {openFaq === i ? <FaChevronUp /> : <FaChevronDown />}
                </button>
                {openFaq === i && <div className="px-6 py-4 bg-gray-50 border-t text-gray-600">{faq.a}</div>}
              </div>
            ))}
          </div>
        </div>

        {/* Enquiry Section */}
        <div id="enquire" className="text-center bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-3xl font-bold mb-4">Ready to Export?</h2>
          <p className="text-gray-600 mb-6">Get competitive pricing and detailed product information</p>
          <a href="https://wa.me/254700000000?text=I'm%20interested%20in%20your%20EXPORT%20services" target="_blank" className="bg-green-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-green-700 inline-flex items-center gap-2">
            <FaWhatsapp /> Export Enquiry →
          </a>
        </div>
      </div>

      <Footer />

      {/* Back to Top Button */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-24 right-6 bg-green-600 text-white p-3 rounded-full shadow-lg hover:bg-green-700 transition z-50"
        >
          <FaArrowUp className="text-xl" />
        </button>
      )}
    </div>
  );
};

export default ExportHome;
