// Pure cart logic: no React here, so it is easy to test.
import type { Product } from '../data/products'

/** Product id -> quantity. */
export type Cart = Record<number, number>

export type CartAction =
  | { type: 'add'; id: number; quantity: number }
  | { type: 'setQuantity'; id: number; quantity: number }
  | { type: 'clear' }

export const FREE_DELIVERY_FROM = 150
export const DELIVERY_FEE = 12

export function cartReducer(cart: Cart, action: CartAction): Cart {
  switch (action.type) {
    case 'add':
      return { ...cart, [action.id]: (cart[action.id] ?? 0) + action.quantity }
    case 'setQuantity': {
      const next = { ...cart }
      if (action.quantity > 0) next[action.id] = action.quantity
      else delete next[action.id]
      return next
    }
    case 'clear':
      return {}
  }
}

export function cartLines(cart: Cart, products: Product[]) {
  return products
    .filter((product) => cart[product.id])
    .map((product) => ({ product, quantity: cart[product.id] }))
}

export function cartCount(cart: Cart) {
  return Object.values(cart).reduce((sum, quantity) => sum + quantity, 0)
}

export function cartTotals(cart: Cart, products: Product[]) {
  const subtotal = cartLines(cart, products).reduce(
    (sum, line) => sum + line.product.price * line.quantity,
    0,
  )
  const delivery = subtotal === 0 || subtotal >= FREE_DELIVERY_FROM ? 0 : DELIVERY_FEE
  return { subtotal, delivery, total: subtotal + delivery }
}

/** Reads a saved cart, ignoring anything that isn't a positive whole quantity. */
export function parseCart(saved: string | null): Cart {
  try {
    const data: unknown = JSON.parse(saved ?? '{}')
    if (typeof data !== 'object' || data === null || Array.isArray(data)) return {}
    return Object.fromEntries(
      Object.entries(data).filter(([, quantity]) => Number.isInteger(quantity) && quantity > 0),
    )
  } catch {
    return {}
  }
}
