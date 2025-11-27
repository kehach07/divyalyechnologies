import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { MessageCircle, X, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const faqs = [
  { question: "What services do you provide?", answer: "We offer web development, mobile apps, AI solutions, and CMS development." },
  { question: "How can I contact you?", answer: "You can reach us through the contact form or email us at contact@divyal.com" },
  { question: "Do you build AI projects?", answer: "Yes! We specialize in AI & ML solutions for various industries." },
  { question: "What technologies do you use?", answer: "We work with React, Vue, Python, Node.js, ColdFusion, and more!" },
];

export const ChatBox = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ text: string; isUser: boolean }[]>([
    { text: "Hello! How can I help you today?", isUser: false }
  ]);
  const [isTyping, setIsTyping] = useState(false);

  const handleFAQClick = (faq: typeof faqs[0]) => {
    setMessages(prev => [...prev, { text: faq.question, isUser: true }]);
    
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      setMessages(prev => [...prev, { text: faq.answer, isUser: false }]);
    }, 1000);
  };

  return (
    <>
      {/* Floating Chat Button */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1 }}
        className="fixed bottom-6 right-6 z-50"
      >
        <AnimatePresence>
          {!isOpen && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              className="relative"
            >
              <Button
                onClick={() => setIsOpen(true)}
                size="lg"
                className="rounded-full h-14 w-14 bg-gradient-to-br from-primary to-primary-glow shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <MessageCircle className="h-6 w-6" />
                </motion.div>
              </Button>
              
              {/* Pulse effect */}
              <motion.div
                className="absolute inset-0 rounded-full bg-primary/30"
                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Chat Window */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.9 }}
              transition={{ type: "spring", damping: 25 }}
              className="fixed bottom-6 right-6 w-96 max-w-[calc(100vw-2rem)]"
            >
              <Card className="glass-card border-2 border-primary/20 shadow-2xl overflow-hidden">
                {/* Header */}
                <div className="bg-gradient-to-r from-primary to-primary-glow p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <motion.div
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="w-3 h-3 bg-green-400 rounded-full"
                    />
                    <div>
                      <h3 className="font-bold text-white">AI Assistant</h3>
                      <p className="text-xs text-white/80">Always here to help</p>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setIsOpen(false)}
                    className="text-white hover:bg-white/20"
                  >
                    <X className="h-5 w-5" />
                  </Button>
                </div>

                {/* Messages */}
                <div className="h-80 overflow-y-auto p-4 space-y-3 bg-background/95">
                  {messages.map((msg, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`flex ${msg.isUser ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[80%] p-3 rounded-2xl ${
                          msg.isUser
                            ? "bg-primary text-primary-foreground"
                            : "glass-card"
                        }`}
                      >
                        <p className="text-sm">{msg.text}</p>
                      </div>
                    </motion.div>
                  ))}
                  
                  {isTyping && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex justify-start"
                    >
                      <div className="glass-card p-3 rounded-2xl">
                        <div className="flex gap-1">
                          {[0, 1, 2].map((i) => (
                            <motion.div
                              key={i}
                              className="w-2 h-2 bg-primary rounded-full"
                              animate={{ y: [0, -5, 0] }}
                              transition={{
                                duration: 0.6,
                                repeat: Infinity,
                                delay: i * 0.2,
                              }}
                            />
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </div>

                {/* FAQ Buttons */}
                <div className="p-4 border-t border-border bg-background/95">
                  <p className="text-xs text-muted-foreground mb-3">Quick questions:</p>
                  <div className="space-y-2">
                    {faqs.map((faq, idx) => (
                      <motion.button
                        key={idx}
                        onClick={() => handleFAQClick(faq)}
                        whileHover={{ scale: 1.02, x: 5 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full text-left text-sm p-2 rounded-lg glass-card hover:border-primary/50 border border-transparent transition-all"
                      >
                        {faq.question}
                      </motion.button>
                    ))}
                  </div>
                </div>

                {/* Input (disabled - for visual purposes) */}
                <div className="p-4 border-t border-border bg-background/95 flex gap-2">
                  <input
                    type="text"
                    placeholder="Type a message..."
                    disabled
                    className="flex-1 px-4 py-2 rounded-lg glass-card border border-border text-sm opacity-50 cursor-not-allowed"
                  />
                  <Button 
                    size="icon" 
                    disabled
                    className="bg-primary hover:bg-primary/90"
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  );
};
