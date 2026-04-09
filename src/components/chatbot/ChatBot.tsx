import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const navigate = useNavigate();

  const welcomeMessage = "Hello! 👋 I'm your trade assistant at Unis Bracas.\n\nWe specialize in:\n📦 EXPORTING premium East African produce\n🚚 IMPORTING fresh fruits for the Kenyan market\n\n✨ Unique advantage: Buy-back guarantee!\n\nHow can I assist you today?";

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setTimeout(() => startTyping(welcomeMessage), 500);
    }
  }, [isOpen]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const startTyping = (text) => {
    setIsTyping(true);
    let index = 0;
    const interval = setInterval(() => {
      if (index <= text.length) {
        const currentText = text.slice(0, index);
        setMessages(prev => {
          const lastMsg = prev[prev.length - 1];
          if (lastMsg && lastMsg.isTyping) {
            return [...prev.slice(0, -1), { ...lastMsg, text: currentText, isTyping: false }];
          }
          return [...prev, { id: Date.now(), text: currentText, isUser: false, isTyping: true }];
        });
        index++;
      } else {
        clearInterval(interval);
        setIsTyping(false);
        setMessages(prev => {
          const lastMsg = prev[prev.length - 1];
          if (lastMsg && lastMsg.isTyping) {
            return [...prev.slice(0, -1), { 
              ...lastMsg, 
              isTyping: false, 
              options: ['📦 Export Services', '🚚 Import Services', '✅ Buy-back Guarantee', '📧 General Inquiry']
            }];
          }
          return prev;
        });
      }
    }, 30);
  };

  const handleOption = (option) => {
    setMessages(prev => [...prev, { id: Date.now(), text: option, isUser: true }]);
    
    setTimeout(() => {
      if (option.includes('Export')) {
        startTyping("🌍 Excellent! We export avocados, pineapples, coffee, honey, cashews, and mango pulp from East Africa to Europe, Middle East, Asia & North America.\n\nWhat would you like to know?");
        setTimeout(() => {
          setMessages(prev => [...prev, {
            id: Date.now(),
            text: "",
            isUser: false,
            options: ['📋 View Export Process', '💰 Get Pricing', '📧 Contact Export Team']
          }]);
        }, 3000);
      } 
      else if (option.includes('Import')) {
        startTyping("🇰🇪 Perfect! We import apples, oranges, grapes, and kiwi from South Africa, Egypt, Turkey, Lebanon, New Zealand & Chile for the Kenyan market.\n\nWhat interests you?");
        setTimeout(() => {
          setMessages(prev => [...prev, {
            id: Date.now(),
            text: "",
            isUser: false,
            options: ['📋 View Import Process', '💰 Wholesale Pricing', '📧 Contact Import Team']
          }]);
        }, 3000);
      }
      else if (option.includes('Buy-back')) {
        startTyping("✅ Our Buy-Back Guarantee: We buy back unsold fresh products within the agreed timeframe! This protects our partners from inventory risk.\n\nEligible: Fresh fruits (apples, oranges, grapes, kiwi)\n\nWould you like to learn more?");
        setTimeout(() => {
          setMessages(prev => [...prev, {
            id: Date.now(),
            text: "",
            isUser: false,
            options: ['Yes, contact sales', 'Back to main menu']
          }]);
        }, 3500);
      }
    }, 500);
  };

  const handleAction = (action) => {
    if (action === '📋 View Export Process' || action === '📋 View Import Process') {
      navigate(action.includes('Export') ? '/export' : '/import');
      setIsOpen(false);
    } else if (action === '💰 Get Pricing' || action === '💰 Wholesale Pricing') {
      startTyping("For detailed pricing, please email trade@unisbracas.com or visit our contact page. Our team will respond within 24 hours!");
      setTimeout(() => {
        setMessages(prev => [...prev, {
          id: Date.now(),
          text: "",
          isUser: false,
          options: ['📧 Go to Contact Page', 'Back to main menu']
        }]);
      }, 3000);
    } else if (action === '📧 Contact Export Team' || action === '📧 Contact Import Team' || action === 'Yes, contact sales') {
      navigate('/contact');
      setIsOpen(false);
    } else if (action === '📧 Go to Contact Page') {
      navigate('/contact');
      setIsOpen(false);
    } else if (action === 'Back to main menu') {
      setMessages([]);
      startTyping(welcomeMessage);
    }
  };

  return (
    <>
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 bg-gradient-to-r from-green-500 to-emerald-500 text-white p-4 rounded-full shadow-2xl z-50 hover:shadow-3xl transition-all"
      >
        <div className="relative">
          <span className="text-2xl">💬</span>
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-green-300 rounded-full animate-ping"></span>
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full"></span>
        </div>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.9 }}
            className="fixed bottom-24 right-6 w-[420px] h-[650px] bg-white rounded-2xl shadow-2xl z-50 overflow-hidden flex flex-col"
          >
            <div className="bg-gradient-to-r from-green-600 to-emerald-600 p-4 text-white">
              <div className="flex justify-between items-center">
                <div className="flex items-center space-x-2">
                  <div className="relative">
                    <div className="w-3 h-3 bg-green-300 rounded-full animate-pulse"></div>
                  </div>
                  <div>
                    <h3 className="font-semibold">Unis Bracas Assistant</h3>
                    <p className="text-xs opacity-90">Online • Typically replies instantly</p>
                  </div>
                </div>
                <button onClick={() => setIsOpen(false)} className="hover:bg-white/20 p-1 rounded-lg">✕</button>
              </div>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gradient-to-b from-gray-50 to-white">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.isUser ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] p-3 rounded-2xl ${msg.isUser ? 'bg-gradient-to-r from-green-600 to-emerald-600 text-white' : 'bg-white border border-gray-200 shadow-sm'} ${msg.isUser ? 'rounded-br-none' : 'rounded-bl-none'}`}>
                    <p className="text-sm whitespace-pre-wrap">{msg.text || (msg.isTyping && '...')}</p>
                    {msg.options && (
                      <div className="mt-3 space-y-2">
                        {msg.options.map((opt, idx) => (
                          <motion.button
                            key={idx}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            onClick={() => msg.isUser ? handleAction(opt) : handleOption(opt)}
                            className="block w-full text-left text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-2 rounded-lg transition font-medium"
                          >
                            {opt}
                          </motion.button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white border border-gray-200 rounded-2xl p-3">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-150"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-300"></div>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
            
            <div className="border-t p-4 bg-white">
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleOption(inputValue)}
                  placeholder="Type your message..."
                  className="flex-1 px-4 py-2 border rounded-full focus:outline-none focus:ring-2 focus:ring-green-500 text-sm"
                />
                <button onClick={() => handleOption(inputValue)} className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-4 py-2 rounded-full hover:shadow-lg transition">
                  Send
                </button>
              </div>
              <p className="text-xs text-gray-400 text-center mt-2">✨ Buy-back guarantee | 24h response</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ChatBot;
