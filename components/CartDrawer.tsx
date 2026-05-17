'use client';

import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { useCart } from './CartProvider';
import { formatPrice } from '@/lib/shopify';

export function CartDrawer() {
  const { cart, isOpen, isLoading, closeCart, updateItem, removeItem } = useCart();

  const lines = cart?.lines.edges.map((e) => e.node) ?? [];
  const subtotal = cart?.cost.subtotalAmount;
  const currency = subtotal?.currencyCode ?? 'USD';

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeCart}
            className="fixed inset-0 z-[80] bg-black/70 backdrop-blur-sm"
            aria-hidden
          />

          {/* Drawer */}
          <motion.aside
            key="drawer"
            role="dialog"
            aria-label="Shopping cart"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 280, damping: 32 }}
            className="fixed inset-y-0 right-0 z-[81] flex w-full max-w-md flex-col border-l border-white/10 bg-[#0a0608] text-white shadow-2xl"
          >
            {/* Header */}
            <header className="flex items-center justify-between border-b border-white/10 px-6 py-5">
              <div>
                <p className="eyebrow">Patient Cart</p>
                <h2 className="mt-1 text-2xl font-bold uppercase tracking-[0.08em]">
                  Your Prescription
                </h2>
              </div>
              <button
                onClick={closeCart}
                aria-label="Close cart"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white/70 transition hover:border-accent hover:text-accent-soft"
              >
                ✕
              </button>
            </header>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {lines.length === 0 ? (
                <EmptyCart onClose={closeCart} />
              ) : (
                <ul className="space-y-5">
                  {lines.map((line) => (
                    <li key={line.id} className="flex gap-4 border-b border-white/5 pb-5 last:border-0">
                      {/* Image */}
                      <div className="relative h-24 w-20 overflow-hidden rounded-lg border border-white/10 bg-black/40">
                        {line.merchandise.product.featuredImage && (
                          <Image
                            src={line.merchandise.product.featuredImage.url}
                            alt={line.merchandise.product.featuredImage.altText ?? line.merchandise.product.title}
                            fill
                            className="object-cover"
                            sizes="80px"
                          />
                        )}
                      </div>

                      {/* Details */}
                      <div className="flex flex-1 flex-col justify-between">
                        <div>
                          <h3 className="text-sm font-bold uppercase tracking-[0.08em]">
                            {line.merchandise.product.title}
                          </h3>
                          {line.merchandise.title !== 'Default Title' && (
                            <p className="mt-1 text-xs text-white/50">{line.merchandise.title}</p>
                          )}
                          <p className="mt-2 text-sm text-accent-soft">
                            {formatPrice(line.merchandise.price.amount, line.merchandise.price.currencyCode)}
                          </p>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          {/* Quantity stepper */}
                          <div className="flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-1">
                            <button
                              onClick={() => updateItem(line.id, Math.max(0, line.quantity - 1))}
                              disabled={isLoading}
                              aria-label="Decrease quantity"
                              className="grid h-7 w-7 place-items-center rounded-full text-white/60 transition hover:text-accent-soft disabled:opacity-40"
                            >
                              −
                            </button>
                            <span className="min-w-[1.5rem] text-center text-sm tabular-nums">{line.quantity}</span>
                            <button
                              onClick={() => updateItem(line.id, line.quantity + 1)}
                              disabled={isLoading}
                              aria-label="Increase quantity"
                              className="grid h-7 w-7 place-items-center rounded-full text-white/60 transition hover:text-accent-soft disabled:opacity-40"
                            >
                              +
                            </button>
                          </div>

                          {/* Remove */}
                          <button
                            onClick={() => removeItem(line.id)}
                            disabled={isLoading}
                            className="text-xs uppercase tracking-[0.18em] text-white/40 transition hover:text-red-300 disabled:opacity-40"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer — only show when cart has items */}
            {lines.length > 0 && (
              <footer className="border-t border-white/10 bg-black/40 px-6 py-6 backdrop-blur-xl">
                <div className="mb-5 flex items-center justify-between">
                  <span className="text-sm uppercase tracking-[0.18em] text-white/55">Subtotal</span>
                  <span className="text-xl font-bold">
                    {subtotal ? formatPrice(subtotal.amount, currency) : '—'}
                  </span>
                </div>
                <p className="mb-5 text-xs text-white/40">
                  Shipping &amp; taxes calculated at checkout.
                </p>
                <a
                  href={cart?.checkoutUrl ?? '#'}
                  className="block w-full rounded-full bg-accent px-8 py-4 text-center text-sm font-bold uppercase tracking-[0.16em] text-black transition hover:bg-accent-soft"
                >
                  {isLoading ? 'Updating…' : 'Proceed to Checkout →'}
                </a>
                <button
                  onClick={closeCart}
                  className="mt-3 block w-full text-center text-xs uppercase tracking-[0.18em] text-white/50 transition hover:text-accent-soft"
                >
                  Continue Shopping
                </button>
              </footer>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

function EmptyCart({ onClose }: { onClose: () => void }) {
  return (
    <div className="grid h-full place-items-center py-20 text-center">
      <div>
        <div className="mx-auto mb-6 grid h-16 w-16 place-items-center rounded-full border border-accent/30 text-3xl text-accent">
          +
        </div>
        <p className="eyebrow">No prescription filed</p>
        <h3 className="mt-3 text-2xl font-bold">Your cart is empty.</h3>
        <p className="mt-3 max-w-xs text-sm text-white/55">
          Browse the season drop and start your patient file.
        </p>
        <button
          onClick={onClose}
          className="mt-8 rounded-full border border-white/20 px-6 py-3 text-xs uppercase tracking-[0.18em] transition hover:border-accent hover:text-accent-soft"
        >
          Continue Shopping
        </button>
      </div>
    </div>
  );
}
