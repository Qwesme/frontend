import { createContext, useContext, type Dispatch } from 'react'
import type { Cart, CartAction } from './cart'

export const CartContext = createContext<{ cart: Cart; dispatch: Dispatch<CartAction> } | null>(null)

export function useCart() {
  const value = useContext(CartContext)
  if (!value) throw new Error('useCart must be used inside CartProvider')
  return value
}
