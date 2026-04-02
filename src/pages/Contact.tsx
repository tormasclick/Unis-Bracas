import { useState } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPhone, faEnvelope, faMapMarkerAlt, faClock, faPaperPlane, faUser, faBuilding } from '@fortawesome/free-solid-svg-icons';
import { motion } from "framer-motion";
import nairobiSkyline from "@/assets/Nairobi_skyline_image_202604021404.jpeg";

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", company: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: "", email: "", phone: "", company: "", message: "" });
      setTimeout(() => setIsSubmitted(false), 3000);
    }, 1500);
  };

  return (
    <div className="min-h-screen">
      <section className="relative h-[400px] flex items-center justify-center">
        <img src={nairobiSkyline} alt="Nairobi Skyline" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 text-center text-white">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
          <p className="text-lg max-w-2xl mx-auto px-4">Get in touch with our team for inquiries and partnerships</p>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }}>
              <h2 className="text-3xl font-bold mb-6">Get In Touch</h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition"><div className="w-12 h-12 bg-gradient-to-br from-[#e69c34] to-[#d48a24] rounded-full flex items-center justify-center"><FontAwesomeIcon icon={faMapMarkerAlt} className="text-white text-xl" /></div><div><h3 className="font-semibold mb-1">Visit Us</h3><p className="text-gray-600">123 Business Street, Nairobi, Kenya</p></div></div>
                <div className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition"><div className="w-12 h-12 bg-gradient-to-br from-[#e69c34] to-[#d48a24] rounded-full flex items-center justify-center"><FontAwesomeIcon icon={faPhone} className="text-white text-xl" /></div><div><h3 className="font-semibold mb-1">Call Us</h3><p className="text-gray-600">+254 722 936335</p></div></div>
                <div className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition"><div className="w-12 h-12 bg-gradient-to-br from-[#e69c34] to-[#d48a24] rounded-full flex items-center justify-center"><FontAwesomeIcon icon={faEnvelope} className="text-white text-xl" /></div><div><h3 className="font-semibold mb-1">Email Us</h3><p className="text-gray-600">info@unisbracas.com</p></div></div>
                <div className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition"><div className="w-12 h-12 bg-gradient-to-br from-[#e69c34] to-[#d48a24] rounded-full flex items-center justify-center"><FontAwesomeIcon icon={faClock} className="text-white text-xl" /></div><div><h3 className="font-semibold mb-1">Working Hours</h3><p className="text-gray-600">Monday - Friday: 9:00 AM - 6:00 PM</p></div></div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="bg-white rounded-2xl shadow-xl p-8">
              {isSubmitted ? (<div className="text-center py-12"><div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4"><FontAwesomeIcon icon={faPaperPlane} className="text-green-600 text-3xl" /></div><h3 className="text-2xl font-bold text-gray-800 mb-2">Message Sent!</h3><p className="text-gray-600">Thank you for contacting us. We'll get back to you soon.</p></div>) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div><label className="block text-gray-700 mb-2 font-medium"><FontAwesomeIcon icon={faUser} className="mr-2 text-[#e69c34]" /> Name *</label><input type="text" required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full px-5 py-3 border-2 border-gray-200 rounded-full focus:outline-none focus:border-[#e69c34] focus:ring-2 focus:ring-[#e69c34]/20 transition-all" placeholder="Your full name" /></div>
                  <div><label className="block text-gray-700 mb-2 font-medium"><FontAwesomeIcon icon={faEnvelope} className="mr-2 text-[#e69c34]" /> Email *</label><input type="email" required value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full px-5 py-3 border-2 border-gray-200 rounded-full focus:outline-none focus:border-[#e69c34] focus:ring-2 focus:ring-[#e69c34]/20 transition-all" placeholder="your@email.com" /></div>
                  <div><label className="block text-gray-700 mb-2 font-medium"><FontAwesomeIcon icon={faPhone} className="mr-2 text-[#e69c34]" /> Phone *</label><input type="tel" required value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className="w-full px-5 py-3 border-2 border-gray-200 rounded-full focus:outline-none focus:border-[#e69c34] focus:ring-2 focus:ring-[#e69c34]/20 transition-all" placeholder="+254 XXX XXX XXX" /></div>
                  <div><label className="block text-gray-700 mb-2 font-medium"><FontAwesomeIcon icon={faBuilding} className="mr-2 text-[#e69c34]" /> Company</label><input type="text" value={formData.company} onChange={(e) => setFormData({...formData, company: e.target.value})} className="w-full px-5 py-3 border-2 border-gray-200 rounded-full focus:outline-none focus:border-[#e69c34] focus:ring-2 focus:ring-[#e69c34]/20 transition-all" placeholder="Your company name" /></div>
                  <div><label className="block text-gray-700 mb-2 font-medium">Message *</label><textarea rows={4} required value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} className="w-full px-5 py-3 border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-[#e69c34] focus:ring-2 focus:ring-[#e69c34]/20 transition-all" placeholder="Tell us about your inquiry..."></textarea></div>
                  <button type="submit" disabled={isSubmitting} className="w-full bg-gradient-to-r from-[#e69c34] to-[#d48a24] hover:from-[#d48a24] hover:to-[#c07820] text-white py-3 rounded-full font-semibold transition-all transform hover:scale-105 shadow-lg flex items-center justify-center gap-2 disabled:opacity-50">{isSubmitting ? "Sending..." : "Send Message"} <FontAwesomeIcon icon={faPaperPlane} /></button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
