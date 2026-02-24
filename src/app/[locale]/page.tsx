import { useTranslations } from 'next-intl';
import { Hero } from '@/components/Hero';
import { ProcessTimeline } from '@/components/ProcessTimeline';
import { FlavorMatrix } from '@/components/FlavorMatrix';
import { RetailShowcase } from '@/components/RetailShowcase';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <main className="flex min-min-screen flex-col items-center justify-between">
      <Hero />
      <ProcessTimeline />
      <FlavorMatrix />
      <RetailShowcase />
      <Footer />
    </main>
  );
}
