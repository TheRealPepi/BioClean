import { useState, type FormEvent } from 'react'
import { ArrowRight, Trash2, Copy, ShoppingCart, Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import { byId } from './data/catalog'
import {
  labelOf,
  quote,
  quoteLink,
  validPhone,
  variantOf,
  whatsapp,
  useCart,
  type Customer,
} from './store'
import { Drawer, Stepper, WhatsIcon, productLink } from './ui'
import s from './App.module.css'

export function CartList({ close }: { close?: () => void }) {
  const { items, change, clear } = useCart()
  const [confirm, setConfirm] = useState(false)
  if (!items.length)
    return (
      <section className={s.empty}>
        <ShoppingCart size={44} />
        <h2>Tu lista está vacía</h2>
        <p>Agrega los productos que quieras cotizar.</p>
        <Link className={s.primary} onClick={close} to="/catalogo">
          Explorar catálogo <ArrowRight size={17} />
        </Link>
      </section>
    )
  return (
    <>
      {items.map((item) => {
        const p = byId.get(item.productId)!
        return (
          <div className={s.line} key={item.productId + '-' + item.variantId}>
            <img src={p.image} alt="" />
            <div>
              <Link to={productLink(p.id)} onClick={close}>
                {p.name}
              </Link>
              <p>{[p.brand, labelOf(variantOf(item)!)].filter(Boolean).join(' · ')}</p>
              <Stepper value={item.quantity} change={(n) => change(item, n)} />
            </div>
            <button
              className={s.iconBtn}
              onClick={() => change(item, 0)}
              aria-label={'Eliminar ' + p.name}
            >
              <Trash2 size={18} />
            </button>
          </div>
        )
      })}
      <div className={s.row}>
        {confirm ? (
          <>
            <button
              onClick={() => {
                clear()
                setConfirm(false)
              }}
              className={s.remove}
            >
              Confirmar vaciado
            </button>
            <button onClick={() => setConfirm(false)}>Cancelar</button>
          </>
        ) : (
          <>
            <button className={s.remove} onClick={() => setConfirm(true)}>
              Vaciar lista
            </button>
            <Link className={s.more} onClick={close} to="/catalogo">
              Seguir explorando
            </Link>
          </>
        )}
      </div>
      {close && (
        <Link to="/cotizacion" className={s.primary} onClick={close}>
          Solicitar cotización <ArrowRight size={18} />
        </Link>
      )}
    </>
  )
}

function Handoff({ text, close }: { text: string; close: () => void }) {
  const [copied, setCopied] = useState(false)
  const [error, setError] = useState(false)
  return (
    <Drawer title="Tu solicitud" close={close}>
      <p>
        Tu lista es larga. Copia la solicitud y pégala en el chat de Bio Clean para enviarla completa.
      </p>
      <textarea
        aria-label="Solicitud completa"
        readOnly
        rows={13}
        value={text}
        onFocus={(e) => e.currentTarget.select()}
      />
      <button
        className={s.primary}
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(text)
            setCopied(true)
            setError(false)
          } catch {
            setError(true)
          }
        }}
      >
        {copied ? <Check /> : <Copy size={17} />}
        {copied ? 'Solicitud copiada' : 'Copiar solicitud'}
      </button>
      {error && <p role="alert">Selecciona el texto de arriba y cópialo manualmente.</p>}
      <a className={s.more} target="_blank" rel="noreferrer" href={whatsapp}>
        <WhatsIcon /> Abrir WhatsApp
      </a>
    </Drawer>
  )
}
export function QuotePage() {
  const items = useCart((c) => c.items)
  const [fallback, setFallback] = useState('')
  const [opened, setOpened] = useState(false)
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const c = Object.fromEntries(new FormData(form)) as unknown as Customer
    const tel = form.elements.namedItem('whatsapp') as HTMLInputElement
    if (!validPhone(c.whatsapp)) {
      tel.setCustomValidity('Ingresa un número de 10 a 15 dígitos.')
      tel.reportValidity()
      return
    }
    const text = quote(items, c),
      url = quoteLink(text)
    if (url.length > 1900) {
      setFallback(text)
      return
    }
    const tab = window.open('about:blank', '_blank')
    if (!tab) {
      setFallback(text)
      return
    }
    tab.opener = null
    tab.location.replace(url)
    setOpened(true)
  }
  return (
    <section className={s.page}>
      <h1>Mi cotización</h1>
      <div className={items.length ? s.quoteLayout : ''}>
        <div>
          <CartList />
        </div>
        {!!items.length && (
          <form className={s.form} onSubmit={submit} onChange={() => setOpened(false)}>
            <h2>Datos de contacto</h2>
            <label>
              Nombre completo
              <input name="name" autoComplete="name" required pattern=".*\S.*" maxLength={120} />
            </label>
            <label>
              Correo electrónico
              <input
                name="email"
                type="email"
                pattern=".+@.+\..+"
                autoComplete="email"
                maxLength={254}
                required
              />
            </label>
            <label>
              Número de WhatsApp
              <input
                name="whatsapp"
                type="tel"
                autoComplete="tel"
                maxLength={24}
                required
                onChange={(e) => e.target.setCustomValidity('')}
              />
            </label>
            <label>
              Empresa o negocio (opcional)
              <input name="company" autoComplete="organization" maxLength={150} />
            </label>
            <label>
              Comentarios (opcional)
              <textarea name="comments" rows={3} maxLength={2500} />
            </label>
            <p>
              Se abrirá WhatsApp. Pulsa <b>Enviar</b> en el chat para completar tu solicitud. El equipo
              de Bio Clean te responderá por correo y WhatsApp.
            </p>
            <button className={s.primary}>
              <WhatsIcon />
              Recibir cotización
            </button>
            {opened && (
              <p role="status">
                Revisa el mensaje en WhatsApp y envíalo. Tu lista seguirá disponible aquí.
              </p>
            )}
            <Link className={s.more} to="/privacidad" target="_blank">
              Aviso de privacidad
            </Link>
          </form>
        )}
      </div>
      {fallback && <Handoff text={fallback} close={() => setFallback('')} />}
    </section>
  )
}
