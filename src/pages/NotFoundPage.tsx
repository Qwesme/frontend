import { Link } from 'react-router'

export default function NotFoundPage() {
  return (
    <section className="empty">
      <h1 className="title">Page not found</h1>
      <p className="muted">We couldn't find what you were looking for.</p>
      <Link to="/" className="button">Back to home</Link>
    </section>
  )
}
