// =============================================================================
// Shopify Storefront API client
// =============================================================================
// Uses the Storefront API (not Admin API) so the token is safe in the browser.
// Only exposes read access to published products and cart mutations.
// =============================================================================

const SHOPIFY_GRAPHQL_ENDPOINT = `https://${process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN}/api/2024-07/graphql.json`;

const STOREFRONT_TOKEN = process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN!;

async function shopifyFetch<T>(query: string, variables: Record<string, any> = {}): Promise<T> {
  if (!process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN || !STOREFRONT_TOKEN) {
    // During first build without env vars, return null gracefully so the page still renders
    return null as T;
  }

  const res = await fetch(SHOPIFY_GRAPHQL_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Shopify-Storefront-Access-Token': STOREFRONT_TOKEN,
    },
    body: JSON.stringify({ query, variables }),
    next: { revalidate: 60 }, // cache product data for 60s
  });

  if (!res.ok) {
    console.error('Shopify API error:', res.status, res.statusText);
    return null as T;
  }

  const json = await res.json();
  if (json.errors) {
    console.error('Shopify GraphQL errors:', json.errors);
    return null as T;
  }
  return json.data;
}

// =============================================================================
// Types
// =============================================================================

export type ProductOption = {
  id: string;
  name: string;          // e.g. "Size", "Color"
  values: string[];      // e.g. ["S", "M", "L"]
};

export type ProductVariant = {
  id: string;
  title: string;
  availableForSale: boolean;
  quantityAvailable: number | null;
  price: { amount: string; currencyCode: string };
  selectedOptions: { name: string; value: string }[]; // [{name:"Size", value:"M"}, ...]
  image: { url: string; altText: string | null } | null;
};

export type ShopifyProduct = {
  id: string;
  handle: string;
  title: string;
  description: string;
  featuredImage: { url: string; altText: string | null } | null;
  images: { edges: { node: { url: string; altText: string | null } }[] };
  priceRange: {
    minVariantPrice: { amount: string; currencyCode: string };
  };
  options: ProductOption[];
  variants: {
    edges: { node: ProductVariant }[];
  };
  tags: string[];
};

export type CartLine = {
  id: string;            // cart line id (different from variant id)
  quantity: number;
  merchandise: {
    id: string;          // variant id
    title: string;
    price: { amount: string; currencyCode: string };
    product: {
      title: string;
      handle: string;
      featuredImage: { url: string; altText: string | null } | null;
    };
  };
};

export type Cart = {
  id: string;
  checkoutUrl: string;
  totalQuantity: number;
  cost: {
    subtotalAmount: { amount: string; currencyCode: string };
    totalAmount: { amount: string; currencyCode: string };
  };
  lines: { edges: { node: CartLine }[] };
};

// =============================================================================
// Queries
// =============================================================================

const PRODUCT_FRAGMENT = `
  fragment ProductFields on Product {
    id
    handle
    title
    description
    tags
    featuredImage { url altText }
    images(first: 6) { edges { node { url altText } } }
    priceRange { minVariantPrice { amount currencyCode } }
    options { id name values }
    variants(first: 100) {
      edges {
        node {
          id
          title
          availableForSale
          quantityAvailable
          price { amount currencyCode }
          selectedOptions { name value }
          image { url altText }
        }
      }
    }
  }
`;

// Get all products (paginated, default 24)
export async function getAllProducts(first = 24): Promise<ShopifyProduct[]> {
  const data = await shopifyFetch<{ products: { edges: { node: ShopifyProduct }[] } }>(
    `${PRODUCT_FRAGMENT}
     query GetProducts($first: Int!) {
       products(first: $first, sortKey: CREATED_AT, reverse: true) {
         edges { node { ...ProductFields } }
       }
     }`,
    { first }
  );
  return data?.products?.edges?.map((e) => e.node) ?? [];
}

// Get a single product by handle (URL slug like "purpose-hoodie")
export async function getProductByHandle(handle: string): Promise<ShopifyProduct | null> {
  const data = await shopifyFetch<{ product: ShopifyProduct }>(
    `${PRODUCT_FRAGMENT}
     query GetProduct($handle: String!) {
       product(handle: $handle) { ...ProductFields }
     }`,
    { handle }
  );
  return data?.product ?? null;
}

// Get products by tag (e.g. "season-drop", "essentials")
export async function getProductsByTag(tag: string, first = 12): Promise<ShopifyProduct[]> {
  const data = await shopifyFetch<{ products: { edges: { node: ShopifyProduct }[] } }>(
    `${PRODUCT_FRAGMENT}
     query GetProductsByTag($query: String!, $first: Int!) {
       products(first: $first, query: $query) {
         edges { node { ...ProductFields } }
       }
     }`,
    { query: `tag:${tag}`, first }
  );
  return data?.products?.edges?.map((e) => e.node) ?? [];
}

// =============================================================================
// Cart — full CRUD against Shopify Storefront API
// =============================================================================
// Flow:
//   1. createCart() → first add ever. Returns cart with id + checkoutUrl.
//      Frontend persists cart.id in localStorage.
//   2. getCart(cartId) → on every page load, re-fetch full cart state.
//   3. addToCart() / updateCartLine() / removeCartLine() → mutate.
//   4. cart.checkoutUrl always points to Shopify's hosted secure checkout.
// =============================================================================

const CART_FRAGMENT = `
  fragment CartFields on Cart {
    id
    checkoutUrl
    totalQuantity
    cost {
      subtotalAmount { amount currencyCode }
      totalAmount { amount currencyCode }
    }
    lines(first: 50) {
      edges {
        node {
          id
          quantity
          merchandise {
            ... on ProductVariant {
              id
              title
              price { amount currencyCode }
              product {
                title
                handle
                featuredImage { url altText }
              }
            }
          }
        }
      }
    }
  }
`;

export async function createCart(variantId: string, quantity: number = 1): Promise<Cart | null> {
  const data = await shopifyFetch<{ cartCreate: { cart: Cart } }>(
    `${CART_FRAGMENT}
     mutation CartCreate($input: CartInput!) {
       cartCreate(input: $input) {
         cart { ...CartFields }
       }
     }`,
    { input: { lines: [{ merchandiseId: variantId, quantity }] } }
  );
  return data?.cartCreate?.cart ?? null;
}

export async function getCart(cartId: string): Promise<Cart | null> {
  const data = await shopifyFetch<{ cart: Cart | null }>(
    `${CART_FRAGMENT}
     query GetCart($cartId: ID!) {
       cart(id: $cartId) { ...CartFields }
     }`,
    { cartId }
  );
  // Shopify returns null for expired/deleted carts — caller should clear localStorage
  return data?.cart ?? null;
}

export async function addToCart(cartId: string, variantId: string, quantity: number = 1): Promise<Cart | null> {
  const data = await shopifyFetch<{ cartLinesAdd: { cart: Cart } }>(
    `${CART_FRAGMENT}
     mutation CartLinesAdd($cartId: ID!, $lines: [CartLineInput!]!) {
       cartLinesAdd(cartId: $cartId, lines: $lines) {
         cart { ...CartFields }
       }
     }`,
    { cartId, lines: [{ merchandiseId: variantId, quantity }] }
  );
  return data?.cartLinesAdd?.cart ?? null;
}

export async function updateCartLine(cartId: string, lineId: string, quantity: number): Promise<Cart | null> {
  const data = await shopifyFetch<{ cartLinesUpdate: { cart: Cart } }>(
    `${CART_FRAGMENT}
     mutation CartLinesUpdate($cartId: ID!, $lines: [CartLineUpdateInput!]!) {
       cartLinesUpdate(cartId: $cartId, lines: $lines) {
         cart { ...CartFields }
       }
     }`,
    { cartId, lines: [{ id: lineId, quantity }] }
  );
  return data?.cartLinesUpdate?.cart ?? null;
}

export async function removeCartLine(cartId: string, lineId: string): Promise<Cart | null> {
  const data = await shopifyFetch<{ cartLinesRemove: { cart: Cart } }>(
    `${CART_FRAGMENT}
     mutation CartLinesRemove($cartId: ID!, $lineIds: [ID!]!) {
       cartLinesRemove(cartId: $cartId, lineIds: $lineIds) {
         cart { ...CartFields }
       }
     }`,
    { cartId, lineIds: [lineId] }
  );
  return data?.cartLinesRemove?.cart ?? null;
}

export function formatPrice(amount: string, currencyCode: string) {
  const num = Number(amount);
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currencyCode,
    minimumFractionDigits: num % 1 === 0 ? 0 : 2,
  }).format(num);
}
