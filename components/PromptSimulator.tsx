'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, Eye, EyeOff, CheckCircle } from 'lucide-react';
import { cn, accessibleColor } from '@/lib/utils';

interface SimulatorOption {
  texto: string;
  esCorrecta: boolean;
}

interface PromptSimulatorProps {
  instruccion: string;
  opciones: SimulatorOption[];
  feedback: string;
  color?: string;
}

export default function PromptSimulator({ instruccion, opciones, feedback, color = '#003DA5' }: PromptSimulatorProps) {
  const [selected, setSelected] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);

  const handleSelect = (i: number) => {
    setSelected(i);
    setRevealed(false);
  };

  const handleReveal = () => {
    if (selected !== null) setRevealed(true);
  };

  const handleReset = () => {
    setSelected(null);
    setRevealed(false);
  };

  const isCorrect = selected !== null && opciones[selected]?.esCorrecta;

  return (
    <div className="bg-surface rounded-xl border border-border overflow-hidden">
      <div
        className="px-4 py-3 flex items-center gap-2"
        style={{ background: `${color}15`, borderBottom: `2px solid ${color}30` }}
      >
        <Bot size={16} style={{ color: accessibleColor(color) }} />
        <h3 className="text-sm font-bold" style={{ color: accessibleColor(color) }}>Simulador de Prompts</h3>
        <span className="ml-auto text-xs text-muted">Ejercicio interactivo</span>
      </div>

      <div className="p-4">
        <p className="text-sm text-text font-medium mb-4 leading-relaxed">{instruccion}</p>

        <div className="space-y-2">
          {opciones.map((op, i) => {
            const isSelected = selected === i;
            const showResult = revealed && isSelected;

            return (
              <motion.button
                key={i}
                onClick={() => handleSelect(i)}
                whileHover={!revealed ? { x: 2 } : {}}
                whileTap={!revealed ? { scale: 0.99 } : {}}
                className={cn(
                  'w-full text-left px-4 py-3 rounded-lg border text-sm leading-relaxed transition-all duration-200 cursor-pointer focus-ring',
                  isSelected && !revealed
                    ? 'border-current text-white font-medium'
                    : isSelected && revealed && isCorrect
                    ? 'border-green-400 bg-green-50 text-green-800'
                    : isSelected && revealed && !isCorrect
                    ? 'border-red-300 bg-red-50 text-red-700'
                    : 'border-border text-text hover:border-current/50 hover:bg-bg'
                )}
                style={isSelected && !revealed ? { background: color, borderColor: color } : {}}
                disabled={revealed && !isSelected}
                aria-pressed={isSelected}
              >
                <span className="flex items-start gap-2">
                  <span className="shrink-0 mt-0.5">
                    {showResult && isCorrect ? '✅' : showResult && !isCorrect ? '❌' : `${i + 1}.`}
                  </span>
                  <span>{op.texto}</span>
                </span>
              </motion.button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 mt-4">
          {!revealed ? (
            <button
              onClick={handleReveal}
              disabled={selected === null}
              className={cn(
                'flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 cursor-pointer focus-ring',
                selected !== null
                  ? 'text-white hover:opacity-90 active:scale-95'
                  : 'bg-border text-muted cursor-not-allowed'
              )}
              style={selected !== null ? { background: color } : {}}
            >
              <Eye size={14} />
              Ver respuesta
            </button>
          ) : (
            <button
              onClick={handleReset}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold border border-border text-muted hover:text-text hover:border-text/30 transition-colors cursor-pointer focus-ring"
            >
              <EyeOff size={14} />
              Intentar de nuevo
            </button>
          )}
        </div>

        <AnimatePresence>
          {revealed && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="overflow-hidden"
            >
              <div
                className={cn(
                  'mt-4 p-4 rounded-xl border text-sm leading-relaxed',
                  isCorrect
                    ? 'bg-green-50 border-green-200 text-green-800'
                    : 'bg-amber-50 border-amber-200 text-amber-800'
                )}
              >
                <div className="flex items-start gap-2">
                  <CheckCircle size={16} className="shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold mb-1">
                      {isCorrect ? '¡Excelente! Eso es prompt engineering.' : 'Casi. Esta es la clave:'}
                    </p>
                    <p>{feedback}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
