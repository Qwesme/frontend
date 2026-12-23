import styles from './QuantityStepper.module.css'

interface Props {
  value: number
  onChange: (value: number) => void
  /** Lowest value the minus button can reach. */
  min?: number
  label: string
}

export default function QuantityStepper({ value, onChange, min = 0, label }: Props) {
  return (
    <div className={styles.stepper} role="group" aria-label={label}>
      <button type="button" onClick={() => onChange(value - 1)} disabled={value <= min} aria-label="Decrease quantity">
        −
      </button>
      <span aria-live="polite">{value}</span>
      <button type="button" onClick={() => onChange(value + 1)} aria-label="Increase quantity">
        +
      </button>
    </div>
  )
}
