'use client';

import { useState } from 'react';
import * as Tabs from '@radix-ui/react-tabs';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, FileText, Tag, CheckSquare, UserPlus, AlertTriangle, Zap, Code2, ChevronDown, ChevronUp } from 'lucide-react';
import type { ModuloDocs, TipoDoc } from '@/types';
import PromptCard from '@/components/PromptCard';
import PromptSimulator from '@/components/PromptSimulator';
import { cn } from '@/lib/utils';

const iconMap: Record<string, React.ReactNode> = {
  BookOpen: <BookOpen size={18} />,
  FileText: <FileText size={18} />,
  Tag: <Tag size={18} />,
  CheckSquare: <CheckSquare size={18} />,
  UserPlus: <UserPlus size={18} />,
  AlertTriangle: <AlertTriangle size={18} />,
};

interface DocCardProps {
  tipo: TipoDoc;
  isActive: boolean;
  onClick: () => void;
}

function DocCard({ tipo, isActive, onClick }: DocCardProps) {
  return (
    <motion.button
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={cn(
        'w-full text-left rounded-xl border-2 p-4 transition-all duration-200 cursor-pointer focus-ring',
        isActive ? 'text-white' : 'bg-surface border-border hover:border-current/40'
      )}
      style={isActive ? { background: tipo.color, borderColor: tipo.color } : {}}
    >
      <div className="flex items-center gap-3">
        <div className={cn('w-9 h-9 rounded-xl flex items-center justify-center shrink-0', isActive ? 'bg-white/20' : 'text-white')}
          style={!isActive ? { background: tipo.color } : {}}>
          <span style={isActive ? { color: 'white' } : { color: 'white' }}>
            {iconMap[tipo.icono]}
          </span>
        </div>
        <div className="flex-1 min-w-0">
          <p className={cn('text-sm font-bold', isActive ? 'text-white' : 'text-text')}>{tipo.nombre}</p>
          <p className={cn('text-xs mt-0.5 line-clamp-1', isActive ? 'text-white/70' : 'text-muted')}>{tipo.descripcion}</p>
        </div>
      </div>
    </motion.button>
  );
}

interface Modulo3Props {
  data: ModuloDocs;
}

export default function Modulo3({ data }: Modulo3Props) {
  const [activeTipo, setActiveTipo] = useState<TipoDoc>(data.tipos[0]);
  const [activeTab, setActiveTab] = useState<'tipos' | 'biblioteca' | 'ejercicio'>('tipos');
  const [showTemplate, setShowTemplate] = useState(false);

  const tabs = [
    { id: 'tipos' as const, label: 'Tipos de doc', icon: <FileText size={14} /> },
    { id: 'biblioteca' as const, label: 'Biblioteca', icon: <Zap size={14} /> },
    { id: 'ejercicio' as const, label: 'Ejercicio', icon: <Code2 size={14} /> },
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
        <p className="text-sm text-white/85 font-medium mb-1">Módulo 3 · {data.duracion}</p>
        <h1 className="text-2xl sm:text-3xl font-bold">{data.titulo}</h1>
        <p className="text-sm text-white/80 mt-2 max-w-xl leading-relaxed">{data.descripcion}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <span className="text-xs bg-white/20 text-white px-3 py-1 rounded-full font-medium">
            {data.tipos.length} tipos de documentación
          </span>
          <span className="text-xs bg-white/20 text-white px-3 py-1 rounded-full font-medium">
            {data.tipos.reduce((acc, t) => acc + t.prompts.length, 0)} prompts copy-paste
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
        {activeTab === 'tipos' && (
          <motion.div key="tipos" role="tabpanel" id="panel-tipos" aria-labelledby="tab-tipos" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {data.tipos.map((tipo) => (
                <DocCard
                  key={tipo.id}
                  tipo={tipo}
                  isActive={activeTipo.id === tipo.id}
                  onClick={() => { setActiveTipo(tipo); setShowTemplate(false); }}
                />
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTipo.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="bg-surface rounded-xl border border-border overflow-hidden"
              >
                <div className="p-5" style={{ background: `${activeTipo.color}10`, borderBottom: `2px solid ${activeTipo.color}30` }}>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white" style={{ background: activeTipo.color }}>
                      {iconMap[activeTipo.icono]}
                    </div>
                    <div>
                      <h2 className="text-base font-bold text-text">{activeTipo.nombre}</h2>
                      <p className="text-xs text-muted">{activeTipo.cuandoUsarlo}</p>
                    </div>
                  </div>
                  <p className="text-sm text-text leading-relaxed">{activeTipo.descripcion}</p>
                </div>

                <div className="p-5 space-y-3">
                  <h3 className="text-xs font-bold text-muted uppercase tracking-widest">Prompts listos para Copilot</h3>
                  {activeTipo.prompts.map((p, i) => (
                    <PromptCard key={p.id} prompt={p} index={i} />
                  ))}
                </div>

                <div className="border-t border-border">
                  <button
                    onClick={() => setShowTemplate(!showTemplate)}
                    className="w-full flex items-center justify-between px-5 py-3 text-sm font-medium text-muted hover:text-text hover:bg-bg transition-colors cursor-pointer focus-ring"
                    aria-expanded={showTemplate}
                  >
                    <span>Ver plantilla del documento</span>
                    {showTemplate ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                  </button>
                  <AnimatePresence>
                    {showTemplate && (
                      <motion.div
                        initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-5">
                          <pre className="text-xs text-slate-100 bg-slate-900 p-4 rounded-lg whitespace-pre-wrap font-mono leading-relaxed overflow-x-auto">{activeTipo.plantilla}</pre>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        )}

        {activeTab === 'biblioteca' && (
          <motion.div key="biblioteca" role="tabpanel" id="panel-biblioteca" aria-labelledby="tab-biblioteca" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-6">
            {data.tipos.map((tipo) => (
              <div key={tipo.id}>
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-7 h-7 rounded-lg flex items-center justify-center text-white shrink-0" style={{ background: tipo.color }}>
                    {iconMap[tipo.icono]}
                  </div>
                  <h3 className="text-sm font-bold text-text">{tipo.nombre}</h3>
                </div>
                <div className="space-y-3 pl-9">
                  {tipo.prompts.map((p, i) => <PromptCard key={p.id} prompt={p} index={i} />)}
                </div>
              </div>
            ))}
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
