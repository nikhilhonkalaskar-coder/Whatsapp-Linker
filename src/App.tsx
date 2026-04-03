import { useState } from 'react';
import { MessageSquare, Phone, Send, ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  const [phoneNumber, setPhoneNumber] = useState('');

  const handleOpenInterakt = () => {
    if (!phoneNumber) return;
    
    // Clean the phone number (remove non-digits)
    const cleanedNumber = phoneNumber.replace(/\D/g, '');
    
    // Interakt direct message link format
    // Usually: https://app.interakt.ai/wa/direct_message?phone=91XXXXXXXXXX
    // We assume the user provides the country code or we can add a default if needed.
    // For now, we'll just use the cleaned number.
    const interaktUrl = `https://app.interakt.ai/wa/direct_message?phone=${cleanedNumber}`;
    
    window.open(interaktUrl, '_blank');
  };

  const handleOpenWhatsApp = () => {
    if (!phoneNumber) return;
    const cleanedNumber = phoneNumber.replace(/\D/g, '');
    const waUrl = `https://wa.me/${cleanedNumber}`;
    window.open(waUrl, '_blank');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 font-sans">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 space-y-6 border border-slate-100"
      >
        <div className="text-center space-y-2">
          <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <MessageSquare className="text-green-600 w-8 h-8" />
          </div>
          <h1 className="text-2xl font-bold text-slate-800 tracking-tight">WhatsApp Linker</h1>
          <p className="text-slate-500 text-sm">Open chats directly in Interakt or WhatsApp</p>
        </div>

        <div className="space-y-4">
          <div className="relative">
            <label htmlFor="phone" className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1 ml-1">
              Phone Number
            </label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input
                id="phone"
                type="tel"
                placeholder="e.g. 919876543210"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all text-slate-700 font-medium"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 pt-2">
            <button
              onClick={handleOpenInterakt}
              disabled={!phoneNumber}
              className="group relative flex items-center justify-center gap-2 w-full py-3.5 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white rounded-xl font-semibold transition-all shadow-lg shadow-indigo-200 active:scale-[0.98]"
            >
              <Send className="w-5 h-5" />
              Open in Interakt
              <ExternalLink className="w-4 h-4 opacity-50 group-hover:opacity-100 transition-opacity" />
            </button>

            <button
              onClick={handleOpenWhatsApp}
              disabled={!phoneNumber}
              className="flex items-center justify-center gap-2 w-full py-3.5 bg-green-500 hover:bg-green-600 disabled:bg-slate-300 text-white rounded-xl font-semibold transition-all shadow-lg shadow-green-200 active:scale-[0.98]"
            >
              <MessageSquare className="w-5 h-5" />
              Open in WhatsApp
            </button>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100">
          <p className="text-[10px] text-center text-slate-400 leading-relaxed uppercase tracking-widest">
            Enter number with country code for best results
          </p>
        </div>
      </motion.div>
    </div>
  );
}
