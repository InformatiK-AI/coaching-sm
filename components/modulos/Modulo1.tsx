'use client';

import { useState } from 'react';
import * as Tabs from '@radix-ui/react-tabs';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import { CalendarDays, Users, ListTodo, Presentation, RotateCcw, Network, ChevronRight, Zap, TrendingUp, BookOpen, Dumbbell } from 'lucide-react';
import type { ModuloCeremonias, Ceremonia } from '@/types';
import PromptCard from '@/components/PromptCard';
import PromptSimulator from '@/components/PromptSimulator';
import DraggableList from '@/components/DraggableList';
import DetailModal from '@/components/DetailModal';
import { cn, accessibleColor } from '@/lib/utils';

const iconMap: Record<string, React.ReactNode> = {
  CalendarDays: <CalendarDays size={20} />,
  Users: <Users size={20} />,
  ListTodo: <ListTodo size={20} />,
  Presentation: <Presentation size={20} />,
  RotateCcw: <RotateCcw size={20} />,
  Network: <Network size={20} />,
};

const stagger: { container: Variants; item: Variants } = {
  container: { animate: { transition: { staggerChildren: 0.07 } } },
  item: {
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.38, ease: [0.22, 1, 0.36, 1] } },
  },
};

interface CeremoniaCardProps {
  ceremonia: Ceremonia;
  onClick: () => void;
}

function CeremoniaCard({ ceremonia, onClick }: CeremoniaCardProps) {
  return (
    <motion.button
      type="button"
      variants={stagger.item}
      whileHover={{ y: -5, boxShadow: `0 16px 40px ${ceremonia.color}30` }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      onClick={onClick}
      className="w-full text-left bg-surface rounded-2xl border border-border p-4 cursor-pointer group relative overflow-hidden focus-ring"
      style={{ '--accent': ceremonia.color } as React.CSSProperties}
      aria-label={`Ver detalles de ${ceremonia.nombre}`}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = `${ceremonia.color}40`;
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = '';
      }}
    >
      {/* Top color stripe */}
      <div
        className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl"
        style={{ background: `linear-gradient(90deg, ${ceremonia.color}, ${ceremonia.color}99)` }}
      />

      <div className="flex items-start gap-3 pt-2">
        {/* Icon */}
        <div
          className="shrink-0 w-11 h-11 rounded-xl flex items-center justify-center text-white shadow-sm"
          style={{
            background: `linear-gradient(135deg, ${ceremonia.color}, ${ceremonia.color}CC)`,
            boxShadow: `0 4px 12px ${ceremonia.color}30`,
          }}
        >
          {iconMap[ceremonia.icono]}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-semibold text-sm text-text group-hover:text-sii-primary transition-colors leading-snug">
              {ceremonia.nombre}
            </h3>
            <ChevronRight
              size={14}
              className="text-muted shrink-0 group-hover:translate-x-1 group-hover:text-sii-primary transition-all duration-200"
            />
          </div>
          <p className="text-xs text-muted mt-0.5">{ceremonia.duracion} · {ceremonia.cuando}</p>
          <p className="text-xs text-text/80 mt-2 leading-relaxed line-clamp-2">{ceremonia.definicion}</p>
        </div>
      </div>

      <div className="mt-3 pt-2.5 border-t border-border/60 flex items-center gap-2">
        <span className="text-xs font-medium text-muted flex items-center gap-1">
          <Zap size={11} style={{ color: ceremonia.color }} />
          {ceremonia.prompts.length} prompts
        </span>
        {/* Badge "Ver detalles" — usa accessibleColor para garantizar contraste en badges */}
        <span
          className="ml-auto text-xs px-2.5 py-1 rounded-full text-white font-semibold tracking-tight"
          style={{ background: accessibleColor(ceremonia.color) }}
        >
          Ver detalles →
        </span>
      </div>
    </motion.button>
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
    { id: 'biblioteca' as const, label: 'Biblioteca de prompts', icon: <BookOpen size={14} /> },
    { id: 'ejercicio' as const, label: 'Ejercicio', icon: <Dumbbell size={14} /> },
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

      {/* Hero del módulo — contraste corregido */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="rounded-2xl p-6 text-white relative overflow-hidden"
        style={{ background: `linear-gradient(135deg, ${data.color} 0%, ${data.color}CC 60%, ${data.color}AA 100%)` }}
      >
        {/* Dot pattern */}
        <div
          className="absolute inset-0 opacity-5 pointer-events-none"
          style={{ backgroundImage: 'radial-gradient(circle at 70% 50%, white 1px, transparent 1px)', backgroundSize: '28px 28px' }}
          aria-hidden="true"
        />
        {/* Glow sutil */}
        <div
          className="absolute -top-16 -right-16 w-48 h-48 rounded-full pointer-events-none opacity-20"
          style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.4) 0%, transparent 70%)' }}
          aria-hidden="true"
        />

        <div className="relative">
          {/* Label — contraste corregido: /85 en vez de /70 */}
          <p className="text-sm text-white/85 font-medium mb-1.5 flex items-center gap-1.5">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-white/60" aria-hidden="true" />
            Módulo 1 · {data.duracion}
          </p>

          <h1 className="text-2xl sm:text-3xl font-bold leading-tight">{data.titulo}</h1>
          <p className="text-sm text-white/85 mt-2 max-w-xl leading-relaxed">{data.descripcion}</p>

          <div className="mt-5 flex flex-wrap gap-2">
            <span className="text-xs bg-white/15 border border-white/20 text-white px-3 py-1.5 rounded-full font-semibold backdrop-blur-sm">
              {data.ceremonias.length} ceremonias
            </span>
            <span className="text-xs bg-white/15 border border-white/20 text-white px-3 py-1.5 rounded-full font-semibold backdrop-blur-sm">
              {allPrompts.length} prompts listos
            </span>
          </div>
        </div>
      </motion.div>

      {/* Tabs — Radix Tabs para navegación por teclado + ARIA */}
      <Tabs.Root value={activeTab} onValueChange={(v) => setActiveTab(v as typeof activeTab)}>
        <Tabs.List className="flex gap-2 overflow-x-auto scrollbar-hide pb-1" aria-label="Secciones del módulo">
          {tabs.map((tab) => (
            <Tabs.Trigger
              key={tab.id}
              value={tab.id}
              id={`tab-${tab.id}`}
              aria-controls={`panel-${tab.id}`}
              className={cn(
                'shrink-0 flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 cursor-pointer focus-ring',
                activeTab === tab.id
                  ? 'text-white shadow-md'
                  : 'bg-surface border border-border text-muted hover:text-text hover:border-text/20 hover:bg-bg/50'
              )}
              style={
                activeTab === tab.id
                  ? { background: `linear-gradient(135deg, ${data.color}, ${data.color}CC)`, boxShadow: `0 4px 16px ${data.color}35` }
                  : {}
              }
            >
              {tab.icon}
              {tab.label}
            </Tabs.Trigger>
          ))}
        </Tabs.List>

      {/* Contenido por tab */}
      <AnimatePresence mode="wait">

        {activeTab === 'ceremonias' && (
          <motion.div
            key="ceremonias"
            role="tabpanel"
            id="panel-ceremonias"
            aria-labelledby="tab-ceremonias"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
          >
            <motion.div
              variants={stagger.container}
              initial="initial"
              animate="animate"
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              {data.ceremonias.map((c) => (
                <CeremoniaCard key={c.id} ceremonia={c} onClick={() => setActiveCeremonia(c)} />
              ))}
            </motion.div>
            <p className="text-xs text-muted text-center mt-5">
              Haz click en cualquier ceremonia para ver los prompts y ejemplos completos
            </p>
          </motion.div>
        )}

        {activeTab === 'biblioteca' && (
          <motion.div
            key="biblioteca"
            role="tabpanel"
            id="panel-biblioteca"
            aria-labelledby="tab-biblioteca"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="space-y-6"
          >
            {data.ceremonias.map((c, ci) => (
              <motion.div
                key={c.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: ci * 0.06, duration: 0.3 }}
              >
                <div className="flex items-center gap-2.5 mb-3">
                  <div
                    className="w-7 h-7 rounded-lg flex items-center justify-center text-white shrink-0"
                    style={{
                      background: `linear-gradient(135deg, ${c.color}, ${c.color}CC)`,
                      boxShadow: `0 2px 8px ${c.color}30`,
                    }}
                  >
                    {iconMap[c.icono]}
                  </div>
                  <h3 className="text-sm font-bold text-text">{c.nombre}</h3>
                  <span className="text-xs text-muted ml-auto">{c.prompts.length} prompts</span>
                </div>
                <div className="space-y-3 pl-9">
                  {c.prompts.map((p, i) => (
                    <PromptCard key={p.id} prompt={p} index={i} />
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {activeTab === 'ejercicio' && (
          <motion.div
            key="ejercicio"
            role="tabpanel"
            id="panel-ejercicio"
            aria-labelledby="tab-ejercicio"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="space-y-4"
          >
            <div className="bg-surface rounded-xl border border-border p-4">
              <p className="text-sm text-muted leading-relaxed">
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
      </Tabs.Root>

      <DetailModal
        ceremonia={activeCeremonia}
        onClose={() => setActiveCeremonia(null)}
      />
    </div>
  );
}
