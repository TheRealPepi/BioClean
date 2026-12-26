import { beforeEach, describe, expect, it } from 'vitest'
import { existsSync } from 'node:fs'
import { products, byId, departments, saleUnits } from './data/catalog'
import { validPhone, filterProducts, useCart, quote, quoteLink } from './store'
describe('catalog', () => {
  it('covers the PDF and has stable keys and resolvable images', () => {
    expect(departments).toHaveLength(12)
    expect(new Set(products.map((p) => p.sourcePage)).size).toBe(91)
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
  it('offers the confirmed sale unit, or Pieza then Caja when there is none', () => {
    for (const p of products) {
      for (const size of new Set(p.variants.map((v) => v.size))) {
        const options = p.variants.filter((v) => v.size === size)
        const unit =
          saleUnits.sku[options[0].sku] ??
          saleUnits.product[p.id] ??
          saleUnits.department[p.departmentId]
        expect(options.map((v) => v.presentation), p.id + ' ' + size).toEqual(
          unit ? [unit] : ['Pieza', 'Caja'],
        )
        expect(new Set(options.map((v) => v.sku)).size).toBe(1)
      }
    }
  })
  it('has no sale unit rule pointing to a missing product', () => {
    const skus = new Set(products.flatMap((p) => p.variants.map((v) => v.sku)))
    expect(Object.keys(saleUnits.sku).filter((sku) => !skus.has(sku))).toEqual([])
    expect(Object.keys(saleUnits.product).filter((id) => !byId.has(id))).toEqual([])
    expect(
      Object.keys(saleUnits.department).filter((id) => !departments.some((d) => d.id === id)),
    ).toEqual([])
  })
  it('keeps the units and contents requested by Bio Clean', () => {
    const labels = (id: string) =>
      byId.get(id)?.variants.map((v) => [v.presentation, v.details].filter(Boolean).join(' · '))
    expect(labels('7-1')).toEqual(['Caja · 16 rollos de 528 hojas'])
    expect(labels('7-3')).toEqual(['Caja · 30 paquetes de 200 piezas'])
    expect(labels('14-1')).toEqual(['Paca · 8 paquetes de 12 rollos de 300 hojas'])
    expect(labels('23-1')).toEqual(['Paca · 48 rollos de 300 hojas'])
    expect(labels('71-1-1')).toEqual(['Par'])
    expect(labels('73-2-1')).toEqual(['Kilogramo'])
    expect(labels('109-5')).toEqual(['Pieza · 32 L'])
    // Matches by name so new brooms, brushes and similar items cannot miss the rule.
    const byPiece =
      /^(jalador|bomba|cubeta|bastón|escoba|escobillón|cepillo|mechudo|recogedor|mop|rastrillo|aspersor|franela|jerga|paño de (microfibra|franela)|rafia|soga|fibra fregón)/i
    for (const p of products.filter((p) => p.departmentId === 'jarceria' && byPiece.test(p.name)))
      expect(new Set(p.variants.map((v) => v.presentation)), p.name).toEqual(new Set(['Pieza']))
  })
  it('limits sizes, colors and brands to what is in stock', () => {
    const sizes = (id: string) => [...new Set(byId.get(id)?.variants.map((v) => v.size))]
    expect(sizes('35-1')).toEqual(
      ['Verde', 'Naranja'].flatMap((c) =>
        ['50 × 60 cm', '62 × 85 cm', '90 × 120 cm'].map((s) => s + ' · ' + c),
      ),
    )
    expect(sizes('36-1')).toEqual(['50 × 60 cm · Blanca', '75 × 90 cm · Negra'])
    const brandsOf = (name: RegExp) => products.filter((p) => name.test(p.name)).map((p) => p.brand)
    expect(brandsOf(/^Bisagra térmica/)).toEqual(['Reyma', 'Reyma'])
    for (const id of ['43-1b0', '43-2b0']) expect(sizes(id)).toEqual(['7 × 7', '8 × 8', '9 × 9'])
    expect(sizes('79-1-1')).toEqual(['2.5 L', '3 L', '5 L', '7 L'])
    expect(sizes('79-1-3')).toEqual(['2 L', '1 L'])
    for (const name of [/^Charola 855$/, /^Charola 066$/, /^Hamburguesero$/, /^Plato pastelero 006$/, /^Plato hondo 8$/])
      expect(brandsOf(name)).toEqual(['Reyma'])
    expect(brandsOf(/^Vaso de papel$/)).toEqual(['Converpro'])
    expect(brandsOf(/^Contenedor|066$/)).toEqual(['Reyma'])
    for (const p of products.filter((p) => p.sourcePage === 110))
      expect(p.departmentId).toBe('dispensadores')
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
    expect(search({ q: 'contenedor' })).toHaveLength(2)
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
