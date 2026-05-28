import type { Metadata } from 'next';
import { Poppins, Open_Sans } from 'next/font/google';
import Script from 'next/script';
import { MotionWrapper } from '@/components/MotionWrapper';
import './globals.css';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-heading',
  display: 'swap',
});

const openSans = Open_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-body',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Scrum Master + GitHub Copilot | SII Group',
  description: 'Coaching interactivo: potencia tus ceremonias ágiles, historias de usuario y documentación con GitHub Copilot.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${poppins.variable} ${openSans.variable}`} suppressHydrationWarning>
      <body className="min-h-screen antialiased" suppressHydrationWarning>
        {/* Anti-flash: apply .dark before first paint based on stored preference */}
        <Script
          id="theme-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              try {
                var t = localStorage.getItem('sii-theme');
                var p = t ? JSON.parse(t).state?.theme : 'system';
                var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                if (p === 'dark' || (p !== 'light' && prefersDark)) {
                  document.documentElement.classList.add('dark');
                }
              } catch (e) {}
            `,
          }}
        />
        <MotionWrapper>{children}</MotionWrapper>
      </body>
    </html>
  );
}
