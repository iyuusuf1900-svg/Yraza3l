
import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage } from '../types';
import { getGeminiResponse } from '../services/gemini';

const AICoach: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initial greeting
    if (messages.length === 0) {
      setMessages([{
        role: 'model',
        content: "Hello! I'm yraza3 AI, your personal performance coach. How can I help you dominate your goals today?",
        timestamp: Date.now()
      }]);
    }
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isTyping) return;

    const userMsg: ChatMessage = { role: 'user', content: input, timestamp: Date.now() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    const modelMsgId = Date.now() + 1;
    setMessages(prev => [...prev, { role: 'model', content: '', timestamp: modelMsgId }]);

    try {
      let fullContent = "";
      await getGeminiResponse(input, (chunk) => {
        fullContent += chunk;
        setMessages(prev => prev.map(m => 
          m.timestamp === modelMsgId ? { ...m, content: fullContent } : m
        ));
      });
    } catch (err) {
      setMessages(prev => prev.map(m => 
        m.timestamp === modelMsgId ? { ...m, content: "Sorry, I hit a snag. Please check your connection or try again." } : m
      ));
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-180px)] space-y-6 animate-in zoom-in-95 duration-500">
      <div className="flex flex-col space-y-2">
        <h2 className="text-3xl font-bold">yraza3 AI Coach</h2>
        <p className="text-slate-400">Personalized guidance for training, nutrition, and mindset.</p>
      </div>

      <div className="flex-1 overflow-y-auto bg-slate-900 rounded-2xl border border-slate-800 p-6 shadow-xl space-y-4">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] rounded-2xl px-5 py-3 ${
              msg.role === 'user' 
                ? 'bg-indigo-600 text-white rounded-br-none' 
                : 'bg-slate-800 text-slate-100 rounded-bl-none border border-slate-700'
            }`}>
              <div className="prose prose-invert prose-sm">
                <p className="whitespace-pre-wrap leading-relaxed">{msg.content || (isTyping && i === messages.length - 1 ? 'yraza3 is thinking...' : '')}</p>
              </div>
              <div className="mt-1 text-[10px] opacity-50 text-right">
                {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
          </div>
        ))}
        <div ref={scrollRef} />
      </div>

      <form onSubmit={handleSend} className="relative group">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask anything about your fitness..."
          disabled={isTyping}
          className="w-full bg-slate-900 border border-slate-800 rounded-2xl px-6 py-4 pr-16 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-slate-100 placeholder:text-slate-600 disabled:opacity-50 shadow-2xl"
        />
        <button
          type="submit"
          disabled={isTyping || !input.trim()}
          className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-indigo-500 hover:bg-indigo-400 disabled:bg-slate-700 text-white rounded-xl transition-all shadow-lg"
        >
          <svg className={`w-6 h-6 ${isTyping ? 'animate-pulse' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
          </svg>
        </button>
      </form>
      
      <div className="flex justify-center space-x-2">
        {["Custom plan", "Protein calculator", "Motivation boost"].map((suggestion) => (
          <button 
            key={suggestion}
            onClick={() => setInput(suggestion)}
            className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-400 px-3 py-1 rounded-full border border-slate-700 transition-colors"
          >
            {suggestion}
          </button>
        ))}
      </div>
    </div>
  );
};

export default AICoach;
