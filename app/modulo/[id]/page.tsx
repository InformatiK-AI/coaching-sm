import { notFound } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Modulo1 from '@/components/modulos/Modulo1';
import Modulo2 from '@/components/modulos/Modulo2';
import Modulo3 from '@/components/modulos/Modulo3';
import type { ModuloCeremonias, ModuloHistorias, ModuloDocs } from '@/types';

import ceremoniasData from '@/content/ceremonias.json';
import historiasData from '@/content/historias.json';
import docsData from '@/content/docs.json';

export function generateStaticParams() {
  return [{ id: '1' }, { id: '2' }, { id: '3' }];
}

export default async function ModuloPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <div className="min-h-screen bg-bg">
      <Navbar />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        {id === '1' && <Modulo1 data={ceremoniasData as ModuloCeremonias} />}
        {id === '2' && <Modulo2 data={historiasData as ModuloHistorias} />}
        {id === '3' && <Modulo3 data={docsData as ModuloDocs} />}
        {!['1', '2', '3'].includes(id) && notFound()}
      </main>
    </div>
  );
}
