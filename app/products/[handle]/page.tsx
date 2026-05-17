import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getProductByHandle } from '@/lib/shopify';
import { Navbar } from '@/components/Navbar';
import { ProductBuyForm } from '@/components/ProductBuyForm';

export const revalidate = 60;

export default async function ProductPage({ params }: { params: { handle: string } }) {
  const product = await getProductByHandle(params.handle);
  if (!product) return notFound();

  return (
    <main className="min-h-screen bg-[var(--color-bg)] text-white">
      <Navbar />
      <div className="mx-auto grid max-w-[1500px] gap-14 px-6 pb-28 pt-36 lg:grid-cols-2">
        {/* Gallery */}
        <div className="space-y-4">
          {product.featuredImage && (
            <div className="overflow-hidden rounded-[2rem] border border-white/10">
              <Image
                src={product.featuredImage.url}
                alt={product.featuredImage.altText ?? product.title}
                width={900}
                height={1100}
                className="w-full object-cover"
                priority
              />
            </div>
          )}
          {product.images.edges.length > 1 && (
            <div className="grid grid-cols-4 gap-3">
              {product.images.edges.slice(0, 4).map((edge, i) => (
                <div key={i} className="overflow-hidden rounded-xl border border-white/10">
                  <Image
                    src={edge.node.url}
                    alt={edge.node.altText ?? product.title}
                    width={200}
                    height={250}
                    className="w-full object-cover"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Buy column */}
        <div className="flex flex-col justify-center">
          <p className="eyebrow">Patient File · {product.tags?.[0] ?? 'Archive'}</p>
          <h1 className="mt-6 text-5xl font-bold uppercase tracking-[-0.02em] md:text-7xl">
            {product.title}
          </h1>

          <p className="mt-10 max-w-md leading-8 text-white/65">{product.description}</p>

          <ProductBuyForm product={product} />

          <a
            href="/#season"
            className="mt-10 self-start border-b border-white/40 pb-2 text-xs uppercase tracking-[0.2em] text-white/60 hover:text-accent-soft"
          >
            ← Back to season drop
          </a>
        </div>
      </div>
    </main>
  );
}
