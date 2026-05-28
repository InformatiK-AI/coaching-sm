'use client';

import { create } from 'zustand';

interface SimuladorState {
  promptSeleccionado: string | null;
  respuestaVisible: boolean;
  copiado: string | null;
  setPromptSeleccionado: (id: string | null) => void;
  setRespuestaVisible: (visible: boolean) => void;
  setCopiado: (id: string | null) => void;
}

export const useSimuladorStore = create<SimuladorState>((set) => ({
  promptSeleccionado: null,
  respuestaVisible: false,
  copiado: null,
  setPromptSeleccionado: (id) => set({ promptSeleccionado: id, respuestaVisible: false }),
  setRespuestaVisible: (visible) => set({ respuestaVisible: visible }),
  setCopiado: (id) => set({ copiado: id }),
}));
