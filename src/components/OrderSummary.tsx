import { money } from '../format'
import styles from './OrderSummary.module.css'

interface Props {
  subtotal: number
  delivery: number
  total: number
}

export default function OrderSummary({ subtotal, delivery, total }: Props) {
  return (
    <dl className={styles.summary}>
      <div>
        <dt>Subtotal</dt>
        <dd>{money(subtotal)}</dd>
      </div>
      <div>
        <dt>Delivery</dt>
        <dd>{delivery ? money(delivery) : 'Free'}</dd>
      </div>
      <div className={styles.total}>
        <dt>Total</dt>
        <dd>{money(total)}</dd>
      </div>
    </dl>
  )
}
