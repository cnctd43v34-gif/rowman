import Image from 'next/image';
import { getPhilosophyPageData, urlFor } from '@/lib/sanity';
import { Navbar } from '@/components/Navbar';
import { PhilosophyCarousel } from '@/components/PhilosophyCarousel';
import { JoinAndFooter } from '@/components/JoinAndFooter';

export const revalidate = 60;

export default async function PhilosophyPage() {
  let data: any = {};
  try {
    data = (await getPhilosophyPageData()) ?? {};
  } catch (err) {
    console.warn('Sanity not configured yet — rendering with defaults.');
  }

  const page = data.page ?? {};
  const carousel = data.carousel ?? {};
  const settings = data.settings ?? {};

  return (
    <main className="min-h-screen overflow-hidden bg-[var(--color-bg)] text-white">
      <Navbar
        cartLabel={settings.navCartLabel}
        loginLabel={settings.navLoginLabel}
      />

      {/* Hero band */}
      <section className="relative overflow-hidden px-6 pb-20 pt-40">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(217,70,239,.18),transparent_62%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-transparent to-[var(--color-bg)]" />

        <div className="relative z-10 mx-auto max-w-5xl text-center">
          <p className="eyebrow">{page.eyebrow ?? 'ROWMAN Philosophy'}</p>
          <h1 className="mt-6 text-5xl font-bold leading-tight tracking-[-0.04em] md:text-7xl lg:text-8xl">
            {page.titlePrefix ?? 'Clothes that '}
            <span className="text-accent">{page.titleAccent ?? 'carry meaning.'}</span>
          </h1>
          {page.intro && (
            <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-white/65">{page.intro}</p>
          )}
        </div>

        {page.heroImage && (
          <div className="relative mx-auto mt-20 max-w-[1500px]">
            <div className="relative aspect-[16/9] overflow-hidden rounded-[2rem] border border-white/10">
              <Image
                src={urlFor(page.heroImage).width(1600).height(900).url()}
                alt={page.eyebrow ?? 'Philosophy'}
                fill
                priority
                className="object-cover"
                sizes="(min-width: 1024px) 1500px, 100vw"
              />
            </div>
          </div>
        )}
      </section>

      {/* Body sections */}
      {Array.isArray(page.sections) && page.sections.length > 0 && (
        <section className="px-6 py-20">
          <div className="mx-auto max-w-3xl space-y-24">
            {page.sections.map((section: any, idx: number) => (
              <div key={idx} className="grid gap-10 lg:grid-cols-[1fr]">
                <div>
                  {section.eyebrow && <p className="eyebrow">{section.eyebrow}</p>}
                  {section.title && (
                    <h2 className="mt-4 text-3xl font-bold leading-tight md:text-5xl">
                      {section.title}
                    </h2>
                  )}
                  {section.body && (
                    <p className="mt-5 whitespace-pre-line text-lg leading-8 text-white/65">
                      {section.body}
                    </p>
                  )}
                </div>
                {section.image && (
                  <div className="relative aspect-[3/2] overflow-hidden rounded-[2rem] border border-white/10">
                    <Image
                      src={urlFor(section.image).width(1200).height(800).url()}
                      alt={section.title ?? ''}
                      fill
                      className="object-cover"
                      sizes="(min-width: 1024px) 768px, 100vw"
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Interactive carousel — kept on this page since it's a philosophy artifact */}
      <PhilosophyCarousel
        title={carousel.carouselTitle ?? 'Philosophy & Ethos'}
        slides={carousel.slides ?? []}
      />

      {/* Closing band */}
      <section className="border-t border-white/10 px-6 py-28 text-center">
        <h2 className="mx-auto max-w-3xl text-5xl font-bold leading-none md:text-7xl">
          {page.closingHeadline ?? 'Wear the change.'}
        </h2>
        {page.closingBody && (
          <p className="mx-auto mt-7 max-w-2xl whitespace-pre-line text-lg leading-8 text-white/60">
            {page.closingBody}
          </p>
        )}
        <a
          href="/ethos"
          className="mt-10 inline-block border-b border-white/40 pb-2 text-xs uppercase tracking-[0.2em] text-white/80 transition hover:text-accent-soft"
        >
          Read the Ethos →
        </a>
      </section>

      <JoinAndFooter settings={settings} />
    </main>
  );
}
