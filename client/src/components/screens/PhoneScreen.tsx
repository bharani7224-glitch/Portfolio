import React, { useState, useRef, useEffect } from 'react';
import { Bot, Send, Sparkles, User } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolioData';

interface PhoneScreenProps {
  isFocused: boolean;
}

interface ChatMessage {
  id: string;
  role: 'assistant' | 'user';
  text: string;
}

function getOfflineJarvisReply(query: string): string {
  const q = query.toLowerCase();
  const { profile, projects, experience } = PORTFOLIO_DATA;

  if (q.includes('project') || q.includes('erp') || q.includes('ocr') || q.includes('build')) {
    const names = projects.map((p) => p.title).join(', ');
    return `Bharani has engineered ${projects.length} major systems: ${names}. Click the Laptop for case studies or the Tablet to test TallyBridge OCR live!`;
  }
  if (q.includes('stack') || q.includes('skill') || q.includes('tech') || q.includes('net') || q.includes('react')) {
    return `Core stack: C#, ASP.NET Core Web API (.NET 9), Entity Framework Core, PostgreSQL, React, TypeScript, Clean Architecture, JWT/RBAC, and OCR/TallyPrime integration.`;
  }
  if (q.includes('exp') || q.includes('work') || q.includes('job') || q.includes('navanala')) {
    return `${experience[0].title} at ${experience[0].institution} (${experience[0].period}), plus prior ${experience[1].title} at ${experience[1].institution}.`;
  }
  if (q.includes('contact') || q.includes('email') || q.includes('hire') || q.includes('phone')) {
    return `You can reach ${profile.fullName} at ${profile.email} or ${profile.phone} (${profile.location}).`;
  }
  return `I'm Jarvis, ${profile.fullName}'s desk AI! Ask me about his .NET/React stack, ERP & OCR projects, or contact details.`;
}

export const PhoneScreen: React.FC<PhoneScreenProps> = ({ isFocused }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'init-1',
      role: 'assistant',
      text: "Hi! I'm Jarvis, Bharani's workspace AI. Ask me about his .NET 9 + React stack, ERP builds, or OCR automation!",
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const msgCounterRef = useRef(1);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, isTyping]);

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isTyping) return;

    msgCounterRef.current += 1;
    const userMsg: ChatMessage = { id: `u-${msgCounterRef.current}`, role: 'user', text: trimmed };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    const apiKey = import.meta.env.VITE_GROQ_API_KEY as string | undefined;

    if (apiKey) {
      try {
        const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${apiKey}`,
          },
          body: JSON.stringify({
            model: 'llama-3.1-8b-instant',
            max_tokens: 180,
            messages: [
              {
                role: 'system',
                content: `You are Jarvis, an upbeat concise AI assistant on ${PORTFOLIO_DATA.profile.fullName}'s 3D portfolio desk. Stack: C#, ASP.NET Core, React, TypeScript, PostgreSQL. Projects: ${PORTFOLIO_DATA.projects.map((p) => p.title).join(', ')}. Email: ${PORTFOLIO_DATA.profile.email}. Keep replies under 45 words.`,
              },
              { role: 'user', content: trimmed },
            ],
          }),
        });

        if (res.ok) {
          const data = await res.json();
          const reply = data?.choices?.[0]?.message?.content?.trim();
          if (reply) {
            msgCounterRef.current += 1;
            setMessages((prev) => [
              ...prev,
              { id: `a-${msgCounterRef.current}`, role: 'assistant', text: reply },
            ]);
            setIsTyping(false);
            return;
          }
        }
      } catch {
        // Fallback smoothly to built-in offline assistant
      }
    }

    setTimeout(() => {
      msgCounterRef.current += 1;
      setMessages((prev) => [
        ...prev,
        { id: `a-${msgCounterRef.current}`, role: 'assistant', text: getOfflineJarvisReply(trimmed) },
      ]);
      setIsTyping(false);
    }, 450);
  };

  return (
    <div
      className={`w-full h-full rounded-[22px] overflow-hidden bg-[#020617] text-slate-100 border flex flex-col select-none ${
        isFocused ? 'border-emerald-500/60' : 'border-slate-800'
      }`}
    >
      {/* Dynamic Island / Status Bar */}
      <div className="pt-2 pb-1.5 px-3 bg-[#0f172a] border-b border-slate-800 flex flex-col items-center gap-1 shrink-0">
        <div className="w-16 h-3 rounded-full bg-black border border-slate-800 flex items-center justify-center">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
        </div>
        <div className="w-full flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <div className="w-6 h-6 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
              <Bot size={13} />
            </div>
            <div>
              <div className="text-[11px] font-bold text-white leading-none">Jarvis AI</div>
              <div className="text-[9px] font-mono text-emerald-400 flex items-center gap-0.5 mt-0.5">
                <Sparkles size={8} />
                <span>Online</span>
              </div>
            </div>
          </div>
          <span className="text-[9px] font-mono text-slate-400">9:41</span>
        </div>
      </div>

      {/* Chat Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto desk-scroll p-2.5 space-y-2">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex items-end gap-1 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {m.role === 'assistant' && (
              <div className="w-4 h-4 rounded-full bg-emerald-500/15 text-emerald-400 flex items-center justify-center shrink-0">
                <Bot size={10} />
              </div>
            )}
            <div
              className={`max-w-[82%] rounded-xl px-2.5 py-1.5 text-[10.5px] leading-snug ${
                m.role === 'user'
                  ? 'bg-emerald-500 text-slate-950 font-medium rounded-br-sm'
                  : 'bg-[#0f172a] border border-slate-800 text-slate-200 rounded-bl-sm'
              }`}
            >
              {m.text}
            </div>
            {m.role === 'user' && (
              <div className="w-4 h-4 rounded-full bg-slate-800 text-slate-300 flex items-center justify-center shrink-0">
                <User size={10} />
              </div>
            )}
          </div>
        ))}
        {isTyping && (
          <div className="text-[10px] font-mono text-emerald-400 px-1.5">Jarvis is thinking...</div>
        )}
      </div>

      {/* Quick Prompts */}
      <div className="px-2 pb-1.5 flex gap-1 overflow-x-auto shrink-0">
        {['Projects?', 'Tech Stack?', 'Experience?', 'Contact?'].map((chip) => (
          <button
            key={chip}
            type="button"
            onClick={() => sendMessage(chip)}
            className="px-2 py-0.5 rounded-full bg-[#0f172a] border border-slate-800 hover:border-emerald-500/50 text-[9.5px] font-mono text-emerald-400 shrink-0 cursor-pointer"
          >
            {chip}
          </button>
        ))}
      </div>

      {/* Input Bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage(input);
        }}
        className="p-2 bg-[#0f172a] border-t border-slate-800 flex items-center gap-1.5 shrink-0"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask Jarvis..."
          className="flex-1 bg-[#020617] border border-slate-800 rounded-full px-2.5 py-1 text-[11px] text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500"
        />
        <button
          type="submit"
          aria-label="Send message"
          className="w-6 h-6 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 flex items-center justify-center shrink-0 cursor-pointer"
        >
          <Send size={11} />
        </button>
      </form>
    </div>
  );
};
