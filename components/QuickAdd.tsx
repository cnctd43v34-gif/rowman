'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useCart } from './CartProvider';
import { VariantSelector } from './VariantSelector';
import type { ShopifyProduct, ProductVariant } from '@/lib/shopify';
import { defaultSelections, findVariant } from '@/lib/variants';

// =============================================================================
// QuickAdd — drops onto product cards. Click "Add" → expands inline selector,
// pick size/color, "Add to Cart" actually adds. Skips the popover entirely
// for products that have a single variant.
// =============================================================================

export function QuickAdd({ product }: { product: ShopifyProduct }) {
  const [open, setOpen] = useState(false);
  const [variant, setVariant] = useState<ProductVariant | null>(() => findVariant(product, defaultSelections(product)));
  const { addItem, isLoading } = useCart();

  const meaningfulOptions = product.options.filter(
    (o) => o.values.length > 1 || (o.values.length === 1 && o.values[0] !== 'Default Title')
  );
  const needsSelection = meaningfulOptions.length > 0;

  async function handleAdd(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();

    // Single-variant product → add directly without expanding
    if (!needsSelection) {
      const fallback = product.variants.edges[0]?.node;
      if (fallback?.availableForSale) await addItem(fallback.id, 1);
      return;
    }

    // Multi-option product → expand selector first; second click adds
    if (!open) {
      setOpen(true);
      return;
    }
    if (variant?.availableForSale) {
      await addItem(variant.id, 1);
      setOpen(false);
    }
  }

  let label = 'Add to Cart';
  if (!needsSelection && !product.variants.edges[0]?.node.availableForSale) label = 'Sold Out';
  else if (needsSelection && open) {
    if (!variant) label = 'Select Options';
    else if (!variant.availableForSale) label = 'Sold Out';
    else label = `Add ${variant.selectedOptions.map((o) => o.value).join(' / ')}`;
  } else if (needsSelection) {
    label = 'Quick Add';
  }

  if (isLoading) label = 'Adding…';

  return (
    <div onClick={(e) => e.stopPropagation()} className="relative">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.18 }}
            className="absolute bottom-full left-0 right-0 z-20 mb-3 rounded-2xl border border-white/15 bg-[#0a0608]/95 p-4 backdrop-blur-xl shadow-2xl"
          >
            <VariantSelector product={product} onVariantChange={setVariant} size="compact" />
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setOpen(false);
              }}
              className="mt-3 w-full text-xs uppercase tracking-[0.18em] text-white/40 hover:text-white/70"
            >
              Cancel
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={handleAdd}
        disabled={isLoading}
        className="rounded-full border border-white/15 px-5 py-2 text-xs uppercase tracking-[0.18em] transition hover:border-accent-soft hover:text-accent-soft disabled:opacity-50"
      >
        {label}
      </button>
    </div>
  );
}
