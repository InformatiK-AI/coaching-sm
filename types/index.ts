export interface PromptEjemplo {
  input: string;
  output: string;
}

export interface Prompt {
  id: string;
  titulo: string;
  tecnica: 'role-prompting' | 'chain-of-thought' | 'few-shot' | 'context-aware' | 'output-structure';
  cuando: string;
  prompt: string;
  ejemplo: PromptEjemplo;
}

export interface Ejercicio {
  tipo: 'ordenar' | 'simulador' | 'clasificar';
  instruccion: string;
  elementos: string[];
  respuestaCorrecta: string[];
  feedback: string;
}

export interface Ceremonia {
  id: string;
  nombre: string;
  icono: string;
  color: string;
  duracion: string;
  cuando: string;
  definicion: string;
  painPoints: string[];
  transformacion: string;
  impacto: string;
  prompts: Prompt[];
  ejercicio: Ejercicio;
}

export interface ModuloCeremonias {
  id: number;
  slug: 'ceremonias';
  titulo: string;
  subtitulo: string;
  duracion: string;
  descripcion: string;
  color: string;
  colorAccent: string;
  ceremonias: Ceremonia[];
}

export interface EjemploHistoria {
  nivel: 'mala' | 'buena' | 'excelente';
  etiqueta: string;
  titulo: string;
  contenido: string;
  problemas?: string[];
  mejoras?: string[];
}

export interface ConceptoHistoria {
  nombre: string;
  descripcion: string;
  aplicacion: string;
}

export interface ModuloHistorias {
  id: number;
  slug: 'historias';
  titulo: string;
  subtitulo: string;
  duracion: string;
  descripcion: string;
  color: string;
  colorAccent: string;
  rolSmExplicacion: {
    titulo: string;
    descripcion: string;
    diferencias: Array<{ rol: string; responsabilidad: string; color: string }>;
  };
  conceptosClave: ConceptoHistoria[];
  ejemplos: EjemploHistoria[];
  prompts: Prompt[];
  ejercicio: Ejercicio;
}

export interface TipoDoc {
  id: string;
  nombre: string;
  icono: string;
  color: string;
  descripcion: string;
  cuandoUsarlo: string;
  prompts: Prompt[];
  plantilla: string;
}

export interface ModuloDocs {
  id: number;
  slug: 'docs';
  titulo: string;
  subtitulo: string;
  duracion: string;
  descripcion: string;
  color: string;
  colorAccent: string;
  tipos: TipoDoc[];
  ejercicio: Ejercicio;
}

export type Modulo = ModuloCeremonias | ModuloHistorias | ModuloDocs;
