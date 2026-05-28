'use client';

import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Clock, TrendingUp, AlertCircle } from 'lucide-react';
import PromptCard from './PromptCard';
import type { Ceremonia } from '@/types';

interface DetailModalProps {
  ceremonia: Ceremonia | null;
  onClose: () => void;
}

export default function DetailModal({ ceremonia, onClose }: DetailModalProps) {
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (ceremonia) {
      document.addEventListener('keydown', handleKey);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [ceremonia, onClose]);

  return (
    <AnimatePresence>
      {ceremonia && (
        <>
          <motion.div
            ref={overlayRef}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50"
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={ceremonia.nombre}
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
            className="fixed inset-x-4 top-[5vh] bottom-[5vh] sm:inset-x-auto sm:left-[50%] sm:-translate-x-1/2 sm:w-full sm:max-w-3xl z-50 overflow-hidden rounded-2xl flex flex-col bg-surface shadow-xl"
          >
            <div
              className="px-6 py-5 flex items-start justify-between gap-4 shrink-0"
              style={{ background: ceremonia.color }}
            >
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-semibold text-white/70 flex items-center gap-1">
                    <Clock size={11} /> {ceremonia.duracion}
                  </span>
                  <span className="text-xs text-white/50">·</span>
                  <span className="text-xs font-semibold text-white/70">{ceremonia.cuando}</span>
                </div>
                <h2 className="text-xl font-bold text-white">{ceremonia.nombre}</h2>
                <p className="text-sm text-white/80 mt-1 leading-relaxed">{ceremonia.definicion}</p>
              </div>
              <button
                onClick={onClose}
                aria-label="Cerrar"
                className="shrink-0 mt-1 text-white/70 hover:text-white hover:bg-white/20 rounded-lg p-1.5 transition-colors cursor-pointer focus-ring"
              >
                <X size={18} />
              </button>
            </div>

            <div className="overflow-y-auto flex-1 px-6 py-5 space-y-6">
              <div>
                <h3 className="text-xs font-bold text-muted uppercase tracking-widest mb-3 flex items-center gap-2">
                  <AlertCircle size={12} /> Pain Points del SM hoy
                </h3>
                <ul className="space-y-2">
                  {ceremonia.painPoints.map((p, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-text">
                      <span className="mt-1.5 shrink-0 w-1.5 h-1.5 rounded-full bg-red-400" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>

              <div
                className="rounded-xl p-4 border-l-4"
                style={{ borderColor: ceremonia.color, background: `${ceremonia.color}10` }}
              >
                <h3 className="text-xs font-bold uppercase tracking-widest mb-2 flex items-center gap-2" style={{ color: ceremonia.color }}>
                  <TrendingUp size={12} /> Cómo Copilot transforma esto
                </h3>
                <p className="text-sm text-text leading-relaxed">{ceremonia.transformacion}</p>
                <div className="mt-3 pt-3 border-t border-current/10">
                  <p className="text-xs text-muted italic">💡 {ceremonia.impacto}</p>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-bold text-muted uppercase tracking-widest mb-3">
                  Prompts listos para usar en Copilot Chat
                </h3>
                <div className="space-y-3">
                  {ceremonia.prompts.map((prompt, i) => (
                    <PromptCard key={prompt.id} prompt={prompt} index={i} />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
