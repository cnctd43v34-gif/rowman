'use client';

import { useState } from 'react';
import { useCart } from './CartProvider';
import { VariantSelector } from './VariantSelector';
import { formatPrice, type ShopifyProduct, type ProductVariant } from '@/lib/shopify';
import { defaultSelections, findVariant } from '@/lib/variants';

export function ProductBuyForm({ product }: { product: ShopifyProduct }) {
  const initial = findVariant(product, defaultSelections(product));
  const [variant, setVariant] = useState<ProductVariant | null>(initial);
  const { addItem, isLoading } = useCart();

  async function handleAdd() {
    if (!variant) return;
    await addItem(variant.id, 1);
  }

  const buttonDisabled = !variant || !variant.availableForSale || isLoading;

  let buttonLabel = 'Add to Cart →';
  if (!variant) buttonLabel = 'Select Options';
  else if (!variant.availableForSale) buttonLabel = 'Sold Out';
  else if (isLoading) buttonLabel = 'Adding…';

  return (
    <div className="mt-10 space-y-8">
      {/* Live price reflects selected variant */}
      <p className="text-2xl text-accent-soft">
        {variant
          ? formatPrice(variant.price.amount, variant.price.currencyCode)
          : formatPrice(product.priceRange.minVariantPrice.amount, product.priceRange.minVariantPrice.currencyCode)}
      </p>

      <VariantSelector product={product} onVariantChange={setVariant} />

      <button
        onClick={handleAdd}
        disabled={buttonDisabled}
        className="inline-block rounded-md bg-white px-9 py-4 text-sm font-bold uppercase tracking-[0.16em] text-black transition hover:bg-accent-soft disabled:cursor-not-allowed disabled:bg-white/20 disabled:text-white/60"
      >
        {buttonLabel}
      </button>
    </div>
  );
}
