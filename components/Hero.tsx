import Image from 'next/image';
import { urlFor } from '@/lib/sanity';
import { getProductByHandle, formatPrice } from '@/lib/shopify';

type HeroData = {
  eyebrowCross?: string;
  headlineLine1?: string;
  headlineLine2?: string;
  headlineLine3Prefix?: string;
  headlineLine3Accent?: string;
  tagline?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  campaignImage?: any;
  campaignFileLabel?: string;
  newDropProduct?: string;
  newDropTitle?: string;
  newDropDescription?: string;
};

export async function Hero({ data }: { data?: HeroData }) {
  const hero = data ?? {};
  const newDropProduct = hero.newDropProduct ? await getProductByHandle(hero.newDropProduct) : null;

  return (
    <section id="hero" className="relative min-h-screen overflow-hidden px-6 pt-28">
      {/* Layered background — gradient + atmospheric radial glow */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#151019_0%,#2b1422_38%,#100b0b_68%,#030303_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_58%_34%,rgba(255,175,210,0.22),transparent_24%),radial-gradient(circle_at_18%_52%,rgba(217,70,239,0.14),transparent_30%)]" />
      <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[var(--color-bg)] via-black/70 to-transparent" />

      <div className="relative z-10 mx-auto grid min-h-[calc(100vh-112px)] max-w-[1500px] grid-cols-1 items-center gap-10 py-16 lg:grid-cols-[1fr_520px_360px]">

        {/* LEFT — headline + CTAs */}
        <div className="max-w-2xl self-center">
          {hero.eyebrowCross !== 'none' && (
            <div
              className={`mb-8 text-5xl ${hero.eyebrowCross === 'white' ? 'text-white/80' : 'text-accent/80'}`}
              aria-hidden
            >
              +
            </div>
          )}

          <h1 className="text-6xl font-bold uppercase leading-[0.94] tracking-[-0.04em] md:text-8xl lg:text-8xl">
            {hero.headlineLine1 ?? 'Wear'}
            <br />
            {hero.headlineLine2 ?? 'Purpose.'}
            <br />
            {hero.headlineLine3Prefix ?? 'Live '}
            <span className="text-accent">{hero.headlineLine3Accent ?? 'Rowman.'}</span>
          </h1>

          {hero.tagline && (
            <p className="mt-7 max-w-sm whitespace-pre-line text-lg leading-8 text-white/80">
              {hero.tagline}
            </p>
          )}

          <div className="mt-10 flex flex-wrap items-center gap-8">
            <a
              href={hero.primaryCtaHref ?? '#season'}
              className="rounded-md bg-white px-9 py-4 text-sm font-bold uppercase tracking-[0.16em] text-black transition hover:bg-accent-soft"
            >
              {hero.primaryCtaLabel ?? 'Shop Collection'} <span className="ml-4">→</span>
            </a>
            <a
              href={hero.secondaryCtaHref ?? '#philosophy'}
              className="border-b border-white/40 pb-2 text-sm uppercase tracking-[0.2em] text-white/80 transition hover:text-accent-soft"
            >
              {hero.secondaryCtaLabel ?? 'Our Ethos'}
            </a>
          </div>
        </div>

        {/* CENTER — borderless campaign image, fades into background */}
        <div className="relative hidden h-[640px] self-end lg:block">
          {hero.campaignImage ? (
            <div className="relative h-full w-full">
              <Image
                src={urlFor(hero.campaignImage).width(900).height(1200).url()}
                alt={hero.campaignFileLabel ?? 'Campaign'}
                fill
                className="object-cover object-center mask-fade-vertical"
                sizes="(min-width: 1024px) 520px, 100vw"
                priority
              />
              {/* horizontal vignette to dissolve edges into background */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/30 mask-fade-vertical pointer-events-none" />
            </div>
          ) : (
            <div className="grid h-full w-full place-items-center text-white/30">
              <span className="text-sm uppercase tracking-[0.2em]">Upload campaign image in Sanity</span>
            </div>
          )}

          {hero.campaignFileLabel && (
            <div className="absolute bottom-12 left-4 rounded-full border border-accent-soft/40 bg-black/50 px-5 py-2 text-xs uppercase tracking-[0.24em] text-accent-soft backdrop-blur-xl">
              {hero.campaignFileLabel}
            </div>
          )}
        </div>

        {/* RIGHT — New Drop product card */}
        <div className="relative self-center justify-self-end">
          <div className="rounded-[2rem] border border-white/20 bg-white/10 p-8 shadow-[0_0_80px_rgba(217,70,239,.12)] backdrop-blur-xl">
            <div className="mb-7 flex items-center justify-between">
              <p className="text-sm uppercase tracking-[0.25em] text-accent-soft">New Drop</p>
              <span className="h-3 w-3 rounded-full bg-accent shadow-[0_0_18px_var(--color-accent-glow)]" />
            </div>

            <h3 className="text-2xl font-bold uppercase tracking-[0.08em]">
              {hero.newDropTitle ?? newDropProduct?.title ?? 'Purpose SS26'}
            </h3>

            <div className="relative my-8 h-72 overflow-hidden rounded-2xl bg-gradient-to-b from-white/10 to-black/20">
              {newDropProduct?.featuredImage ? (
                <Image
                  src={newDropProduct.featuredImage.url}
                  alt={newDropProduct.featuredImage.altText ?? newDropProduct.title}
                  fill
                  className="object-cover"
                  sizes="320px"
                />
              ) : (
                <div className="grid h-full place-items-center text-white/30 text-xs uppercase tracking-widest">
                  Link a Shopify product
                </div>
              )}
            </div>

            <p className="max-w-[13rem] text-white/75">
              {hero.newDropDescription ?? 'A new statement of intent.'}
            </p>

            {newDropProduct && (
              <p className="mt-2 text-sm text-accent-soft">
                {formatPrice(
                  newDropProduct.priceRange.minVariantPrice.amount,
                  newDropProduct.priceRange.minVariantPrice.currencyCode
                )}
              </p>
            )}

            <a
              href={newDropProduct ? `/products/${newDropProduct.handle}` : '#season'}
              className="mt-8 flex items-center justify-between border-t border-white/10 pt-6 text-sm uppercase tracking-[0.18em] text-white/85 transition hover:text-accent-soft"
            >
              Explore Drop <span>→</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
