'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { CalendarDays, BookText, FileCode2, ArrowRight, Sparkles, GitBranch, Clock, Users } from 'lucide-react';
import { ThemeToggle } from '@/components/ThemeToggle';

const modules = [
  {
    id: 1,
    numero: '01',
    titulo: 'Ceremonias Ágiles',
    subtitulo: 'con GitHub Copilot',
    descripcion: 'Sprint Planning, Daily, Retro, Review y más — potenciados con prompts que leen tu repo real.',
    icono: <CalendarDays size={28} />,
    color: '#003DA5',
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
  { label: 'Prompts listos para usar', value: '41', icono: <Sparkles size={16} />, accent: '#67E8F9' },
  { label: 'Ceremonias cubiertas', value: '6', icono: <CalendarDays size={16} />, accent: '#3B82F6' },
  { label: 'Duración de la sesión', value: '1h', icono: <Clock size={16} />, accent: '#F97316' },
  { label: 'Perfiles Scrum Master', value: '3', icono: <Users size={16} />, accent: '#7C3AED' },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } },
};

export default function HeroSection() {
  return (
    <div className="min-h-screen gradient-hero">
      {/* Ambient glow orbs — decorative only */}
      <div className="hero-orb hero-orb-1" aria-hidden="true" />
      <div className="hero-orb hero-orb-2" aria-hidden="true" />
      <div className="hero-orb hero-orb-3" aria-hidden="true" />

      {/* Navbar */}
      <header className="sticky top-0 z-40 glass-dark border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Image
            src="/logoSiiGroupChile_azul_fondoTransparente 2.png"
            alt="SII Group Chile"
            width={180}
            height={60}
            className="h-10 w-auto object-contain md:h-12 brightness-0 invert"
            priority
          />
          <span className="text-xs text-white/70 hidden sm:block tracking-wide">
            Coaching Scrum Master + GitHub Copilot
          </span>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-3 py-1.5">
              <GitBranch size={14} className="text-[#67E8F9]" />
              <span className="text-xs text-white/75 hidden sm:block font-medium">GitHub Copilot</span>
            </div>
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Hero section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-12 relative">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center max-w-4xl mx-auto"
        >
          {/* Badge pill */}
          <motion.div variants={itemVariants}>
            <span className="inline-flex items-center gap-2 bg-white/8 border border-[#67E8F9]/30 text-white/90 text-xs font-semibold px-4 py-2 rounded-full mb-8 backdrop-blur-sm">
              <Sparkles size={12} className="text-[#67E8F9]" />
              Coaching 1-1 · SII Group Chile · 2025
            </span>
          </motion.div>

          {/* Main title */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-6"
          >
            <span className="text-gradient">Scrum Master</span>
            <br />
            <span className="text-white/90">potenciado con</span>
            <br />
            <span className="text-gradient">GitHub Copilot</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={itemVariants}
            className="text-lg sm:text-xl text-white/75 leading-relaxed max-w-2xl mx-auto mb-10"
          >
            En esta sesión de{' '}
            <strong className="text-white font-semibold">1 hora</strong>{' '}
            vas a aprender a usar GitHub Copilot para transformar cómo facilitas ceremonias, escribes historias de usuario y generas documentación técnica.
          </motion.p>

          {/* Stats grid */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl mx-auto mb-10"
          >
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="glass-dark rounded-2xl p-4 text-center border border-white/10 hover:border-white/20 transition-all duration-200"
              >
                <div className="flex justify-center mb-2" style={{ color: stat.accent }}>
                  {stat.icono}
                </div>
                <div className="text-2xl sm:text-3xl font-black text-white">{stat.value}</div>
                <div className="text-xs text-white/60 leading-tight mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>

          {/* CTA */}
          <motion.div variants={itemVariants}>
            <Link
              href="/modulo/1"
              className="inline-flex items-center gap-2.5 bg-accent-orange text-white font-bold px-8 py-4 rounded-2xl text-base hover:opacity-90 active:scale-95 transition-all duration-200 focus-ring"
              style={{ boxShadow: '0 8px 24px rgba(249,115,22,0.35), 0 2px 8px rgba(249,115,22,0.2)' }}
            >
              Comenzar la sesión
              <ArrowRight size={18} />
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Agenda */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
        >
          {/* Section label — contraste corregido */}
          <h2 className="section-label mb-8">
            Agenda de la sesión — 1 hora
          </h2>

          <div className="relative max-w-3xl mx-auto">
            <div
              className="absolute left-6 sm:left-1/2 top-0 bottom-0 w-px"
              style={{ background: 'linear-gradient(to bottom, rgba(103,232,249,0.25), rgba(255,255,255,0.08), transparent)' }}
              aria-hidden="true"
            />
            <div className="space-y-3">
              {timelineItems.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ delay: i * 0.09, duration: 0.38, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
                  className="relative flex items-center gap-4 pl-14 sm:pl-0 sm:justify-center"
                >
                  <div
                    className="absolute left-4 sm:static shrink-0 w-5 h-5 rounded-full border-2 border-white/25 z-10"
                    style={{ background: item.color, boxShadow: `0 0 12px ${item.color}70` }}
                  />
                  <div className="glass-dark rounded-xl px-4 py-3 border border-white/10 flex items-center gap-3 sm:w-72 hover:border-white/18 transition-colors duration-200">
                    <div>
                      <p className="text-sm font-semibold text-white">{item.label}</p>
                      <p className="text-xs text-white/60">{item.duracion}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* Modules */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
        >
          {/* Section label — contraste corregido */}
          <h2 className="section-label mb-8">
            Los 3 módulos
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {modules.map((mod, i) => (
              <motion.div
                key={mod.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: i * 0.1, duration: 0.45, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
              >
                <Link href={mod.href} className="block focus-ring rounded-2xl group">
                  <motion.div
                    whileHover={{ y: -6 }}
                    transition={{ duration: 0.22, ease: 'easeOut' }}
                    className="glass-dark rounded-2xl p-6 border border-white/10 h-full cursor-pointer transition-all duration-300"
                    onMouseEnter={(e) => {
                      const el = e.currentTarget as HTMLElement;
                      el.style.boxShadow = `0 20px 48px ${mod.color}35, 0 4px 16px rgba(0,0,0,0.2)`;
                      el.style.borderColor = `${mod.color}50`;
                    }}
                    onMouseLeave={(e) => {
                      const el = e.currentTarget as HTMLElement;
                      el.style.boxShadow = '';
                      el.style.borderColor = '';
                    }}
                  >
                    <div className="flex items-start justify-between mb-5">
                      <div
                        className="w-12 h-12 rounded-2xl flex items-center justify-center text-white"
                        style={{
                          background: `linear-gradient(135deg, ${mod.color}cc, ${mod.color})`,
                          boxShadow: `0 4px 16px ${mod.color}40`,
                        }}
                      >
                        {mod.icono}
                      </div>
                      <span className="text-5xl font-black text-white/15 leading-none select-none">
                        {mod.numero}
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-white mb-1">{mod.titulo}</h3>
                    <p className="text-xs text-white/65 mb-3 font-medium">{mod.subtitulo}</p>
                    <p className="text-sm text-white/70 leading-relaxed mb-5">{mod.descripcion}</p>

                    <div className="flex items-center justify-between">
                      <span className="text-xs text-white/60">{mod.prompts} prompts incluidos</span>
                      <span
                        className="flex items-center gap-1 text-xs font-semibold text-white px-3 py-1.5 rounded-lg group-hover:gap-2 transition-all duration-200"
                        style={{
                          background: `linear-gradient(135deg, ${mod.color}cc, ${mod.color})`,
                          boxShadow: `0 2px 8px ${mod.color}30`,
                        }}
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
