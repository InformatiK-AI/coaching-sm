'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Copy, Check, ChevronDown, ChevronUp, Lightbulb, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Prompt } from '@/types';

const techniqueConfig: Record<string, { label: string; className: string }> = {
  'role-prompting':    { label: 'Role Prompting',  className: 'text-blue-700 bg-blue-50 dark:text-blue-300 dark:bg-blue-900/30' },
  'chain-of-thought': { label: 'Chain of Thought', className: 'text-purple-700 bg-purple-50 dark:text-purple-300 dark:bg-purple-900/30' },
  'few-shot':         { label: 'Few-Shot',          className: 'text-emerald-700 bg-emerald-50 dark:text-emerald-300 dark:bg-emerald-900/30' },
  'context-aware':    { label: 'Context Aware',     className: 'text-orange-700 bg-orange-50 dark:text-orange-300 dark:bg-orange-900/30' },
  'output-structure': { label: 'Output Structure',  className: 'text-sky-700 bg-sky-50 dark:text-sky-300 dark:bg-sky-900/30' },
};

interface PromptCardProps {
  prompt: Prompt;
  index?: number;
}

export default function PromptCard({ prompt, index = 0 }: PromptCardProps) {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const [showExample, setShowExample] = useState(false);
  const tech = techniqueConfig[prompt.tecnica] ?? techniqueConfig['role-prompting'];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(prompt.prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopyError(true);
      setTimeout(() => setCopyError(false), 2500);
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
            <span className={cn('badge-technique mb-2', tech.className)}>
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
            aria-label={copied ? 'Copiado' : copyError ? 'Error al copiar' : 'Copiar prompt'}
            className={cn(
              'shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 cursor-pointer focus-ring',
              copied
                ? 'bg-green-50 text-green-700 border border-green-200 dark:bg-green-900/30 dark:text-green-400 dark:border-green-700/50'
                : copyError
                ? 'bg-red-50 text-red-700 border border-red-200 dark:bg-red-900/30 dark:text-red-400 dark:border-red-700/50'
                : 'bg-sii-primary text-white hover:bg-sii-dark active:scale-95'
            )}
          >
            {copied ? <Check size={13} /> : copyError ? <AlertCircle size={13} /> : <Copy size={13} />}
            {copied ? 'Copiado' : copyError ? 'Error' : 'Copiar'}
          </button>
        </div>

        <div className="bg-slate-900 dark:bg-slate-950 rounded-lg p-3 relative">
          <pre className="text-slate-100 dark:text-slate-200 text-xs leading-relaxed whitespace-pre-wrap font-mono overflow-x-auto scrollbar-hide">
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
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-xs text-amber-900 leading-relaxed dark:bg-amber-900/20 dark:border-amber-700/50 dark:text-amber-300">
                  {prompt.ejemplo.input}
                </div>
              </div>
              <div>
                <p className="text-xs font-semibold text-muted uppercase tracking-wide mb-1">Output esperado</p>
                <div className="bg-green-50 border border-green-200 rounded-lg p-3 text-xs text-green-900 leading-relaxed whitespace-pre-wrap font-mono dark:bg-green-900/20 dark:border-green-700/50 dark:text-green-300">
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
