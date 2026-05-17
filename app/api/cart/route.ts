import { NextResponse } from 'next/server';
import { createCart, getCart, addToCart, updateCartLine, removeCartLine } from '@/lib/shopify';

// =============================================================================
// GET /api/cart?id=... — fetch existing cart state
// =============================================================================
export async function GET(req: Request) {
  const url = new URL(req.url);
  const cartId = url.searchParams.get('id');
  if (!cartId) return NextResponse.json({ error: 'Missing id' }, { status: 400 });

  const cart = await getCart(cartId);
  return NextResponse.json({ cart });
}

// =============================================================================
// POST /api/cart — mutate (action discriminator)
// =============================================================================
// Body shapes:
//   { action: 'create', variantId, quantity }
//   { action: 'add',    cartId, variantId, quantity }
//   { action: 'update', cartId, lineId, quantity }
//   { action: 'remove', cartId, lineId }
// =============================================================================
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { action } = body;

    switch (action) {
      case 'create': {
        if (!body.variantId) return NextResponse.json({ error: 'Missing variantId' }, { status: 400 });
        const cart = await createCart(body.variantId, body.quantity ?? 1);
        return NextResponse.json({ cart });
      }

      case 'add': {
        if (!body.cartId || !body.variantId) {
          return NextResponse.json({ error: 'Missing cartId or variantId' }, { status: 400 });
        }
        // If the cart no longer exists in Shopify (expired), create a new one
        let cart = await addToCart(body.cartId, body.variantId, body.quantity ?? 1);
        if (!cart) cart = await createCart(body.variantId, body.quantity ?? 1);
        return NextResponse.json({ cart });
      }

      case 'update': {
        if (!body.cartId || !body.lineId || typeof body.quantity !== 'number') {
          return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
        }
        const cart = await updateCartLine(body.cartId, body.lineId, body.quantity);
        return NextResponse.json({ cart });
      }

      case 'remove': {
        if (!body.cartId || !body.lineId) {
          return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
        }
        const cart = await removeCartLine(body.cartId, body.lineId);
        return NextResponse.json({ cart });
      }

      default:
        return NextResponse.json({ error: 'Unknown action' }, { status: 400 });
    }
  } catch (err) {
    console.error('Cart API error:', err);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
