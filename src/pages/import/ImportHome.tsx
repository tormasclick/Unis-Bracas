import { useState } from 'react';
import { 
  FaTruck, FaShieldAlt, FaWhatsapp, FaBox, FaChartLine, FaSearch, 
  FaStore, FaChevronDown, FaChevronUp, FaShoppingCart, FaArrowUp
} from 'react-icons/fa';
import Breadcrumb from '../../components/Breadcrumb';
import Footer from '../../components/Footer';

import applesImg from '../../assets/apples.jpg';
import orangesImg from '../../assets/oranges.jpg';
import grapesImg from '../../assets/grapes.jpg';
import kiwiImg from '../../assets/kiwi.jpg';

const ImportHome = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [openFaq, setOpenFaq] = useState(null);
  const [showBackToTop, setShowBackToTop] = useState(false);

  if (typeof window !== 'undefined') {
    window.addEventListener('scroll', () => {
      setShowBackToTop(window.scrollY > 300);
    });
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const products = [
    { name: 'Apples', icon: '🍎', image: applesImg, origin: 'South Africa, Turkey', varieties: 'Royal Gala, Fuji', packaging: '10kg, 15kg cartons' },
    { name: 'Oranges', icon: '🍊', image: orangesImg, origin: 'South Africa, Egypt', varieties: 'Navel, Valencia', packaging: '10kg, 15kg cartons' },
    { name: 'Grapes', icon: '🍇', image: grapesImg, origin: 'South Africa, Egypt, Lebanon', varieties: 'Red Globe', packaging: '5kg punnets' },
    { name: 'Kiwi', icon: '🥝', image: kiwiImg, origin: 'New Zealand, Chile', varieties: 'Hayward', packaging: '10kg cartons' },
  ];

  const shopProducts = [
    { name: 'Apples', icon: '🍎', image: applesImg, origin: 'South Africa', price: 350, unit: 'kg' },
    { name: 'Oranges', icon: '🍊', image: orangesImg, origin: 'Egypt', price: 300, unit: 'kg' },
    { name: 'Grapes', icon: '🍇', image: grapesImg, origin: 'South Africa', price: 500, unit: 'kg' },
    { name: 'Kiwi', icon: '🥝', image: kiwiImg, origin: 'Chile', price: 450, unit: 'kg' },
  ];

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.origin.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredShopProducts = shopProducts.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.origin.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const faqs = [
    { q: "Minimum order quantity for bulk?", a: "Minimum bulk order is 1 carton (10-15 kg). Volume discounts available for 50+ cartons." },
    { q: "How does buy-back guarantee work?", a: "We buy back unsold fresh products within agreed timeframe at original price." },
    { q: "Do you offer delivery?", a: "Yes, cold-chain delivery to Nairobi and major towns in Kenya." },
    { q: "Can I buy small quantities?", a: "Yes! Visit our Shop section below to buy smaller quantities for personal use." },
  ];

  const openWhatsApp = (product, type) => {
    const message = `I'm interested in ${product.name} (${type === 'bulk' ? 'BULK ORDER' : 'RETAIL PURCHASE'})%0AProduct: ${product.name}%0AOrigin: ${product.origin}%0APlease send me more information.`;
    window.open(`https://wa.me/254700000000?text=${message}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="relative h-96 bg-cover bg-center" style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.6)), url(${orangesImg})` }}>
        <div className="relative h-full flex items-center">
          <div className="container mx-auto px-4">
            <Breadcrumb />
            <h1 className="text-5xl font-bold text-white mb-4">Import Services</h1>
            <p className="text-xl text-white/90">Premium fruits for the Kenyan market - Bulk orders & Retail available</p>
          </div>
        </div>
      </div>

      {/* Navigation Cards */}
      <div className="container mx-auto px-4 -mt-16 relative z-20">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
          {[
            { name: 'Products', icon: <FaBox />, color: 'orange', link: '#products' },
            { name: 'Process', icon: <FaTruck />, color: 'blue', link: '#process' },
            { name: 'Buy-back', icon: <FaShieldAlt />, color: 'green', link: '#buyback' },
            { name: 'Shop', icon: <FaShoppingCart />, color: 'pink', link: '#shop' },
            { name: 'FAQs', icon: <FaStore />, color: 'purple', link: '#faqs' },
            { name: 'Enquire', icon: <FaWhatsapp />, color: 'green', link: '#enquire' },
          ].map((item, idx) => (
            <a key={idx} href={item.link} className="bg-white rounded-xl shadow-lg p-4 text-center hover:shadow-xl transition hover:-translate-y-1">
              <div className={`w-12 h-12 bg-${item.color}-100 rounded-full flex items-center justify-center mx-auto mb-3`}>
                <div className={`text-${item.color}-600 text-xl`}>{item.icon}</div>
              </div>
              <h3 className="font-bold text-sm">{item.name}</h3>
              <p className="text-xs text-gray-500 mt-1">Click to explore</p>
            </a>
          ))}
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Market Potential */}
        <div className="bg-amber-50 border-l-4 border-orange-500 p-6 rounded-lg mb-12">
          <div className="flex gap-4">
            <FaChartLine className="text-orange-600 text-3xl" />
            <div><p>Kenya imports <strong>thousands of tons</strong> of apples, oranges, and grapes annually.</p></div>
          </div>
        </div>

        {/* Bulk Products Section with Search - Same style as Export */}
        <div id="products" className="mb-16">
          <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
            <h2 className="text-3xl font-bold flex items-center gap-2">
              <FaBox className="text-orange-600" /> Our Import Products (Bulk Orders)
            </h2>
            <div className="relative w-full md:w-96">
              <FaSearch className="absolute left-3 top-3 text-gray-400" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500"
              />
            </div>
          </div>
          
          {filteredProducts.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-xl">
              <p className="text-gray-500">No products found matching "{searchQuery}"</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredProducts.map((p, i) => (
                <div key={i} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition group">
                  <div className="h-48 overflow-hidden">
                    <img src={p.image} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
                  </div>
                  <div className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-2xl">{p.icon}</span>
                      <h3 className="text-xl font-bold">{p.name}</h3>
                    </div>
                    <p className="text-gray-600 text-sm"><strong>Origin:</strong> {p.origin}</p>
                    <p className="text-gray-600 text-sm"><strong>Varieties:</strong> {p.varieties}</p>
                    <p className="text-gray-600 text-sm mb-3"><strong>Packaging:</strong> {p.packaging}</p>
                    <a href="#enquire" className="block bg-orange-600 text-white text-center py-2 rounded-lg hover:bg-orange-700 transition">
                      Bulk Enquiry →
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Shop Section - Right after Products with Two CTAs */}
        <div id="shop" className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-center flex items-center justify-center gap-2">
            <FaShoppingCart className="text-green-600" /> Shop Small Quantities (Retail)
          </h2>
          <p className="text-center text-gray-600 mb-8">Buy fresh imported fruits for your home or small business - Pay on delivery available in Nairobi</p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredShopProducts.map((p, i) => (
              <div key={i} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition group">
                <div className="h-48 overflow-hidden">
                  <img src={p.image} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
                </div>
                <div className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-2xl">{p.icon}</span>
                    <h3 className="text-xl font-bold">{p.name}</h3>
                  </div>
                  <p className="text-gray-600 text-sm"><strong>Origin:</strong> {p.origin}</p>
                  <p className="text-green-600 font-bold text-lg mt-2">KES {p.price} / {p.unit}</p>
                  
                  {/* Two CTAs for Shop */}
                  <div className="flex gap-2 mt-3">
                    <a href="#enquire" 
                       onClick={() => openWhatsApp(p, 'retail')}
                       className="flex-1 bg-green-600 text-white text-center py-2 rounded-lg hover:bg-green-700 transition text-sm flex items-center justify-center gap-1">
                      <FaWhatsapp className="text-sm" /> Buy Now
                    </a>
                    <button 
                      onClick={() => alert('Checkout will be available with WooCommerce integration soon! For now, please use "Buy Now" to order via WhatsApp.')}
                      className="flex-1 bg-gray-100 text-gray-700 py-2 rounded-lg hover:bg-gray-200 transition text-sm">
                      Add to Cart
                    </button>
                  </div>
                  <p className="text-xs text-gray-400 text-center mt-2">Free delivery in Nairobi on orders over KES 2,000</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Process */}
        <div id="process" className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-center">Bulk Import Process</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {['Place Order', 'Sourcing', 'Quality Check', 'Cold Chain', 'Delivery', 'Buy-back'].map((step, i) => (
              <div key={i} className="bg-white p-6 rounded-xl shadow-lg text-center">
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-orange-600 font-bold">{i+1}</span>
                </div>
                <h3 className="font-bold">{step}</h3>
              </div>
            ))}
          </div>
        </div>

        {/* Buy-back */}
        <div id="buyback" className="bg-green-50 border-2 border-green-200 rounded-2xl p-8 mb-16">
          <div className="flex items-center gap-4 mb-4"><FaShieldAlt className="text-green-600 text-5xl" /><h2 className="text-3xl font-bold">Buy-Back Guarantee</h2></div>
          <p className="text-gray-700 mb-6">If your imported fresh produce doesn't sell within agreed timeframe, we buy it back at original price!</p>
          <div className="grid md:grid-cols-4 gap-3">
            <div className="bg-white p-3 rounded-lg">✓ Protects inventory risk</div>
            <div className="bg-white p-3 rounded-lg">✓ Quality confidence</div>
            <div className="bg-white p-3 rounded-lg">✓ Fresh fruits eligible</div>
            <div className="bg-white p-3 rounded-lg">✓ Flexible terms</div>
          </div>
        </div>

        {/* Volume Discounts */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-16">
          <h2 className="text-3xl font-bold mb-8 text-center">Volume Discounts (Bulk Orders)</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-6 bg-gray-50 rounded-lg text-center"><div className="text-4xl font-bold text-orange-600">1-50</div><div>Cartons</div><div className="text-green-600 mt-2">Standard Wholesale</div></div>
            <div className="p-6 bg-gray-50 rounded-lg text-center"><div className="text-4xl font-bold text-orange-600">51-200</div><div>Cartons</div><div className="text-green-600 mt-2">5% Discount</div></div>
            <div className="p-6 bg-gray-50 rounded-lg text-center"><div className="text-4xl font-bold text-orange-600">200+</div><div>Cartons</div><div className="text-green-600 mt-2">Custom Pricing</div></div>
          </div>
        </div>

        {/* FAQs */}
        <div id="faqs" className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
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

        {/* Enquiry for Bulk Orders */}
        <div id="enquire" className="text-center bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-3xl font-bold mb-4">Need Bulk Order?</h2>
          <p className="text-gray-600 mb-6">Contact our import team for wholesale pricing and large quantity orders</p>
          <a href="https://wa.me/254700000000?text=I'm%20interested%20in%20bulk%20IMPORT%20order" target="_blank" className="bg-orange-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-orange-700 inline-flex items-center gap-2">
            <FaWhatsapp /> Bulk Enquiry →
          </a>
        </div>
      </div>

      <Footer />

      {/* Back to Top Button */}
      {showBackToTop && (
        <button onClick={scrollToTop} className="fixed bottom-24 right-6 bg-orange-600 text-white p-3 rounded-full shadow-lg hover:bg-orange-700 transition z-50 animate-bounce">
          <FaArrowUp className="text-xl" />
        </button>
      )}
    </div>
  );
};

export default ImportHome;
