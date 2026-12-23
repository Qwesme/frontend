import type { Product } from '../data/products'
import ProductCard from './ProductCard'
import styles from './ProductGrid.module.css'

interface Props {
  products: Product[]
  /** Columns on a phone. Wide screens show 4 for the two-column grid. */
  columns?: 2 | 3
}

export default function ProductGrid({ products, columns = 3 }: Props) {
  return (
    <div className={columns === 2 ? styles.two : styles.three}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}
