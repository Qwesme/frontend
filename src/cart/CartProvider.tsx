import { useEffect, useReducer, type ReactNode } from 'react'
import { cartReducer, parseCart } from './cart'
import { CartContext } from './CartContext'

const STORAGE_KEY = 'forma-cart'

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, dispatch] = useReducer(cartReducer, null, () =>
    parseCart(localStorage.getItem(STORAGE_KEY)),
  )

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart))
  }, [cart])

  return <CartContext value={{ cart, dispatch }}>{children}</CartContext>
}
