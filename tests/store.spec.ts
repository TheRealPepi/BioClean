import { test, expect, type Page } from '@playwright/test'
test.beforeEach(async ({ context }) => {
  await context.route('https://wa.me/**', (route) =>
    route.fulfill({ status: 200, body: 'Intercepted locally' }),
  )
})
async function customer(page: Page) {
  await page.getByLabel('Nombre completo').fill('Juan Pérez')
  await page.getByLabel('Correo electrónico').fill('juan+ventas@example.org')
  await page.getByLabel('Número de WhatsApp').fill('9871030000')
}
test('search, add two presentations, refresh and prepare WhatsApp request', async ({
  page,
  context,
}) => {
  await page.goto('/')
  const search = page.getByRole('searchbox').or(page.getByRole('textbox', { name: 'Buscar productos' }))
  await search.fill('p94')
  await page
    .getByRole('link', { name: /Fibra Scotch-Brite P94/ })
    .first()
    .click()
  await expect(page).toHaveURL(/producto\/69-1/)
  const p = page.getByRole('article').first()
  await p.getByRole('button', { name: 'Aumentar cantidad' }).click()
  await p.getByRole('button', { name: /Agregar a cotización/ }).click()
  await p.getByRole('button', { name: 'Caja' }).click()
  await p.getByRole('button', { name: /Agregar a cotización/ }).click()
  await page.reload()
  await page.getByRole('button', { name: /Mi cotización, 3/ }).click()
  await page.getByText('Solicitar cotización', { exact: true }).click()
  await expect(page.getByLabel('Cantidad', { exact: true })).toHaveCount(2)
  await page.getByRole('button', { name: 'Recibir cotización' }).click()
  await expect(page.locator('input:invalid').first()).toBeFocused()
  await customer(page)
  await page.getByLabel('Número de WhatsApp').fill('123')
  await page.getByRole('button', { name: 'Recibir cotización' }).click()
  await expect(page.getByLabel('Número de WhatsApp')).toBeFocused()
  await customer(page)
  const request = context.waitForEvent('request', (r) => r.url().startsWith('https://wa.me/'))
  await page.getByRole('button', { name: 'Recibir cotización' }).click()
  const message = new URL((await request).url()).searchParams.get('text')
  for (const part of [
    '2 × Pieza',
    '1 × Caja · 12 piezas',
    'Juan Pérez',
    'juan+ventas@example.org',
    '9871030000',
  ])
    expect(message).toContain(part)
  expect(await page.evaluate(() => JSON.stringify(localStorage))).not.toContain('Juan')
  await page.reload()
  await expect(page.getByLabel('Cantidad', { exact: true })).toHaveCount(2)
  await page
    .getByRole('button', { name: /Eliminar/ })
    .first()
    .click()
  await page.getByText('Vaciar lista').click()
  await page.getByText('Confirmar vaciado').click()
  await expect(page.getByText('Tu lista está vacía')).toBeVisible()
})
test('browse departments, filter, sort, handle no results', async ({ page, isMobile }) => {
  await page.goto('/')
  await page.getByRole('link', { name: 'Desechables', exact: true }).click()
  await expect(page.getByRole('heading', { name: 'Desechables' })).toBeVisible()
  if (isMobile) await page.getByRole('button', { name: 'Filtros' }).click()
  await page.getByRole('combobox', { name: 'Marca', exact: true }).selectOption('Convermex')
  if (isMobile) await page.getByRole('button', { name: /Ver resultados/ }).click()
  await page.getByLabel('Ordenar').selectOption('za')
  const card = page.getByRole('article').filter({ hasText: 'Vaso térmico' })
  await card.getByRole('button', { name: 'Caja' }).click()
  await expect(card).toContainText('50 paquetes de 20 piezas')
  await card.getByLabel('Variante').selectOption('12 oz')
  await expect(card).toContainText('40 paquetes de 25 piezas')
  const search = page.getByLabel('Buscar productos')
  await search.fill('inexistente123')
  await search.press('Enter')
  await expect(page.getByRole('heading', { name: 'Sin resultados' })).toBeVisible()
  await page.getByText('Ver todo el catálogo').click()
  await page.getByLabel('Página siguiente').click()
  await expect(page).toHaveURL(/pagina=2/)
})
test('preserves the entire message in a long request', async ({ page }) => {
  await page.goto('/producto/95-6')
  const product = page.getByRole('article').first()
  await expect(product.getByRole('button', { name: 'Pieza', pressed: true })).toBeVisible()
  await product.getByRole('button', { name: 'Caja' }).click()
  await product.getByLabel('Variante').selectOption('20 L')
  await expect(product.getByRole('button', { name: 'Caja', pressed: true })).toBeVisible()
  await product.getByRole('button', { name: /Agregar a cotización/ }).click()
  await page.getByText('Ver mi cotización').click()
  await customer(page)
  const notes = 'Indicaciones '.repeat(160) + 'fin'
  await page.getByLabel('Comentarios').fill(notes)
  await page.getByRole('button', { name: 'Recibir cotización' }).click()
  const text = await page.getByLabel('Solicitud completa').inputValue()
  expect(text).toContain('20 L · Caja')
  expect(text).toContain(notes)
})
test('responsive pages fit viewport', async ({ page }) => {
  for (const path of [
    '/',
    '/catalogo?departamento=bolsas',
    '/departamentos',
    '/marcas',
    '/contacto',
    '/como-cotizar',
    '/privacidad',
    '/producto/31-1',
    '/cotizacion',
  ]) {
    await page.goto(path)
    await page.waitForSelector('h1')
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), path).toBe(
      true,
    )
  }
})
test('brand logos open the distributor catalogs', async ({ page }) => {
  await page.goto('/marcas')
  await expect(page.getByText('¿No encontraste algún producto en nuestro catálogo?')).toBeVisible()
  const logos = page.getByRole('link', { name: /^Catálogo de .+ \(abre en otra pestaña\)$/ })
  await expect(logos).toHaveCount(10)
  for (const logo of await logos.all()) {
    await expect(logo).toHaveAttribute('href', /^https:/)
    await expect(logo).toHaveAttribute('target', '_blank')
  }
})
test('shows a single sale unit without a presentation selector', async ({ page }) => {
  await page.goto('/producto/14-1')
  const product = page.getByRole('article').first()
  await expect(product.getByText('Paca', { exact: true })).toBeVisible()
  await expect(product.getByRole('button', { name: /^(Pieza|Caja|Paca)$/ })).toHaveCount(0)
})
test('finds an exact code belonging to a secondary variant', async ({ page }) => {
  await page.goto('/')
  await page.getByLabel('Buscar productos').fill('PH24101')
  await page
    .getByRole('link', { name: /PH24101/ })
    .first()
    .click()
  await expect(page.getByLabel('Variante').first()).toHaveValue('500 hojas')
})
