'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Copy, Check, ChevronDown, ChevronUp, Lightbulb } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Prompt } from '@/types';

const techniqueConfig: Record<string, { label: string; color: string; bg: string }> = {
  'role-prompting':    { label: 'Role Prompting',     color: '#003DA5', bg: '#EFF6FF' },
  'chain-of-thought': { label: 'Chain of Thought',    color: '#7C3AED', bg: '#F5F3FF' },
  'few-shot':         { label: 'Few-Shot',             color: '#059669', bg: '#ECFDF5' },
  'context-aware':    { label: 'Context Aware',        color: '#C2410C', bg: '#FFF7ED' },
  'output-structure': { label: 'Output Structure',     color: '#0369A1', bg: '#EFF6FF' },
};

interface PromptCardProps {
  prompt: Prompt;
  index?: number;
}

export default function PromptCard({ prompt, index = 0 }: PromptCardProps) {
  const [copied, setCopied] = useState(false);
  const [showExample, setShowExample] = useState(false);
  const tech = techniqueConfig[prompt.tecnica] ?? techniqueConfig['role-prompting'];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(prompt.prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback silencioso
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.08, ease: 'easeOut' }}
      className="bg-surface rounded-xl border border-border card-shadow overflow-hidden"
    >
      <div className="p-4">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex-1 min-w-0">
            <span
              className="badge-technique mb-2"
              style={{ color: tech.color, background: tech.bg }}
            >
              {tech.label}
            </span>
            <h4 className="font-semibold text-text text-sm leading-snug">{prompt.titulo}</h4>
            <p className="text-xs text-muted mt-1 flex items-center gap-1">
              <Lightbulb size={12} className="shrink-0" />
              {prompt.cuando}
            </p>
          </div>
          <button
            onClick={handleCopy}
            aria-label={copied ? 'Copiado' : 'Copiar prompt'}
            className={cn(
              'shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 cursor-pointer focus-ring',
              copied
                ? 'bg-green-50 text-green-700 border border-green-200'
                : 'bg-sii-primary text-white hover:bg-sii-dark active:scale-95'
            )}
          >
            {copied ? <Check size={13} /> : <Copy size={13} />}
            {copied ? 'Copiado' : 'Copiar'}
          </button>
        </div>

        <div className="bg-slate-900 rounded-lg p-3 relative">
          <pre className="text-slate-100 text-xs leading-relaxed whitespace-pre-wrap font-mono overflow-x-auto scrollbar-hide">
            {prompt.prompt}
          </pre>
        </div>
      </div>

      <button
        onClick={() => setShowExample(!showExample)}
        className="w-full flex items-center justify-between px-4 py-2.5 border-t border-border text-xs font-medium text-muted hover:text-text hover:bg-bg transition-colors cursor-pointer focus-ring"
        aria-expanded={showExample}
      >
        <span>Ver ejemplo input/output</span>
        {showExample ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
      </button>

      <AnimatePresence>
        {showExample && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 space-y-3 bg-bg">
              <div>
                <p className="text-xs font-semibold text-muted uppercase tracking-wide mb-1">Input</p>
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-xs text-amber-900 leading-relaxed">
                  {prompt.ejemplo.input}
                </div>
              </div>
              <div>
                <p className="text-xs font-semibold text-muted uppercase tracking-wide mb-1">Output esperado</p>
                <div className="bg-green-50 border border-green-200 rounded-lg p-3 text-xs text-green-900 leading-relaxed whitespace-pre-wrap font-mono">
                  {prompt.ejemplo.output}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
