"use client";

import React, { useState, useEffect, useRef } from "react";
import { MessageSquare, X, Send, Sparkles, Phone, Scissors, Calendar, Clock } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ChatMessage {
  sender: "bot" | "user";
  text: string;
  timestamp: Date;
}

export const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Initialize welcome message
  useEffect(() => {
    setMessages([
      {
        sender: "bot",
        text: "Namaste! Welcome to Aura Bridal Concierge. How may our design karigars assist your wedding fashion preparations today?",
        timestamp: new Date()
      }
    ]);
  }, []);

  // Auto-scroll to bottom of chat
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping]);

  const handleSuggestionClick = (suggestion: string) => {
    addUserMessage(suggestion);
    simulateBotResponse(suggestion);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const userText = inputText.trim();
    addUserMessage(userText);
    setInputText("");
    simulateBotResponse(userText);
  };

  const addUserMessage = (text: string) => {
    setMessages((prev) => [
      ...prev,
      { sender: "user", text, timestamp: new Date() }
    ]);
  };

  const simulateBotResponse = (userText: string) => {
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      let botResponse = "";
      const text = userText.toLowerCase();

      // Order ID pattern search (e.g. AB-123456)
      const orderIdMatch = userText.match(/AB-\d{6}/i);

      if (orderIdMatch) {
        const matchedId = orderIdMatch[0].toUpperCase();
        const storedOrders = localStorage.getItem("aura_bridal_orders");
        let foundOrder = null;

        if (storedOrders) {
          try {
            const parsedOrders = JSON.parse(storedOrders);
            foundOrder = parsedOrders.find((o: any) => o.orderId === matchedId);
          } catch (e) {
            console.error(e);
          }
        }

        if (foundOrder) {
          botResponse = `We located Order **${matchedId}**! It is currently in the **${foundOrder.status}** phase.\n\nOur master tailors are verifying measurements and applying hand-embroidery. You can check detailed timelines on your dashboard portal.`;
        } else {
          botResponse = `We searched our registry but couldn't locate Order **${matchedId}**. Please verify the ID or check that you are signed in on your patron account.`;
        }
      } else if (text.includes("track") || text.includes("order status")) {
        botResponse = "To query your order, please type your Order ID directly (formatted as **AB-XXXXXX**). You can also view active timelines under the 'Couture Tracking' tab in your dashboard.";
      } else if (text.includes("store") || text.includes("hour") || text.includes("flagship") || text.includes("location")) {
        botResponse = "Our flagship showrooms coordinates:\n\n📍 **Delhi Atelier**: Palace Mansion Walk, Chanakyapuri (11:00 AM - 8:00 PM IST)\n\n📍 **Mumbai Salon**: Taj Mansion, Colaba Causeway (11:00 AM - 8:30 PM IST)\n\nFeel free to drop in or book a private trunk show consultation.";
      } else if (text.includes("sizing") || text.includes("measure") || text.includes("fit")) {
        botResponse = "For bespoke configurations, our master tailors schedule a detailed virtual measurement validation call after checkout. We adjust patterns to match chest, waist, shoulder, and posture ratios to assure royal styling.";
      } else if (text.includes("fabric") || text.includes("swatch") || text.includes("material")) {
        botResponse = "Aura Bridal garments are cut from Banarasi raw silk dupion, micro-velvet, and heavy brocade. We can dispatch a packet of fabric swatches to your address so you can inspect textures and gold tilla colors under natural lighting.";
      } else {
        botResponse = "Namaste! Our concierge karigars have received your inquiry and will follow up with you shortly via email. You can also reach our private sales line directly at atelier@aurabridal.com.";
      }

      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: botResponse, timestamp: new Date() }
      ]);
    }, 1200);
  };

  const suggestions = [
    { text: "Track My Order", icon: Clock },
    { text: "Flagship Store Hours", icon: Calendar },
    { text: "Bespoke Sizing help", icon: Scissors },
    { text: "Fabric Customization", icon: Sparkles }
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50 font-poppins">
      <AnimatePresence>
        {/* Chat window panel */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ duration: 0.3 }}
            className="bg-white border border-gold/30 rounded-lg shadow-2xl w-80 sm:w-96 h-[30rem] flex flex-col justify-between overflow-hidden mb-4"
          >
            {/* Header */}
            <div className="bg-maroon text-white p-4 border-b border-gold/20 flex justify-between items-center relative">
              <div className="absolute inset-0 bg-palace-pattern opacity-5 pointer-events-none" />
              <div className="flex items-center gap-2 relative z-10">
                <div className="w-8 h-8 rounded-full bg-gold/15 border border-gold flex items-center justify-center text-gold">
                  <Sparkles size={16} />
                </div>
                <div>
                  <h4 className="font-cormorant text-sm font-bold tracking-widest uppercase">Atelier Concierge</h4>
                  <span className="text-[8px] text-white/50 tracking-wider block">Online Assistance</span>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white/60 hover:text-white transition-colors relative z-10"
              >
                <X size={18} />
              </button>
            </div>

            {/* Message Area */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-ivory/20">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] rounded p-3 text-xs tracking-wide leading-relaxed shadow-sm ${
                      msg.sender === "user"
                        ? "bg-burgundy text-white rounded-br-none"
                        : "bg-white text-black border border-black/5 rounded-bl-none font-light"
                    }`}
                  >
                    {/* Parse markdown bold formatting in chat bubble */}
                    {msg.text.split("\n\n").map((paragraph, pIdx) => (
                      <p key={pIdx} className={pIdx > 0 ? "mt-1.5" : ""}>
                        {paragraph.split("**").map((chunk, cIdx) => 
                          cIdx % 2 === 1 ? <strong key={cIdx} className="text-gold font-semibold">{chunk}</strong> : chunk
                        )}
                      </p>
                    ))}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white border border-black/5 rounded rounded-bl-none p-3 flex gap-1 items-center">
                    <span className="w-1.5 h-1.5 bg-gold rounded-full animate-bounce" />
                    <span className="w-1.5 h-1.5 bg-gold rounded-full animate-bounce [animation-delay:0.2s]" />
                    <span className="w-1.5 h-1.5 bg-gold rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>

            {/* Suggestions Chips & Input */}
            <div className="p-3 border-t border-black/5 space-y-3 bg-white">
              {/* Sugestion chips */}
              {messages.length === 1 && !isTyping && (
                <div className="flex flex-wrap gap-1.5">
                  {suggestions.map((sug) => (
                    <button
                      key={sug.text}
                      onClick={() => handleSuggestionClick(sug.text)}
                      className="text-[9px] border border-gold/30 hover:border-gold hover:text-gold text-burgundy rounded px-2.5 py-1.5 uppercase tracking-wider transition-colors duration-300 flex items-center gap-1 bg-gold/5"
                    >
                      <sug.icon size={10} /> {sug.text}
                    </button>
                  ))}
                </div>
              )}

              {/* Text Input form */}
              <form onSubmit={handleSubmit} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Type your inquiry here (e.g. AB-123456)..."
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  className="w-full bg-ivory/50 border border-black/10 rounded px-3 py-2 text-xs outline-none focus:border-gold font-poppins text-black"
                />
                <button
                  type="submit"
                  className="bg-gold text-black rounded p-2 hover:bg-champagne active:scale-95 transition-all flex items-center justify-center"
                >
                  <Send size={14} />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Action Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full bg-gold-gradient hover:scale-105 shadow-2xl flex items-center justify-center text-black transition-all duration-300 border-2 border-white relative group"
        aria-label="Open support chat"
      >
        <span className="absolute inset-0 rounded-full border border-gold animate-ping opacity-75" />
        {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
      </button>
    </div>
  );
};
export default Chatbot;
