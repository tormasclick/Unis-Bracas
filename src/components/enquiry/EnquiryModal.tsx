import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaWhatsapp, FaTimes, FaCheck, FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, FaBox } from 'react-icons/fa';

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: 'export' | 'import';
}

const EnquiryModal = ({ isOpen, onClose, type }: EnquiryModalProps) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    location: '',
    product: '',
    quantity: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const products = type === 'export' 
    ? ['Avocados', 'Pineapples', 'Mango Pulp', 'Coffee', 'Honey', 'Cashew Nuts', 'Meat', 'Fresh Herbs']
    : ['Apples', 'Oranges', 'Grapes', 'Kiwi'];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `*New ${type.toUpperCase()} Enquiry*%0A%0A*Name:* ${formData.name}%0A*Email:* ${formData.email}%0A*Phone:* ${formData.phone}%0A*Location:* ${formData.location}%0A*Product:* ${formData.product}%0A*Quantity:* ${formData.quantity}%0A*Message:* ${formData.message}%0A%0A*Type:* ${type.toUpperCase()} Enquiry`;
    const whatsappUrl = `https://wa.me/254700000000?text=${message}`;
    window.open(whatsappUrl, '_blank');
    setSubmitted(true);
    setTimeout(() => {
      onClose();
      setStep(1);
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', location: '', product: '', quantity: '', message: '' });
    }, 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 50 }}
            className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-gradient-to-r from-green-600 to-emerald-600 text-white p-6 rounded-t-2xl">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-2xl font-bold">{type === 'export' ? '📦 Export Enquiry' : '🚚 Import Enquiry'}</h2>
                  <p className="text-green-100 mt-1">We'll respond within 24 hours</p>
                </div>
                <button onClick={onClose} className="hover:bg-white/20 p-2 rounded-full transition">
                  <FaTimes />
                </button>
              </div>
            </div>

            <div className="p-6">
              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Step Indicator */}
                  <div className="flex justify-between mb-6">
                    {[1, 2, 3].map((s) => (
                      <div key={s} className="flex-1 text-center">
                        <div className={`w-10 h-10 mx-auto rounded-full flex items-center justify-center ${step >= s ? 'bg-green-600 text-white' : 'bg-gray-200 text-gray-400'}`}>
                          {step > s ? <FaCheck /> : s}
                        </div>
                        <p className="text-xs mt-1 text-gray-500">
                          {s === 1 ? 'Contact Info' : s === 2 ? 'Product Details' : 'Review'}
                        </p>
                      </div>
                    ))}
                  </div>

                  {step === 1 && (
                    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
                      <div>
                        <label className="block text-sm font-semibold mb-2 flex items-center">
                          <FaUser className="mr-2 text-green-600" /> Full Name *
                        </label>
                        <input type="text" name="name" required value={formData.name} onChange={handleChange} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500" placeholder="John Doe" />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold mb-2 flex items-center">
                          <FaEnvelope className="mr-2 text-green-600" /> Email *
                        </label>
                        <input type="email" name="email" required value={formData.email} onChange={handleChange} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500" placeholder="john@example.com" />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold mb-2 flex items-center">
                          <FaPhone className="mr-2 text-green-600" /> Phone Number *
                        </label>
                        <input type="tel" name="phone" required value={formData.phone} onChange={handleChange} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500" placeholder="+254 700 000 000" />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold mb-2 flex items-center">
                          <FaMapMarkerAlt className="mr-2 text-green-600" /> Location *
                        </label>
                        <input type="text" name="location" required value={formData.location} onChange={handleChange} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500" placeholder="Nairobi, Kenya" />
                      </div>
                      <button type="button" onClick={() => setStep(2)} className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition">
                        Continue →
                      </button>
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
                      <div>
                        <label className="block text-sm font-semibold mb-2 flex items-center">
                          <FaBox className="mr-2 text-green-600" /> Product of Interest *
                        </label>
                        <select name="product" required value={formData.product} onChange={handleChange} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500">
                          <option value="">Select a product</option>
                          {products.map(p => <option key={p} value={p}>{p}</option>)}
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold mb-2">Quantity / Volume</label>
                        <input type="text" name="quantity" value={formData.quantity} onChange={handleChange} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500" placeholder="e.g., 500 kg, 1 container, 100 cartons" />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold mb-2">Additional Message</label>
                        <textarea name="message" rows={3} value={formData.message} onChange={handleChange} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500" placeholder="Any specific requirements..."></textarea>
                      </div>
                      <div className="flex gap-3">
                        <button type="button" onClick={() => setStep(1)} className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300 transition">
                          Back
                        </button>
                        <button type="button" onClick={() => setStep(3)} className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition">
                          Review →
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {step === 3 && (
                    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="space-y-4">
                      <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                        <h3 className="font-bold text-lg mb-3">Review Your Enquiry</h3>
                        <p><strong>Name:</strong> {formData.name}</p>
                        <p><strong>Email:</strong> {formData.email}</p>
                        <p><strong>Phone:</strong> {formData.phone}</p>
                        <p><strong>Location:</strong> {formData.location}</p>
                        <p><strong>Product:</strong> {formData.product || 'Not specified'}</p>
                        <p><strong>Quantity:</strong> {formData.quantity || 'Not specified'}</p>
                        <p><strong>Message:</strong> {formData.message || 'None'}</p>
                      </div>
                      <div className="flex gap-3">
                        <button type="button" onClick={() => setStep(2)} className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300 transition">
                          Back
                        </button>
                        <button type="submit" className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition flex items-center justify-center gap-2">
                          <FaWhatsapp /> Submit via WhatsApp
                        </button>
                      </div>
                    </motion.div>
                  )}
                </form>
              ) : (
                <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} className="text-center py-8">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <FaCheck className="w-10 h-10 text-green-600" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Enquiry Sent!</h3>
                  <p className="text-gray-600">Our team will contact you via WhatsApp shortly.</p>
                </motion.div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default EnquiryModal;
