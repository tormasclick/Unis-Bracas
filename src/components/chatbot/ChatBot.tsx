import { useState, useEffect, useRef, KeyboardEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getChatGroq, SYSTEM_PROMPT, HumanMessage, AIMessage, SystemMessage } from '@/lib/groq';

type Role = 'user' | 'assistant';

type Message = {
  id: string;
  role: Role;
  content: string;
};

const HAS_API_KEY = !!import.meta.env.VITE_GROQ_API_KEY;

const NO_KEY_MESSAGE =
  "Our AI assistant isn't configured yet.\n\nYou can still reach us directly:\n📧 trade@unisbracas.com\n💬 WhatsApp: +254722936335\n\nWe respond within 24 hours!";

const WELCOME_MESSAGE: Message = {
  id: 'welcome',
  role: 'assistant',
  content: HAS_API_KEY
    ? "Hello! I'm your AI trade assistant at Unis Bracas.\n\nWe specialize in:\n EXPORTING premium East African produce\n IMPORTING fresh fruits for the Kenyan market\n\n Unique advantage: Buy-back guarantee!\n\nHow can I assist you today?"
    : NO_KEY_MESSAGE,
};

const QUICK_SUGGESTIONS = [
  'Tell me about your export services',
  'What fruits do you import?',
  'How does the buy-back guarantee work?',
  'How do I contact your team?',
];

const TypingDots = () => (
  <div className="flex space-x-1 py-1">
    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:150ms]" />
    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:300ms]" />
  </div>
);

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  useEffect(() => {
    if (isOpen) {
      if (messages.length === 0) {
        setMessages([WELCOME_MESSAGE]);
      }
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [isOpen]);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isLoading) return;

    const userMessage: Message = { id: `user-${Date.now()}`, role: 'user', content: trimmed };
    const assistantId = `assistant-${Date.now()}`;
    const assistantMessage: Message = { id: assistantId, role: 'assistant', content: '' };

    setMessages(prev => [...prev, userMessage, assistantMessage]);
    setInputValue('');

    // No API key — reply immediately with contact details, no network call
    const client = getChatGroq();
    if (!client) {
      setMessages(prev =>
        prev.map(m =>
          m.id === assistantId ? { ...m, content: NO_KEY_MESSAGE } : m
        )
      );
      return;
    }

    setIsLoading(true);

    try {
      const history = messages
        .filter(m => m.id !== 'welcome')
        .map(m => (m.role === 'user' ? new HumanMessage(m.content) : new AIMessage(m.content)));

      const langchainMessages = [
        new SystemMessage(SYSTEM_PROMPT),
        ...history,
        new HumanMessage(trimmed),
      ];

      const stream = await client.stream(langchainMessages);

      for await (const chunk of stream) {
        const delta = typeof chunk.content === 'string' ? chunk.content : '';
        if (delta) {
          setMessages(prev =>
            prev.map(m => (m.id === assistantId ? { ...m, content: m.content + delta } : m))
          );
        }
      }
    } catch {
      setMessages(prev =>
        prev.map(m =>
          m.id === assistantId
            ? {
                ...m,
                content:
                  "Sorry, I'm having trouble connecting right now. Please email trade@unisbracas.com or WhatsApp +254722936335 for assistance.",
              }
            : m
        )
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage(inputValue);
    }
  };

  const lastMessageId = messages[messages.length - 1]?.id;
  const showSuggestions = messages.length === 1 && !isLoading;

  return (
    <>
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(true)}
        aria-label="Open chat"
        className="fixed bottom-6 right-6 bg-gradient-to-r from-green-500 to-emerald-500 text-white p-4 rounded-full shadow-2xl z-50 transition-all"
      >
        <div className="relative">
          <span className="text-2xl">💬</span>
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-green-300 rounded-full animate-ping" />
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full" />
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
            {/* Header */}
            <div className="bg-gradient-to-r from-green-600 to-emerald-600 p-4 text-white flex-shrink-0">
              <div className="flex justify-between items-center">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-300 rounded-full animate-pulse" />
                  <div>
                    <h3 className="font-semibold">Unis Bracas Assistant</h3>
                    <p className="text-xs opacity-90">AI-powered • Replies instantly</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  aria-label="Close chat"
                  className="hover:bg-white/20 p-1 rounded-lg transition"
                >
                  ✕
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gradient-to-b from-gray-50 to-white">
              {messages.map(msg => (
                <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[80%] p-3 rounded-2xl text-sm whitespace-pre-wrap ${
                      msg.role === 'user'
                        ? 'bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-br-none'
                        : 'bg-white border border-gray-200 shadow-sm rounded-bl-none'
                    }`}
                  >
                    {msg.content ? (
                      msg.content
                    ) : msg.role === 'assistant' && isLoading && msg.id === lastMessageId ? (
                      <TypingDots />
                    ) : null}
                  </div>
                </div>
              ))}

              {showSuggestions && HAS_API_KEY && (
                <div className="space-y-2">
                  {QUICK_SUGGESTIONS.map((suggestion, idx) => (
                    <motion.button
                      key={idx}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.08 }}
                      onClick={() => sendMessage(suggestion)}
                      className="block w-full text-left text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-2 rounded-lg transition font-medium"
                    >
                      {suggestion}
                    </motion.button>
                  ))}
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input — hidden when no API key is configured */}
            {HAS_API_KEY ? (
              <div className="border-t p-4 bg-white flex-shrink-0">
                <div className="flex space-x-2">
                  <input
                    ref={inputRef}
                    type="text"
                    value={inputValue}
                    onChange={e => setInputValue(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Type your message..."
                    disabled={isLoading}
                    className="flex-1 px-4 py-2 border rounded-full focus:outline-none focus:ring-2 focus:ring-green-500 text-sm disabled:opacity-50"
                  />
                  <button
                    onClick={() => sendMessage(inputValue)}
                    disabled={isLoading || !inputValue.trim()}
                    className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-4 py-2 rounded-full hover:shadow-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Send
                  </button>
                </div>
                <p className="text-xs text-gray-400 text-center mt-2">✨ Buy-back guarantee | AI-powered assistant</p>
              </div>
            ) : (
              <div className="border-t p-4 bg-white flex-shrink-0 text-center">
                <p className="text-xs text-gray-400">✨ Buy-back guarantee | Reach us anytime</p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ChatBot;
