'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Send, Sparkles, X } from 'lucide-react';

interface CapsuleProps {
  title: string;
  triggerPrompt: string;
  letterContent: string;
  gradient: string;
}

export default function Capsule({ title, triggerPrompt, letterContent, gradient }: CapsuleProps) {
  const [status, setStatus] = useState<'locked' | 'input' | 'unlocked'>('locked');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const unlock = async () => {
    if (!message.trim()) return;
    setLoading(true);

    try {
      await fetch('/api/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message, topic: title }),
      });
    } catch {
      console.error("Failed to send, unlocking anyway");
    }

    setTimeout(() => {
      setLoading(false);
      setStatus('unlocked');
    }, 1500);
  };

  return (
    <motion.div
      layout
      className={`relative w-full overflow-hidden rounded-3xl border border-white/10 backdrop-blur-xl transition-all duration-700 ${
        status === 'unlocked' ? 'bg-black/40' : 'bg-white/5 hover:bg-white/10'
      }`}
    >
      <div className={`absolute -top-20 -left-20 h-64 w-64 rounded-full opacity-20 blur-[80px] ${gradient}`} />

      <div className="relative z-10 p-8 md:p-10">
        <AnimatePresence mode="wait">
          {/* LOCKED */}
          {status === 'locked' && (
            <motion.div
              key="locked"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex flex-col items-start gap-4"
            >
              <div className="rounded-full bg-white/10 p-3 ring-1 ring-white/20">
                <Lock className="h-6 w-6 text-white/70" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white md:text-3xl">{title}</h3>
                <p className="mt-2 text-white/50 font-light">Locked until you need it.</p>
              </div>
              <button
                onClick={() => setStatus('input')}
                className="mt-4 rounded-full bg-white px-8 py-3 text-sm font-bold uppercase tracking-wider text-black transition-transform hover:scale-105 active:scale-95"
              >
                Open Capsule
              </button>
            </motion.div>
          )}

          {/* INPUT */}
          {status === 'input' && (
            <motion.div
              key="input"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-medium text-white/90">{triggerPrompt}</h3>
                <button onClick={() => setStatus('locked')} className="text-white/40 hover:text-white">
                  <X size={20} />
                </button>
              </div>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type here..."
                className="min-h-[120px] w-full resize-none rounded-xl border border-white/10 bg-black/20 p-4 text-white placeholder-white/30 focus:border-white/30 focus:outline-none focus:ring-1 focus:ring-white/30"
              />
              <button
                onClick={unlock}
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-white py-4 font-bold text-black transition-all hover:bg-gray-200 disabled:opacity-50"
              >
                {loading ? <span className="animate-pulse">Sending...</span> : <>Send & Unlock <Send size={18} /></>}
              </button>
            </motion.div>
          )}

          {/* UNLOCKED */}
          {status === 'unlocked' && (
            <motion.div
              key="unlocked"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-6"
            >
              <div className="flex items-center gap-2 text-emerald-400">
                <Sparkles size={20} />
                <span className="text-xs font-bold uppercase tracking-widest">Unlocked</span>
              </div>
              <div className="prose prose-invert max-w-none">
                <p className="whitespace-pre-line text-lg leading-relaxed text-white/90 font-light">
                  {letterContent}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
