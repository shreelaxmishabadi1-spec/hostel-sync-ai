"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import api from '@/lib/axios';
import { Send, Bot, User } from 'lucide-react';

export default function ChatbotPage() {
  const [messages, setMessages] = useState([{ text: "Hi there! I'm your HostelSync AI assistant. How can I help you today?", isBot: true }]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = { text: input, isBot: false };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const res = await api.post('/chatbot', { message: userMessage.text });
      setMessages(prev => [...prev, { text: res.data.response, isBot: true }]);
    } catch (err) {
      setMessages(prev => [...prev, { text: "Sorry, I'm having trouble connecting right now.", isBot: true }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto h-[80vh] flex flex-col space-y-4">
      <h1 className="text-3xl font-bold text-gray-800 dark:text-white">HostelSync AI Chat</h1>
      
      <div className="flex-1 glass-card overflow-hidden flex flex-col p-0">
        <div className="flex-1 p-6 overflow-y-auto space-y-4 bg-gray-50/50 dark:bg-black/20">
          {messages.map((msg, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex items-start gap-3 ${msg.isBot ? '' : 'flex-row-reverse'}`}
            >
              <div className={`p-2 rounded-full flex-shrink-0 ${msg.isBot ? 'bg-indigo-100 text-indigo-600' : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300'}`}>
                {msg.isBot ? <Bot size={20} /> : <User size={20} />}
              </div>
              <div className={`max-w-[80%] p-4 rounded-2xl shadow-sm ${
                msg.isBot ? 'bg-white dark:bg-slate-800 text-gray-800 dark:text-gray-200 rounded-tl-none' 
                          : 'bg-indigo-500 text-white rounded-tr-none'
              }`}>
                {msg.text}
              </div>
            </motion.div>
          ))}
          {loading && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-3">
              <div className="p-2 rounded-full bg-indigo-100 text-indigo-600">
                <Bot size={20} />
              </div>
              <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl rounded-tl-none shadow-sm flex gap-1">
                <span className="w-2 h-2 rounded-full bg-gray-400 animate-bounce"></span>
                <span className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                <span className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '0.4s' }}></span>
              </div>
            </motion.div>
          )}
        </div>
        
        <form onSubmit={sendMessage} className="p-4 bg-white/80 dark:bg-black/40 border-t border-gray-200 dark:border-gray-800 flex gap-2">
          <input 
            className="flex-1 px-4 py-3 rounded-full border border-gray-300 dark:border-gray-600 bg-white/50 dark:bg-black/50 focus:outline-none focus:ring-2 focus:ring-primary backdrop-blur-sm"
            placeholder="Ask about menu, timings, rules..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <Button type="submit" className="rounded-full w-12 h-12 p-0 flex items-center justify-center">
            <Send size={20} className="ml-1" />
          </Button>
        </form>
      </div>
    </div>
  );
}
