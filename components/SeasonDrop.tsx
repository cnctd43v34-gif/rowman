import Image from 'next/image';
import { getProductsByTag, formatPrice, type ShopifyProduct } from '@/lib/shopify';
import { QuickAdd } from './QuickAdd';

type SeasonDropData = {
  eyebrow?: string;
  title?: string;
  description?: string;
};

export async function SeasonDrop({ data, essentials }: { data?: SeasonDropData; essentials?: { _id: string; name: string }[] }) {
  const d = data ?? {};
  const products = await getProductsByTag('season-drop', 3);

  return (
    <section id="season" className="px-6 py-28">
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">{d.eyebrow ?? 'Current Diagnosis'}</p>
            <h2 className="mt-4 text-6xl font-bold">{d.title ?? 'Season Drop'}</h2>
          </div>
          <p className="max-w-lg text-white/55 md:text-right">
            {d.description ?? 'Limited seasonal releases with campaign visuals, narrative, patient files, and product archive context.'}
          </p>
        </div>

        {products.length === 0 ? (
          <EmptyProductsHint />
        ) : (
          <div className="grid gap-7 lg:grid-cols-3">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}

        {/* Essentials block */}
        <div id="essentials" className="mt-12 rounded-[2rem] border border-white/10 bg-white/[0.045] p-7 backdrop-blur-2xl">
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="eyebrow">Essentials Drop</p>
              <h3 className="mt-3 text-4xl font-bold">Daily patient uniform.</h3>
              <p className="mt-4 max-w-xl text-white/60">
                Essentials sit beneath season products. Built for everyday wear.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {(essentials ?? []).map((item) => (
                <div
                  key={item._id}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-sm text-white/65"
                >
                  {item.name}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProductCard({ product }: { product: ShopifyProduct }) {
  const img = product.featuredImage;

  return (
    <a
      href={`/products/${product.handle}`}
      className="group overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] transition hover:border-accent/30"
    >
      <div className="relative h-80 bg-gradient-to-br from-zinc-900 to-stone-900">
        {img && (
          <Image
            src={img.url}
            alt={img.altText ?? product.title}
            fill
            className="object-cover transition duration-700 group-hover:scale-105"
            sizes="(min-width: 1024px) 33vw, 100vw"
          />
        )}
      </div>
      <div className="p-7">
        <div className="flex justify-between gap-5">
          <h3 className="text-2xl font-bold">{product.title}</h3>
          {product.tags?.[0] && <span className="text-accent-soft">{product.tags[0]}</span>}
        </div>
        <p className="mt-4 line-clamp-2 text-sm leading-6 text-white/55">
          {product.description || 'A clinical patient garment.'}
        </p>
        <div className="mt-6 flex items-center justify-between gap-5">
          <span>{formatPrice(product.priceRange.minVariantPrice.amount, product.priceRange.minVariantPrice.currencyCode)}</span>
          <QuickAdd product={product} />
        </div>
      </div>
    </a>
  );
}

function EmptyProductsHint() {
  return (
    <div className="rounded-3xl border border-dashed border-white/15 bg-white/[0.02] p-12 text-center">
      <p className="eyebrow">No products yet</p>
      <p className="mt-4 text-white/60">
        In Shopify admin, add the <code className="rounded bg-white/10 px-2 py-1 text-accent-soft">season-drop</code> tag to products you want featured here.
      </p>
    </div>
  );
}
