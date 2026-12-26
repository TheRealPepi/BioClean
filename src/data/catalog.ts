export const departments = [
  ['papel', 'Papel e higiénicos', '#e9f3ff'],
  ['bioclean', 'Línea Bio Clean', '#e5f8ed'],
  ['jarceria', 'Jarcería', '#fff2d9'],
  ['bolsas', 'Bolsas', '#f1ecff'],
  ['desechables', 'Desechables', '#ffede4'],
  ['manos', 'Higiene de manos', '#e0f7f9'],
  ['dispensadores', 'Dispensadores', '#edf0fc'],
  ['abarrotes', 'Abarrotes', '#ffebe9'],
  ['quimicos', 'Químicos profesionales', '#e7f7ed'],
  ['tapetes', 'Tapetes', '#e9f3ff'],
  ['plagas', 'Control de plagas', '#ffede4'],
  ['especialidades', 'Especialidades', '#fff2d9'],
].map(([id, name, color], i) => ({ id, name, color, image: '/images/dept-' + (i + 1) + '.webp' }))
export const department = (id: string) => departments.find((d) => d.id === id)
export interface Variant {
  id: string
  presentation: string
  details: string
  size: string
  sku: string
}
export interface Product {
  id: string
  name: string
  brand: string
  departmentId: string
  description: string
  image: string
  sourcePage: number
  variants: Variant[]
}
export const products: Product[] = []
const option = (presentation = 'Pieza', details = '', size = '', sku = ''): Variant => ({
  id: [size, presentation, sku].filter(Boolean).join('|'),
  presentation,
  details,
  size,
  sku,
})
const piece = (sku = '', details = '') => [option('Pieza', details, '', sku)]
const sizes = (values: string[], unit = 'Pieza', details = '') =>
  values.map((value) => {
    const [size, sku] = value.split(':')
    return option(unit, details, size, sku)
  })
const pack = (n: number, count: number | string, sku = '', outer = 'Caja', size = '') => {
  const inner = typeof count === 'number' ? count + ' piezas' : count
  return [option('Paquete', inner, size, sku), option(outer, n + ' paquetes de ' + inner, size, sku)]
}
const box = (sku: string, description: string, unit = 'Caja') => [option(unit, description, '', sku)]
let dept = 'papel'
function add(id: string, name: string, brand: string, variants = piece(), description = '', photo = id) {
  products.push({
    id,
    name,
    brand,
    variants,
    departmentId: dept,
    description,
    image: '/images/products/' + photo + '.webp',
    sourcePage: parseInt(id),
  })
}
const g = 'Greymoon',
  k = 'Kimberly-Clark',
  f = 'PSF',
  bio = 'Bio Clean'
add('7-1', 'Papel higiénico precortado', g, box('AD200-15', '16 rollos de 528 hojas', 'Paquete'))
add('7-2', 'Toalla en rollo autocorte', g, box('AD200-67', '6 rollos de 200 m', 'Paquete'))
add('7-3', 'Toalla ultracompacta', g, pack(30, 200, 'AD200-70'), 'Para espacios reducidos.')
add(
  '8-1',
  'Papel higiénico Jumbo Jr.',
  g,
  box('LUH1800', '12 rollos de 180 m'),
  'Compatible con dispensador Oval DV009.',
)
add(
  '8-2',
  'Toalla en rollo blanca',
  g,
  box('LUTB180-06', '6 rollos de 180 m'),
  'Compatible con dispensador Oval DV013.',
)
add(
  '8-3',
  'Toalla en rollo kraft',
  g,
  box('LUTK180-06', '6 rollos de 180 m'),
  'Compatible con dispensador Oval DV028.',
)
add('9-1', 'Toalla de fluido céntrico', g, box('LUTB225-06', '6 rollos de 225 m'))
add(
  '9-2',
  'Toalla interdoblada blanca',
  g,
  pack(20, 100, 'LUTI1000'),
  'Compatible con dispensador Oval DV046.',
)
add(
  '10-2',
  'Servilleta barramesa',
  g,
  pack(24, 250, 'LUSB6000'),
  'Compatible con dispensador Oval DV002.',
)
add(
  '10-3',
  'Toalla interdoblada kraft',
  g,
  pack(8, 250, 'LUTIK2000'),
  'Compatible con dispensador Oval DV047.',
)
add('12-1', 'Servilleta tradicional Marli', k, pack(12, 450, '91668'))
add('12-3', 'Servilleta Marli 1 × 1', k, pack(24, '250 hojas', '91663'))
add('12-2', 'Servilleta interfoldeada', k, pack(24, '250 hojas', '91666'))
add('13-1', 'Servilleta barramesa', k, pack(24, 250, '91694'))
add('13-2', 'Servilleta de lujo', k, pack(12, 100, '91670'))
add('13-3', 'Papel higiénico hotelero Cottonelle', k, pack(10, '4 rollos de 300 hojas', '90429', 'Paca'))
add('14-1', 'Papel higiénico hotelero 300 hojas', k, pack(8, '12 rollos de 300 hojas', '90497', 'Paca'))
add('14-2', 'Papel higiénico hotelero 540 hojas', k, pack(6, '12 rollos de 540 hojas', '90498', 'Paca'))
add('14-3', 'Pañuelo Kleenex rectangular', k, box('89330', '72 cajitas de 90 hojas'))
add('15-1', 'Pañuelo Kleenex cubo', k, box('89328', '36 cajitas de 90 hojas'))
add('15-2', 'Paños Wipers L40', k, pack(18, 56, 'L40'))
add('15-3', 'Paños Wipers X80', k, pack(2, 75, 'X80'))
add('16-1', 'Scott Shop Towels en rollo', k, box('1543', '6 rollos de 55 hojas', 'Paca'))
add('16-3', 'Servitoalla Kleenex', k, box('92110', '12 rollos de 100 hojas', 'Paca'))
add('16-2', 'Servitoalla Kimlark', k, pack(24, '60 hojas', '92109', 'Paca'))
add('18-3', 'Papel higiénico PreCut', f, box('HB03212', '12 rollos de 200 m', 'Paquete'))
add('18-2', 'Toalla interdoblada blanca', f, pack(20, 100, 'TI19700'))
add('18-1', 'Toalla interdoblada kraft', f, pack(8, 250, 'TI03895'))
add('19-3', 'Papel higiénico Jumbo Jr.', f, box('HB19318', '12 rollos de 180 m'))
add('19-2', 'Toalla en rollo blanca', f, box('TR03610', '6 rollos de 180 m'))
add('19-1', 'Toalla en rollo kraft', f, box('TR19601', '6 rollos de 180 m'))
add('20-3', 'Toalla de fluido céntrico blanca', f, box('TR03508', '6 rollos de 180 m'))
add('20-1', 'Pañuelo cubo Fapsa', f, box('PF24905', '36 cajitas de 85 hojas'))
add('20-2', 'Pañuelo rectangular', f, box('PF24910', '30 cajitas de 100 hojas'))
add('21-3', 'Toalla de fluido céntrico ecológica', f, box('SE24401', '6 rollos de 180 m'))
add('21-2', 'Servilleta de lujo', f, pack(12, 100, 'SE24401'))
add('21-1', 'Servilleta de lujo ecológica', f, pack(12, 100, 'SE03410'))
add('22-2', 'Servilleta tradicional Dalia', f, pack(12, 450, 'SE19450'))
add('22-1', 'Servilleta interfoldeada', f, pack(24, '250 hojas', 'SD19430'))
add('22-3', 'Servilleta barramesa', f, pack(24, 250, 'SD03450'))
add(
  '23-2',
  'Papel higiénico hotelero Pro',
  f,
  sizes(['350 hojas:PH24102', '500 hojas:PH24101'], 'Paca', '48 rollos'),
)
add('23-1', 'Papel higiénico hotelero económico', f, box('PH19101', '48 rollos de 300 hojas', 'Paca'))

dept = 'dispensadores'
const disp = (page: number, rows: string[][]) =>
  rows.forEach(([type, code, brand, details], i) =>
    add(page + '-1-' + (i + 1), 'Dispensador de ' + type, brand, piece('DE08' + code, details)),
  )
const san = 'San Jamar',
  jof = 'Jofel',
  inter = 'toalla interdoblada',
  roll = 'toalla en rollo',
  jun = 'papel Master Junior',
  jum = 'papel Master Jumbo'
disp(24, [
  [roll + ' autocorte', '592', san, 'Negro'],
  ['toalla de fluido céntrico', '508', jof, 'Humo'],
  ['toalla de fluido céntrico', '590', san, 'Negro'],
  ['jabón líquido', '566', jof, 'Blanco · 900 ml'],
  ['servilleta interdoblada', '579', 'Clar System', '200 servilletas'],
])
disp(25, [
  [inter, '514', jof, 'Humo'],
  [inter, '589', san, 'Blanco'],
  [inter, '588', san, 'Humo'],
  [inter, '517', f, 'Humo'],
  [roll, '510', jof, 'Humo'],
  [roll, '587', san, 'Blanco'],
  [roll, '586', san, 'Humo'],
  [roll, '518', f, 'Humo'],
])
disp(26, [
  [jun, '582', san, 'Humo'],
  [jun, '583', san, 'Blanco'],
  [jun, '506', jof, 'Humo'],
  [jun, '501', f, 'Humo'],
  [jum, '504', jof, 'Humo'],
  [jum, '585', san, 'Blanco'],
  [jum, '584', san, 'Humo'],
  [jum, '500', f, 'Humo'],
  ['papel PreCut', '520', f, 'Humo'],
])
dept = 'manos'
;[
  ['28-1', 'Jabón en espuma ES10', '8371-02'],
  ['28-3', 'Alcohol en espuma ES10', '8351-02'],
  ['28-5', 'Jabón en espuma ES4', '5069-02'],
  ['29-6', 'Alcohol en espuma ES4', '5063-02', '29-1'],
  ['29-2', 'Jabón líquido NXT Deluxe', '4171-08'],
  ['29-3', 'Alcohol líquido NXT Advanced', '2156-08'],
].forEach(([id, name, sku, photo], i) =>
  add(
    id,
    name,
    i === 4 ? 'Gojo' : 'Purell',
    piece(sku, i < 4 ? '1.2 L · 1,090 disparos' : '1 L'),
    i < 2 ? 'Sistema automático.' : 'Sistema de presión manual.',
    photo,
  ),
)

dept = 'bolsas'
const pol = 'Polpusa'
const bulk = (values: string[]) =>
  values.flatMap((s) => [option('Kilogramo', '', s), option('Fardo', '25 kg', s)])
const measures = (s: string) => s.split(' ').map((x) => x.replace('x', ' × ') + ' cm')
add(
  '31-1',
  'Bolsa natural',
  pol,
  bulk(measures('8x22 12x22 15x25 20x30 25x35 30x40 35x50 40x60 50x70 60x90 70x100 90x120')),
  'Polietileno de baja densidad 100% virgen.',
)
const food = measures('15x25 20x30 25x35 30x40 35x50 40x60').map(
  (s, i) => s + ' · ' + [0.5, 1, 2, 3, 5, 10][i] + ' kg',
)
add(
  '32-1',
  'Bolsa en rollitos grado alimenticio',
  pol,
  sizes(food, 'Rollo', '400 bolsas'),
  'Polietileno de alta densidad.',
)
add(
  '33-1',
  'Bolsa en rollo por peso',
  pol,
  sizes(food, 'Rollo', 'Peso variable'),
  'Polietileno de grado alimenticio.',
)
add(
  '34-1',
  'Bolsa negra para basura',
  pol,
  bulk(measures('50x70 60x90 75x90 90x120')),
  'Polietileno de baja densidad con resina reciclada.',
)
add(
  '35-1',
  'Bolsa de basura doméstica en rollo',
  pol,
  ['Verde', 'Naranja'].flatMap((c) =>
    [
      ['50 × 60 cm', ''],
      ['62 × 85 cm', '40 bolsas por rollo'],
      ['90 × 120 cm', '30 bolsas por rollo'],
    ].flatMap(([s, detail]) => ['Rollo', 'Fardo'].map((u) => option(u, detail, s + ' · ' + c))),
  ),
)
add(
  '36-1',
  'Bolsa de basura en cajita',
  pol,
  [
    option('Caja', '20 bolsas por rollo', '50 × 60 cm · Blanca'),
    option('Caja', '15 bolsas por rollo', '75 × 90 cm · Negra'),
  ],
)
add(
  '37-1',
  'Bolsa para basura Can Liners',
  pol,
  ['Blanca', 'Negra'].flatMap((c) =>
    ['20 × 22', '24 × 24', '30 × 37', '40 × 48'].flatMap((s, i) => {
      const size = s + ' pulgadas · ' + c,
        detail = (i < 2 ? 50 : 25) + ' bolsas'
      return [
        option('Rollo', detail, size),
        option('Caja', [40, 20, 20, 10][i] + ' rollos de ' + detail, size),
      ]
    }),
  ),
)
add(
  '38-1',
  'Bolsa camiseta biodegradable',
  pol,
  bulk(['0 · Mini', '1 · Chica', '2 · Mediana', '3 · Grande', '4 · Jumbo', '6 · Extra jumbo']),
  'Bolsa de mandado.',
)

dept = 'desechables'
const rey = 'Reyma',
  conv = 'Converpro',
  em = 'Bio Em'
for (const [i, brand] of [rey, 'Convermex'].entries()) {
  add(
    '40-' + (i + 1),
    'Vaso térmico',
    brand,
    [8, 10, 12, 14, 16, 32].flatMap((oz, index) =>
      pack(
        [i ? 50 : 40, 40, 40, 20, 25, 20][index],
        [i ? 20 : 25, 25, 25, 25, 20, 15][index],
        '',
        'Caja',
        oz + ' oz',
      ),
    ),
  )
  add('40-' + (i + 1) + 'e', 'Envase térmico 16', brand, pack(20, 25), '', '40-' + (i + 1))
}
;['Tenedor', 'Cuchillo', 'Cuchara'].forEach((n, i) =>
  add(
    '41-' + (i + 1),
    n + ' biodegradable',
    'Garduño',
    i === 1
      ? pack(40, 25, '', 'Caja', 'Mediana')
      : ['Pastelera', 'Mediana', 'Sopera'].flatMap((s, j) =>
          pack(j ? 40 : 60, j ? 25 : 50, '', 'Caja', s),
        ),
  ),
)
add('42-3-1', 'Plato hondo 8', 'Espumados Bio')
const container = 'Contenedor para alimentos.'
// Contenedores, charolas, hamburguesero y plato pastelero se venden solo en marca Reyma.
// El sufijo b0 conserva los enlaces y las listas guardadas.
for (const [j, type] of ['lisa', 'con división'].entries()) {
  const n = j + 1
  add(
    '43-' + n + 'b0',
    'Bisagra térmica ' + type,
    rey,
    ['7 × 7', '8 × 8'].flatMap((s) => pack(4, 50, '', 'Caja', s)),
    container,
    '43-' + n,
  )
  add('44-' + n + 'b0', 'Bisagra térmica 9 × 9 ' + type, rey, pack(4, 50), container, '44-' + n)
}
add('45-1b0', 'Charola 855', rey, pack(10, 50, '', 'Paca'), '', '45-1')
add('45-2b0', 'Charola 066', rey, pack(10, 50, '', 'Paca'), '', '45-2')
add('45-3b0', 'Plato pastelero 006', rey, pack(20, 25, '', 'Paca'), '', '45-3')
add('45-4b0', 'Plato hondo 8', rey, pack(20, 25, '', 'Paca'), '', '45-4')
add('45-4b1', 'Plato hondo 8', conv, pack(25, 20, '', 'Paca'), '', '45-4')
add('44-3', 'Hamburguesero', rey, pack(10, 50))
;['lisa', 'con división'].forEach((s, i) =>
  add(
    '46-' + (2 - i),
    'Bisagra de caña ' + s,
    em,
    ['8 × 8', '9 × 9'].flatMap((n) => pack(2, 100, '', 'Caja', n)),
  ),
)
add('47-4', 'Hamburguesero de caña', conv, pack(12, 25))
add('47-1', 'Plato de caña de 9 pulgadas', em, pack(4, 125))
add(
  '47-2b1',
  'Vaso de papel',
  conv,
  ['8 oz', '10 oz', '12 oz'].flatMap((n) => pack(20, 50, '', 'Caja', n)),
  '',
  '47-2',
)
add('47-3', 'Portavasos', em)
const bundle = (n: number) => box('', n + ' piezas', 'Paquete')
add('48-4', 'Fajilla para café', conv, bundle(25))
add('48-1', 'Bolsa kraft', em, bundle(100))
add('48-2', 'Envase de papel 16 oz', em, pack(10, 50))
add('48-3', 'Envase de papel 32 oz', em, pack(20, 25))
add('49-4', 'Popote PLA', em, bundle(500))
add('49-1', 'Popote Ecotubito', em, pack(12, 150))
add('49-2', 'Papel estraza', 'Martin', [option('Kilogramo')])
add('49-3', 'Agitador de madera', em, bundle(500))
;[
  'Palillo para comida china',
  'Palillo sombrilla',
  'Palillo estuchado',
  'Palillo club sándwich',
].forEach((n, i) => add('50-' + (i + 1), n, 'Martin', bundle([100, 144, 1000, 1000][i])))
add(
  '51-1',
  'Clingfilm hotelero',
  'Mr. Fresh',
  sizes(['30 cm', '38 cm', '45 cm'], 'Rollo', '600 m'),
  'Película adherente Vitafilm.',
)
add('51-3', 'Emplaye', bio, [option('Rollo', '600 m')])
dept = 'tapetes'
;[
  'Tatami reversible para gimnasio',
  'Tapete modular para gimnasio',
  'Hule negro tachón',
  'Hule negro estriado',
  'PVC tachón',
  'Tapete modular antifatiga',
  'Tapete antifatiga largo',
  'Wet Zone',
  'Tapete rizo PVC',
].forEach((n, i) => {
  const id = 53 + Math.floor(i / 3) + '-' + ((i % 3) + 1)
  const values = [
    ['100 × 100 cm · Azul y rojo'],
    ['50 × 50 cm'],
    ['1 × 25 m'],
    ['1 × 25 m'],
    ['Gris', 'Azul rey', 'Azul marino'],
    ['91 × 91 cm · Negro'],
    ['90 × 150 cm · Negro'],
    ['Gris', 'Azul', 'Beige'],
    ['40 × 60 cm', '60 × 90 cm', 'Personalizada'],
  ]
  add(
    id,
    n,
    'Unimat',
    sizes(values[i], i === 2 || i === 3 ? 'Rollo' : 'Pieza'),
    i === 4
      ? '160 cm de ancho y largo libre. Indica el largo en comentarios.'
      : i === 7
        ? '90 cm'
        : i === 8
          ? 'Para medidas personalizadas, indica el tamaño en comentarios.'
          : '',
    i === 8 ? id + '-1' : id,
  )
})
dept = 'plagas'
;[
  ['X-Termin en polvo', 'X POLVO', 'Plaguicida para jardín'],
  ['X-Termin CE', 'X LIQUIDO', 'Plaguicida general'],
  ['X-Termin Flow', 'X FLOW', 'Plaguicida general'],
  ['X-Termin cebo para cucaracha', 'XCUCARACHA', 'Gel de 5 g'],
  ['Termidor', 'TERMIDOR', 'Plaguicida para termitas'],
  ['Comején', '2269', 'Plaguicida para termitas'],
  ['Nivela', 'NIVELA100', 'Herbicida'],
  ['Mitoxur', 'MITOXUR', 'Sobre de 12 g'],
  ['Maxforce Fly Bayt', 'FLY BAIT', 'Control de moscas'],
  ['Klerat cubo', 'KLERAT', 'Raticida en pastilla cúbica'],
  ['Gomatón', 'GOMATON', 'Trampa adhesiva para roedores'],
  ['Storm', 'STORM', 'Raticida en pastilla ovalada'],
  ['Churrito raticida', 'KLERAT', 'Control de roedores'],
  ['Jaeger Urban', 'JAEGER100', 'Plaguicida general'],
  ['Ficam W', 'FICAM', 'Sobre de 12 g'],
  ['Cebo para hormiga', 'BHORMIGA', 'Gel de 10 g'],
  ['Cebo para cucaracha', 'MCUCARACHA', 'Gel de 30 g'],
].forEach(([n, s, d], i) => {
  const page = 57 + Math.floor(i / 3)
  const pic = [
    [1, 2, 3],
    [1, 3, 2],
    [1, 3, 2],
    [1, 2, 3],
    [1, 2, 3],
    [1, 2],
  ][page - 57][i % 3]
  add(page + '-' + pic, n, i < 4 ? 'X-Termin' : '', piece(s, d))
})
dept = 'jarceria'
const kl = 'Klintek',
  tr = 'Truper',
  oso = 'El Oso'
add('64-1', 'Jalador de neopreno con base metálica', 'Castor', sizes(['45 cm', '75 cm']))
add('64-2', 'Jalador de neopreno con base plástica', 'Castor', sizes(['45 cm', '75 cm']))
add('65-1', 'Jalador para vidrios', 'Jumbo', piece('', '25 cm'))
add('65-3', 'Jalador para vidrios', 'Pulex', sizes(['30 cm', '45 cm']))
add('65-2', 'Jalador para pisos', 'Jumbo', piece('', '45 cm'))
add('65-4', 'Bomba destapacaños', kl)
add('66-1', 'Escoba Veneciana', oso)
add('66-2', 'Escoba P220', 'Perico', piece('P220'))
add('66-3-1', 'Escoba P140', 'Perico', piece('P140'))
add('66-4', 'Escoba Golden', oso)
add('67-1', 'Escoba de mijo', oso)
add('67-4', 'Escoba AI-200', 'Perico', piece('AI-200'))
add('67-2-1', 'Cepillo duro de 30 cm', oso)
add('67-3', 'Cepillo duro de 40 cm', kl)
;[
  'abanico grande',
  'abanico chica',
  'cepillo grande',
  'cepillo mediana',
  'cepillo chica',
  'extra suave',
].forEach((n, i) =>
  add('68-1-' + (i + 1), 'Escoba tipo ' + n, kl, piece('570' + [52, 51, 55, 54, 53, 30][i])),
)
const individual = (n: number, sku = '') => [
  option('Pieza', '', '', sku),
  option('Caja', n + ' piezas', '', sku),
]
;['P94', 'P76', 'P66', 'P96'].forEach((s, i) =>
  add('69-' + (i + 1), 'Fibra Scotch-Brite ' + s, '3M', individual(12, s)),
)
add('70-1', 'Fibra Fregón', 'Fregón')
add('70-3', 'Fibra metálica', bio, individual(50))
add('70-2', 'Rafia', bio)
add('70-4-1', 'Soga para tender de hilo rafia', kl)
;[
  'de neopreno multipropósito',
  'de látex extra largos industriales',
  'de látex multipropósito',
  'de nitrilo para solventes',
].forEach((n, i) =>
  add('71-1-' + (i + 1), 'Guantes ' + n, tr, [
    option('Par', '', '', ['14271', '14269', '14267', '15324'][i]),
  ]),
)
add('72-1-1', 'Franela en rollo', 'Carpe', [option('Rollo', '25 m')])
add('72-1-2', 'Jerga en rollo', 'Carpe', [option('Rollo', '25 m')])
add('72-1-3', 'Paño de microfibra', '3M', piece('', '40 × 40 cm'))
add('72-1-4', 'Paño de franela', 'Carpe', piece('', '50 × 100 cm'))
add('73-1', 'Cepillo tipo plancha', kl)
add('73-3', 'Escobillón de plástico', kl)
add('73-2-1', 'Estopa crema fina', kl, [option('Kilogramo')])
add('73-4', 'Cepillo de manos', 'Castor')
add('74-1', 'Mechudo de microfibra', 'Castor', piece('', '250 g'))
add('74-2-1', 'Recogedor de plástico fijo', kl)
add('74-2-2', 'Recogedor de mano de plástico', kl)
add('74-3', 'Cubeta exprimidora', kl, piece('', '8 L'))
add('75-1-1', 'Mechudo de algodón', kl, sizes(['1 kg:57075', '500 g:57047', '450 g:57022']))
add(
  '76-2-1',
  'Mop de algodón',
  oso,
  sizes(['40 cm', '60 cm', '90 cm']),
  'Bastón y mop se venden por separado.',
)
add('76-3-1', 'Bastón para mop', oso, piece(), 'El mop se vende por separado.')
;['32 pulgadas', '24 pulgadas', '22 pulgadas rígido', '22 pulgadas flexible', '22 pulgadas'].forEach(
  (n, i) =>
    add(
      '77-1-' + (i + 1),
      'Rastrillo plástico ' + n,
      i === 4 ? 'Pretul' : tr,
      piece(['103367', '19788', '19786', '19785', '21430'][i]),
    ),
)
;['51 pinceles con espátula', '64 pinceles de acero inoxidable', '64 pinceles'].forEach((n, i) =>
  add(
    '78-1-' + (i + 1),
    'Cepillo metálico de ' + n,
    i === 2 ? 'Pretul' : tr,
    piece(['11539', '10656', '20653'][i]),
  ),
)
add('79-1-1', 'Aspersor de presión', tr, sizes(['7 L:10837', '5 L:10836', '3 L:10835']))
add('79-1-2', 'Aspersor de 2.5 L', tr, piece('102645'))
add('79-1-3', 'Aspersor doméstico', tr, sizes(['2 L:10235', '1 L:10929']))
add('79-3', 'Aspersor manual', kl, piece('55937'))

dept = 'especialidades'
add(
  '81-1-1',
  'Lubricante multiusos en aerosol',
  tr,
  sizes([
    '110 ml:13468',
    '176 ml:103618',
    '235 ml:13469',
    '297 ml:103617',
    '345 ml:13470',
    '400 ml:13471',
    '550 ml:13472',
  ]),
)
;['13127', '13123', '13121', '28254', '28252'].forEach((s, i) =>
  add(
    '82-1-' + (i + 1),
    'Cono vial ' + [90, 70, 45, 70, 45][i] + ' cm',
    i < 3 ? tr : 'Pretul',
    piece(s),
  ),
)
add('82-2-1', 'Tope vial 55 cm', tr, piece('101592'))
add(
  '83-1-1',
  'Faja con varillas y cinturón',
  tr,
  sizes(['Chica:10955', 'Mediana:14216', 'Grande:14217', 'Extra grande:10956']),
)
;['negra de hule', 'blanca sanitaria'].forEach((s, i) =>
  add(
    '83-' + (i + 2),
    'Bota ' + s,
    tr,
    sizes(
      [24, 25, 26, 27, 28, 29, 30].map((n) => 'MX ' + n),
      'Par',
    ),
  ),
)
;['Precaución', 'Peligro', 'Prohibido'].forEach((n, i) =>
  add(
    '84-1-' + (i + 1),
    'Cinta delimitadora · ' + n,
    tr,
    sizes(['100 m', '305 m'], 'Rollo'),
    'Sin adhesivo.',
  ),
)
;['amarilla y negra', 'amarilla', 'reflejante'].forEach((n, i) =>
  add(
    '84-2-' + (i + 1),
    'Cinta delimitadora ' + n,
    tr,
    [option('Rollo', i === 2 ? '9 m' : '33 m')],
    'Con adhesivo.',
  ),
)
add('85-1', 'Cinta para ducto', tr, box('12587', '48 mm × 30 m', 'Rollo'))
add('85-3', 'Cinta antiderrapante', tr, box('12532', '50 mm × 5 m', 'Rollo'))
add('85-2', 'Cinta canela', tr, box('12554', '48 mm × 50 m', 'Rollo'))
add('85-2t', 'Cinta transparente', tr, box('12555', '48 mm × 50 m', 'Rollo'), '', '85-2')
add(
  '86-1-1',
  'Espátula de mango de madera',
  tr,
  sizes([
    '1 pulgada:14447',
    '2 pulgadas:14448',
    '3 pulgadas:1449',
    '4 pulgadas:14450',
    '5 pulgadas:14451',
  ]),
)
add(
  '86-2-1',
  'Espátula de mango negro',
  'Pretul',
  sizes([
    '1 pulgada:20322',
    '2 pulgadas:21515',
    '3 pulgadas:21516',
    '4 pulgadas:21517',
    '5 pulgadas:20323',
  ]),
)
add(
  '87-1-1',
  'Pilas zinc-carbón',
  'Volteck',
  sizes(
    ['AA · 4 piezas:46390', 'C · 2 piezas:46310', 'D · 2 piezas:46311', '9V · 1 pieza:46312'],
    'Paquete',
  ),
)
add(
  '87-1-2',
  'Pilas alcalinas',
  'Volteck',
  sizes(
    [
      'AA · 4 piezas:46315',
      'AAA · 4 piezas:46316',
      'C · 2 piezas:46317',
      'D · 2 piezas:46318',
      '9V · 1 pieza:46319',
    ],
    'Paquete',
  ),
)

dept = 'quimicos'
const lines = (page: number, names: string[], order: number[], description = '') =>
  names.forEach((n, i) =>
    add(
      page + '-' + order[i],
      n,
      page < 94 ? 'Diversey' : bio,
      page < 94 ? piece() : sizes(['1 L', '5 L', '10 L', '20 L'], 'Envase'),
      description,
      page === 94 && i === 3 ? '94-2' : page + '-' + order[i],
    ),
  )
lines(
  89,
  ['Deep Gloss', 'View', 'Suma Lima', 'Suma Dish', 'Suma Eden', 'Soft Care Plus Free'],
  [3, 6, 5, 1, 4, 2],
)
lines(
  90,
  ['Suma Optimum', 'Suma Veggiewash', 'Germysan', 'Suma J-512', 'Alpha-HP', 'Suma Block Whitener'],
  [4, 6, 5, 2, 1, 3],
)
lines(
  91,
  ['Citrus Express', 'Stride Citrus', 'Virex Wipes', 'Virex II', 'Shine Up', 'HD Plusfoam'],
  [5, 6, 1, 3, 2, 4],
)
lines(
  92,
  ['HD Degreaser', 'Soft Care Des E', 'Suma Grill', 'Suma Deosan', 'Befresh Limón', 'Emerel'],
  [3, 4, 2, 1, 5, 6],
)
dept = 'bioclean'
lines(
  94,
  [
    'Almorol azul gel',
    'Almorol blanco gel',
    'Glicerina',
    'Almorol blanco líquido',
    'Almorol Brilla Silic',
    'Car Lim con cera',
    'Car Lim sin cera',
  ],
  [5, 2, 6, 7, 1, 4, 3],
  'Línea para autos.',
)
lines(
  95,
  [
    'Cloro al 6%',
    'Cuaternario de amonio',
    'Desinfectante de mesas y cocinas',
    'Yodo',
    'Creolina',
    'Blue Clean',
    'Quita hongos',
  ],
  [6, 7, 1, 2, 3, 4, 5],
  'Línea de desinfectantes.',
)
lines(
  96,
  [
    'Deterclean',
    'Detergente tipo Vel Rosita',
    'Detergente tipo Arel',
    'Suavizante',
    'Desengrasante textil',
    'Desengrasante blanqueador textil',
    'Desmanchador oxigenado',
    'Detergente alcalino',
  ],
  [1, 8, 7, 6, 5, 4, 2, 3],
  'Línea para lavanderías.',
)
lines(
  97,
  [
    'Shampoo para manos',
    'Desengrasante multiusos rosa',
    'Desengrasante de uso rudo',
    'Multiusos',
    'Aromatizante',
    'Lavatrastes',
    'Limpiacristales',
  ],
  [2, 1, 5, 4, 3, 7, 6],
  'Línea para hogar y cocina.',
)
lines(
  98,
  [
    'Ácido muriático',
    'Saniplus sarricida',
    'Dieléctrico',
    'Deter Oxi',
    'Carbosol',
    'Oxi Clean',
    'Steel Clean',
  ],
  [6, 7, 1, 4, 5, 2, 3],
  'Línea de desincrustantes.',
)
lines(
  99,
  [
    'Alcohol etílico',
    'Alcohol isopropílico',
    'Gel alcohol',
    'Aceite para maderas',
    'Crema para maderas',
    'Removedor de ceras',
    'Afloja todo',
  ],
  [5, 4, 1, 3, 2, 7, 6],
)
lines(
  100,
  [
    'Ácido clorhídrico',
    'Detergente clorado',
    'Citronela',
    'Fresh Control',
    'Multiusos repelente',
    'Repelente',
    'Multiusos pino',
    'Trata mops',
  ],
  [6, 2, 4, 1, 8, 3, 7, 5],
)
lines(
  101,
  [
    'Toilette Clean',
    'Aromatizante de telas',
    'Alka Clor',
    'Hipoclorito',
    'Destapacaños',
    'Neutralizante',
    'Shampoo textil',
  ],
  [5, 4, 1, 2, 3, 7, 6],
)
dept = 'abarrotes'
function groceries(page: number, rows: string[][]) {
  rows.forEach(([name, brand = '', details = '', sku = ''], i) =>
    add(page + '-' + (i + 1), name, brand, piece(sku, details)),
  )
}
groceries(103, [
  ['Detergente Útil', 'Útil', '10 kg'],
  ['Detergente Roma', 'Roma', '10 kg'],
  ['Detergente Roma', 'Roma', '1 kg'],
  ['Detergente Blanca Nieves', 'Blanca Nieves', '5 kg'],
  ['Detergente Foca', 'Foca', '1 kg'],
  ['Detergente Ariel', 'Ariel', '3 kg'],
])
groceries(104, [
  ['Fabuloso multiusos', 'Fabuloso', '1 L'],
  ['Fabuloso multiusos', 'Fabuloso', '3.5 L'],
  ['Suavizante Suavitel', 'Suavitel', '3 L'],
  ['Pinol multiusos', 'Pinol', '9 L'],
  ['Pinol multiusos', 'Pinol', '1 L'],
  ['Vel Rosita', 'Vel Rosita', '1 L'],
])
groceries(105, [
  ['Vinagre blanco', '', '1 L'],
  ['Ajax Bicloro', 'Ajax', '388 g'],
  ['Vinagre blanco', '', '3.7 L'],
  ['Cloralex aerosol', 'Cloralex', '400 ml'],
  ['Cloralex', 'Cloralex', '1 L'],
  ['Fabuloso Complete', 'Fabuloso', '1 L'],
])
groceries(106, [
  ['Repelente OFF!', 'OFF!', '400 ml'],
  ['Poder Mortal', 'Baygon', '400 ml'],
  ['H24 spray', 'H24', '480 ml'],
  ['Casa y Jardín', 'Baygon', '400 ml'],
  ['Ultra Verde', 'Baygon', '400 ml'],
  ['Hogar Total', 'Baygon', '400 ml'],
])
groceries(107, [
  ['Glade mini', 'Glade', '70 g'],
  ['Ácido muriático', '', '1 L'],
  ['Lavatrastes Salvo', 'Salvo', '900 ml'],
  ['Glade aerosol', 'Glade', '400 ml'],
  ['Limpiavidrios Windex', 'Windex', '640 ml'],
  ['Pastilla de bacteria'],
])
groceries(108, [
  ['Harpic antisarro', 'Harpic', '750 ml'],
  ['Fibra popular', '3M'],
  ['Pastilla aromatizante'],
  ['Tapete antisalpicadura'],
  ['Papel aluminio 400', 'Alumex'],
  ['Pastilla de baño', 'Harpic'],
])
groceries(109, [
  ['Cofia blanca'],
  ['Cubrebocas'],
  ['Red para cabello'],
  ['Guante rojo', 'Oval'],
  ['Carrito exprimidor', 'Oval', '32 L', 'JA049'],
  ['Pinza para ropa'],
])
products.find((p) => p.id === '109-3')!.variants = sizes(['Con aro', 'Sin aro'])
dept = 'dispensadores'
groceries(110, [
  ['Jabonera', 'Oval', '1 L', 'DV045'],
  ['Jabonera automática', 'Oval', '', 'DV021'],
  ['Difusor de aroma', 'Oval', '', 'DV007'],
  ['Jabonera', 'Oval', '1 L', 'DV058'],
  ['Jabonera', 'Oval', '1 L', 'DV006'],
  ['Jabonera', 'Oval', '1 L', 'DV018'],
])

// Unidades de venta confirmadas por Bio Clean. Tiene prioridad la clave, luego el producto y al
// final el departamento. Lo que no aparece aquí se ofrece por Pieza y por Caja.
type SaleUnit = 'Pieza' | 'Caja' | 'Paca' | 'Par' | 'Kilogramo'
export const saleUnits: Record<'sku' | 'product' | 'department', Record<string, SaleUnit>> = {
  sku: {
    'AD200-15': 'Caja',
    'AD200-67': 'Caja',
    'AD200-70': 'Caja',
    'LUTB225-06': 'Caja',
    '90497': 'Paca',
    '90498': 'Paca',
    HB03212: 'Caja',
    SE24401: 'Caja',
    PH24102: 'Paca',
    PH19101: 'Paca',
    JA049: 'Pieza',
  },
  product: {
    // Escobas
    '66-1': 'Pieza',
    '66-2': 'Pieza',
    '66-3-1': 'Pieza',
    '66-4': 'Pieza',
    '67-1': 'Pieza',
    '67-4': 'Pieza',
    '68-1-1': 'Pieza',
    '68-1-2': 'Pieza',
    '68-1-3': 'Pieza',
    '68-1-4': 'Pieza',
    '68-1-5': 'Pieza',
    '68-1-6': 'Pieza',
    // Cepillos y escobillón
    '67-2-1': 'Pieza',
    '67-3': 'Pieza',
    '73-1': 'Pieza',
    '73-3': 'Pieza',
    '73-4': 'Pieza',
    '78-1-1': 'Pieza',
    '78-1-2': 'Pieza',
    '78-1-3': 'Pieza',
    // Fibra Fregón, rafia y soga
    '70-1': 'Pieza',
    '70-2': 'Pieza',
    '70-4-1': 'Pieza',
    // Guantes Truper
    '71-1-1': 'Par',
    '71-1-2': 'Par',
    '71-1-3': 'Par',
    '71-1-4': 'Par',
    // Franelas, jergas y microfibras
    '72-1-1': 'Pieza',
    '72-1-2': 'Pieza',
    '72-1-3': 'Pieza',
    '72-1-4': 'Pieza',
    // Estopa
    '73-2-1': 'Kilogramo',
    // Mechudos, recogedores y mops
    '74-1': 'Pieza',
    '75-1-1': 'Pieza',
    '74-2-1': 'Pieza',
    '74-2-2': 'Pieza',
    '76-2-1': 'Pieza',
    // Rastrillos
    '77-1-1': 'Pieza',
    '77-1-2': 'Pieza',
    '77-1-3': 'Pieza',
    '77-1-4': 'Pieza',
    '77-1-5': 'Pieza',
    // Aspersores
    '79-1-1': 'Pieza',
    '79-1-2': 'Pieza',
    '79-1-3': 'Pieza',
    '79-3': 'Pieza',
    // Detergentes de 10 kg y Pinol de 9 L
    '103-1': 'Pieza',
    '103-2': 'Pieza',
    '104-4': 'Pieza',
  },
  department: {
    dispensadores: 'Pieza',
    quimicos: 'Pieza',
    tapetes: 'Pieza',
    plagas: 'Pieza',
    especialidades: 'Pieza',
  },
}
function unitDetails(v: Variant) {
  if (v.presentation === 'Pieza' || v.presentation === 'Envase') return v.details
  if (v.presentation === 'Paquete' && v.details) return 'Paquete de ' + v.details
  return [v.presentation, v.details].filter(Boolean).join(' · ')
}

// Keep the original variant IDs so saved quotes still resolve after relabeling.
function saleOptions(options: Variant[], unit?: SaleUnit): Variant[] {
  const isOuter = (v: Variant) => ['Caja', 'Paca', 'Fardo'].includes(v.presentation)
  const inner = options.find((v) => !isOuter(v))
  const outer = options.find(isOuter)
  const { size, sku } = options[0]
  const details = inner ? unitDetails(inner) : ''
  const piece = inner ? { ...inner, presentation: 'Pieza', details } : option('Pieza', '', size, sku)
  const box = outer ? { ...outer, presentation: 'Caja' } : option('Caja', details, size, sku)
  if (!unit) return [piece, box]
  if (unit === 'Pieza') return [piece]
  const contents = inner?.details ?? ''
  return unit === 'Caja' || unit === 'Paca'
    ? [{ ...box, presentation: unit, details: outer?.details ?? contents }]
    : [{ ...piece, presentation: unit, details: contents }]
}
for (const p of products) {
  p.variants = [...new Set(p.variants.map((v) => v.size))].flatMap((size) => {
    const options = p.variants.filter((v) => v.size === size)
    return saleOptions(
      options,
      saleUnits.sku[options[0].sku] ?? saleUnits.product[p.id] ?? saleUnits.department[p.departmentId],
    )
  })
}

export const byId = new Map(products.map((p) => [p.id, p]))
export const featured = ['104-1', '8-1', '69-1', '89-6', '31-1', '74-3', '12-1', '103-6'].map((id) =>
  byId.get(id)!,
)
