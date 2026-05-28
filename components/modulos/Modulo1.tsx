'use client';

import { useState } from 'react';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import { CalendarDays, Users, ListTodo, Presentation, RotateCcw, Network, ChevronRight, Zap, TrendingUp } from 'lucide-react';
import type { ModuloCeremonias, Ceremonia } from '@/types';
import PromptCard from '@/components/PromptCard';
import PromptSimulator from '@/components/PromptSimulator';
import DraggableList from '@/components/DraggableList';
import DetailModal from '@/components/DetailModal';
import { cn } from '@/lib/utils';

const iconMap: Record<string, React.ReactNode> = {
  CalendarDays: <CalendarDays size={20} />,
  Users: <Users size={20} />,
  ListTodo: <ListTodo size={20} />,
  Presentation: <Presentation size={20} />,
  RotateCcw: <RotateCcw size={20} />,
  Network: <Network size={20} />,
};

const stagger: { container: Variants; item: Variants } = {
  container: { animate: { transition: { staggerChildren: 0.08 } } },
  item: {
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.35, ease: [0.25, 0.1, 0.25, 1] } },
  },
};

interface CeremoniaCardProps {
  ceremonia: Ceremonia;
  onClick: () => void;
}

function CeremoniaCard({ ceremonia, onClick }: CeremoniaCardProps) {
  return (
    <motion.div
      variants={stagger.item}
      whileHover={{ y: -4, boxShadow: `0 12px 32px ${ceremonia.color}28` }}
      onClick={onClick}
      className="bg-surface rounded-xl border border-border p-4 cursor-pointer transition-all duration-200 hover:border-current/30 group relative overflow-hidden"
      style={{ '--accent': ceremonia.color } as React.CSSProperties}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onClick()}
      aria-label={`Ver detalles de ${ceremonia.nombre}`}
    >
      <div
        className="absolute top-0 left-0 right-0 h-1 rounded-t-xl"
        style={{ background: ceremonia.color }}
      />
      <div className="flex items-start gap-3 pt-1">
        <div
          className="shrink-0 w-10 h-10 rounded-xl flex items-center justify-center text-white"
          style={{ background: ceremonia.color }}
        >
          {iconMap[ceremonia.icono]}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-semibold text-sm text-text group-hover:text-sii-primary transition-colors">
              {ceremonia.nombre}
            </h3>
            <ChevronRight size={14} className="text-muted shrink-0 group-hover:translate-x-1 transition-transform" />
          </div>
          <p className="text-xs text-muted mt-0.5">{ceremonia.duracion} · {ceremonia.cuando}</p>
          <p className="text-xs text-text/80 mt-2 leading-relaxed line-clamp-2">{ceremonia.definicion}</p>
        </div>
      </div>
      <div className="mt-3 flex items-center gap-2">
        <span className="text-xs font-medium text-muted flex items-center gap-1">
          <Zap size={11} style={{ color: ceremonia.color }} />
          {ceremonia.prompts.length} prompts
        </span>
        <span
          className="ml-auto text-xs px-2 py-0.5 rounded-full text-white font-medium"
          style={{ background: ceremonia.color }}
        >
          Ver detalles →
        </span>
      </div>
    </motion.div>
  );
}

interface Modulo1Props {
  data: ModuloCeremonias;
}

export default function Modulo1({ data }: Modulo1Props) {
  const [activeCeremonia, setActiveCeremonia] = useState<Ceremonia | null>(null);
  const [activeTab, setActiveTab] = useState<'ceremonias' | 'biblioteca' | 'ejercicio'>('ceremonias');
  const tabs = [
    { id: 'ceremonias' as const, label: 'Ceremonias', icon: <CalendarDays size={14} /> },
    { id: 'biblioteca' as const, label: 'Biblioteca de prompts', icon: <Zap size={14} /> },
    { id: 'ejercicio' as const, label: 'Ejercicio', icon: <TrendingUp size={14} /> },
  ];

  const allPrompts = data.ceremonias.flatMap((c) =>
    c.prompts.map((p) => ({ ...p, ceremoniaNombre: c.nombre, ceremoniaColor: c.color }))
  );

  const sprintPlanningData = data.ceremonias[0];
  const simulatorOpciones = sprintPlanningData?.ejercicio.elementos.map((e) => ({
    texto: e,
    esCorrecta: sprintPlanningData.ejercicio.respuestaCorrecta.includes(e),
  })) ?? [];

  return (
    <div className="space-y-6">
      <div
        className="rounded-2xl p-6 text-white relative overflow-hidden"
        style={{ background: `linear-gradient(135deg, ${data.color} 0%, ${data.color}CC 100%)` }}
      >
        <div className="absolute inset-0 opacity-5"
          style={{ backgroundImage: 'radial-gradient(circle at 70% 50%, white 1px, transparent 1px)', backgroundSize: '32px 32px' }}
        />
        <p className="text-sm text-white/70 font-medium mb-1">Módulo 1 · {data.duracion}</p>
        <h1 className="text-2xl sm:text-3xl font-bold">{data.titulo}</h1>
        <p className="text-sm text-white/80 mt-2 max-w-xl leading-relaxed">{data.descripcion}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <span className="text-xs bg-white/20 text-white px-3 py-1 rounded-full font-medium">
            {data.ceremonias.length} ceremonias
          </span>
          <span className="text-xs bg-white/20 text-white px-3 py-1 rounded-full font-medium">
            {allPrompts.length} prompts listos
          </span>
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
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
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'ceremonias' && (
          <motion.div
            key="ceremonias"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <motion.div
              variants={stagger.container}
              initial="initial"
              animate="animate"
              className="grid grid-cols-1 sm:grid-cols-2 gap-3"
            >
              {data.ceremonias.map((c) => (
                <CeremoniaCard key={c.id} ceremonia={c} onClick={() => setActiveCeremonia(c)} />
              ))}
            </motion.div>
            <p className="text-xs text-muted text-center mt-4">
              Haz click en cualquier ceremonia para ver los prompts y ejemplos completos
            </p>
          </motion.div>
        )}

        {activeTab === 'biblioteca' && (
          <motion.div
            key="biblioteca"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="space-y-4"
          >
            {data.ceremonias.map((c) => (
              <div key={c.id}>
                <div className="flex items-center gap-2 mb-3">
                  <div
                    className="w-6 h-6 rounded-lg flex items-center justify-center text-white shrink-0"
                    style={{ background: c.color }}
                  >
                    {iconMap[c.icono]}
                  </div>
                  <h3 className="text-sm font-bold text-text">{c.nombre}</h3>
                </div>
                <div className="space-y-3 pl-8">
                  {c.prompts.map((p, i) => (
                    <PromptCard key={p.id} prompt={p} index={i} />
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
        )}

        {activeTab === 'ejercicio' && (
          <motion.div
            key="ejercicio"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="space-y-4"
          >
            <div className="bg-surface rounded-xl border border-border p-4">
              <p className="text-sm text-muted mb-3">
                Practica eligiendo el mejor prompt para cada situación. Los prompts efectivos incluyen contexto del repo, formato de salida esperado, y un objetivo claro.
              </p>
            </div>
            {sprintPlanningData && (
              <PromptSimulator
                instruccion={sprintPlanningData.ejercicio.instruccion}
                opciones={simulatorOpciones}
                feedback={sprintPlanningData.ejercicio.feedback}
                color={data.color}
              />
            )}
            {data.ceremonias[1] && (
              <DraggableList
                instruccion={data.ceremonias[1].ejercicio.instruccion}
                elementos={data.ceremonias[1].ejercicio.elementos}
                respuestaCorrecta={data.ceremonias[1].ejercicio.respuestaCorrecta}
                feedback={data.ceremonias[1].ejercicio.feedback}
                color={data.ceremonias[1].color}
              />
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <DetailModal
        ceremonia={activeCeremonia}
        onClose={() => setActiveCeremonia(null)}
      />
    </div>
  );
}
