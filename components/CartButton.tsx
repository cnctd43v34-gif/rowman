'use client';

import { useCart } from './CartProvider';

export function CartButton({ label = 'Cart' }: { label?: string }) {
  const { openCart, itemCount } = useCart();
  return (
    <button
      onClick={openCart}
      aria-label={`Open cart, ${itemCount} item${itemCount === 1 ? '' : 's'}`}
      className="relative flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-white/65 transition hover:text-accent-soft"
    >
      <span className="hidden md:inline">{label}</span>
      <span className="tabular-nums">({itemCount})</span>
      {itemCount > 0 && (
        <span
          aria-hidden
          className="absolute -right-3 -top-2 grid h-4 min-w-[1rem] place-items-center rounded-full bg-accent px-1 text-[10px] font-bold text-black"
        >
          {itemCount > 9 ? '9+' : itemCount}
        </span>
      )}
    </button>
  );
}
