import { motion } from "framer-motion";
import { CheckCircle, Globe, Users, Target, Eye } from "lucide-react";
import aboutHero from "@/assets/about-hero.jpg";
import aboutWelcome from "@/assets/about-welcome.jpg";

const coreValues = [
  { icon: CheckCircle, title: "Excellence", desc: "We maintain the highest standards in everything we do, from sourcing to delivery" },
  { icon: Globe, title: "Sustainability", desc: "Environmental responsibility and ethical practices guide our operations" },
  { icon: Users, title: "Partnership", desc: "Building long-term relationships based on trust, reliability, and mutual growth" },
];

const About = () => {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative h-[400px] flex items-center justify-center">
        <img src={aboutHero} alt="About" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 text-center text-white">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            About Us
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg max-w-2xl mx-auto px-4"
          >
            Learn more about our journey and commitment to excellence
          </motion.p>
        </div>
      </section>

      {/* Welcome Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <img src={aboutWelcome} alt="Welcome" className="rounded-lg shadow-xl w-full" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold mb-4">Welcome to Unis Bracas</h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Your trusted source for premium agricultural exports. We specialize in delivering
                top-quality produce from Kenya & Tanzania /East Africa to global markets.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Founded in 2020, we have developed a reputation for high-quality products and
                excellent customer service. Our commitment to excellence, sustainability, and
                customer satisfaction sets us apart in the agricultural export industry.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Our Core Values</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {coreValues.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl p-6 text-center shadow-lg"
              >
                <div className="w-16 h-16 bg-[#e69c34]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon className="h-8 w-8 text-[#e69c34]" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                <p className="text-gray-600">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
