import { motion } from "framer-motion";
import HeroSlider from "../components/HeroSlider";
import AnimatedStats from "../components/AnimatedStats";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTruck, faGlobe, faLeaf, faChartLine } from '@fortawesome/free-solid-svg-icons';
import aboutWelcome from "../assets/about-welcome.jpg";
import coffee from "../assets/coffee.jpg";

const Index = () => {
  const features = [
    { icon: faGlobe, title: "Global Reach", description: "Operating in over 50 countries worldwide" },
    { icon: faTruck, title: "Fast Shipping", description: "Reliable and efficient logistics network" },
    { icon: faLeaf, title: "Eco-Friendly", description: "Sustainable business practices" },
    { icon: faChartLine, title: "Market Leaders", description: "Industry experts since 2005" }
  ];

  return (
    <div className="min-h-screen">
      <HeroSlider />
      
      {/* Animated Stats Section */}
      <AnimatedStats />

      {/* About Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-12 items-center"
          >
            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <img src={aboutWelcome} alt="About Us" className="rounded-lg shadow-xl w-full" />
            </motion.div>
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Welcome to Our Company</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                We are a leading provider of premium agricultural products, specializing in exports and imports 
                of high-quality goods from around the world. With years of experience in the industry, we have 
                built a reputation for excellence and reliability.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Our commitment to quality and customer satisfaction has made us a trusted partner for businesses 
                across the globe. We take pride in delivering exceptional products that meet the highest standards.
              </p>
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-[#e69c34] hover:bg-[#d48a24] text-white px-6 py-3 rounded-full transition-colors"
              >
                Learn More
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Why Choose Us</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Experience excellence with our premium services</p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(0,0,0,0.1)" }}
                viewport={{ once: true }}
                className="bg-white rounded-xl p-6 text-center shadow-lg hover:shadow-xl transition-all"
              >
                <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FontAwesomeIcon icon={feature.icon} className="text-[#e69c34] text-2xl" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Preview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Our Premium Products</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Discover our range of high-quality agricultural products</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              whileHover={{ y: -10, scale: 1.02 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl overflow-hidden shadow-lg"
            >
              <img src={coffee} alt="Coffee" className="w-full h-64 object-cover" />
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">Premium Coffee</h3>
                <p className="text-gray-600 mb-4">High-quality Arabica beans from Ethiopia</p>
                <button className="w-full bg-[#e69c34] hover:bg-[#d48a24] text-white py-2 rounded-full transition-colors">
                  View Product
                </button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              whileHover={{ y: -10, scale: 1.02 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl overflow-hidden shadow-lg"
            >
              <img src="/src/assets/cashews.jpg" alt="Cashews" className="w-full h-64 object-cover" />
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">Premium Cashews</h3>
                <p className="text-gray-600 mb-4">High-quality cashews from Kenya</p>
                <button className="w-full bg-[#e69c34] hover:bg-[#d48a24] text-white py-2 rounded-full transition-colors">
                  View Product
                </button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              whileHover={{ y: -10, scale: 1.02 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl overflow-hidden shadow-lg"
            >
              <img src="/src/assets/honey.jpg" alt="Honey" className="w-full h-64 object-cover" />
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">Pure Honey</h3>
                <p className="text-gray-600 mb-4">Organic honey from wild flowers</p>
                <button className="w-full bg-[#e69c34] hover:bg-[#d48a24] text-white py-2 rounded-full transition-colors">
                  View Product
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
