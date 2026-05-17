'use client';

import { useMemo, useState, useEffect } from 'react';
import clsx from 'clsx';
import type { ShopifyProduct, ProductVariant } from '@/lib/shopify';
import {
  findVariant,
  defaultSelections,
  availableValuesForOption,
  colorToSwatch,
  isColorOption,
  isSizeOption,
  type OptionSelections,
} from '@/lib/variants';

type Props = {
  product: ShopifyProduct;
  onVariantChange?: (variant: ProductVariant | null) => void;
  size?: 'compact' | 'full';
};

export function VariantSelector({ product, onVariantChange, size = 'full' }: Props) {
  const [selections, setSelections] = useState<OptionSelections>(() => defaultSelections(product));

  const currentVariant = useMemo(() => findVariant(product, selections), [product, selections]);

  // Tell parent whenever the resolved variant changes
  useEffect(() => {
    onVariantChange?.(currentVariant);
  }, [currentVariant, onVariantChange]);

  function pick(optionName: string, value: string) {
    setSelections((prev) => ({ ...prev, [optionName]: value }));
  }

  // Don't render anything for products with no options or a single default option
  const meaningfulOptions = product.options.filter(
    (o) => o.values.length > 1 || (o.values.length === 1 && o.values[0] !== 'Default Title')
  );
  if (meaningfulOptions.length === 0) return null;

  return (
    <div className={clsx('space-y-5', size === 'compact' && 'space-y-3')}>
      {meaningfulOptions.map((option) => {
        const { available, inStock } = availableValuesForOption(product, option.name, selections);
        const chosen = selections[option.name];
        const isColor = isColorOption(option);
        const isSize = isSizeOption(option);

        return (
          <div key={option.id}>
            <div className="mb-2 flex items-baseline justify-between">
              <span className={clsx('eyebrow', size === 'compact' && 'text-[10px] tracking-[0.28em]')}>
                {option.name}
              </span>
              {chosen && (
                <span className={clsx('text-sm text-white/55', size === 'compact' && 'text-xs')}>
                  {chosen}
                </span>
              )}
            </div>

            <div className={clsx('flex flex-wrap gap-2', size === 'compact' && 'gap-1.5')}>
              {option.values.map((value) => {
                const isAvailable = available.has(value);
                const isStocked = inStock.has(value);
                const isSelected = chosen === value;

                if (isColor) {
                  return (
                    <ColorSwatch
                      key={value}
                      value={value}
                      label={value}
                      selected={isSelected}
                      available={isAvailable}
                      inStock={isStocked}
                      compact={size === 'compact'}
                      onClick={() => pick(option.name, value)}
                    />
                  );
                }

                return (
                  <OptionPill
                    key={value}
                    label={value}
                    selected={isSelected}
                    available={isAvailable}
                    inStock={isStocked}
                    compact={size === 'compact'}
                    onClick={() => pick(option.name, value)}
                  />
                );
              })}
            </div>
          </div>
        );
      })}

      {/* Stock indicator */}
      {size === 'full' && currentVariant && (
        <p className="pt-1 text-xs uppercase tracking-[0.2em] text-white/45">
          {currentVariant.availableForSale
            ? currentVariant.quantityAvailable !== null && currentVariant.quantityAvailable <= 5 && currentVariant.quantityAvailable > 0
              ? `Only ${currentVariant.quantityAvailable} left`
              : 'In stock'
            : 'Sold out'}
        </p>
      )}
    </div>
  );
}

// =============================================================================
// UI atoms
// =============================================================================

function OptionPill({
  label,
  selected,
  available,
  inStock,
  compact,
  onClick,
}: {
  label: string;
  selected: boolean;
  available: boolean;
  inStock: boolean;
  compact?: boolean;
  onClick: () => void;
}) {
  const dead = !available;       // combo doesn't exist at all
  const outOfStock = available && !inStock;
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={dead}
      aria-pressed={selected}
      className={clsx(
        'relative rounded-md border text-center uppercase tracking-[0.14em] transition',
        compact ? 'min-w-[32px] px-2 py-1 text-[10px]' : 'min-w-[48px] px-4 py-2.5 text-xs',
        selected && 'border-accent bg-accent text-black',
        !selected && !dead && 'border-white/20 text-white/85 hover:border-accent-soft hover:text-accent-soft',
        dead && 'cursor-not-allowed border-white/5 text-white/20 line-through',
        outOfStock && !selected && 'opacity-50',
      )}
    >
      {label}
    </button>
  );
}

function ColorSwatch({
  value,
  label,
  selected,
  available,
  inStock,
  compact,
  onClick,
}: {
  value: string;
  label: string;
  selected: boolean;
  available: boolean;
  inStock: boolean;
  compact?: boolean;
  onClick: () => void;
}) {
  const hex = colorToSwatch(value);
  const dead = !available;
  const outOfStock = available && !inStock;
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={dead}
      aria-pressed={selected}
      aria-label={label}
      title={label}
      className={clsx(
        'relative rounded-full border-2 transition',
        compact ? 'h-6 w-6' : 'h-9 w-9',
        selected ? 'border-accent' : 'border-white/20 hover:border-accent-soft',
        dead && 'cursor-not-allowed opacity-30',
        outOfStock && !selected && 'opacity-60',
      )}
      style={{
        backgroundColor: hex ?? '#1a1a1a',
        // Diagonal line for unknown colors so they don't look like a glitch
        backgroundImage: hex
          ? undefined
          : 'repeating-linear-gradient(45deg, #2a2a2a 0 4px, #1a1a1a 4px 8px)',
      }}
    >
      {/* "X" overlay for combinations that don't exist */}
      {dead && (
        <span
          aria-hidden
          className={clsx(
            'absolute inset-0 grid place-items-center text-white/70',
            compact ? 'text-[10px]' : 'text-sm'
          )}
        >
          ✕
        </span>
      )}
      {/* Outline ring on selected white swatches so they're still visible */}
      {selected && (
        <span
          aria-hidden
          className={clsx(
            'absolute -inset-1 rounded-full border border-accent',
            compact ? 'border' : 'border-2'
          )}
        />
      )}
    </button>
  );
}
