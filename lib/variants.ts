import type { ShopifyProduct, ProductVariant, ProductOption } from './shopify';

// =============================================================================
// Variant resolution
// =============================================================================
// Given a product and a map of { optionName -> chosenValue }, find the variant
// whose selectedOptions match exactly. Returns null if no match.
// =============================================================================

export type OptionSelections = Record<string, string>; // { Size: "M", Color: "Black" }

export function findVariant(product: ShopifyProduct, selections: OptionSelections): ProductVariant | null {
  const variants = product.variants.edges.map((e) => e.node);
  const requiredKeys = Object.keys(selections);
  if (requiredKeys.length === 0) return null;

  for (const variant of variants) {
    const matches = requiredKeys.every((key) => {
      const opt = variant.selectedOptions.find((o) => o.name === key);
      return opt?.value === selections[key];
    });
    if (matches && variant.selectedOptions.length === requiredKeys.length) {
      return variant;
    }
  }
  return null;
}

// Find the first variant that's actually in stock — used as a sensible default
// selection when the page loads.
export function defaultSelections(product: ShopifyProduct): OptionSelections {
  const variants = product.variants.edges.map((e) => e.node);
  const firstInStock = variants.find((v) => v.availableForSale) ?? variants[0];
  if (!firstInStock) return {};
  return Object.fromEntries(firstInStock.selectedOptions.map((o) => [o.name, o.value]));
}

// =============================================================================
// Option availability — "what values are available given current selections?"
// =============================================================================
// E.g. user picked Color=Black. We need to gray out sizes that don't exist
// or are out of stock in Black. Returns a Set of "available" values for the
// given option name, considering everything ELSE the user has chosen.
// =============================================================================

export function availableValuesForOption(
  product: ShopifyProduct,
  optionName: string,
  currentSelections: OptionSelections
): { available: Set<string>; inStock: Set<string> } {
  const variants = product.variants.edges.map((e) => e.node);
  const available = new Set<string>();
  const inStock = new Set<string>();

  // Build a partial selection that omits the option we're computing values for
  const partial: OptionSelections = { ...currentSelections };
  delete partial[optionName];

  for (const variant of variants) {
    // Check if this variant matches all other selections
    const otherKeys = Object.keys(partial);
    const matchesOthers = otherKeys.every((key) => {
      const o = variant.selectedOptions.find((opt) => opt.name === key);
      return o?.value === partial[key];
    });
    if (!matchesOthers) continue;

    const thisOpt = variant.selectedOptions.find((o) => o.name === optionName);
    if (thisOpt) {
      available.add(thisOpt.value);
      if (variant.availableForSale) inStock.add(thisOpt.value);
    }
  }
  return { available, inStock };
}

// =============================================================================
// Color heuristics — map common color names to hex swatches for the UI.
// Falls back to a neutral chip when unknown. Brands often want exact swatches,
// so editing this map is the customization point.
// =============================================================================

const COLOR_MAP: Record<string, string> = {
  black: '#0a0a0a',
  white: '#f5f5f5',
  cream: '#ede6d3',
  bone: '#e8e2d4',
  stone: '#a39e91',
  taupe: '#7a6e60',
  fog: '#6e6e6e',
  charcoal: '#2a2a2a',
  navy: '#0e1a2b',
  ash: '#8a8a8a',
  rust: '#a8462a',
  sand: '#c9b89a',
  oxblood: '#4a1a1f',
  fuchsia: '#e879f9',
  cobalt: '#1a3aa8',
  olive: '#5a5a3a',
  bronze: '#7a5a30',
};

export function colorToSwatch(value: string): string | null {
  const normalized = value.toLowerCase().trim();
  if (COLOR_MAP[normalized]) return COLOR_MAP[normalized];
  // Try splitting on space/dash and matching first known word (e.g. "Stone Wash" -> "stone")
  const firstWord = normalized.split(/[\s-]+/)[0];
  return COLOR_MAP[firstWord] ?? null;
}

// Detect which options look like color options (case-insensitive on the option name)
export function isColorOption(option: ProductOption): boolean {
  const n = option.name.toLowerCase();
  return n === 'color' || n === 'colour';
}

export function isSizeOption(option: ProductOption): boolean {
  return option.name.toLowerCase() === 'size';
}
