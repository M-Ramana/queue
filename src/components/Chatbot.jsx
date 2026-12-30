import { MessageSquare, X, Send, Bot } from 'lucide-react';
import { useState } from 'react';

const botReplies = {
  'income': 'To apply for an Income Certificate, you need: 1) Aadhaar Card, 2) Ration Card, 3) Application Form. Visit your nearest Taluk Office or book an appointment online.',
  'passport': 'Passport applications can be made at Passport Seva Kendras. Fresh passport fee is ₹1,500. Apply online or book a slot at your nearest PSK.',
  'license': 'For Driving License: 1) Apply for Learner\'s License first, 2) Pass the LL test, 3) Wait 30 days, 4) Apply for DL. Visit your nearest RTO.',
  'default': 'I can help you with service inquiries, document requirements, office locations, and appointment booking. What service are you looking for?',
};

const quickReplies = ['Income Certificate', 'Passport', "Driving License", 'Find nearest office'];

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: 'bot', text: 'Namaste! 🙏 I am the e-Sarkar Assistant. How can I help you today?' }
  ]);
  const [input, setInput] = useState('');

  const sendMessage = (text) => {
    const msg = text || input;
    if (!msg.trim()) return;
    const userMsg = { from: 'user', text: msg };
    const key = Object.keys(botReplies).find(k => msg.toLowerCase().includes(k)) || 'default';
    const botMsg = { from: 'bot', text: botReplies[key] };
    setMessages(prev => [...prev, userMsg, botMsg]);
    setInput('');
  };

  return (
    <>
      {/* Chat window */}
      {open && (
        <div className="fixed bottom-24 right-6 w-80 glass border border-white/15 rounded-2xl overflow-hidden z-50 shadow-2xl">
          <div className="px-4 py-3 border-b border-white/08 flex items-center justify-between bg-gradient-to-r from-blue-900/50 to-indigo-900/30">
            <div className="flex items-center gap-2">
              <Bot size={16} className="text-orange-400" />
              <span className="text-white font-semibold text-sm">e-Sarkar Assistant</span>
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            </div>
            <button onClick={() => setOpen(false)} className="text-white/40 hover:text-white">
              <X size={16} />
            </button>
          </div>

          <div className="h-64 overflow-y-auto p-3 space-y-2">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] text-xs px-3 py-2 rounded-xl leading-relaxed ${
                  m.from === 'user'
                    ? 'bg-orange-500/80 text-white'
                    : 'bg-white/08 text-white/85 border border-white/10'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          {/* Quick replies */}
          <div className="px-3 py-2 flex flex-wrap gap-1 border-t border-white/05">
            {quickReplies.map(q => (
              <button key={q} onClick={() => sendMessage(q)}
                className="text-xs px-2 py-1 rounded-lg bg-white/05 border border-white/10 text-white/60 hover:text-white hover:bg-white/10 transition-all">
                {q}
              </button>
            ))}
          </div>

          <div className="p-3 border-t border-white/08 flex gap-2">
            <input value={input} onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && sendMessage()}
              placeholder="Ask about any service..."
              className="gov-input text-xs py-2 flex-1" />
            <button onClick={() => sendMessage()} className="btn-primary py-2 px-3 text-sm">
              <Send size={14} />
            </button>
          </div>
        </div>
      )}

      {/* Trigger bubble */}
      <button onClick={() => setOpen(!open)} className="chatbot-bubble">
        {open ? <X size={22} color="white" /> : <MessageSquare size={22} color="white" />}
      </button>
    </>
  );
}
