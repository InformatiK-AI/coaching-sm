'use client';

import { useEffect } from 'react';
import { Sun, Moon, Monitor } from 'lucide-react';
import { useThemeStore } from '@/lib/theme-store';
import { cn } from '@/lib/utils';

function applyTheme(theme: 'light' | 'dark' | 'system') {
  const root = document.documentElement;
  if (theme === 'dark') {
    root.classList.add('dark');
  } else if (theme === 'light') {
    root.classList.remove('dark');
  } else {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    root.classList.toggle('dark', prefersDark);
  }
}

interface ThemeToggleProps {
  className?: string;
}

export function ThemeToggle({ className }: ThemeToggleProps) {
  const { theme, setTheme, setResolvedTheme } = useThemeStore();

  // Apply theme and track resolved value
  useEffect(() => {
    applyTheme(theme);
    const isDark = document.documentElement.classList.contains('dark');
    setResolvedTheme(isDark ? 'dark' : 'light');
  }, [theme, setResolvedTheme]);

  // React to system preference changes when theme === 'system'
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = () => {
      if (theme === 'system') {
        applyTheme('system');
        setResolvedTheme(mq.matches ? 'dark' : 'light');
      }
    };
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, [theme, setResolvedTheme]);

  const cycle = () => {
    const next: Record<typeof theme, 'light' | 'dark' | 'system'> = {
      light: 'dark',
      dark: 'system',
      system: 'light',
    };
    setTheme(next[theme]);
  };

  const label: Record<typeof theme, string> = {
    light: 'Tema claro activo — click para modo oscuro',
    dark: 'Tema oscuro activo — click para modo sistema',
    system: 'Tema sistema activo — click para modo claro',
  };

  const Icon = theme === 'light' ? Sun : theme === 'dark' ? Moon : Monitor;

  return (
    <button
      type="button"
      onClick={cycle}
      aria-label={label[theme]}
      title={label[theme]}
      className={cn(
        'focus-ring flex h-8 w-8 items-center justify-center rounded-full',
        'text-white/70 transition-colors hover:text-white hover:bg-white/10',
        className
      )}
    >
      <Icon size={16} aria-hidden="true" />
    </button>
  );
}
