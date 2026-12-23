import { Link } from 'react-router'
import type { Product } from '../data/products'
import { money } from '../format'
import styles from './ProductCard.module.css'

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link to={`/products/${product.id}`} className={styles.card}>
      <img src={product.image} alt="" className={styles.image} />
      <span className={styles.name}>{product.name}</span>
      <span className={styles.price}>{money(product.price)}</span>
    </Link>
  )
}
