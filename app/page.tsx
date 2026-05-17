import { getHomePageData } from '@/lib/sanity';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { PhilosophyDivider } from '@/components/PhilosophyDivider';
import { SeasonDrop } from '@/components/SeasonDrop';
import { JournalAndFiles } from '@/components/JournalAndFiles';
import { JoinAndFooter } from '@/components/JoinAndFooter';

// Revalidate every 60s so CMS edits show up quickly
export const revalidate = 60;

export default async function HomePage() {
  // Guard: if Sanity env not configured yet, render the defaults gracefully.
  let data: any = {};
  try {
    data = (await getHomePageData()) ?? {};
  } catch (err) {
    console.warn('Sanity not configured yet — rendering with defaults.');
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[var(--color-bg)] text-white">
      <Navbar
        cartLabel={data.settings?.navCartLabel}
        loginLabel={data.settings?.navLoginLabel}
      />
      <Hero data={data.hero} />
      <SeasonDrop
        data={{
          eyebrow: data.settings?.seasonEyebrow,
          title: data.settings?.seasonTitle,
          description: data.settings?.seasonDescription,
        }}
        essentials={data.essentials ?? []}
      />
      {/* Moved AFTER season drop per spec */}
      <PhilosophyDivider data={data.philosophy} />
      <JournalAndFiles
        journal={data.journal ?? []}
        patientFiles={data.patientFiles ?? []}
        settings={data.settings}
      />
      <JoinAndFooter settings={data.settings} />
    </main>
  );
}
