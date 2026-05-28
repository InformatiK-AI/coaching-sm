'use client';

import { useState } from 'react';
import * as Tabs from '@radix-ui/react-tabs';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, BookOpen, Code2, CheckSquare, Zap, ChevronDown, ChevronUp } from 'lucide-react';
import type { ModuloHistorias } from '@/types';
import PromptCard from '@/components/PromptCard';
import PromptSimulator from '@/components/PromptSimulator';
import { cn } from '@/lib/utils';

const nivelConfig = {
  mala: { label: '❌ Historia mala', bg: '#FEF2F2', border: '#FCA5A5', text: '#991B1B' },
  buena: { label: '⚠️ Historia buena', bg: '#FFFBEB', border: '#FCD34D', text: '#92400E' },
  excelente: { label: '✅ Historia excelente', bg: '#ECFDF5', border: '#6EE7B7', text: '#065F46' },
};

const conceptoIcons: Record<string, React.ReactNode> = {
  INVEST: <CheckSquare size={16} />,
  'Definition of Ready (DoR)': <BookOpen size={16} />,
  'Definition of Done (DoD)': <CheckSquare size={16} />,
  'Gherkin (Given/When/Then)': <Code2 size={16} />,
  'Copilot Workspace + Issues': <Zap size={16} />,
};

interface Modulo2Props {
  data: ModuloHistorias;
}

export default function Modulo2({ data }: Modulo2Props) {
  const [activeTab, setActiveTab] = useState<'roles' | 'conceptos' | 'ejemplos' | 'prompts' | 'ejercicio'>('roles');
  const [expandedConcepto, setExpandedConcepto] = useState<number | null>(null);
  const [expandedEjemplo, setExpandedEjemplo] = useState<number | null>(null);

  const tabs = [
    { id: 'roles' as const, label: 'Roles SM/PO/Dev', icon: <Users size={14} /> },
    { id: 'conceptos' as const, label: 'Conceptos clave', icon: <BookOpen size={14} /> },
    { id: 'ejemplos' as const, label: 'Ejemplos reales', icon: <Code2 size={14} /> },
    { id: 'prompts' as const, label: 'Prompts Copilot', icon: <Zap size={14} /> },
    { id: 'ejercicio' as const, label: 'Ejercicio', icon: <CheckSquare size={14} /> },
  ];

  const simulatorOpciones = data.ejercicio.elementos.map((e) => ({
    texto: e,
    esCorrecta: data.ejercicio.respuestaCorrecta.includes(e),
  }));

  return (
    <div className="space-y-6">
      <div
        className="rounded-2xl p-6 text-white relative overflow-hidden"
        style={{ background: `linear-gradient(135deg, ${data.color} 0%, ${data.color}CC 100%)` }}
      >
        <div className="absolute inset-0 opacity-5"
          style={{ backgroundImage: 'radial-gradient(circle at 70% 50%, white 1px, transparent 1px)', backgroundSize: '32px 32px' }}
        />
        <p className="text-sm text-white/85 font-medium mb-1">Módulo 2 · {data.duracion}</p>
        <h1 className="text-2xl sm:text-3xl font-bold">{data.titulo}</h1>
        <p className="text-sm text-white/80 mt-2 max-w-xl leading-relaxed">{data.descripcion}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <span className="text-xs bg-white/20 text-white px-3 py-1 rounded-full font-medium">
            {data.ejemplos.length} ejemplos progresivos
          </span>
          <span className="text-xs bg-white/20 text-white px-3 py-1 rounded-full font-medium">
            {data.prompts.length} prompts + Gherkin
          </span>
        </div>
      </div>

      <Tabs.Root value={activeTab} onValueChange={(v) => setActiveTab(v as typeof activeTab)}>
        <Tabs.List className="flex gap-2 overflow-x-auto scrollbar-hide pb-1" aria-label="Secciones del módulo">
          {tabs.map((tab) => (
            <Tabs.Trigger
              key={tab.id}
              value={tab.id}
              id={`tab-${tab.id}`}
              aria-controls={`panel-${tab.id}`}
              className={cn(
                'shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 cursor-pointer focus-ring',
                activeTab === tab.id
                  ? 'text-white'
                  : 'bg-surface border border-border text-muted hover:text-text'
              )}
              style={activeTab === tab.id ? { background: data.color } : {}}
            >
              {tab.icon}
              {tab.label}
            </Tabs.Trigger>
          ))}
        </Tabs.List>

      <AnimatePresence mode="wait">
        {activeTab === 'roles' && (
          <motion.div key="roles" role="tabpanel" id="panel-roles" aria-labelledby="tab-roles" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-4">
            <div className="bg-surface rounded-xl border border-border p-5">
              <h2 className="text-base font-bold text-text mb-2">{data.rolSmExplicacion.titulo}</h2>
              <p className="text-sm text-muted leading-relaxed mb-4">{data.rolSmExplicacion.descripcion}</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {data.rolSmExplicacion.diferencias.map((d) => (
                  <div key={d.rol} className="rounded-xl border-2 p-4" style={{ borderColor: d.color }}>
                    <h3 className="text-sm font-bold mb-2" style={{ color: d.color }}>{d.rol}</h3>
                    <p className="text-xs text-muted leading-relaxed">{d.responsabilidad}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 p-4 rounded-xl" style={{ background: `${data.color}10`, border: `2px solid ${data.color}30` }}>
                <p className="text-sm text-text">
                  <strong style={{ color: data.color }}>Clave para el SM:</strong> Copilot no reemplaza el rol del SM en las historias — lo amplifica. Con el SM asegurando que el issue tenga Gherkin claro, Copilot Workspace puede proponer automáticamente el plan de implementación completo, reduciendo el ciclo issue→código a minutos.
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'conceptos' && (
          <motion.div key="conceptos" role="tabpanel" id="panel-conceptos" aria-labelledby="tab-conceptos" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-2">
            {data.conceptosClave.map((c, i) => (
              <div key={c.nombre} className="bg-surface rounded-xl border border-border overflow-hidden">
                <button
                  onClick={() => setExpandedConcepto(expandedConcepto === i ? null : i)}
                  className="w-full flex items-center gap-3 p-4 text-left hover:bg-bg transition-colors cursor-pointer focus-ring"
                  aria-expanded={expandedConcepto === i}
                >
                  <div className="shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-white" style={{ background: data.color }}>
                    {conceptoIcons[c.nombre] ?? <BookOpen size={16} />}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-text">{c.nombre}</p>
                    <p className="text-xs text-muted mt-0.5 line-clamp-1">{c.descripcion}</p>
                  </div>
                  {expandedConcepto === i ? <ChevronUp size={16} className="text-muted shrink-0" /> : <ChevronDown size={16} className="text-muted shrink-0" />}
                </button>
                <AnimatePresence>
                  {expandedConcepto === i && (
                    <motion.div
                      initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }}
                      transition={{ duration: 0.2, ease: 'easeOut' }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 pb-4 pt-0 border-t border-border bg-bg">
                        <p className="text-sm text-muted mt-3 leading-relaxed">{c.descripcion}</p>
                        <div className="mt-3 p-3 rounded-lg" style={{ background: `${data.colorAccent}15`, border: `1px solid ${data.colorAccent}30` }}>
                          <p className="text-xs font-semibold mb-1" style={{ color: data.colorAccent }}>Cómo lo usa el SM con Copilot:</p>
                          <p className="text-xs text-text leading-relaxed">{c.aplicacion}</p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </motion.div>
        )}

        {activeTab === 'ejemplos' && (
          <motion.div key="ejemplos" role="tabpanel" id="panel-ejemplos" aria-labelledby="tab-ejemplos" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-3">
            <p className="text-sm text-muted">Observa la evolución progresiva de una historia. Haz click para ver el contenido completo.</p>
            {data.ejemplos.map((ej, i) => {
              const cfg = nivelConfig[ej.nivel];
              const isExpanded = expandedEjemplo === i;
              return (
                <div key={ej.nivel} className="rounded-xl border-2 overflow-hidden" style={{ borderColor: cfg.border }}>
                  <button
                    onClick={() => setExpandedEjemplo(isExpanded ? null : i)}
                    className="w-full flex items-center justify-between gap-3 p-4 text-left cursor-pointer focus-ring"
                    style={{ background: cfg.bg }}
                    aria-expanded={isExpanded}
                  >
                    <div>
                      <span className="text-xs font-bold" style={{ color: cfg.text }}>{cfg.label}</span>
                      <p className="text-sm font-semibold text-text mt-0.5">{ej.titulo}</p>
                    </div>
                    {isExpanded ? <ChevronUp size={16} className="text-muted shrink-0" /> : <ChevronDown size={16} className="text-muted shrink-0" />}
                  </button>
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }}
                        transition={{ duration: 0.25, ease: 'easeOut' }}
                        className="overflow-hidden"
                      >
                        <div className="p-4 border-t" style={{ borderColor: cfg.border }}>
                          <pre className="text-xs text-text leading-relaxed whitespace-pre-wrap font-mono bg-slate-900 text-slate-100 p-4 rounded-lg overflow-x-auto">{ej.contenido}</pre>
                          {ej.problemas && (
                            <div className="mt-3">
                              <p className="text-xs font-bold text-red-600 mb-2">Problemas identificados:</p>
                              <ul className="space-y-1">
                                {ej.problemas.map((p, j) => <li key={j} className="text-xs text-red-700 flex items-start gap-1.5"><span className="mt-0.5 shrink-0">•</span>{p}</li>)}
                              </ul>
                            </div>
                          )}
                          {ej.mejoras && (
                            <div className="mt-3">
                              <p className="text-xs font-bold text-green-700 mb-2">Por qué esta versión es mejor:</p>
                              <ul className="space-y-1">
                                {ej.mejoras.map((m, j) => <li key={j} className="text-xs text-green-800 flex items-start gap-1.5"><span className="mt-0.5 shrink-0">•</span>{m}</li>)}
                              </ul>
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </motion.div>
        )}

        {activeTab === 'prompts' && (
          <motion.div key="prompts" role="tabpanel" id="panel-prompts" aria-labelledby="tab-prompts" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-3">
            {data.prompts.map((p, i) => <PromptCard key={p.id} prompt={p} index={i} />)}
          </motion.div>
        )}

        {activeTab === 'ejercicio' && (
          <motion.div key="ejercicio" role="tabpanel" id="panel-ejercicio" aria-labelledby="tab-ejercicio" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <PromptSimulator
              instruccion={data.ejercicio.instruccion}
              opciones={simulatorOpciones}
              feedback={data.ejercicio.feedback}
              color={data.color}
            />
          </motion.div>
        )}
      </AnimatePresence>
      </Tabs.Root>
    </div>
  );
}
