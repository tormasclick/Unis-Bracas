import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faQuestionCircle, faTruck, faCertificate, faPhone, faBox, faLeaf, faGlobe, faClock } from '@fortawesome/free-solid-svg-icons';
import heroBg from "@/assets/hero-bg.jpg";

const faqs = [
  { q: "What products do you export?", a: "We export premium coffee, honey, avocados, cashews, mango pulp, pineapples, and other agricultural products from Kenya, Tanzania, and East Africa.", icon: faBox },
  { q: "What products do you import?", a: "We import premium fruits including apples, oranges, grapes, and kiwi from South Africa, Egypt, Turkey, New Zealand, and Chile.", icon: faGlobe },
  { q: "Do you offer international shipping?", a: "Yes, we ship to over 50 countries worldwide with both air and sea freight options. We handle all logistics and documentation.", icon: faTruck },
  { q: "What quality certifications do you have?", a: "We are GAP, HACCP, and ISO 22000 certified, ensuring the highest quality standards. Our products are traceable from farm to customer.", icon: faCertificate },
  { q: "How can I place an order?", a: "You can contact us through our contact form, email, or phone to discuss your requirements. Our team will provide you with a quote and shipping options.", icon: faPhone },
  { q: "What are your minimum order quantities?", a: "Minimum order quantities vary by product. For exports, we typically require 1 container (20ft or 40ft). For imports, minimum orders start from 500kg.", icon: faBox },
  { q: "Do you offer samples?", a: "Yes, we offer sample orders for potential customers. Sample quantities and pricing can be arranged with our sales team.", icon: faLeaf },
  { q: "What payment terms do you accept?", a: "We accept Letter of Credit (L/C), Telegraphic Transfer (T/T), and flexible terms for established customers with good credit history.", icon: faClock },
];

const FAQs = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="min-h-screen">
      <section className="relative h-[400px] flex items-center justify-center">
        <img src={heroBg} alt="FAQs" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 text-center text-white">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Frequently Asked Questions</h1>
          <p className="text-lg max-w-2xl mx-auto px-4">Find answers to common questions about our services</p>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-3xl mx-auto px-4">
          {faqs.map((faq, index) => (
            <motion.div key={index} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: index * 0.05 }} viewport={{ once: true }} className="mb-4">
              <motion.button onClick={() => setOpenIndex(openIndex === index ? null : index)} className="w-full text-left p-5 bg-white rounded-xl shadow-md hover:shadow-lg transition-all flex items-center gap-4 border border-gray-100" whileHover={{ scale: 1.02 }}>
                <div className="w-12 h-12 bg-gradient-to-br from-[#e69c34] to-[#d48a24] rounded-full flex items-center justify-center text-white shadow-md">
                  <FontAwesomeIcon icon={faq.icon} className="h-5 w-5" />
                </div>
                <h3 className="font-semibold text-lg flex-1">{faq.q}</h3>
                <motion.div animate={{ rotate: openIndex === index ? 180 : 0 }} transition={{ duration: 0.3 }} className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center">
                  <svg className="w-4 h-4 text-[#e69c34]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                </motion.div>
              </motion.button>
              <AnimatePresence>
                {openIndex === index && (<motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden"><div className="p-6 bg-white rounded-xl mt-2 ml-4 border-l-4 border-[#e69c34] shadow-sm"><p className="text-gray-600 leading-relaxed">{faq.a}</p></div></motion.div>)}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default FAQs;
