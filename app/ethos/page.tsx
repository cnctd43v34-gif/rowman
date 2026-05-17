import Image from 'next/image';
import { getEthosPageData, urlFor } from '@/lib/sanity';
import { Navbar } from '@/components/Navbar';
import { JoinAndFooter } from '@/components/JoinAndFooter';

export const revalidate = 60;

export default async function EthosPage() {
  let data: any = {};
  try {
    data = (await getEthosPageData()) ?? {};
  } catch (err) {
    console.warn('Sanity not configured yet — rendering with defaults.');
  }

  const page = data.page ?? {};
  const settings = data.settings ?? {};
  const principles: any[] = Array.isArray(page.principles) ? page.principles : DEFAULT_PRINCIPLES;

  return (
    <main className="min-h-screen overflow-hidden bg-[var(--color-bg)] text-white">
      <Navbar
        cartLabel={settings.navCartLabel}
        loginLabel={settings.navLoginLabel}
      />

      {/* Hero */}
      <section className="relative overflow-hidden px-6 pb-20 pt-40">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(217,70,239,.16),transparent_55%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-transparent to-[var(--color-bg)]" />

        <div className="relative z-10 mx-auto max-w-5xl text-center">
          <p className="eyebrow">{page.eyebrow ?? 'ROWMAN Ethos'}</p>
          <h1 className="mt-6 text-5xl font-bold leading-tight tracking-[-0.04em] md:text-7xl lg:text-8xl">
            {page.titlePrefix ?? 'The code behind '}
            <span className="text-accent">{page.titleAccent ?? 'the garment.'}</span>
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
                alt={page.eyebrow ?? 'Ethos'}
                fill
                priority
                className="object-cover"
                sizes="(min-width: 1024px) 1500px, 100vw"
              />
            </div>
          </div>
        )}
      </section>

      {/* Principles grid */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-[1500px]">
          <p className="eyebrow text-center">Principles</p>
          <h2 className="mt-4 text-center text-4xl font-bold md:text-6xl">Four codes.</h2>

          <div className="mt-16 grid gap-6 md:grid-cols-2">
            {principles.map((principle, idx) => (
              <div
                key={principle._key ?? idx}
                className="group rounded-[2rem] border border-white/10 bg-white/[0.03] p-10 backdrop-blur-2xl transition hover:border-accent/30"
              >
                <div className="flex items-baseline gap-5">
                  <span className="text-5xl font-bold text-accent">
                    {principle.number ?? String(idx + 1).padStart(2, '0')}
                  </span>
                  <h3 className="text-3xl font-bold uppercase tracking-[-0.02em]">
                    {principle.title}
                  </h3>
                </div>
                {principle.body && (
                  <p className="mt-6 whitespace-pre-line text-lg leading-8 text-white/65">
                    {principle.body}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="border-t border-white/10 px-6 py-28 text-center">
        <h2 className="mx-auto max-w-3xl text-5xl font-bold leading-none md:text-7xl">
          {page.closingHeadline ?? 'Made with intention.'}
        </h2>
        {page.closingBody && (
          <p className="mx-auto mt-7 max-w-2xl whitespace-pre-line text-lg leading-8 text-white/60">
            {page.closingBody}
          </p>
        )}
        <a
          href="/philosophy"
          className="mt-10 inline-block border-b border-white/40 pb-2 text-xs uppercase tracking-[0.2em] text-white/80 transition hover:text-accent-soft"
        >
          ← Read the Philosophy
        </a>
      </section>

      <JoinAndFooter settings={settings} />
    </main>
  );
}

// Fallback content shown until Sanity is populated
const DEFAULT_PRINCIPLES = [
  {
    _key: 'p1',
    number: '01',
    title: 'Conscious Materials',
    body: 'Sourced with care. Made to last. Built with intent.',
  },
  {
    _key: 'p2',
    number: '02',
    title: 'Genderless Design',
    body: 'Garments exist for the wearer, not the category.',
  },
  {
    _key: 'p3',
    number: '03',
    title: 'Symbolic Code',
    body: 'Every detail carries meaning. Nothing is decorative.',
  },
  {
    _key: 'p4',
    number: '04',
    title: 'Movement Archive',
    body: 'Each collection is documented as a patient file.',
  },
];
