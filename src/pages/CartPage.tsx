import { Link } from 'react-router'
import { cartLines, cartTotals } from '../cart/cart'
import { useCart } from '../cart/CartContext'
import OrderSummary from '../components/OrderSummary'
import QuantityStepper from '../components/QuantityStepper'
import { useProducts } from '../data/useProducts'
import { money } from '../format'
import styles from './CartPage.module.css'

export default function CartPage() {
  const { cart, dispatch } = useCart()
  const { products, loading, error } = useProducts()

  if (loading) return <p className="empty">Loading…</p>
  if (error) return <p className="empty" role="alert">Could not load your cart.</p>

  const lines = cartLines(cart, products)

  if (lines.length === 0) {
    return (
      <section className="empty">
        <h1 className="title">Your cart</h1>
        <p className="muted">Your cart is empty.</p>
        <Link to="/products" className="button">Continue shopping</Link>
      </section>
    )
  }

  return (
    <section className="section narrow">
      <h1 className="title">Your cart</h1>
      <ul className={styles.lines}>
        {lines.map(({ product, quantity }) => (
          <li key={product.id}>
            <img src={product.image} alt="" />
            <div>
              <Link to={`/products/${product.id}`}>{product.name}</Link>
              <p className="muted">{money(product.price)}</p>
              <button
                type="button"
                className={styles.remove}
                onClick={() => dispatch({ type: 'setQuantity', id: product.id, quantity: 0 })}
              >
                Remove
              </button>
            </div>
            <QuantityStepper
              value={quantity}
              label={`Quantity of ${product.name}`}
              onChange={(value) => dispatch({ type: 'setQuantity', id: product.id, quantity: value })}
            />
          </li>
        ))}
      </ul>
      <OrderSummary {...cartTotals(cart, products)} />
      <Link to="/checkout" className="button">Checkout</Link>
    </section>
  )
}
