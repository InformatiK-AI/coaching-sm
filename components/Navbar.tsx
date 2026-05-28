'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { ThemeToggle } from '@/components/ThemeToggle';

const modules = [
  { id: 1, label: 'Ceremonias', href: '/modulo/1', color: '#003DA5' },
  { id: 2, label: 'Historias', href: '/modulo/2', color: '#7C3AED' },
  { id: 3, label: 'Documentación', href: '/modulo/3', color: '#059669' },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full glass border-b border-white/40 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3 shrink-0 focus-ring rounded-lg">
          <Image
            src="/logoSiiGroupChile_azul_fondoTransparente 2.png"
            alt="SII Group Chile"
            width={120}
            height={40}
            className="h-10 w-auto object-contain"
            priority
          />
          <span className="hidden sm:block text-xs font-semibold text-muted border-l border-border pl-3 leading-tight">
            Scrum Master<br />+ Copilot
          </span>
        </Link>

        <nav className="flex items-center gap-1" aria-label="Módulos del coaching">
          {modules.map((mod) => {
            const isActive = pathname === mod.href;
            return (
              <Link key={mod.id} href={mod.href} className="relative focus-ring rounded-lg">
                <motion.div
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  className={cn(
                    'px-3 py-1.5 rounded-lg text-sm font-medium transition-colors duration-150 cursor-pointer',
                    isActive
                      ? 'text-white'
                      : 'text-text hover:text-sii-primary'
                  )}
                  style={isActive ? { background: mod.color } : {}}
                >
                  <span className="hidden sm:inline">{mod.label}</span>
                  <span className="sm:hidden">{mod.id}</span>
                </motion.div>
                {isActive && (
                  <motion.div
                    layoutId="nav-indicator"
                    className="absolute -bottom-px left-0 right-0 h-0.5 rounded-full"
                    style={{ background: mod.color }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/" className="hidden sm:flex items-center gap-2 text-xs text-muted hover:text-sii-primary transition-colors focus-ring rounded">
            <span>← Inicio</span>
          </Link>
          <ThemeToggle className="text-muted hover:text-sii-primary hover:bg-bg" />
        </div>
      </div>
    </header>
  );
}
