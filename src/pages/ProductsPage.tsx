import { Link, useSearchParams } from 'react-router'
import ProductGrid from '../components/ProductGrid'
import { CATEGORIES } from '../data/products'
import { useProducts } from '../data/useProducts'
import styles from './ProductsPage.module.css'

export default function ProductsPage() {
  const { products, loading, error } = useProducts()
  const [params] = useSearchParams()
  // An unknown category in the URL falls back to showing everything.
  const category = CATEGORIES.find((c) => c === params.get('category'))
  const visible = category ? products.filter((p) => p.category === category) : products

  if (loading) return <p className="empty">Loading…</p>
  if (error) return <p className="empty" role="alert">Could not load products.</p>

  return (
    <section className="section">
      <h1 className="title">{category ?? 'All products'}</h1>
      <p className="muted">{visible.length} items</p>
      <nav className={styles.filters} aria-label="Categories">
        {[undefined, ...CATEGORIES].map((option) => (
          <Link
            key={option ?? 'All'}
            to={option ? `/products?category=${option}` : '/products'}
            className={option === category ? styles.active : undefined}
            aria-current={option === category ? 'page' : undefined}
          >
            {option ?? 'All'}
          </Link>
        ))}
      </nav>
      <ProductGrid products={visible} columns={2} />
    </section>
  )
}
