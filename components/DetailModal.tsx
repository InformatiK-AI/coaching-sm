'use client';

import * as Dialog from '@radix-ui/react-dialog';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Clock, TrendingUp, AlertCircle, Sparkles } from 'lucide-react';
import PromptCard from './PromptCard';
import type { Ceremonia } from '@/types';
import { accessibleColor } from '@/lib/utils';

interface DetailModalProps {
  ceremonia: Ceremonia | null;
  onClose: () => void;
}

export default function DetailModal({ ceremonia, onClose }: DetailModalProps) {
  const isOpen = ceremonia !== null;

  return (
    <Dialog.Root open={isOpen} onOpenChange={(open) => { if (!open) onClose(); }}>
      <AnimatePresence>
        {isOpen && ceremonia && (
          <Dialog.Portal forceMount>
            {/* Overlay */}
            <Dialog.Overlay asChild>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="fixed inset-0 bg-slate-900/70 dark:bg-black/75 backdrop-blur-sm z-50"
              />
            </Dialog.Overlay>

            {/* Panel */}
            <Dialog.Content asChild>
              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 24 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 24 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="fixed inset-x-4 top-[4vh] bottom-[4vh] sm:inset-x-auto sm:left-[50%] sm:-translate-x-1/2 sm:w-full sm:max-w-3xl z-50 overflow-hidden rounded-2xl flex flex-col bg-surface shadow-2xl"
              >
                {/* Header con color de ceremonia */}
                <div
                  className="px-6 py-5 flex items-start justify-between gap-4 shrink-0 relative overflow-hidden"
                  style={{ background: `linear-gradient(135deg, ${ceremonia.color} 0%, ${ceremonia.color}DD 100%)` }}
                >
                  {/* Dot pattern decorativo */}
                  <div
                    className="absolute inset-0 opacity-5 pointer-events-none"
                    style={{ backgroundImage: 'radial-gradient(circle at 60% 50%, white 1px, transparent 1px)', backgroundSize: '24px 24px' }}
                    aria-hidden="true"
                  />
                  <div className="relative">
                    <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                      <span className="text-xs font-semibold text-white/80 flex items-center gap-1">
                        <Clock size={11} /> {ceremonia.duracion}
                      </span>
                      <span className="text-xs text-white/50">·</span>
                      <span className="text-xs font-semibold text-white/80">{ceremonia.cuando}</span>
                    </div>
                    <Dialog.Title className="text-xl font-bold text-white leading-tight">
                      {ceremonia.nombre}
                    </Dialog.Title>
                    <p className="text-sm text-white/85 mt-1.5 leading-relaxed">{ceremonia.definicion}</p>
                  </div>
                  <Dialog.Close asChild>
                    <button
                      aria-label="Cerrar"
                      className="relative shrink-0 mt-1 text-white/75 hover:text-white hover:bg-white/20 rounded-xl p-2 transition-all duration-200 cursor-pointer focus-ring"
                    >
                      <X size={18} />
                    </button>
                  </Dialog.Close>
                </div>

                {/* Contenido scrollable */}
                <div className="overflow-y-auto flex-1 px-6 py-5 space-y-6">

                  {/* Pain Points */}
                  <div>
                    <h3 className="text-xs font-bold text-muted uppercase tracking-widest mb-3 flex items-center gap-2">
                      <AlertCircle size={12} /> Pain Points del SM hoy
                    </h3>
                    <ul className="space-y-2">
                      {ceremonia.painPoints.map((p, i) => (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.05, duration: 0.25 }}
                          className="flex items-start gap-2.5 text-sm text-text"
                        >
                          <span className="mt-1.5 shrink-0 w-1.5 h-1.5 rounded-full bg-red-400" />
                          {p}
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  {/* Transformación */}
                  <div
                    className="rounded-xl p-4 border-l-4"
                    style={{ borderColor: ceremonia.color, background: `${ceremonia.color}12` }}
                  >
                    <h3
                      className="text-xs font-bold uppercase tracking-widest mb-2 flex items-center gap-2"
                      style={{ color: accessibleColor(ceremonia.color) }}
                    >
                      <TrendingUp size={12} /> Cómo Copilot transforma esto
                    </h3>
                    <p className="text-sm text-text leading-relaxed">{ceremonia.transformacion}</p>
                    <div className="mt-3 pt-3 border-t border-current/10">
                      <p className="text-xs text-muted italic flex items-start gap-1.5">
                        <Sparkles size={11} className="shrink-0 mt-0.5" style={{ color: accessibleColor(ceremonia.color) }} />
                        {ceremonia.impacto}
                      </p>
                    </div>
                  </div>

                  {/* Prompts */}
                  <div>
                    <h3 className="text-xs font-bold text-muted uppercase tracking-widest mb-3 flex items-center gap-2">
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
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}
