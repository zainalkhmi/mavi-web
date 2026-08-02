import React, { useState } from 'react';
import { AiChatMessage } from '../types';
import { 
  Bot, 
  X, 
  Send, 
  Sparkles, 
  User, 
  MessageSquare, 
  Code2, 
  HelpCircle,
  Zap,
  ArrowRight
} from 'lucide-react';

interface AiAdvisorDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenRegister: (programId?: string) => void;
}

export const AiAdvisorDrawer: React.FC<AiAdvisorDrawerProps> = ({
  isOpen,
  onClose,
  onOpenRegister
}) => {
  const [messages, setMessages] = useState<AiChatMessage[]>([
    {
      id: 'msg-1',
      sender: 'aira',
      text: 'Halo! Saya Aira, AI Industry Advisor resmi MIKADATA. Ada yang bisa saya bantu terkait jalur pelatihan AI Engineer spesialisasi Manufaktur (Smart Factory), Perbankan (Fraud AI), Otomasi Office, atau skema Corporate Training / ISA?',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputPrompt, setInputPrompt] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);

  if (!isOpen) return null;

  const handleSendMessage = async (customText?: string) => {
    const textToSend = customText || inputPrompt;
    if (!textToSend.trim() || isLoading) return;

    const userMsg: AiChatMessage = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const newHistory = [...messages, userMsg];
    setMessages(newHistory);
    setInputPrompt('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/ai/consult', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: textToSend,
          conversationHistory: newHistory
        })
      });

      const data = await res.json();
      const airaMsg: AiChatMessage = {
        id: `aira-${Date.now()}`,
        sender: 'aira',
        text: data.response || 'Maaf, Aira sedang mengalami gangguan. Silakan tanyakan kembali.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, airaMsg]);
    } catch (err) {
      console.error(err);
      const errorMsg: AiChatMessage = {
        id: `err-${Date.now()}`,
        sender: 'aira',
        text: 'Maaf, koneksi server AI sedang sibuk. Silakan coba sejenak lagi.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const quickPrompts = [
    'Apa keunggulan AI Engineer Manufaktur dibanding IT biasa?',
    'Bagaimana implementasi Real-Time Fraud AI di Perbankan?',
    'Bagaimana RAG Document AI menghemat waktu kantor?',
    'Bagaimana skema Pay After Placement (ISA) untuk AI Engineer?'
  ];

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-full sm:w-[450px] bg-white border-l border-slate-200 text-slate-900 shadow-2xl flex flex-col justify-between">
      
      {/* Drawer Header */}
      <div className="p-4 sm:p-5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-2xl bg-indigo-600 flex items-center justify-center text-white shadow-sm">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center space-x-1.5">
              <h3 className="font-bold text-sm text-slate-900">Aira - MIKADATA AI Advisor</h3>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            </div>
            <p className="text-[11px] text-indigo-600 font-semibold">Powered by Gemini AI 3.6 Flash</p>
          </div>
        </div>

        <button 
          onClick={onClose}
          className="p-2 rounded-full bg-white text-slate-400 hover:text-slate-600 border border-slate-200"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Messages Scroll Area */}
      <div className="p-4 space-y-4 overflow-y-auto flex-1 text-xs">
        {messages.map((m) => (
          <div 
            key={m.id}
            className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-[85%] rounded-2xl p-4 space-y-1 ${
              m.sender === 'user'
                ? 'bg-red-600 text-white rounded-br-none shadow-sm'
                : 'bg-slate-50 border border-slate-200 text-slate-800 rounded-bl-none shadow-sm'
            }`}>
              <div className="flex items-center justify-between text-[10px] text-slate-400 mb-1 font-mono">
                <span>{m.sender === 'user' ? 'Kamu' : 'Aira AI'}</span>
                <span>{m.timestamp}</span>
              </div>
              <p className="whitespace-pre-line leading-relaxed">{m.text}</p>
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-slate-50 border border-slate-200 p-3 rounded-2xl text-xs text-indigo-700 flex items-center space-x-2">
              <Zap className="w-4 h-4 animate-spin text-amber-500" />
              <span>Aira sedang merangkum jawaban...</span>
            </div>
          </div>
        )}
      </div>

      {/* Quick Suggestions & Input */}
      <div className="p-4 bg-slate-50 border-t border-slate-200 space-y-3">
        
        {/* Quick Prompts */}
        <div className="flex flex-wrap gap-1.5">
          {quickPrompts.map((qp, i) => (
            <button
              key={i}
              onClick={() => handleSendMessage(qp)}
              className="text-[10px] bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 px-2.5 py-1 rounded-lg transition-colors text-left font-medium shadow-2xs"
            >
              {qp}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <form 
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="flex items-center space-x-2"
        >
          <input 
            type="text" 
            placeholder="Tanyakan ke Aira AI..."
            value={inputPrompt}
            onChange={(e) => setInputPrompt(e.target.value)}
            className="flex-1 bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-red-600 font-medium"
          />
          <button
            type="submit"
            disabled={isLoading || !inputPrompt.trim()}
            className="p-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white disabled:opacity-50 transition-colors shadow-sm"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>

        <button
          onClick={() => {
            onClose();
            onOpenRegister('fullstack-js');
          }}
          className="w-full py-2.5 rounded-xl text-xs font-bold bg-white hover:bg-slate-100 text-red-600 border border-red-200 flex items-center justify-center space-x-1 shadow-2xs transition-colors"
        >
          <span>Siap Mendaftar? Buka Form Registrasi</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>

      </div>

    </div>
  );
};
