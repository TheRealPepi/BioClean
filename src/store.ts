import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { byId, department, products, type Product, type Variant } from './data/catalog'
export const phone = (import.meta.env.VITE_WHATSAPP_NUMBER || '529871031919').replace(/[^0-9]/g, '')
if (!/^\d{10,15}$/.test(phone))
  throw new Error('Configura VITE_WHATSAPP_NUMBER con la lada internacional y el número de la empresa.')
export const whatsapp = 'https://wa.me/' + phone
export const address = 'Av. Xel-Há entre 30 Av. y F. J. Mújica, Cozumel, Q. Roo.'
export const maps =
  'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Bio Clean Green, ' + address)
export type Line = { productId: string; variantId: string; quantity: number }
interface Cart {
  items: Line[]
  add: (p: Product, v: Variant, quantity: number) => void
  change: (item: Line, quantity: number) => void
  clear: () => void
}
export const variantOf = (item: Line) =>
  byId.get(item.productId)?.variants.find((v) => v.id === item.variantId)
export const validQty = (n: number) => Number.isSafeInteger(n) && n >= 1 && n <= 9999
const same = (a: Line, b: Line) => a.productId === b.productId && a.variantId === b.variantId
export const useCart = create<Cart>()(
  persist(
    (set) => ({
      items: [],
      add: (p, v, quantity) =>
        set(({ items }) => {
          const next = { productId: p.id, variantId: v.id, quantity }
          if (!validQty(quantity) || !variantOf(next)) return {}
          const match = items.find((i) => same(i, next))
          return {
            items: match
              ? items.map((i) =>
                  i === match ? { ...i, quantity: Math.min(9999, i.quantity + quantity) } : i,
                )
              : [...items, next],
          }
        }),
      change: (item, quantity) =>
        set(({ items }) => ({
          items:
            quantity === 0
              ? items.filter((i) => !same(i, item))
              : items.map((i) => (same(i, item) && validQty(quantity) ? { ...i, quantity } : i)),
        })),
      clear: () => set({ items: [] }),
    }),
    {
      name: 'bioclean-cart-v1',
      partialize: (state) => ({ items: state.items }),
      merge: (saved, current) => {
        const items = (saved as { items?: Line[] })?.items
        return {
          ...current,
          items: Array.isArray(items)
            ? items.filter((i) => i && validQty(i.quantity) && variantOf(i))
            : [],
        }
      },
    },
  ),
)
export function labelOf(v: Variant) {
  return [v.size, v.presentation, v.details, v.sku && 'Clave ' + v.sku].filter(Boolean).join(' · ')
}
export interface Customer {
  name: string
  email: string
  whatsapp: string
  company: string
  comments: string
}
export const validPhone = (value: string) =>
  /^\+?[\d ().-]+$/.test(value) && /^\d{10,15}$/.test(value.replace(/\D/g, ''))
export function quote(items: Line[], c: Customer) {
  const lines = items.map((item, i) => {
    const p = byId.get(item.productId)!
    return (
      i +
      1 +
      '. ' +
      p.name +
      (p.brand ? ' (' + p.brand + ')' : '') +
      '\n   ' +
      item.quantity +
      ' × ' +
      labelOf(variantOf(item)!)
    )
  })
  return [
    '*Solicitud de cotización · Bio Clean Green*',
    'Hola, me gustaría cotizar los siguientes productos:',
    '',
    ...lines,
    '',
    '*Datos de contacto*',
    'Nombre: ' + c.name.trim(),
    ...(c.company.trim() ? ['Empresa: ' + c.company.trim()] : []),
    'Correo: ' + c.email.trim(),
    'WhatsApp: ' + c.whatsapp.trim(),
    ...(c.comments.trim() ? ['', 'Comentarios: ' + c.comments.trim()] : []),
    '',
    '¡Gracias!',
  ].join('\n')
}
export const quoteLink = (text: string) => whatsapp + '?text=' + encodeURIComponent(text)
export const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]/g, '')
// Match the requested code even if a product has several differently coded sizes.
export function matchingVariant(p: Product, term: string, unit: string) {
  const variants = p.variants.filter((v) => !unit || v.presentation === unit)
  const query = normalize(term)
  return variants.find((v) => v.sku && query.includes(normalize(v.sku))) ?? variants[0] ?? p.variants[0]
}
const indexed = products.map((p) => ({
  p,
  text: normalize(
    [p.name, p.brand, p.description, department(p.departmentId)?.name, ...p.variants.map(labelOf)].join(
      ' ',
    ),
  ),
}))
export function filterProducts(params: URLSearchParams) {
  const q = (params.get('q') || '').trim().split(/\s+/).map(normalize)
  const d = params.get('departamento'),
    b = params.get('marca'),
    u = params.get('presentacion')
  const result = indexed
    .filter(
      ({ p, text }) =>
        (!d || p.departmentId === d) &&
        (!b || p.brand === b) &&
        (!u || p.variants.some((v) => v.presentation === u)) &&
        q.every((word) => text.includes(word)),
    )
    .map((x) => x.p)
  const order = params.get('orden')
  return order
    ? result.sort((a, b) => a.name.localeCompare(b.name, 'es') * (order === 'az' ? 1 : -1))
    : result
}
