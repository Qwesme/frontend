import { useState, type FormEvent } from 'react'
import { Link, Navigate } from 'react-router'
import { cartLines, cartTotals } from '../cart/cart'
import { useCart } from '../cart/CartContext'
import OrderSummary from '../components/OrderSummary'
import { useProducts } from '../data/useProducts'
import { money } from '../format'
import styles from './CheckoutPage.module.css'

const STATES = ['NSW', 'VIC', 'QLD', 'WA', 'SA', 'TAS', 'ACT', 'NT']

export default function CheckoutPage() {
  const { cart, dispatch } = useCart()
  const { products, loading, error } = useProducts()
  const [placed, setPlaced] = useState(false)

  if (placed) {
    return (
      <section className="empty">
        <h1 className="title">Thank you!</h1>
        <p className="muted">This is a demo, so no order was sent and no payment was taken.</p>
        <Link to="/" className="button">Back to home</Link>
      </section>
    )
  }
  if (loading) return <p className="empty">Loading…</p>
  if (error) return <p className="empty" role="alert">Could not load checkout.</p>
  if (cartLines(cart, products).length === 0) return <Navigate to="/cart" replace />

  const totals = cartTotals(cart, products)

  // Demo only: the form is never sent or saved.
  function placeOrder(event: FormEvent) {
    event.preventDefault()
    setPlaced(true)
    dispatch({ type: 'clear' })
    window.scrollTo(0, 0)
  }

  return (
    <section className="section narrow">
      <h1 className="title">Checkout</h1>
      <p className="muted">Demo store: please don't enter real card details.</p>
      <form className={styles.form} onSubmit={placeOrder}>
        <label>Email<input type="email" required placeholder="you@example.com" /></label>
        <label>Full name<input required autoComplete="name" /></label>
        <label>Street address<input required autoComplete="street-address" /></label>
        <div className={styles.pair}>
          <label>Suburb<input required /></label>
          <label>Postcode<input required inputMode="numeric" pattern="\d{4}" title="4-digit postcode" /></label>
        </div>
        <label>
          State
          <select>
            {STATES.map((state) => <option key={state}>{state}</option>)}
          </select>
        </label>
        <label>Card number<input required inputMode="numeric" pattern="[\d ]{12,19}" placeholder="1234 1234 1234 1234" autoComplete="off" /></label>
        <div className={styles.pair}>
          <label>Expiry<input required placeholder="MM/YY" pattern="(0[1-9]|1[0-2])/\d{2}" autoComplete="off" /></label>
          <label>CVC<input required inputMode="numeric" pattern="\d{3,4}" autoComplete="off" /></label>
        </div>
        <OrderSummary {...totals} />
        <button type="submit" className="button">Place order · {money(totals.total)}</button>
      </form>
    </section>
  )
}
