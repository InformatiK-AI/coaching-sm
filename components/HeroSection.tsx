'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { CalendarDays, BookText, FileCode2, ArrowRight, Sparkles, GitBranch, Clock, Users } from 'lucide-react';

const modules = [
  {
    id: 1,
    numero: '01',
    titulo: 'Ceremonias Ágiles',
    subtitulo: 'con GitHub Copilot',
    descripcion: 'Sprint Planning, Daily, Retro, Review y más — potenciados con prompts que leen tu repo real.',
    icono: <CalendarDays size={28} />,
    color: '#003DA5',
    gradiente: 'from-blue-900 to-blue-600',
    prompts: 18,
    href: '/modulo/1',
  },
  {
    id: 2,
    numero: '02',
    titulo: 'Historias de Usuario',
    subtitulo: 'INVEST + Gherkin + Copilot',
    descripcion: 'Cómo facilitar historias de calidad y usar Copilot Workspace para cerrar el ciclo issue→código.',
    icono: <BookText size={28} />,
    color: '#7C3AED',
    gradiente: 'from-purple-900 to-purple-600',
    prompts: 9,
    href: '/modulo/2',
  },
  {
    id: 3,
    numero: '03',
    titulo: 'Documentación Técnica',
    subtitulo: 'READMEs, ADRs, CHANGELOGs',
    descripcion: 'Genera en segundos documentación profesional desde el código real del repositorio.',
    icono: <FileCode2 size={28} />,
    color: '#059669',
    gradiente: 'from-emerald-900 to-emerald-600',
    prompts: 14,
    href: '/modulo/3',
  },
];

const timelineItems = [
  { label: 'Intro + contexto', duracion: '5 min', color: '#94A3B8' },
  { label: 'Módulo 1 · Ceremonias', duracion: '18 min', color: '#003DA5' },
  { label: 'Módulo 2 · Historias', duracion: '18 min', color: '#7C3AED' },
  { label: 'Módulo 3 · Docs', duracion: '18 min', color: '#059669' },
  { label: 'Cierre + práctica', duracion: '4 min', color: '#F97316' },
];

const stats = [
  { label: 'Prompts listos para usar', value: '41', icono: <Sparkles size={16} /> },
  { label: 'Ceremonias cubiertas', value: '6', icono: <CalendarDays size={16} /> },
  { label: 'Duración de la sesión', value: '1h', icono: <Clock size={16} /> },
  { label: 'Perfiles Scrum Master', value: '3', icono: <Users size={16} /> },
];

export default function HeroSection() {
  return (
    <div className="min-h-screen gradient-hero">
      <header className="sticky top-0 z-40 glass-dark border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="inline-flex items-center rounded-lg bg-white/95 px-3 py-1.5 shadow-sm">
            <Image
              src="/logoSiiGroupChile_azul_fondoTransparente 2.png"
              alt="SII Group Chile"
              width={180}
              height={60}
              className="h-10 w-auto object-contain md:h-12"
              priority
            />
          </div>
          <span className="text-xs text-white/60 hidden sm:block">
            Coaching Scrum Master + GitHub Copilot
          </span>
          <div className="flex items-center gap-2">
            <GitBranch size={16} className="text-white/60" />
            <span className="text-xs text-white/60 hidden sm:block">GitHub Copilot</span>
          </div>
        </div>
      </header>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-center max-w-4xl mx-auto"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white/80 text-xs font-semibold px-4 py-2 rounded-full mb-6"
          >
            <Sparkles size={12} />
            Coaching 1-1 · SII Group Chile · 2025
          </motion.div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
            <span className="text-gradient">Scrum Master</span>
            <br />
            <span className="text-white">potenciado con</span>
            <br />
            <span className="text-gradient">GitHub Copilot</span>
          </h1>

          <p className="text-lg text-white/70 leading-relaxed max-w-2xl mx-auto mb-8">
            En esta sesión de <strong className="text-white">1 hora</strong> vas a aprender a usar GitHub Copilot para transformar cómo facilitas ceremonias, escribes historias de usuario y generas documentación técnica.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl mx-auto mb-10">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.08, duration: 0.35 }}
                className="glass-dark rounded-xl p-3 text-center border border-white/15"
              >
                <div className="flex justify-center mb-1 text-white/60">{stat.icono}</div>
                <div className="text-2xl font-bold text-white">{stat.value}</div>
                <div className="text-xs text-white/50 leading-tight mt-0.5">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          <Link
            href="/modulo/1"
            className="inline-flex items-center gap-2 bg-accent-orange text-white font-bold px-8 py-4 rounded-2xl text-base hover:opacity-90 active:scale-95 transition-all duration-200 shadow-lg shadow-orange-500/30 focus-ring"
          >
            Comenzar la sesión
            <ArrowRight size={18} />
          </Link>
        </motion.div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-12">
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.4 }}
          className="text-sm font-bold text-white/40 uppercase tracking-widest text-center mb-8"
        >
          Agenda de la sesión — 1 hora
        </motion.h2>

        <div className="relative max-w-3xl mx-auto">
          <div className="absolute left-6 sm:left-1/2 top-0 bottom-0 w-px bg-white/10" aria-hidden="true" />
          <div className="space-y-3">
            {timelineItems.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.1, duration: 0.35, ease: 'easeOut' }}
                className="relative flex items-center gap-4 pl-14 sm:pl-0 sm:justify-center"
              >
                <div
                  className="absolute left-4 sm:static shrink-0 w-5 h-5 rounded-full border-2 border-white/30 z-10"
                  style={{ background: item.color }}
                />
                <div className="glass-dark rounded-xl px-4 py-2.5 border border-white/10 flex items-center gap-3 sm:w-72">
                  <div>
                    <p className="text-sm font-semibold text-white">{item.label}</p>
                    <p className="text-xs text-white/50">{item.duracion}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.5 }}
        >
          <h2 className="text-sm font-bold text-white/40 uppercase tracking-widest text-center mb-6">
            Los 3 módulos
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {modules.map((mod, i) => (
              <motion.div
                key={mod.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 + i * 0.1, duration: 0.4, ease: 'easeOut' }}
              >
                <Link href={mod.href} className="block focus-ring rounded-2xl group">
                  <motion.div
                    whileHover={{ y: -4, boxShadow: `0 24px 48px ${mod.color}40` }}
                    transition={{ duration: 0.2, ease: 'easeOut' }}
                    className="glass-dark rounded-2xl p-6 border border-white/15 h-full cursor-pointer transition-all duration-200"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div
                        className="w-12 h-12 rounded-2xl flex items-center justify-center text-white"
                        style={{ background: mod.color }}
                      >
                        {mod.icono}
                      </div>
                      <span className="text-4xl font-black text-white/10">{mod.numero}</span>
                    </div>
                    <h3 className="text-base font-bold text-white mb-0.5">{mod.titulo}</h3>
                    <p className="text-xs text-white/50 mb-3">{mod.subtitulo}</p>
                    <p className="text-sm text-white/70 leading-relaxed mb-4">{mod.descripcion}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-white/50">{mod.prompts} prompts incluidos</span>
                      <span
                        className="flex items-center gap-1 text-xs font-semibold text-white px-3 py-1.5 rounded-lg group-hover:gap-2 transition-all"
                        style={{ background: mod.color }}
                      >
                        Ir al módulo <ArrowRight size={12} />
                      </span>
                    </div>
                  </motion.div>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>
    </div>
  );
}
