import { writeFileSync } from 'node:fs'
import { products, department } from '../src/data/catalog.ts'
const rows = [
  [
    'Página del PDF',
    'ID',
    'Departamento',
    'Producto',
    'Marca',
    'Clave',
    'Variante',
    'Presentación',
    'Contenido',
    'Descripción',
  ],
]
for (const p of products) {
  for (const v of p.variants) {
    rows.push([
      p.sourcePage,
      p.id,
      department(p.departmentId).name,
      p.name,
      p.brand,
      v.sku,
      v.size,
      v.presentation,
      v.details,
      p.description,
    ])
  }
}
const csv = rows
  .map((row) => row.map((cell) => '"' + String(cell).replaceAll('"', '""') + '"').join(','))
  .join('\r\n')
writeFileSync('catalogo-revision.csv', '\uFEFF' + csv + '\r\n')
console.log(products.length + ' productos · ' + (rows.length - 1) + ' opciones')
