import { Link, Outlet } from 'react-router'
import { cartCount, FREE_DELIVERY_FROM } from '../cart/cart'
import { useCart } from '../cart/CartContext'
import styles from './Layout.module.css'

export default function Layout() {
  const { cart } = useCart()
  const count = cartCount(cart)

  return (
    <div className={styles.page}>
      <p className={styles.promo}>Free Australian delivery on orders over ${FREE_DELIVERY_FROM}</p>
      <header className={styles.header}>
        <Link to="/" className={styles.logo}>forma.</Link>
        <nav className={styles.nav}>
          <Link to="/products">Shop</Link>
          <Link to="/products?category=Furniture">Furniture</Link>
        </nav>
        <Link to="/cart" className={styles.cart} aria-label={`Cart, ${count} items`}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="M5 8h14l-1 13H6L5 8Z M9 8V6a3 3 0 0 1 6 0v2" />
          </svg>
          {count}
        </Link>
      </header>
      <main className={styles.main}>
        <Outlet />
      </main>
      <footer className={styles.footer}>
        <p className={styles.logo}>forma.</p>
        <small>Considered designs for everyday spaces. © 2026 forma.</small>
      </footer>
    </div>
  )
}
