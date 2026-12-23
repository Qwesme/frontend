import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { FREE_DELIVERY_FROM } from '../cart/cart'
import { useCart } from '../cart/CartContext'
import ProductGrid from '../components/ProductGrid'
import QuantityStepper from '../components/QuantityStepper'
import type { Product } from '../data/products'
import { useProducts } from '../data/useProducts'
import { money } from '../format'
import NotFoundPage from './NotFoundPage'
import styles from './ProductPage.module.css'

export default function ProductPage() {
  const { id } = useParams()
  const { products, loading, error } = useProducts()

  if (loading) return <p className="empty">Loading…</p>
  if (error) return <p className="empty" role="alert">Could not load this product.</p>

  const product = products.find((p) => String(p.id) === id)
  if (!product) return <NotFoundPage />

  return (
    <>
      {/* The key resets the quantity when you move to another product. */}
      <Details key={product.id} product={product} />
      <section className="section">
        <h2 className="section-head">You may also like</h2>
        <ProductGrid products={products.filter((p) => p.id !== product.id).slice(0, 3)} />
      </section>
    </>
  )
}

function Details({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1)
  const { dispatch } = useCart()
  const navigate = useNavigate()

  function addToCart() {
    dispatch({ type: 'add', id: product.id, quantity })
    navigate('/cart')
  }

  return (
    <section className="section">
      <Link to={`/products?category=${product.category}`} className={styles.back}>
        ← {product.category}
      </Link>
      <div className={styles.layout}>
        <img src={product.image} alt={product.name} className={styles.image} />
        <div>
          <p className="muted">{product.category}</p>
          <h1 className="title">{product.name}</h1>
          <p className={styles.price}>{money(product.price)}</p>
          <p className={styles.description}>{product.description}</p>
          <p className={styles.delivery}>
            {product.price >= FREE_DELIVERY_FROM
              ? 'Qualifies for free delivery'
              : `Free delivery on orders over $${FREE_DELIVERY_FROM}`}
          </p>
          <div className={styles.quantity}>
            Quantity
            <QuantityStepper value={quantity} onChange={setQuantity} min={1} label="Quantity" />
          </div>
          <button type="button" className="button" onClick={addToCart}>Add to cart</button>
        </div>
      </div>
    </section>
  )
}
