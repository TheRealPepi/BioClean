import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Minus, Check, ShoppingCart, X, ChevronRight } from 'lucide-react'
import { department, type Product } from './data/catalog'
import { matchingVariant, useCart, validQty, whatsapp } from './store'
import s from './App.module.css'

export function WhatsIcon({ size = 23 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path
        fillRule="evenodd"
        d="M12 1a11 11 0 0 0-9.49 16.56L1 23l5.6-1.47A11 11 0 1 0 12 1Zm0 2a9 9 0 1 1-4.95 16.52l-.25-.14-2.98.79.81-2.91-.2-.31A9 9 0 0 1 12 3Z"
      />
      <path d="M8.1 6.8q.4-.2.95-.1c.4 0 .48.16.63.53l.94 2.16c.24.57-.48 1.22-.94 1.76-.16.17-.08.36.04.57a8.2 8.2 0 0 0 3.97 3.38c.28.11.46.08.63-.13l1.13-1.34c.2-.27.38-.22.65-.12l2.18 1.05c.33.17.37.27.34.56-.14 1.87-1.64 2.62-3.06 2.6-1.85-.06-5.56-1.64-8.02-5.51-1.7-2.58-.81-4.62.56-5.41Z" />
    </svg>
  )
}
export function WhatsLink({ className, children }: { className?: string; children?: ReactNode }) {
  return (
    <a
      aria-label="Contactar por WhatsApp"
      className={className}
      href={whatsapp}
      target="_blank"
      rel="noopener noreferrer"
    >
      <WhatsIcon size={children ? 23 : 33} />
      {children}
    </a>
  )
}
export function Drawer({
  title,
  children,
  close,
}: {
  title: string
  children: ReactNode
  close: () => void
}) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    return () => dialog.close()
  }, [])
  return (
    <dialog
      aria-label={title}
      className={s.drawer}
      ref={ref}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close()
      }}
    >
      <div>
        <div className={s.row}>
          <h2>{title}</h2>
          <button aria-label="Cerrar" className={s.iconBtn} onClick={close}>
            <X />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  )
}
export function Stepper({ value, change }: { value: number; change: (n: number) => void }) {
  const [raw, setRaw] = useState(String(value))
  useEffect(() => setRaw(String(value)), [value])
  return (
    <div className={s.stepper}>
      <button
        type="button"
        aria-label="Disminuir cantidad"
        disabled={value <= 1}
        onClick={() => change(value - 1)}
      >
        <Minus size={15} />
      </button>
      <input
        aria-label="Cantidad"
        inputMode="numeric"
        value={raw}
        onChange={(e) => {
          const v = e.target.value
          if (!/^\d{0,4}$/.test(v)) return
          setRaw(v)
          if (validQty(+v)) change(+v)
        }}
        onBlur={() => setRaw(String(value))}
      />
      <button
        type="button"
        aria-label="Aumentar cantidad"
        disabled={value >= 9999}
        onClick={() => change(value + 1)}
      >
        <Plus size={15} />
      </button>
    </div>
  )
}
export const deptLink = (id: string) => '/catalogo?departamento=' + id
export const productLink = (id: string, code = '') =>
  '/producto/' + id + (code ? '?clave=' + encodeURIComponent(code) : '')
export function ProductPanel({
  p,
  detail = false,
  unit = '',
  term = '',
}: {
  p: Product
  detail?: boolean
  unit?: string
  term?: string
}) {
  const [v, setVariant] = useState(() => matchingVariant(p, term, unit))
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)
  const cart = useCart()
  const values = [...new Set(p.variants.map((v) => v.size))]
  const options = p.variants.filter((x) => x.size === v.size)
  const category = department(p.departmentId)!
  const link = productLink(p.id, values.length > 1 ? v.sku : '')
  const img = <img alt={p.name} loading={detail ? 'eager' : 'lazy'} src={p.image} />
  const over =
    (cart.items.find((i) => i.productId === p.id && i.variantId === v.id)?.quantity || 0) + qty > 9999
  useEffect(() => {
    if (added) {
      const t = setTimeout(() => setAdded(false), 2200)
      return () => clearTimeout(t)
    }
  }, [added])
  return (
    <article className={detail ? s.detail : s.card}>
      {detail ? (
        <div className={s.photo}>{img}</div>
      ) : (
        <Link className={s.photo} to={link}>
          {img}
        </Link>
      )}
      <div className={s.meta}>
        <div className={s.brand}>{p.brand || category.name}</div>
        {detail ? (
          <h1>{p.name}</h1>
        ) : (
          <h3>
            <Link to={link}>{p.name}</Link>
          </h3>
        )}
        {detail && p.description && <p>{p.description}</p>}
        {v.sku && <small>Clave {v.sku}</small>}
        <div className={s.choices}>
          {values.length > 1 ? (
            <select
              value={v.size}
              aria-label="Variante"
              onChange={(e) => {
                const candidates = p.variants.filter((x) => x.size === e.target.value)
                setVariant(candidates.find((x) => x.presentation === v.presentation) || candidates[0])
                setAdded(false)
              }}
            >
              {values.map((size) => (
                <option key={size}>{size}</option>
              ))}
            </select>
          ) : (
            v.size && <strong>{v.size}</strong>
          )}
          {options.length > 1 ? (
            <div className={s.tabs}>
              {options.map((o) => (
                <button
                  key={o.id}
                  aria-pressed={o.id === v.id}
                  onClick={() => {
                    setVariant(o)
                    setAdded(false)
                  }}
                >
                  {o.presentation}
                </button>
              ))}
            </div>
          ) : (
            <strong>{v.presentation}</strong>
          )}
          <span>{v.details || ' '}</span>
          <div className={s.actions}>
            <Stepper
              value={qty}
              change={(n) => {
                setQty(n)
                setAdded(false)
              }}
            />
            <button
              className={s.primary}
              disabled={over}
              aria-label={'Agregar a cotización: ' + p.name}
              onClick={() => {
                cart.add(p, v, qty)
                setAdded(true)
                setQty(1)
              }}
            >
              {added ? <Check size={18} /> : <ShoppingCart size={17} />}
              <span>{added ? 'Agregado' : detail ? 'Agregar a cotización' : 'Agregar'}</span>
            </button>
          </div>
          {over && <small>Máximo 9,999 por presentación.</small>}
        </div>
        {detail && (
          <Link to="/cotizacion" className={s.more}>
            Ver mi cotización <ChevronRight size={17} />
          </Link>
        )}
      </div>
    </article>
  )
}
export function ProductGrid({ list, unit, term }: { list: Product[]; unit?: string; term?: string }) {
  return (
    <div className={s.products}>
      {list.map((p) => (
        <ProductPanel key={[p.id, unit, term].join(':')} p={p} unit={unit} term={term} />
      ))}
    </div>
  )
}
