import { NextResponse } from 'next/server';

// Placeholder. Wire this up to Shopify customer creation, Klaviyo, Mailchimp,
// or a Sanity 'subscribers' document later.
export async function POST(req: Request) {
  const form = await req.formData();
  const email = form.get('email');
  if (!email || typeof email !== 'string') {
    return NextResponse.redirect(new URL('/?subscribe=error', req.url));
  }
  // TODO: send to your provider
  console.log('New subscriber:', email);
  return NextResponse.redirect(new URL('/?subscribe=success', req.url));
}
