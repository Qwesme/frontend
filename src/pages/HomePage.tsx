import { Link } from 'react-router'
import ProductGrid from '../components/ProductGrid'
import { CATEGORIES } from '../data/products'
import { useProducts } from '../data/useProducts'
import styles from './HomePage.module.css'

export default function HomePage() {
  const { products } = useProducts()

  return (
    <>
      <div className={styles.hero}>
        <div className={styles.heroText}>
          <p className={styles.eyebrow}>The Natural Collection</p>
          <h1>Make room for better living.</h1>
          <p className="muted">Considered designs for everyday spaces.</p>
          <Link to="/products" className="button">Shop collection</Link>
        </div>
        <img src="/images/hero.jpg" alt="" className={styles.heroImage} />
      </div>

      <section className="section">
        <h2 className="section-head">Shop by category</h2>
        <div className={styles.categories}>
          {CATEGORIES.map((category) => (
            <Link key={category} to={`/products?category=${category}`}>
              <img src={`/images/category-${category.toLowerCase()}.jpg`} alt="" />
              {category}
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <h2 className={styles.heading}>Our favourites</h2>
          <Link to="/products">View all</Link>
        </div>
        <ProductGrid products={products.slice(0, 3)} />
      </section>
    </>
  )
}
