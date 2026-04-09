import { FaWhatsapp } from 'react-icons/fa';
import { motion } from 'framer-motion';

interface WhatsAppButtonProps {
  phoneNumber?: string;
  message?: string;
}

const WhatsAppButton = ({ 
  phoneNumber = "254700000000", // Replace with actual number
  message = "Hello! I'm interested in your services." 
}: WhatsAppButtonProps) => {
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 left-6 z-50 bg-green-500 text-white p-4 rounded-full shadow-2xl hover:shadow-3xl transition-all group"
      style={{ boxShadow: '0 10px 25px -5px rgba(34, 197, 94, 0.4)' }}
    >
      <FaWhatsapp className="w-8 h-8 group-hover:scale-110 transition" />
      <span className="absolute -top-2 -right-2 w-3 h-3 bg-green-300 rounded-full animate-ping"></span>
    </motion.a>
  );
};

export default WhatsAppButton;
