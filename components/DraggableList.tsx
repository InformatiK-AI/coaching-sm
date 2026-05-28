'use client';

import { useState } from 'react';
import { Reorder, useDragControls } from 'framer-motion';
import { GripVertical, CheckCircle2, RotateCcw } from 'lucide-react';
import { cn, accessibleColor } from '@/lib/utils';

interface DraggableListProps {
  instruccion: string;
  elementos: string[];
  respuestaCorrecta: string[];
  feedback: string;
  color?: string;
}

function DragItem({ item, color }: { item: string; color: string }) {
  const controls = useDragControls();
  return (
    <Reorder.Item
      value={item}
      dragListener={false}
      dragControls={controls}
      className="flex items-center gap-3 bg-surface border border-border rounded-lg px-3 py-2.5 text-sm text-text select-none cursor-default"
      whileDrag={{ scale: 1.02, boxShadow: '0 8px 24px rgba(0,61,165,0.15)', zIndex: 99 }}
      style={{ touchAction: 'none' }}
    >
      <div
        onPointerDown={(e) => controls.start(e)}
        className="text-border hover:text-muted cursor-grab active:cursor-grabbing touch-none shrink-0"
        aria-label="Arrastrar"
      >
        <GripVertical size={16} />
      </div>
      <span className="flex-1 leading-relaxed">{item}</span>
    </Reorder.Item>
  );
}

export default function DraggableList({ instruccion, elementos, respuestaCorrecta, feedback, color = '#003DA5' }: DraggableListProps) {
  const [items, setItems] = useState(elementos);
  const [checked, setChecked] = useState(false);

  const handleCheck = () => setChecked(true);
  const handleReset = () => {
    setItems(elementos);
    setChecked(false);
  };

  const isCorrect = checked && items.join('|') === respuestaCorrecta.join('|');

  return (
    <div className="bg-surface rounded-xl border border-border overflow-hidden">
      <div
        className="px-4 py-3 flex items-center gap-2"
        style={{ background: `${color}15`, borderBottom: `2px solid ${color}30` }}
      >
        <GripVertical size={16} style={{ color: accessibleColor(color) }} />
        <h3 className="text-sm font-bold" style={{ color: accessibleColor(color) }}>Ejercicio interactivo — Ordenar</h3>
      </div>

      <div className="p-4">
        <p className="text-sm font-medium text-text mb-4">{instruccion}</p>

        <Reorder.Group
          axis="y"
          values={items}
          onReorder={setItems}
          className="space-y-2"
        >
          {items.map((item) => (
            <DragItem key={item} item={item} color={color} />
          ))}
        </Reorder.Group>

        <div className="flex items-center gap-2 mt-4">
          {!checked ? (
            <button
              onClick={handleCheck}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-white transition-all duration-200 hover:opacity-90 active:scale-95 cursor-pointer focus-ring"
              style={{ background: color }}
            >
              <CheckCircle2 size={14} />
              Verificar orden
            </button>
          ) : (
            <button
              onClick={handleReset}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold border border-border text-muted hover:text-text hover:border-text/30 transition-colors cursor-pointer focus-ring"
            >
              <RotateCcw size={14} />
              Reintentar
            </button>
          )}
        </div>

        {checked && (
          <div
            className={cn(
              'mt-4 p-4 rounded-xl border text-sm leading-relaxed',
              isCorrect
                ? 'bg-green-50 border-green-200 text-green-800'
                : 'bg-amber-50 border-amber-200 text-amber-800'
            )}
          >
            <p className="font-semibold mb-1">
              {isCorrect ? '✅ ¡Perfecto!' : '⚠️ Casi — revisa el orden:'}
            </p>
            <p>{feedback}</p>
            {!isCorrect && (
              <ol className="mt-2 space-y-1 list-decimal list-inside text-xs opacity-80">
                {respuestaCorrecta.map((r, i) => <li key={i}>{r}</li>)}
              </ol>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
