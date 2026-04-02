import { useState } from "react";
import { X, Send } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  productName: string;
}

const InquiryModal = ({ isOpen, onClose, productName }: InquiryModalProps) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    quantity: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call - replace with your actual API endpoint
    setTimeout(() => {
      console.log("Inquiry submitted:", { product: productName, ...formData });
      setIsSubmitting(false);
      setIsSubmitted(true);
      
      // Reset form after 3 seconds
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({ name: "", email: "", phone: "", company: "", quantity: "", message: "" });
        onClose();
      }, 2000);
    }, 1500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/70"
          />
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="relative bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto"
          >
            <div className="sticky top-0 bg-[#e69c34] text-white p-4 rounded-t-2xl flex justify-between items-center">
              <h3 className="text-xl font-semibold">Inquiry: {productName}</h3>
              <button onClick={onClose} className="hover:opacity-80 transition">
                <X className="h-6 w-6" />
              </button>
            </div>
            
            {isSubmitted ? (
              <div className="p-8 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Send className="h-8 w-8 text-green-600" />
                </div>
                <h4 className="text-2xl font-bold text-gray-800 mb-2">Inquiry Sent!</h4>
                <p className="text-gray-600">Thank you for your interest. Our team will contact you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                <div>
                  <label className="block text-gray-700 mb-2">Name *</label>
                  <input 
                    type="text" 
                    required 
                    value={formData.name} 
                    onChange={(e) => setFormData({...formData, name: e.target.value})} 
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#e69c34] focus:ring-1 focus:ring-[#e69c34]"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-2">Email *</label>
                  <input 
                    type="email" 
                    required 
                    value={formData.email} 
                    onChange={(e) => setFormData({...formData, email: e.target.value})} 
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#e69c34] focus:ring-1 focus:ring-[#e69c34]"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-2">Phone *</label>
                  <input 
                    type="tel" 
                    required 
                    value={formData.phone} 
                    onChange={(e) => setFormData({...formData, phone: e.target.value})} 
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#e69c34] focus:ring-1 focus:ring-[#e69c34]"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-2">Company (Optional)</label>
                  <input 
                    type="text" 
                    value={formData.company} 
                    onChange={(e) => setFormData({...formData, company: e.target.value})} 
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#e69c34] focus:ring-1 focus:ring-[#e69c34]"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-2">Quantity Required</label>
                  <input 
                    type="text" 
                    value={formData.quantity} 
                    onChange={(e) => setFormData({...formData, quantity: e.target.value})} 
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#e69c34] focus:ring-1 focus:ring-[#e69c34]" 
                    placeholder="e.g., 1000 kg, 1 container, etc."
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-2">Additional Message</label>
                  <textarea 
                    rows={3} 
                    value={formData.message} 
                    onChange={(e) => setFormData({...formData, message: e.target.value})} 
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#e69c34] focus:ring-1 focus:ring-[#e69c34]"
                  />
                </div>
                <button 
                  type="submit" 
                  disabled={isSubmitting} 
                  className="w-full bg-[#e69c34] hover:bg-[#d48a24] text-white py-3 rounded-lg transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {isSubmitting ? "Sending..." : "Submit Inquiry"} 
                  <Send className="h-4 w-4" />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default InquiryModal;
