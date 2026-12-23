import { beforeEach, describe, expect, it } from 'vitest'
import { existsSync } from 'node:fs'
import { products, byId, departments } from './data/catalog'
import { validPhone, filterProducts, useCart, quote, quoteLink } from './store'
describe('catalog', () => {
  it('covers the PDF and has stable keys and resolvable images', () => {
    expect(departments).toHaveLength(12)
    expect(new Set(products.map((p) => p.sourcePage)).size).toBe(92)
    expect(byId.size).toBe(products.length)
    for (const d of departments) {
      expect(products.some((p) => p.departmentId === d.id)).toBe(true)
      expect(existsSync('public' + d.image)).toBe(true)
    }
    for (const p of products) {
      expect(existsSync('public' + p.image), p.id).toBe(true)
      expect(new Set(p.variants.map((v) => v.id)).size).toBe(p.variants.length)
      expect(p.variants.length).toBeGreaterThan(0)
    }
  })
  it('offers Pieza first and Caja second for every product and size', () => {
    for (const p of products) {
      for (const size of new Set(p.variants.map((v) => v.size))) {
        const options = p.variants.filter((v) => v.size === size)
        expect(options.map((v) => v.presentation), p.id + ' ' + size).toEqual(['Pieza', 'Caja'])
        expect(options[0].sku).toBe(options[1].sku)
      }
    }
  })
  it('keeps size and pack counts specific to the brand', () => {
    for (const [id, detail] of [
      ['40-1', '40 paquetes de 25 piezas'],
      ['40-2', '50 paquetes de 20 piezas'],
    ]) {
      expect(
        byId.get(id)?.variants.find((v) => v.size === '8 oz' && v.presentation === 'Caja')?.details,
      ).toBe(detail)
    }
    const sizes = new Set(byId.get('95-6')?.variants.map((v) => v.size))
    expect([...sizes]).toEqual(['1 L', '5 L', '10 L', '20 L'])
    expect(byId.get('8-1')?.variants.map((v) => v.details)).toEqual(['', '12 rollos de 180 m'])
  })
  it('searches Spanish names, codes and brands with filters', () => {
    const search = (params: Record<string, string>) =>
      filterProducts(new URLSearchParams(params)).map((p) => p.id)
    expect(search({ q: 'higienico JUMBO', marca: 'Greymoon', presentacion: 'Caja' })).toEqual(['8-1'])
    expect(search({ q: 'AD20015' })).toEqual(['7-1'])
    expect(search({ q: 'scotch brite p94', departamento: 'jarceria' })).toEqual(['69-1'])
    expect(search({ q: 'no-existe-xyz' })).toEqual([])
  })
})
describe('quotation', () => {
  beforeEach(() => useCart.getState().clear())
  const p = byId.get('69-1')!
  it('combines identical lines, separates presentations and rejects invalid amounts', () => {
    const { add, change } = useCart.getState()
    add(p, p.variants[0], 2)
    add(p, p.variants[0], 1)
    add(p, p.variants[1], 2)
    add(p, p.variants[0], -3)
    const state = useCart.getState()
    expect(state.items.map((i) => i.quantity)).toEqual([3, 2])
    change(state.items[0], 0)
    expect(useCart.getState().items).toHaveLength(1)
  })
  it('encodes customer data and line details for WhatsApp', () => {
    useCart.getState().add(p, p.variants[1], 2)
    const text = quote(useCart.getState().items, {
      name: 'Julián',
      company: 'Uno & Dos',
      email: 'test+abc@example.org',
      whatsapp: '+52 987 111 2233',
      comments: '¿A domicilio?',
    })
    expect(text).toContain('2 × Caja · 12 piezas · Clave P94')
    expect(new URL(quoteLink(text)).searchParams.get('text')).toBe(text)
    expect(validPhone('+52 (987) 111-2233')).toBe(true)
    expect(validPhone('987')).toBe(false)
  })
})
