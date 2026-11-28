import { Bot, Send, X } from 'lucide-react';
import { FormEvent, useEffect, useRef, useState } from 'react';

interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

const QUICK_PROMPTS = [
  'Event dates & venue details?',
  'List all 16+ exhibitor categories',
  'How can I book an exhibition stall?',
  'Stall booking aur timings ki jankari dein',
];

export default function ExpoAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'model',
      text: 'Welcome to KOTA BUILD EXPO 2027! Ask me about event dates, City Park Art Hill venue, the 16+ exhibitor categories, or stall booking details in English or Hindi.',
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading, open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  async function sendQuestion(questionText: string) {
    const trimmed = questionText.trim();
    if (!trimmed || loading) return;

    setErrorMsg('');
    const nextMessages: ChatMessage[] = [...messages, { role: 'user', text: trimmed }];
    setMessages(nextMessages);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: nextMessages }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || 'Unable to get a response from the Expo Assistant.');
      }

      setMessages((prev) => [...prev, { role: 'model', text: data.reply }]);
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : 'Something went wrong. Please try again shortly.';
      setErrorMsg(msg);
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    sendQuestion(input);
  }

  return (
    <>
      {/* Floating AI Assistant Trigger */}
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open Kota Build Expo Assistant"
          className="fixed right-4 bottom-20 sm:right-6 sm:bottom-22 z-40 inline-flex items-center gap-2 px-4 py-3 sm:px-5 sm:py-3 rounded-full bg-gradient-to-r from-[#268BFF] to-[#1256A0] hover:from-[#3A99FF] hover:to-[#1765BA] text-white font-semibold text-sm shadow-[0_12px_28px_rgba(18,86,160,0.42)] border border-white/20 transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer"
        >
          <Bot className="w-5 h-5 shrink-0" />
          <span className="hidden sm:inline whitespace-nowrap">Expo Assistant</span>
        </button>
      )}

      {/* Assistant Drawer / Panel */}
      {open && (
        <div
          className="fixed right-3 bottom-3 sm:right-6 sm:bottom-6 z-50 w-[calc(100vw-24px)] sm:w-[400px] h-[540px] max-h-[82vh] rounded-2xl bg-white border border-[#1256A0]/20 shadow-[0_24px_64px_rgba(7,27,58,0.32)] flex flex-col overflow-hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Kota Build Expo Assistant"
        >
          {/* Header */}
          <div className="bg-[#071B3A] text-white px-5 py-4 flex items-center justify-between border-b border-[#268BFF]/25">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#268BFF] to-[#1256A0] flex items-center justify-center shrink-0">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-display font-bold text-sm text-white leading-tight">
                  Expo Assistant
                </h3>
                <p className="text-xs text-[#8AC4FF]">KOTA BUILD EXPO 2027 Guide</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close Expo Assistant"
              className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#F4F7FC]">
            {messages.map((msg, index) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={index}
                  className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed whitespace-pre-wrap ${
                      isUser
                        ? 'bg-[#1256A0] text-white rounded-br-sm'
                        : 'bg-white text-[#071B3A] border border-[#1256A0]/12 rounded-bl-sm shadow-xs'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              );
            })}

            {loading && (
              <div className="flex justify-start">
                <div className="bg-white text-slate-600 border border-[#1256A0]/12 rounded-2xl rounded-bl-sm px-4 py-2.5 text-sm shadow-xs">
                  Thinking...
                </div>
              </div>
            )}

            {errorMsg && (
              <div
                role="alert"
                className="rounded-xl bg-red-50 border border-red-200 text-red-800 px-3.5 py-2.5 text-xs"
              >
                {errorMsg}
              </div>
            )}

            <div ref={endRef} />
          </div>

          {/* Quick Suggestion Buttons */}
          <div className="px-3 py-2 bg-white border-t border-[#1256A0]/10 flex items-center gap-1.5 overflow-x-auto">
            {QUICK_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                disabled={loading}
                onClick={() => sendQuestion(prompt)}
                className="px-3 py-1.5 rounded-lg bg-[#EAF4FF] hover:bg-[#D8EAFF] text-[#071B3A] text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer disabled:opacity-50"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Input Bar */}
          <form
            onSubmit={handleSubmit}
            className="p-3 bg-white border-t border-[#1256A0]/12 flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about stalls, venue, categories..."
              aria-label="Ask Expo Assistant"
              disabled={loading}
              className="flex-1 px-3.5 py-2.5 rounded-xl border border-[#1256A0]/20 bg-[#F8FBFF] text-sm text-[#071B3A] focus:outline-none focus:border-[#268BFF] focus:bg-white"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send message"
              className="w-10 h-10 rounded-xl bg-[#1256A0] hover:bg-[#268BFF] disabled:opacity-50 text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
